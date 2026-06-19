from datetime import datetime, timezone
from typing import Optional, List
import uuid
from pydantic import BaseModel, Field, ConfigDict, EmailStr, field_validator


ALLOWED_CATEGORIES = {"trending", "ai-news", "ai-tools"}


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


class Article(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    slug: str
    excerpt: str
    content: str
    category: str  # one of ALLOWED_CATEGORIES
    tags: List[str] = Field(default_factory=list)
    image_url: str = ""
    author: str = "NewsCop Editorial"
    reading_time: int = 4  # minutes
    featured: bool = False
    trending: bool = False
    published: bool = True
    priority: int = 0  # 0 = no priority (default); 1 = top, 2 = second, 3 = third...
    views: int = 0
    created_at: str = Field(default_factory=now_iso)
    updated_at: str = Field(default_factory=now_iso)

    @field_validator("category")
    @classmethod
    def validate_category(cls, v: str) -> str:
        if v not in ALLOWED_CATEGORIES:
            raise ValueError(f"category must be one of {sorted(ALLOWED_CATEGORIES)}")
        return v


class ArticleCreate(BaseModel):
    title: str
    excerpt: str
    content: str
    category: str
    tags: List[str] = Field(default_factory=list)
    image_url: str = ""
    author: str = "NewsCop Editorial"
    reading_time: int = 4
    featured: bool = False
    trending: bool = False
    published: bool = True
    priority: int = 0

    @field_validator("category")
    @classmethod
    def validate_category(cls, v: str) -> str:
        if v not in ALLOWED_CATEGORIES:
            raise ValueError(f"category must be one of {sorted(ALLOWED_CATEGORIES)}")
        return v


class ArticleUpdate(BaseModel):
    title: Optional[str] = None
    excerpt: Optional[str] = None
    content: Optional[str] = None
    category: Optional[str] = None
    tags: Optional[List[str]] = None
    image_url: Optional[str] = None
    author: Optional[str] = None
    reading_time: Optional[int] = None
    featured: Optional[bool] = None
    trending: Optional[bool] = None
    published: Optional[bool] = None
    priority: Optional[int] = None

    @field_validator("category")
    @classmethod
    def validate_category(cls, v):
        if v is None:
            return v
        if v not in ALLOWED_CATEGORIES:
            raise ValueError(f"category must be one of {sorted(ALLOWED_CATEGORIES)}")
        return v


class ArticleList(BaseModel):
    items: List[Article]
    total: int
    page: int
    limit: int
    pages: int


class NewsletterSubscribe(BaseModel):
    email: EmailStr


class NewsletterSubscriber(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    created_at: str = Field(default_factory=now_iso)


class ContactCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    message: str = Field(min_length=4, max_length=4000)


class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    message: str
    created_at: str = Field(default_factory=now_iso)


class LoginRequest(BaseModel):
    username: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int  # seconds


class MessageResponse(BaseModel):
    success: bool
    message: str
