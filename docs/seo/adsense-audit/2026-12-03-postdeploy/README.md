# Post-deploy wordcount audit — 3 Dec 2026

Ran against live `https://fitlives.in` after `#265` + build-fix deploy (`e47a16e`).

## Headline vs baseline (`../2026-12-03/`)

| Metric | Baseline | Post-deploy |
| --- | ---: | ---: |
| Sitemap URLs | 220 | **244** (+published articles) |
| fail (&lt;400 indexable) | 19 | **1** (`/exercises/core` @ 399 — deepen shipping next) |
| warn (400–799) | 131 | **94** |
| pass (≥800) | 70 | **149** |
| Articles in sitemap | 38 | **65** |

## Gate notes

- Authors / reviews / programs **listings** no longer dominate the mix (removed from sitemap; pages `noindex`).
- Foods: **52/53 pass** after enrichments + template depth.
- Remaining warns are mostly exercise detail pages, recipes, blog hubs, and short trust/legal pages (several exempt from fail).
- Aim (&lt;5% under 800 among indexable) is **not** fully met yet — still ~38% warn if counting all indexable URLs. Trust/legal + individual exercises/recipes drive most of that. For AdSense mix, the important shift is **zero thin navigational hubs + many more long articles**.

## Next

1. Ship deeper `/exercises/core` (and optionally other muscle-group hubs under ~500 words).
2. Spot-check foods/articles on production.
3. If fail count is 0 after core fix redeploy, request AdSense review **once**.
