# AdSense re-apply checklist — Dec 2026

Do **not** click Request review until every item below is checked after production deploy.

## Pre-deploy (shipped in code)

- [x] Baseline wordcount audit committed (`wordcount.csv`, `SUMMARY.md`)
- [x] Temp `noindex,follow` on `/authors`, `/authors/[slug]`, `/reviews`, `/programs`
- [x] Foods `robots_index` column + public API + sitemap honor
- [x] Listing guides deepened (`listingGuides.tsx`)
- [x] Subcategory hubs expanded (`subcategoryGuides.ts`)
- [x] Food page uniqueness helpers + 50 copy enrichments migration
- [x] Publish migration for 28 submitted long-form articles (`2026-12-03-publish-adsense-submitted-queue`)

## Post-deploy (ops)

1. [x] Confirm backend migrations ran — sitemap grew **220 → 244** (≈27 new articles live).
2. [x] Confirm Vercel frontend deploy — `#265` initially failed TS; fixed in `e47a16e` and redeployed successfully.
3. [x] Re-run audit → `docs/seo/adsense-audit/2026-12-03-postdeploy/` (**fail 1 / warn 94 / pass 149**).
4. Gate:
   - [ ] **Zero** indexable under 400 — **almost** (only `/exercises/core` @ 399). Core guide deepen pending redeploy.
   - [ ] Aim **&lt;5%** under 800 — **not yet** (~38% warn; mostly exercises/recipes/trust). Mix is much healthier (65 long articles, foods mostly pass).
5. [ ] Manual spot-check after core fix lands.
6. [x] Empty AdSense slots — still env-gated (render nothing without slot IDs).
7. [x] Trust pages still in sitemap / live.
8. [ ] GSC → optional sitemap resubmit after gate clears.
9. [ ] AdSense → **Request review once** only after fail=0.
10. Do **not** re-request while pending.

## Notes

- Authors / reviews / programs listings stay noindex until a later pass restores index after live wordcount clears the bar.
- Foods with intro &lt; 60 chars stay `robots_index=false`.
