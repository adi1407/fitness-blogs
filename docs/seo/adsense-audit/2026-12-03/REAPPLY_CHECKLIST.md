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

1. Confirm backend migrations ran on production (`food-copy-enrichments`, `publish-adsense-submitted-queue`).
2. Confirm Vercel frontend deploy includes hub/food/sitemap changes.
3. Re-run: `cd frontend && npm run audit:wordcount -- --out ../../docs/seo/adsense-audit/2026-12-03-postdeploy`
4. Gate:
   - **Zero** indexable sitemap URLs under 400 words (legal/trust exempt if still short and already noindex or low priority).
   - Aim for **&lt;5%** of indexable URLs under 800 words.
5. Manual spot-check: `/`, 2 pillars, 2 calculators, 3 foods, 2 exercises, 1 recipe, 1 program — pages feel distinct, not duplicated boilerplate.
6. Confirm no empty AdSense slots (slot env unset = slots render nothing).
7. Trust pages still live: About, Contact, Privacy, Editorial, Medical/Nutrition disclaimers, Affiliate, Corrections.
8. GSC → optional sitemap resubmit.
9. AdSense → Sites → fitlives.in → confirm issues fixed → **Request review once**.
10. Do **not** re-request while pending.

## Notes

- Authors / reviews / programs listings stay noindex until a later pass restores index after live wordcount clears the bar.
- Foods with intro &lt; 60 chars stay `robots_index=false`.
