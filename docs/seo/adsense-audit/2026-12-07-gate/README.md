# AdSense gate audit — 7 Dec 2026

Live `fitlives.in` after quality pass + unpublish migration.

| Metric | Baseline 3 Dec | Postdeploy 3 Dec | Gate 7 Dec |
| --- | ---: | ---: | ---: |
| Sitemap URLs | 220 | 244 | **217** |
| fail (&lt;400) | 19 | 1 | **0** |
| warn (400–799) | 131 | 94 | 97 |
| pass (≥800) | 70 | 149 | 120 |

- `/authors` live with `noindex, follow`
- Listing hubs for authors/reviews/programs not in sitemap as indexable mix drivers
- Auto-published queue unpublished → article count down from the 244 spike

**Fail gate:** passed (zero indexable under 400; trust/legal short pages are warn/exempt pattern).

**Warn share** still high (~45%) — mostly exercises/recipes/trust. Indexed mix is articles + calculators + deepened foods/hubs.

**Your action:** AdSense → Sites → fitlives.in → request review **once**. Do not re-request while pending.
