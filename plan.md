# plan.md — NewsCop (FastAPI + React + MongoDB + Tailwind/shadcn)

## 1) Objectives
- Deliver a modern, lightweight, mobile-first news site **NewsCop** with 3 categories only: Trending/Economy, AI News, AI Tools.
- Core must-work flow: **Article CRUD + category browsing + full-text search**.
- Admin-only management via simple **JWT login** (hidden admin route).
- SEO-friendly pages, fast loading, clean typography, card UI, sticky header, dark mode, blue/white/dark-gray palette.
- Store newsletter subscribers + contact messages in MongoDB.

## 2) Implementation Steps

### Phase 1 — Core Build (no auth yet)
**User stories**
1. As a visitor, I can land on Home and see featured + latest cards by section.
2. As a visitor, I can open an article page with clean, readable content.
3. As a visitor, I can browse a category page with pagination.
4. As a visitor, I can search across titles + content and see results.
5. As a visitor, I can toggle dark mode and it persists.

**Backend (FastAPI)**
- Define models/schemas: Article (title, slug, category, content, excerpt, tags, featured, createdAt, updatedAt, unsplashImageUrl, status), NewsletterSubscriber, ContactMessage.
- Mongo setup + indexes:
  - Unique index on `slug`.
  - Text index on `title`, `content`, `excerpt`, `tags` for full-text search.
- Public API endpoints:
  - `GET /api/articles?category=&page=&limit=&sort=`
  - `GET /api/articles/{slug}`
  - `GET /api/featured` (single hero)
  - `GET /api/search?q=&page=&limit=` (Mongo text search)
  - `POST /api/newsletter/subscribe`
  - `POST /api/contact`
- Seed script: generate ~20 sample articles across the 3 categories; fetch Unsplash image URLs (simple query per category) or use deterministic placeholders.

**Frontend (React + Tailwind + shadcn)**
- App shell:
  - Sticky header: logo (NewsCop), search input, decorative language selector, dark mode toggle.
  - Nav: Trending, AI News, AI Tools.
- Pages:
  - Home: hero featured article + 3 sections (cards) + newsletter CTA + footer.
  - Category: list cards + pagination.
  - Article: title/meta, hero image, typography-first body.
  - Search: results list + empty state.
  - About/Privacy (static), Contact (form).
- UI/UX:
  - Card-based components, skeleton loaders, empty states, error toasts.
  - Dark mode via class strategy + localStorage persistence.
  - SEO: per-page titles/meta, canonical URLs, semantic headings, slug-based routing.

**Checkpoint: Phase 1 testing (manual + minimal automated)**
- Validate: seed -> list -> open -> search -> subscribe -> contact.
- Confirm performance basics: no blocking requests, minimal bundle, image lazy-loading.

---

### Phase 2 — Admin (JWT) + Article Management
**User stories**
1. As an admin, I can log in and receive a JWT session.
2. As an admin, I can create an article with slug auto-generation.
3. As an admin, I can edit/update article content and publish/unpublish.
4. As an admin, I can delete an article with confirmation.
5. As an admin, I can mark an article as featured.

**Backend**
- Auth:
  - `POST /api/admin/login` (credentials from env; returns JWT)
  - Dependency to protect admin routes.
- Admin CRUD:
  - `POST /api/admin/articles`
  - `PUT /api/admin/articles/{id}`
  - `DELETE /api/admin/articles/{id}`
  - `GET /api/admin/articles` (includes drafts)
- Admin read-only:
  - `GET /api/admin/newsletter`
  - `GET /api/admin/contacts`
- Validation rules:
  - Slug unique; enforce allowed categories; sanitize/validate content length.

**Frontend**
- Hidden route `/admin`:
  - Login screen.
  - Admin dashboard: article table + filters + status.
  - Article editor (MVP): title, excerpt, category, tags, featured, image query/URL, content (markdown/plain).
  - Lists for newsletter subscribers + contact messages.
- Session handling: store JWT in memory + refresh on reload via localStorage (MVP), include auth header.

**Checkpoint: Phase 2 end-to-end test**
- Admin login -> create article -> appears on public pages -> search works -> edit -> delete.

---

### Phase 3 — Polish, SEO, Reliability
**User stories**
1. As a visitor, pages load quickly and images don’t cause layout shift.
2. As a visitor, I can share an article URL with consistent preview metadata.
3. As a visitor, I see clear 404/empty states without broken UI.
4. As a visitor, category/search pagination works predictably.
5. As an admin, I can trust that invalid inputs show clear errors.

**Hardening**
- Add server-side rate limiting (lightweight) for newsletter/contact.
- Add sitemap generation endpoint + robots.txt.
- Add OpenGraph/Twitter meta for article pages.
- Improve search ranking: weights (title > excerpt > content), highlight snippets (MVP).
- Add basic tests:
  - API tests for search + CRUD.
  - Frontend smoke tests for routing.

**Checkpoint: final regression test**
- Full public flow + full admin flow + dark mode persistence + SEO checks.

---

### Phase 4 — Optional Enhancements (post-v1)
**User stories**
1. As a visitor, I can sort by newest/oldest/most relevant.
2. As a visitor, I can filter by tags.
3. As an admin, I can bulk-unfeature/feature articles.
4. As an admin, I can preview article before publishing.
5. As a visitor, I can see “related articles” on article pages.

- Related articles by shared tags/category.
- Markdown rendering + syntax highlighting for tutorials.
- Better image handling (blur placeholders), editorial fields (author, reading time).

## 3) Next Actions
1. Initialize repo structure: `backend/` (FastAPI) and `frontend/` (React).
2. Implement Mongo connection + core schemas + indexes + seed script.
3. Build public API + wire frontend pages (Home/Category/Article/Search/About/Contact/Privacy).
4. Run Phase 1 checkpoint testing; fix until stable.
5. Implement admin auth + admin UI + protected endpoints.
6. Run Phase 2 checkpoint testing; fix until stable.

## 4) Success Criteria
- Public site:
  - Home shows hero + 3 category sections with real data.
  - Category browsing + pagination works.
  - Article page renders reliably with Unsplash image.
  - Full-text search returns relevant results.
  - Dark mode persists across reloads.
  - Newsletter + contact submissions stored in MongoDB.
- Admin:
  - JWT login works; all admin routes protected.
  - Admin can create/edit/delete/feature articles; changes reflected publicly.
- Quality:
  - Mobile-first responsive UI; no major layout issues.
  - Basic SEO (titles/meta, sitemap/robots) in place.
  - No broken flows in end-to-end regression.