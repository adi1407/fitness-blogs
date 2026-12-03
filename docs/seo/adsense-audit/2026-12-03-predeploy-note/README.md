# Pre-deploy note (3 Dec 2026)

This dump matches the **live** site before the AdSense quality-pass deploy. Counts are identical to the baseline in `../2026-12-03/` (fail 19 / warn 131 / pass 70).

After production ships frontend + backend migrations, re-run:

```bash
cd frontend
npm run audit:wordcount -- --out ../../docs/seo/adsense-audit/2026-12-03-postdeploy
```

Use `../2026-12-03/REAPPLY_CHECKLIST.md` before the AdSense click.
