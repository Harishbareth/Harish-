# plan.md — NewsCop (FastAPI + React + MongoDB + Tailwind/shadcn)

## 1) Objectives
- Deliver a modern, lightweight, mobile-first news site **NewsCop** with exactly **3 categories**:
  1) **Trending News & Economy** (`trending`)
  2) **AI News & AI Industry Updates** (`ai-news`)
  3) **AI Tools, Prompts & Tutorials** (`ai-tools`)
- Core must-work flow: **Article CRUD + category browsing + full-text search**.
- Admin-only management via simple **JWT login** (hidden admin routes).
- Professional minimal UI: card-based layout, sticky header, clean typography, **dark mode** with persistence, blue/white/dark-gray palette.
- Store newsletter subscribers + contact messages in MongoDB.
- MVP is **complete**: Public site + Admin + Seed data + Comprehensive E2E testing passed.

## 2) Implementation Steps

### Phase 1 — Core Build (Public Site)
**User stories**
1. As a visitor, I can land on Home and see featured + latest cards by section.
2. As a visitor, I can open an article page with clean, readable content.
3. As a visitor, I can browse a category page with pagination.
4. As a visitor, I can search across titles + content and see results.
5. As a visitor, I can toggle dark mode and it persists.
6. As a visitor, I can subscribe to the newsletter and submit a contact form.

**Backend (FastAPI)**
- Models/schemas implemented:
  - `Article` (id, title, slug, excerpt, content, category, tags, image_url, author, reading_time, featured, trending, published, created_at, updated_at)
  - `NewsletterSubscriber`
  - `ContactMessage`
- Mongo setup + indexes implemented:
  - Unique index on `slug`
  - Text index for search over `title`, `excerpt`, `content`, `tags` (weighted title > excerpt > tags > content)
  - Category/featured/trending helper indexes
  - Unique index on newsletter `email`
- Public API endpoints implemented:
  - `GET /api/featured` (single hero)
  - `GET /api/articles?category=&featured=&trending=&page=&limit=`
  - `GET /api/articles/{slug}`
  - `GET /api/articles/{slug}/related`
  - `GET /api/search?q=&page=&limit=` (Mongo text search)
  - `POST /api/newsletter/subscribe`
  - `POST /api/contact`
  - `GET /api/categories`
- Seed logic implemented on backend startup:
  - Seeds **15** high-quality sample articles across the 3 categories
  - Uses curated **Unsplash image URLs**

**Frontend (React + Tailwind + shadcn)**
- App shell implemented:
  - Sticky header with: **Logo**, **search**, decorative **language selector**, **dark mode toggle**
  - Primary navigation to the 3 categories
  - Footer with About / Contact / Privacy and social placeholders
- Pages implemented:
  - Home: featured hero + 3 section blocks + newsletter CTA
  - Category: card grid + pagination
  - Article: breadcrumb + hero image + typography-first content + tags + related stories
  - Search: results grid + empty state
  - About (static)
  - Contact (form + validation)
  - Privacy Policy (static)
  - 404 Not Found
- UI/UX implemented:
  - Card-based components, skeleton loaders, empty states, toast notifications
  - Dark mode via `html.dark` class + persistence in `localStorage` (`nc-theme`) with inline theme bootstrap to prevent flash
  - SEO: per-page title + description via lightweight `Seo` component
  - Images lazy-loaded on cards
- Test IDs:
  - Added/normalized `data-testid` attributes for automation across header/search/theme/newsletter/contact/article cards/admin flows

**Checkpoint: Phase 1 testing**
- ✅ Verified manually and via automation:
  - seed → list → open → search → newsletter subscribe → contact submission
  - responsive layout + dark mode persistence

---

### Phase 2 — Admin (JWT) + Article Management
**User stories**
1. As an admin, I can log in and receive a JWT session.
2. As an admin, I can create an article with slug auto-generation.
3. As an admin, I can edit/update article content and publish/unpublish.
4. As an admin, I can delete an article with confirmation.
5. As an admin, I can mark an article as featured/trending.
6. As an admin, I can view newsletter subscribers and contact messages.

**Backend**
- Auth implemented:
  - `POST /api/admin/login` (credentials from env; returns JWT)
  - `GET /api/admin/me` (token validation)
  - Dependency protects all `/api/admin/*` routes
- Admin CRUD implemented:
  - `GET /api/admin/articles` (includes drafts)
  - `POST /api/admin/articles`
  - `PUT /api/admin/articles/{id}`
  - `DELETE /api/admin/articles/{id}`
- Admin read-only implemented:
  - `GET /api/admin/newsletter`
  - `GET /api/admin/contacts`
- Validation rules implemented:
  - Allowed categories enforced (`trending`, `ai-news`, `ai-tools`)
  - Unique slug enforced with automatic disambiguation

**Frontend**
- Admin routes implemented:
  - `/admin/login` login screen
  - `/admin` protected admin layout + Articles table
  - `/admin/newsletter` list subscribers
  - `/admin/contacts` list contact messages
- Admin UX implemented:
  - Article editor dialog: title, excerpt, content, category, tags, image url, author, reading time, featured/trending/published toggles
  - Delete confirmation dialog
  - Token stored in `localStorage` (`nc-admin-token`)
  - Logout clears token and redirects

**Checkpoint: Phase 2 end-to-end test**
- ✅ Admin login → create → appears publicly → search → edit → delete
- ✅ Admin newsletter/contacts views verified

---

### Phase 3 — Polish, SEO, Reliability (Next)
**User stories**
1. As a visitor, pages load quickly and images don’t cause layout shift.
2. As a visitor, I can share an article URL with consistent preview metadata.
3. As a visitor, I see clear 404/empty states without broken UI.
4. As a visitor, category/search pagination works predictably.
5. As an admin, I can trust that invalid inputs show clear errors.

**Hardening / Enhancements (recommended next steps)**
- SEO upgrades:
  - Add `robots.txt` and `sitemap.xml` generation (or static build-time generation)
  - Add OpenGraph/Twitter meta per article (server-rendered or dynamic injection strategy)
- Reliability & security:
  - Add lightweight rate limiting for newsletter/contact endpoints
  - Tighten CORS origins for production and rotate JWT secret
- Search enhancements:
  - Optional snippet highlighting in search results
- Editorial UX:
  - Optional markdown rendering + syntax highlighting for AI tutorials

**Checkpoint: Phase 3 regression**
- Run full public flow + full admin flow + dark mode persistence + SEO checks.

---

### Phase 4 — Optional Enhancements (post-v1)
**User stories**
1. As a visitor, I can sort by newest/oldest/most relevant.
2. As a visitor, I can filter by tags.
3. As an admin, I can bulk-manage featured/trending flags.
4. As an admin, I can preview an article before publishing.
5. As a visitor, I can see richer related-article recommendations.

**Possible additions**
- Tag pages and tag filtering
- Sorting options on category/search
- Better image handling (blur placeholders)
- Expanded editorial fields and richer author pages

## 3) Next Actions
1. ✅ Deliver MVP (public + admin) as complete.
2. Add Phase 3 SEO hardening (robots/sitemap + OG tags).
3. Add rate limiting + production config tightening.
4. Optional: markdown rendering for AI tools/tutorial content.

## 4) Success Criteria
- Public site:
  - ✅ Home shows hero + 3 category sections with real data.
  - ✅ Category browsing + pagination works.
  - ✅ Article page renders reliably with Unsplash image, readable typography.
  - ✅ Full-text search returns relevant results + empty state.
  - ✅ Dark mode persists across reloads (`nc-theme`).
  - ✅ Newsletter + contact submissions stored in MongoDB.
- Admin:
  - ✅ JWT login works; all admin routes protected.
  - ✅ Admin can create/edit/delete/feature/trend/publish articles; changes reflected publicly.
  - ✅ Admin can view newsletter subscribers and contact messages.
- Quality:
  - ✅ Mobile-first responsive UI; sticky header.
  - ✅ No broken flows in end-to-end regression.
  - ⏭️ (Next) Add sitemap/robots + richer share metadata for articles.
