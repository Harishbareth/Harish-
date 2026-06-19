import os
import re
import math
import base64
import logging
from pathlib import Path
from typing import Optional

from dotenv import load_dotenv

# Load env BEFORE importing modules that read environment at import time.
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

from fastapi import FastAPI, APIRouter, HTTPException, Depends, Query, status, File, UploadFile  # noqa: E402
from fastapi.responses import JSONResponse  # noqa: E402
from starlette.middleware.cors import CORSMiddleware  # noqa: E402
from motor.motor_asyncio import AsyncIOMotorClient  # noqa: E402
from pymongo import ASCENDING, DESCENDING, TEXT  # noqa: E402
from pymongo.errors import DuplicateKeyError  # noqa: E402

from models import (  # noqa: E402
    Article,
    ArticleCreate,
    ArticleUpdate,
    ArticleList,
    NewsletterSubscribe,
    NewsletterSubscriber,
    ContactCreate,
    ContactMessage,
    LoginRequest,
    TokenResponse,
    MessageResponse,
    ALLOWED_CATEGORIES,
    now_iso,
)
from auth import (  # noqa: E402
    verify_admin_credentials,
    create_access_token,
    require_admin,
    JWT_EXPIRES_HOURS,
)

# ----------------------- DB SETUP -----------------------
mongo_url = os.environ["MONGO_URL"]
db_name = os.environ["DB_NAME"]
client = AsyncIOMotorClient(mongo_url)
db = client[db_name]

articles_col = db.articles
newsletter_col = db.newsletter_subscribers
contacts_col = db.contact_messages

# ----------------------- APP -----------------------
app = FastAPI(title="NewsCop API", version="1.0.0")
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
logger = logging.getLogger("newscop")


# ----------------------- HELPERS -----------------------
SLUG_RE = re.compile(r"[^a-z0-9]+")


def slugify(text: str) -> str:
    s = SLUG_RE.sub("-", text.lower()).strip("-")
    return s[:120] or "article"


def serialize_article(doc: dict) -> dict:
    """Strip Mongo _id and return clean dict matching Article."""
    if not doc:
        return doc
    doc.pop("_id", None)
    # safety: ensure required fields are strings
    return doc


async def ensure_unique_slug(base: str, exclude_id: Optional[str] = None) -> str:
    """Generate a slug that doesn't collide with an existing article."""
    slug = base
    suffix = 2
    while True:
        query = {"slug": slug}
        if exclude_id:
            query["id"] = {"$ne": exclude_id}
        existing = await articles_col.find_one(query, {"_id": 0, "id": 1})
        if not existing:
            return slug
        slug = f"{base}-{suffix}"
        suffix += 1


async def fetch_articles_sorted(match: dict, page: int, limit: int):
    """Return (items, total, pages) sorted by priority (1,2,3...) then date.

    Articles with priority == 0 are treated as having no priority and appear
    after prioritized ones, ordered by created_at desc.
    """
    total = await articles_col.count_documents(match)
    pipeline = [
        {"$match": match},
        {"$addFields": {
            "_sort_priority": {
                "$cond": [{"$gt": [{"$ifNull": ["$priority", 0]}, 0]}, "$priority", 1_000_000]
            }
        }},
        {"$sort": {"_sort_priority": 1, "created_at": -1}},
        {"$skip": (page - 1) * limit},
        {"$limit": limit},
        {"$project": {"_id": 0, "_sort_priority": 0}},
    ]
    docs = await articles_col.aggregate(pipeline).to_list(limit)
    items = [Article(**serialize_article(d)) for d in docs]
    pages = max(1, math.ceil(total / limit)) if total else 1
    return items, total, pages


# ----------------------- STARTUP: INDEXES + SEED -----------------------
@app.on_event("startup")
async def startup_event() -> None:
    # Indexes
    try:
        await articles_col.create_index([("slug", ASCENDING)], unique=True, name="ux_slug")
        await articles_col.create_index([("category", ASCENDING), ("created_at", DESCENDING)], name="ix_cat_created")
        await articles_col.create_index([("category", ASCENDING), ("priority", ASCENDING), ("created_at", DESCENDING)], name="ix_cat_priority_created")
        await articles_col.create_index([("views", DESCENDING)], name="ix_views")
        await articles_col.create_index([("featured", DESCENDING), ("created_at", DESCENDING)], name="ix_featured_created")
        await articles_col.create_index([("trending", DESCENDING), ("created_at", DESCENDING)], name="ix_trending_created")
        await articles_col.create_index(
            [("title", TEXT), ("excerpt", TEXT), ("content", TEXT), ("tags", TEXT)],
            name="ix_text_search",
            default_language="english",
            weights={"title": 10, "excerpt": 4, "tags": 3, "content": 1},
        )
        await newsletter_col.create_index([("email", ASCENDING)], unique=True, name="ux_email")
        logger.info("Indexes ensured.")
    except Exception as e:  # noqa: BLE001
        logger.warning(f"Index creation issue: {e}")

    # Seed
    try:
        count = await articles_col.count_documents({})
        if count == 0:
            from seed_data import SAMPLE_ARTICLES

            to_insert = []
            for raw in SAMPLE_ARTICLES:
                art = Article(**raw)
                doc = art.model_dump()
                to_insert.append(doc)
            if to_insert:
                await articles_col.insert_many(to_insert)
                logger.info(f"Seeded {len(to_insert)} articles.")
        else:
            logger.info(f"Articles already present ({count}); skipping seed.")
    except Exception as e:  # noqa: BLE001
        logger.error(f"Seed error: {e}")


@app.on_event("shutdown")
async def shutdown_db_client() -> None:
    client.close()


# ----------------------- PUBLIC: HEALTH -----------------------
@api_router.get("/")
async def root():
    return {"app": "NewsCop", "status": "ok"}


@api_router.get("/health")
async def health():
    return {"status": "healthy", "timestamp": now_iso()}


@api_router.get("/categories")
async def list_categories():
    return {
        "categories": [
            {"slug": "trending", "label": "Trending"},
            {"slug": "ai-news", "label": "AI News"},
            {"slug": "ai-tools", "label": "AI Tools"},
        ]
    }


# ----------------------- PUBLIC: ARTICLES -----------------------
@api_router.get("/articles", response_model=ArticleList)
async def list_articles(
    category: Optional[str] = Query(None),
    trending: Optional[bool] = Query(None),
    featured: Optional[bool] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(12, ge=1, le=60),
):
    q: dict = {"published": True}
    if category:
        if category not in ALLOWED_CATEGORIES:
            raise HTTPException(status_code=400, detail="invalid category")
        q["category"] = category
    if trending is not None:
        q["trending"] = trending
    if featured is not None:
        q["featured"] = featured

    total = await articles_col.count_documents(q)
    items, total, pages = await fetch_articles_sorted(q, page, limit)
    return ArticleList(items=items, total=total, page=page, limit=limit, pages=pages)


@api_router.get("/featured")
async def get_featured():
    """Hero featured article (single)."""
    doc = await articles_col.find_one(
        {"published": True, "featured": True}, {"_id": 0}, sort=[("created_at", DESCENDING)]
    )
    if not doc:
        # fallback: latest published article
        doc = await articles_col.find_one({"published": True}, {"_id": 0}, sort=[("created_at", DESCENDING)])
    if not doc:
        raise HTTPException(status_code=404, detail="no articles available")
    return Article(**serialize_article(doc))


@api_router.get("/articles/{slug}", response_model=Article)
async def get_article(slug: str):
    # Increment view count atomically while fetching the article.
    doc = await articles_col.find_one_and_update(
        {"slug": slug, "published": True},
        {"$inc": {"views": 1}},
        return_document=True,
        projection={"_id": 0},
    )
    if not doc:
        raise HTTPException(status_code=404, detail="article not found")
    # Ensure views field present for existing docs that may not have it
    if "views" not in doc:
        doc["views"] = 1
    return Article(**serialize_article(doc))


@api_router.get("/articles/{slug}/related", response_model=list[Article])
async def related_articles(slug: str, limit: int = Query(3, ge=1, le=10)):
    current = await articles_col.find_one({"slug": slug}, {"_id": 0, "category": 1, "tags": 1, "id": 1})
    if not current:
        return []
    cursor = articles_col.find(
        {
            "id": {"$ne": current["id"]},
            "category": current["category"],
            "published": True,
        },
        {"_id": 0},
    ).sort("created_at", DESCENDING).limit(limit)
    docs = await cursor.to_list(limit)
    return [Article(**serialize_article(d)) for d in docs]


@api_router.get("/search")
async def search_articles(
    q: str = Query(..., min_length=1),
    category: Optional[str] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(12, ge=1, le=60),
):
    if not q.strip():
        return {"items": [], "total": 0, "page": page, "limit": limit, "pages": 1, "query": q}
    mongo_q = {"published": True, "$text": {"$search": q}}
    if category:
        if category not in ALLOWED_CATEGORIES:
            raise HTTPException(status_code=400, detail="invalid category")
        mongo_q["category"] = category
    projection = {"_id": 0, "score": {"$meta": "textScore"}}
    total = await articles_col.count_documents(mongo_q)
    cursor = (
        articles_col.find(mongo_q, projection)
        .sort([("score", {"$meta": "textScore"})])
        .skip((page - 1) * limit)
        .limit(limit)
    )
    docs = await cursor.to_list(limit)
    for d in docs:
        d.pop("score", None)
    items = [Article(**serialize_article(d)) for d in docs]
    pages = max(1, math.ceil(total / limit))
    return {"items": [i.model_dump() for i in items], "total": total, "page": page, "limit": limit, "pages": pages, "query": q, "category": category}


# ----------------------- PUBLIC: NEWSLETTER + CONTACT -----------------------
@api_router.post("/newsletter/subscribe", response_model=MessageResponse)
async def newsletter_subscribe(body: NewsletterSubscribe):
    email = body.email.lower().strip()
    try:
        sub = NewsletterSubscriber(email=email)
        await newsletter_col.insert_one(sub.model_dump())
    except DuplicateKeyError:
        return MessageResponse(success=True, message="You're already subscribed. Thank you!")
    except Exception as e:  # noqa: BLE001
        logger.error(f"Newsletter error: {e}")
        raise HTTPException(status_code=500, detail="Could not subscribe right now")
    return MessageResponse(success=True, message="Subscribed. Welcome to NewsCop!")


@api_router.post("/contact", response_model=MessageResponse)
async def contact(body: ContactCreate):
    msg = ContactMessage(name=body.name.strip(), email=body.email.lower().strip(), message=body.message.strip())
    await contacts_col.insert_one(msg.model_dump())
    return MessageResponse(success=True, message="Thanks for reaching out. We'll get back to you soon.")


# ----------------------- ADMIN: AUTH -----------------------
@api_router.post("/admin/login", response_model=TokenResponse)
async def admin_login(body: LoginRequest):
    if not verify_admin_credentials(body.username, body.password):
        raise HTTPException(status_code=401, detail="Invalid username or password")
    token, expires_in = create_access_token(body.username)
    return TokenResponse(access_token=token, token_type="bearer", expires_in=expires_in)


@api_router.get("/admin/me")
async def admin_me(payload: dict = Depends(require_admin)):
    return {"username": payload.get("sub"), "role": payload.get("role")}


# ----------------------- ADMIN: ARTICLES CRUD -----------------------
@api_router.get("/admin/articles", response_model=ArticleList)
async def admin_list_articles(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    category: Optional[str] = Query(None),
    _: dict = Depends(require_admin),
):
    q: dict = {}
    if category:
        if category not in ALLOWED_CATEGORIES:
            raise HTTPException(status_code=400, detail="invalid category")
        q["category"] = category
    total = await articles_col.count_documents(q)
    items, total, pages = await fetch_articles_sorted(q, page, limit)
    return ArticleList(items=items, total=total, page=page, limit=limit, pages=pages)


# ----------------------- ADMIN: UPLOAD (image -> base64 data URL) -----------------------
ALLOWED_IMAGE_TYPES = {"image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"}
MAX_IMAGE_BYTES = 2 * 1024 * 1024  # 2 MB


@api_router.post("/admin/upload")
async def admin_upload_image(
    file: UploadFile = File(...),
    _: dict = Depends(require_admin),
):
    content_type = (file.content_type or "").lower()
    if content_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(status_code=400, detail="Only JPG, PNG, WEBP, or GIF images are allowed")
    raw = await file.read()
    if len(raw) > MAX_IMAGE_BYTES:
        raise HTTPException(status_code=400, detail="Image too large. Max 2 MB.")
    if len(raw) == 0:
        raise HTTPException(status_code=400, detail="Empty file")
    b64 = base64.b64encode(raw).decode("ascii")
    data_url = f"data:{content_type};base64,{b64}"
    return {"image_url": data_url, "size": len(raw), "content_type": content_type}


# ----------------------- ADMIN: ANALYTICS -----------------------
@api_router.get("/admin/analytics")
async def admin_analytics(_: dict = Depends(require_admin)):
    # Total views across all articles
    pipeline_total = [
        {"$group": {"_id": None, "total_views": {"$sum": {"$ifNull": ["$views", 0]}}, "total_articles": {"$sum": 1}}}
    ]
    agg = await articles_col.aggregate(pipeline_total).to_list(1)
    total_views = int(agg[0]["total_views"]) if agg else 0
    total_articles = int(agg[0]["total_articles"]) if agg else 0

    # Top 10 most viewed articles
    top_cursor = articles_col.find(
        {},
        {"_id": 0, "id": 1, "title": 1, "slug": 1, "category": 1, "views": 1, "image_url": 1, "created_at": 1},
    ).sort("views", DESCENDING).limit(10)
    top_articles = await top_cursor.to_list(10)
    for d in top_articles:
        d["views"] = int(d.get("views") or 0)

    # Per-category counts
    cat_pipeline = [
        {"$group": {"_id": "$category", "count": {"$sum": 1}, "views": {"$sum": {"$ifNull": ["$views", 0]}}}}
    ]
    cat_agg = await articles_col.aggregate(cat_pipeline).to_list(20)
    by_category = {x["_id"]: {"count": int(x["count"]), "views": int(x["views"])} for x in cat_agg}

    # Counts for subscribers + messages
    subs = await newsletter_col.count_documents({})
    msgs = await contacts_col.count_documents({})

    return {
        "total_views": total_views,
        "total_articles": total_articles,
        "newsletter_subscribers": subs,
        "contact_messages": msgs,
        "by_category": by_category,
        "top_articles": top_articles,
    }


@api_router.post("/admin/articles", response_model=Article)
async def admin_create_article(body: ArticleCreate, _: dict = Depends(require_admin)):
    slug_base = slugify(body.title)
    slug = await ensure_unique_slug(slug_base)
    art = Article(**body.model_dump(), slug=slug)
    doc = art.model_dump()
    await articles_col.insert_one(doc)
    return art


@api_router.put("/admin/articles/{article_id}", response_model=Article)
async def admin_update_article(article_id: str, body: ArticleUpdate, _: dict = Depends(require_admin)):
    existing = await articles_col.find_one({"id": article_id}, {"_id": 0})
    if not existing:
        raise HTTPException(status_code=404, detail="article not found")

    update_fields = {k: v for k, v in body.model_dump(exclude_unset=True).items() if v is not None}
    if "title" in update_fields and update_fields["title"]:
        new_slug_base = slugify(update_fields["title"])
        if new_slug_base != existing["slug"].rsplit("-", 1)[0] and new_slug_base != existing["slug"]:
            update_fields["slug"] = await ensure_unique_slug(new_slug_base, exclude_id=article_id)
    update_fields["updated_at"] = now_iso()

    await articles_col.update_one({"id": article_id}, {"$set": update_fields})
    updated = await articles_col.find_one({"id": article_id}, {"_id": 0})
    return Article(**serialize_article(updated))


@api_router.delete("/admin/articles/{article_id}", response_model=MessageResponse)
async def admin_delete_article(article_id: str, _: dict = Depends(require_admin)):
    res = await articles_col.delete_one({"id": article_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="article not found")
    return MessageResponse(success=True, message="Article deleted")


# ----------------------- ADMIN: NEWSLETTER + CONTACTS -----------------------
@api_router.get("/admin/newsletter")
async def admin_newsletter(_: dict = Depends(require_admin)):
    cursor = newsletter_col.find({}, {"_id": 0}).sort("created_at", DESCENDING).limit(500)
    return await cursor.to_list(500)


@api_router.get("/admin/contacts")
async def admin_contacts(_: dict = Depends(require_admin)):
    cursor = contacts_col.find({}, {"_id": 0}).sort("created_at", DESCENDING).limit(500)
    return await cursor.to_list(500)


# ----------------------- WIRE-UP -----------------------
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)
