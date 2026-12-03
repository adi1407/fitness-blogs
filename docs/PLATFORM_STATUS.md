# fitlives platform status

Living snapshot of what is live vs still open. Prefer this over chat memory for “what’s left.”

## AdSense (updated 3 Dec 2026)

- **Status:** Rejected again for low-value content (Dec 2026). Technical ads/`ads.txt`/trust pages are fine; indexed mix is the issue.
- **Baseline audit:** `docs/seo/adsense-audit/2026-12-03/` — 220 sitemap URLs, 19 fail (&lt;400), 131 warn, 70 pass.
- **Shipping on `fix/adsense-content-quality`:**
  - Wordcount audit script (`frontend/scripts/wordcount-audit.mjs`, `npm run audit:wordcount`)
  - Temp `noindex` on `/authors` (+ profiles), `/reviews`, `/programs` listings; drop from sitemap
  - Foods `robots_index` (schema + public API + sitemap + page meta)
  - Deepened listing guides + all subcategory hub guides/FAQs
  - Food page uniqueness helpers + 50 seed enrichments (`2026-12-03-food-copy-enrichments`)
  - Publish 28 submitted long-form articles (`2026-12-03-publish-adsense-submitted-queue`)
- **Gate before re-apply:** `docs/seo/adsense-audit/2026-12-03/REAPPLY_CHECKLIST.md` — re-run audit **after** production deploy; request AdSense review **once**.

## Stack (locked)

- `frontend/` Next.js App Router — SEO surface
- `backend/` Express + PostgreSQL — shared API
- `cms/` React — editorial workflow

## Docs of record

`PRODUCT_VISION.md`, `INFORMATION_ARCHITECTURE.md`, `CONTENT_MODEL.md`, `SEO_PLAYBOOK.md`, `SEO_SCOREBOARD.md`, `BUILD_ROADMAP.md`
