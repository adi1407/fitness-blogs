# fitlives SEO scoreboard

Monthly snapshot of organic search health. Add a new column each month; never overwrite past numbers.
Plan: 12-week SEO traffic plan (Oct–Dec 2026). Rules: `SEO_PLAYBOOK.md`, roadmap: `SEO_GROWTH_PLAN.md`.

## How to update (first week of each month, ~30 minutes)

1. **Search Console → Performance → Search results**, last 28 days, export (Queries, Pages, Devices).
2. **Search Console → Pages**: record indexed / not indexed, and export each "Why pages aren't indexed" reason.
3. **GA4 → Reports → Acquisition → Traffic acquisition**, last 28 days: users by channel.
4. **Search Console → Links → Top linking sites**: count referring domains.
5. Fill in the tables below, then run the monthly loop (bottom of this file).

## Headline numbers

| Metric | Baseline (4–8 Oct 2026) | Month 1 | Month 2 | Month 3 | 12-week target |
| --- | --- | --- | --- | --- | --- |
| Organic users (GA4, 28 days) | 7 | | | | 300+ |
| All users (GA4) | 54 | | | | — |
| Organic Social users (GA4) | 33 | | | | — |
| GSC clicks (28 days) | needs export | | | | — |
| GSC impressions (28 days) | needs export | | | | 5× baseline |
| Queries in top 10 | needs export | | | | 30+ |
| Queries in top 3 | needs export | | | | — |
| Pages indexed | needs export | | | | all sitemap URLs |
| Referring domains | 0 known | | | | 10+ |
| Published articles | 33 (41 live on 9 Oct; 16 more seeded and awaiting review) | | | | 57+ |
| Calculator users clicking a next step | not measured yet | | | | 25%+ |

## Indexing baseline (GSC Pages report, data from 4 Oct 2026)

| Reason (not indexed) | Pages | Diagnosis | Action |
| --- | --- | --- | --- |
| Crawled – currently not indexed | 34 | Mostly food pages (`/foods/roti`, `/foods/moong-dal`…) and calculators (`/calorie-calculator`, `/protein-calculator`, `/bmr-calculator`…). Pages are new, have few internal links, and the site has no external links yet. Content itself is substantial (calculator pages ~2,200 words). | Internal links from articles, pillar and hubs; `/nutrition/calories` pillar; backlinks. Do **not** just resubmit. |
| Discovered – currently not indexed | 19 | Exercise pages and 4 articles Google has not crawled yet (crawl budget of a new site). | Internal links; link exercises from new muscle-building articles. |
| Excluded by `noindex` | 18 | `/login?next=…` URLs found through the header "Sign in" link, plus `/authors` and the search-box template URL. Correctly noindexed. | Sign-in links now `rel="nofollow"`; `/login` already blocked in robots.txt. |
| Page with redirect | 21 | `www.` and `http://` variants and old number-less article URLs. Expected. | None — redirects are correct. |
| Duplicate without user-selected canonical | 7 | Numbered article URLs. The live pages now all have a self-canonical. | Search Console → "Validate fix". |
| Duplicate, Google chose different canonical | 1 | `is-rice-good-for-weight-loss` treated as a duplicate of `rice-vs-roti-for-weight-loss` — both short and covering the same advice. | Rewrite the rice article around a distinct intent (rice types, portions by goal, cooking). |

## Indexing snapshot (GSC Pages export, 10 Nov 2026)

Raw exports: `docs/seo/gsc-exports/2026-11-10/`.

| Reason (not indexed) | Pages | Notes |
| --- | --- | --- |
| Page with redirect | 32 | Up from 21 — still expected (`www` / `http` / old article URLs). |
| Discovered – currently not indexed | 23 | Up from 19 — keep internal links on exercises/new articles. |
| Excluded by `noindex` | 18 | Unchanged — intentional utility/auth URLs. |
| Blocked by robots.txt | 4 | Expected for `/login`, `/account`, `/auth/`, `/preview/`. |
| Duplicate, Google chose different canonical | 1 | Same as baseline — rice article intent rewrite. |

## Indexing snapshot (GSC Coverage export, 23 Nov 2026)

Raw exports: `docs/seo/gsc-exports/2026-11-23/` (summary CSVs only — no URL drilldowns). Chart: ~194 indexed / ~102 not indexed (mid-Nov).

| Reason (not indexed) | Pages | Diagnosis | Action (shipped 23 Nov) |
| --- | --- | --- | --- |
| Page with redirect | 38 | Expected: `www`/`http`, `/tools/*-calculator` → root calculators, `/blog/{pillar}` → pillar hubs, `/learn` → `/blog`, slug-only articles → numbered. Sitemap itself is clean (220/220 HEAD 200). | Keep redirects; do not link redirect sources. Added legacy `/calculators` `/guides` `/articles` → live hubs. |
| Excluded by `noindex` | 19 | Utility pages (`/search`, `/start`, `/embed/`, `/login`…) plus 5 air-fryer recipes held back for photos. | Air-fryer batch opened to index (`robots_index=true`); utility noindex stays. |
| Blocked by robots.txt | 13 | Intentional: `/account` `/login` `/auth/` `/api/` `/preview/` `/search` `/unsubscribe` `/embed/` `/start`. | Keep — do not “validate fix” on intentional blocks. |
| Not found (404) | 3 | Likely brief-publish then unpublish article URLs + guessed paths like `/calculators`. Internal crawl of hubs found 0 linked 404s. | Unpublished article paths now 308 → subcategory hub; legacy calculator/guide aliases redirect. |
| Discovered – currently not indexed | 29 | Crawl-budget / thin inbound links on newer foods/exercises. | Footer now links `/training`, protein ranking; keep publishing + internal links. |

## Performance baseline (needs your export)

The Queries/Pages export was not in Downloads. Export **Performance → last 3 months → Queries and Pages** to fill:

- **Striking distance** (position 8–30, sorted by impressions): improve these first.
- **Low CTR** (impressions ≥ 50, CTR below 2%): rewrite title and description.
- **No matching page** (queries where the ranking URL doesn't answer the query): brief a new article.

Until that export exists, titles were tuned for the pages with the highest commercial intent (calculators and the most-linked articles) — see the change log.

## Change log

| Date | Change | Pages | Expected effect | Check on |
| --- | --- | --- | --- | --- |
| 25 Nov 2026 | Cardio fat-loss cluster seeded `submitted` (3) + cross-link migration; pillar step links live strength-training article; keyword map §5.3b | cardio ×3 | Fills empty cardio subcategory after CMS publish | 23 Dec |
| 23 Nov 2026 | GSC Coverage CSVs archived; air-fryer `robots_index=true`; unpublished article URLs → subcategory 308; `/calculators`/`/guides`/`/articles` aliases; footer crawl links | air-fryer ×5, hubs | Clear noindex + 404 buckets; pull Discovered pages into the index | 21 Dec |
| 10 Nov 2026 | Filed GSC CSV exports under `docs/seo/gsc-exports/` (not `frontend/public/`); recorded Nov indexing snapshot | — | Keeps audit dumps out of the crawlable web root | — |
| 9 Oct 2026 | Sign-in links `rel="nofollow"` | site-wide header | Fewer `/login` URLs discovered | 6 Nov |
| 9 Oct 2026 | Baseline recorded | — | — | — |
| 9 Oct 2026 | Calculator titles matched to query wording ("how many calories per day", "how much protein per day", "litres per day", "calories burned", "at rest") | calorie, protein, water-intake, steps-to-calories, BMR calculators | Higher CTR once indexed | 6 Nov |
| 9 Oct 2026 | Article titles sharpened (example, steps, timeline, litres, research) via migration `2026-10-12-seo-meta-rewrites` | calorie-deficit how-to, walking, build-muscle timeline, water, protein timing | Higher CTR | 6 Nov |
| 9 Oct 2026 | 221 KB logo → 4 KB WebP on page; next/image on hub cards | site-wide | Faster LCP on mobile | 6 Nov (PageSpeed) |
| 9 Oct 2026 | Pillar-hub link in all 33 articles; extra sibling links where an article had fewer than 3 (migration `2026-10-12-pillar-links`) | all articles | Hubs gain internal links; more crawl paths | 20 Nov |
| 9 Oct 2026 | `is-rice-good-for-weight-loss` rewritten (185 → ~1,150 words): portions by goal, rice types, cooking, regional plates — distinct from rice vs roti | rice article | Google stops treating it as a duplicate of rice-vs-roti | 20 Nov |
| 9 Oct 2026 | New `/nutrition/calories` pillar; Calories + Protein guides linked from the site-wide footer | calories cluster | Ranking for "how many calories do I need"; more internal links to calculators and food pages | 20 Nov |
| 9 Oct 2026 | Muscle-building cluster: 6 articles (skinny gain, 3-day plan, sets per muscle, Indian bulking, PPL, days per week) + inbound links | muscle building | Rankings for beginner training queries | 20 Nov |
| 9 Oct 2026 | Calories cluster: 6 articles (calories per day, calorie deficit, 1,200 / 2,000 kcal plans, 10,000 steps, thali) + inbound links | calories | Fills the new pillar; long-tail diet-plan queries | 20 Nov |
| 9 Oct 2026 | Protein cluster: 9 articles (veg breakfast, beginners, kidneys, soya chunks, eggetarians, paneer vs tofu, dal vs chicken, oats vs poha, curd vs milk) + inbound links | protein | "X vs Y" and Indian protein queries | 20 Nov |
| 9 Oct 2026 | Weight-loss articles: steps a day, strength training for fat loss, vegetarian Indian diet + inbound links | weight loss | Rankings for core weight-loss queries | 20 Nov |
| 9 Oct 2026 | Article API unwraps links to unpublished articles at serve time | all articles | No internal links to 404s while drafts are in review | — |
| 9 Oct 2026 | Linkable asset `/foods/indian/protein-ranking` + infographic (`/foods/indian/protein-ranking/infographic.png`) with embed and citation code; linked from 5 protein articles | foods | Backlinks; image search; "protein in Indian foods" queries | 4 Dec |
| 9 Oct 2026 | Embeddable calculators `/embed/{calculator}` (noindex) with credit-link snippet on every calculator page; `frame-ancestors 'self'` everywhere else | calculators | Backlinks from gyms/bloggers; clickjacking protection | 4 Dec |
| 9 Oct 2026 | Refreshed `protein-before-or-after-workout` (177 → ~850 words) and `how-long-does-it-take-to-build-muscle` (185 → ~750 words) via migration `2026-10-14-article-rewrites` | 2 articles | Leave "Crawled – not indexed"; rank for timing/timeline queries | 20 Nov |

## AdSense review

**3 Dec 2026 — rejected again: low-value content.** Technical setup still fine. Live sitemap audit (`docs/seo/adsense-audit/2026-12-03/`): **220** URLs → **19 fail** (&lt;400), **131 warn** (400–799), **70 pass** (≥800). Thin indexed surface was listings (`/authors`, `/exercises`, `/reviews`), subcategory hubs (~75–400), and templated foods (~700 × ~50).

**Dec 2026 quality pass (in progress / shipping):** deepen hubs + foods; temp `noindex` on authors/reviews/programs listings; foods `robots_index` + sitemap; publish 28 submitted long-form articles via migration; re-audit gate before next AdSense click — see `docs/seo/adsense-audit/2026-12-03/REAPPLY_CHECKLIST.md`.

**11 Oct 2026 — "Needs attention: Low value content".** Technical setup was fine (`ads.txt` with `pub-1696625365436242`, adsbygoogle script in `<head>`, robots not blocking, trust pages present). The cause was the content mix: most sitemap URLs were 100–200-word database and hub pages.

| Date | Change | PR |
| --- | --- | --- |
| 13 Oct 2026 | 4 thin articles rewritten (paneer weight loss, water intake, 2 eggs, best protein foods: 832–1,055 words) | [#128](https://github.com/adi1407/fitness-blogs/pull/128) |
| 13 Oct 2026 | 50 exercise guides rebuilt (setup, steps, breathing, variations, sets/reps table, progression, safety, FAQ); unverifiable coaching claims removed | [#130](https://github.com/adi1407/fitness-blogs/pull/130), [#132](https://github.com/adi1407/fitness-blogs/pull/132), [#134](https://github.com/adi1407/fitness-blogs/pull/134), [#136](https://github.com/adi1407/fitness-blogs/pull/136) |
| 13 Oct 2026 | 7 muscle-group pages: anatomy, weekly volume, sample session, tips, FAQ | [#138](https://github.com/adi1407/fitness-blogs/pull/138) |
| 13 Oct 2026 | 8 recipes: gram ingredients, IFCT macro table (card macros corrected), tips, swaps, meal prep, FAQ; `/recipes` hub guide | [#140](https://github.com/adi1407/fitness-blogs/pull/140) |
| 17 Nov 2026 | Air-fryer batch 1 (5): paneer tikka, grilled chicken breast, tandoori chicken, soya chaap tikka, masala fish tikka; hub cluster + CMS photo-gap ops | [#243](https://github.com/adi1407/fitness-blogs/pull/243)–[#247](https://github.com/adi1407/fitness-blogs/pull/247) |
| 20 Nov 2026 | Creatine cluster bodies + links seeded; 16 older seeds + 4 creatine auto-publish then reverted to `submitted` for manual CMS publish | [#250](https://github.com/adi1407/fitness-blogs/pull/250)–[#256](https://github.com/adi1407/fitness-blogs/pull/256) |
| 23 Nov 2026 | Whey cluster seeded `submitted` only (dose, concentrate vs isolate, timing, vegetarians) + cluster link markers — **no auto-publish** | [#257](https://github.com/adi1407/fitness-blogs/pull/257)–[#261](https://github.com/adi1407/fitness-blogs/pull/261) |
| 13 Oct 2026 | 4 programs with workout tables and 12-week progression; 3 criteria-based buying guides (no testing claims); both hubs | [#142](https://github.com/adi1407/fitness-blogs/pull/142) |
| 13 Oct 2026 | Essentials guide on 17 indexed blog subcategory hubs; `/training` and `/about` expanded | [#144](https://github.com/adi1407/fitness-blogs/pull/144) |
| 13 Oct 2026 | Editorial policy rewritten; `/exercises`, `/foods`, `/authors` guides; 2 FAQs per subcategory hub; SEO jargon ("thin blog", "doorway pages") removed from visible copy | [#146](https://github.com/adi1407/fitness-blogs/pull/146) |
| 3 Dec 2026 | Site-wide AdSense pass: wordcount audit script; temp noindex thin nav; foods `robots_index`; listing + subcategory deepen; 50 food enrichments; publish 28 submitted articles | branch `fix/adsense-content-quality` |

**Live audit, 3 Dec 2026** (words in `<main>`, 220 sitemap URLs) — baseline before deploy:

| Status | Count |
| --- | ---: |
| fail (&lt;400, indexable) | 19 |
| warn (400–799) | 131 |
| pass (≥800) | 70 |

Raw: `docs/seo/adsense-audit/2026-12-03/wordcount.csv`. Post-deploy re-audit required before AdSense re-request.

**Live audit, 13 Oct 2026** (words inside `<main>`, 209 sitemap URLs):

| Section | Pages | Before (min–max) | After (min / median) |
| --- | --- | --- | --- |
| Exercises (incl. group hubs) | 58 | ~70–160 | 350 / 599 |
| Recipes | 9 | 155–213 | 433 / 652 |
| Programs | 5 | 110–180 | 451 / 887 |
| Reviews | 4 | 127–147 | 398 / 881 |
| Blog (hubs + articles) | 49 | 100–2,700 | 310 / 980 |
| Foods | 53 | 168–760 | 414 / 669 |

Still under 400 in `<main>`: contact, affiliate disclosure, corrections, nutrition and medical disclaimers (complete as they are), 12 subcategory hubs at 310–394 (article listings plus the guide), and `/exercises`, `/exercises/core` and `/reviews` (listing pages). Re-run with `node wordcount-audit.mjs 400` (in the scan scripts folder).

**Re-apply readiness — 17 Nov 2026**

Live check against the Oct “low value content” rejection:

| Check | Status |
| --- | --- |
| `ads.txt` (`pub-1696625365436242`) | Pass |
| AdSense script / `google-adsense-account` meta | Pass (no empty ad boxes until slot env vars are set) |
| Trust pages: About, Contact, Privacy, Cookie, Terms, Editorial, Medical/Nutrition disclaimers, Affiliate, Corrections | Pass |
| Privacy AdSense cookie + Ads Settings + aboutads.info disclosures | Pass (shipped 17 Nov) |
| About names operator (Aditya Choudhary) + contact | Pass (shipped 17 Nov) |
| Content depth after Oct rewrites (exercises/recipes/programs/reviews/blog/foods) | Pass — still live |
| Homepage blog links → 404 | Pass (0 broken) |
| Air-fryer recipes | Live and indexable (IFCT guides); CMS HTTPS photos still improve CTR |
| ~16 seeded articles still unpublished | Soft risk only — public hubs hide those links; publish when ready, not a hard blocker |

**You can request AdSense review after the 17 Nov trust-page deploy is live on fitlives.in.** Do not wait for every draft article. Do not turn on Auto ads in-page placements during review.

**Re-apply steps**

1. Confirm production shows the updated `/about` (“Who runs fitlives”) and `/privacy` advertising disclosures.
2. GSC → Sitemaps → resubmit `sitemap.xml` (optional but useful).
3. AdSense → Sites → fitlives.in → tick “I confirm I have fixed the issues” → **Request review**.
4. Do not re-request while a review is pending (often days to a few weeks).

**After approval: switch on manual ad units**

The site has fixed ad slots with reserved height (no layout shift): mid-article and after sources on articles, and one at the end of exercise, recipe, program, review and food pages. They render nothing until unit IDs are set, so reviewers never see empty boxes.

1. AdSense → Ads → By ad unit → create a **Display ad** (square/rectangle). Copy its `data-ad-slot` number.
2. In Vercel (Production), set `NEXT_PUBLIC_ADSENSE_SLOT_DEFAULT` to that number. Optional per-placement units for separate reporting: `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_MID`, `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE_END`, `NEXT_PUBLIC_ADSENSE_SLOT_PAGE_END`. Redeploy (they are build-time variables).
3. AdSense → Ads → By site → fitlives.in: turn **off** Auto ads' in-page ads (they insert ads anywhere and shift content). Anchor ads are optional; avoid vignettes on mobile.
4. A week later, check Core Web Vitals (CLS) in GSC and PageSpeed for an article page.

## Content status

**3 Dec 2026 — AdSense mix publish.** Migration `2026-12-03-publish-adsense-submitted-queue` publishes the full submitted queue (28 slugs) on next backend boot: 16 older intent + 4 creatine + 5 whey (`is-whey-protein-safe` included) + 3 cardio. Replaces the Nov “CMS one-by-one” hold for AdSense mix.

**20 Nov 2026 — auto-publish reverted (historical).** Migrations briefly published allowlists, then `2026-11-20-unpublish-auto-published` set them back to `submitted`.

**23–25 Nov 2026 — whey + cardio clusters seeded `submitted`** (historical queue; now covered by the 3 Dec publish migration).

The thin early articles (`is-paneer-good-for-weight-loss`, `how-much-water-should-you-drink`, `2-eggs-calories-and-protein`, `best-high-protein-indian-foods`) were rewritten on 13 Oct 2026 — see the AdSense review section.

## Backlink assets

| Asset | Share it with | Measure |
| --- | --- | --- |
| `/foods/indian/protein-ranking` + infographic | Indian fitness/nutrition bloggers, dietitians, gym Instagram pages, Reddit (r/IndianFitness) | GSC → Links → top linking sites; GA4 referrals to the page |
| `/embed/{calculator}` | Gyms, personal trainers, coaching websites | GA4 sessions with `utm_source=embed` (link clicks from widgets); GSC links to calculator pages |

Outreach template: one-line intro, why the asset helps their readers (IFCT data, free, no sign-up), the embed code, and a request to keep the credit link.

## Monthly loop

1. Striking-distance queries (8–20): deepen the ranking page (missing subtopic, table, FAQ), add 2–3 internal links to it, sharpen the title.
2. High impressions + CTR below the position's average: rewrite title/description; log the date here; compare after 28 days.
3. Queries without a matching page: add a brief to the content backlog (`SEO_GROWTH_PLAN.md` §13 process).
4. Refresh two older articles: update numbers, add a section answering a query from GSC, update `updated_at` only when the content really changed.
5. Pages still "Crawled – not indexed" after 6 weeks: improve content and inbound links, then request indexing once.
6. Revisit gated work only with GSC demand: calculator variants (`/calorie-calculator/women`), Hindi pages (month 3).
7. Publish or delete anything listed under "Content status"; send 5–10 outreach emails for the backlink assets and record new referring domains.

Refreshes ship as entries in `backend/src/db/intentArticles/rewrites.ts` plus a new migration id that runs `applyArticleRewrites` (each rewrite applies only while the live body still has its original opening, so CMS edits are never overwritten).
