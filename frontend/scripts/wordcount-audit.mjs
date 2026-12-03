#!/usr/bin/env node
/**
 * Sitemap wordcount audit for AdSense / low-value content reviews.
 *
 * Usage:
 *   node scripts/wordcount-audit.mjs
 *   node scripts/wordcount-audit.mjs --out ../docs/seo/adsense-audit/2026-12-03
 *   node scripts/wordcount-audit.mjs --site https://fitlives.in --concurrency 6
 *
 * Thresholds: fail < 400, warn < 800, pass >= 800 (legal/disclaimer paths exempt from fail).
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const args = process.argv.slice(2);
function argValue(flag, fallback) {
  const i = args.indexOf(flag);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
}

const SITE = argValue("--site", "https://fitlives.in").replace(/\/$/, "");
const OUT_DIR = path.resolve(
  __dirname,
  argValue("--out", "../../docs/seo/adsense-audit/2026-12-03"),
);
const CONCURRENCY = Number(argValue("--concurrency", "5")) || 5;
const FAIL_UNDER = 400;
const WARN_UNDER = 800;

const EXEMPT_FAIL = new Set([
  "/contact",
  "/corrections",
  "/affiliate-disclosure",
  "/medical-disclaimer",
  "/nutrition-disclaimer",
  "/cookie-policy",
  "/terms",
  "/privacy",
]);

function groupOf(pathname) {
  if (pathname === "/" || pathname === "") return "home";
  if (pathname.startsWith("/blog/") && /\/\d{9}$/.test(pathname)) return "article";
  if (pathname.startsWith("/blog/")) return "blog-hub";
  if (pathname.match(/-calculator$/)) return "calculator";
  if (pathname.startsWith("/foods")) return "food";
  if (pathname.startsWith("/exercises")) return "exercise";
  if (pathname.startsWith("/recipes")) return "recipe";
  if (pathname.startsWith("/programs")) return "program";
  if (pathname.startsWith("/reviews")) return "review";
  if (pathname.startsWith("/authors")) return "author";
  if (
    pathname === "/nutrition" ||
    pathname.startsWith("/nutrition/") ||
    pathname === "/weight-loss" ||
    pathname === "/muscle-building" ||
    pathname === "/training" ||
    pathname === "/tools" ||
    pathname === "/blog"
  ) {
    return "pillar";
  }
  if (
    pathname.startsWith("/about") ||
    pathname.startsWith("/editorial") ||
    EXEMPT_FAIL.has(pathname)
  ) {
    return "trust";
  }
  return "other";
}

function stripMainWords(html) {
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  let chunk = mainMatch ? mainMatch[1] : html;
  chunk = chunk
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&#?\w+;/g, " ");
  const words = chunk.split(/\s+/).filter((w) => /\w/.test(w));
  return words.length;
}

function robotsMeta(html) {
  const m = html.match(
    /<meta\s+[^>]*name=["']robots["'][^>]*content=["']([^"']+)["']/i,
  );
  if (m) return m[1];
  const m2 = html.match(
    /<meta\s+[^>]*content=["']([^"']+)["'][^>]*name=["']robots["']/i,
  );
  return m2 ? m2[1] : "default";
}

function grade(words, pathname, robots) {
  const noindex = /noindex/i.test(robots);
  if (noindex) return "noindex";
  if (words >= WARN_UNDER) return "pass";
  if (EXEMPT_FAIL.has(pathname) || words >= FAIL_UNDER) return "warn";
  return "fail";
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { Accept: "text/html,application/xml", "User-Agent": "fitlives-wordcount-audit/1.0" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

async function mapPool(items, limit, fn) {
  const out = new Array(items.length);
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      out[idx] = await fn(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => worker()));
  return out;
}

async function main() {
  console.log(`Fetching sitemap ${SITE}/sitemap.xml …`);
  const sm = await fetchText(`${SITE}/sitemap.xml`);
  const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  console.log(`Found ${locs.length} URLs; concurrency=${CONCURRENCY}`);

  const rows = await mapPool(locs, CONCURRENCY, async (url, idx) => {
    const pathname = new URL(url).pathname.replace(/\/$/, "") || "/";
    try {
      const html = await fetchText(url);
      const words = stripMainWords(html);
      const robots = robotsMeta(html);
      const group = groupOf(pathname);
      const status = grade(words, pathname, robots);
      if ((idx + 1) % 25 === 0 || idx === locs.length - 1) {
        console.log(`  checked ${idx + 1}/${locs.length}`);
      }
      return { url, pathname, group, words, robots, status };
    } catch (err) {
      console.warn(`  ERR ${pathname}: ${err.message}`);
      return {
        url,
        pathname,
        group: groupOf(pathname),
        words: 0,
        robots: "error",
        status: "error",
      };
    }
  });

  rows.sort((a, b) => a.words - b.words || a.pathname.localeCompare(b.pathname));

  await mkdir(OUT_DIR, { recursive: true });
  const csvPath = path.join(OUT_DIR, "wordcount.csv");
  const mdPath = path.join(OUT_DIR, "SUMMARY.md");

  const csvHeader = "pathname,group,words,robots,status,url\n";
  const csvBody = rows
    .map((r) =>
      [r.pathname, r.group, r.words, JSON.stringify(r.robots), r.status, r.url].join(","),
    )
    .join("\n");
  await writeFile(csvPath, csvHeader + csvBody + "\n", "utf8");

  const counts = { fail: 0, warn: 0, pass: 0, noindex: 0, error: 0 };
  for (const r of rows) counts[r.status] = (counts[r.status] || 0) + 1;

  const byGroup = {};
  for (const r of rows) {
    byGroup[r.group] ??= { n: 0, fail: 0, warn: 0, pass: 0, noindex: 0, error: 0, min: Infinity };
    const g = byGroup[r.group];
    g.n++;
    g[r.status] = (g[r.status] || 0) + 1;
    if (r.status !== "error" && r.status !== "noindex") g.min = Math.min(g.min, r.words);
  }

  const fails = rows.filter((r) => r.status === "fail");
  const warns = rows.filter((r) => r.status === "warn");

  const md = [
    `# AdSense wordcount audit — ${new Date().toISOString().slice(0, 10)}`,
    "",
    `Site: \`${SITE}\` · URLs: **${rows.length}**`,
    "",
    "## Thresholds",
    "",
    `- **fail** — indexable, &lt; ${FAIL_UNDER} words in \`<main>\``,
    `- **warn** — indexable, ${FAIL_UNDER}–${WARN_UNDER - 1} words`,
    `- **pass** — ≥ ${WARN_UNDER} words`,
    `- **noindex** — robots contains noindex (excluded from fail)`,
    "",
    "## Totals",
    "",
    `| Status | Count |`,
    `| --- | ---: |`,
    `| fail | ${counts.fail || 0} |`,
    `| warn | ${counts.warn || 0} |`,
    `| pass | ${counts.pass || 0} |`,
    `| noindex | ${counts.noindex || 0} |`,
    `| error | ${counts.error || 0} |`,
    "",
    "## By group",
    "",
    `| Group | N | fail | warn | pass | noindex | min words* |`,
    `| --- | ---: | ---: | ---: | ---: | ---: | ---: |`,
    ...Object.entries(byGroup)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([name, g]) => {
        const min = g.min === Infinity ? "—" : g.min;
        return `| ${name} | ${g.n} | ${g.fail || 0} | ${g.warn || 0} | ${g.pass || 0} | ${g.noindex || 0} | ${min} |`;
      }),
    "",
    "\\* Min among indexable (non-error, non-noindex) URLs.",
    "",
    "## Failures (indexable &lt; 400)",
    "",
    ...(fails.length
      ? [
          `| Words | Path |`,
          `| ---: | --- |`,
          ...fails.map((r) => `| ${r.words} | \`${r.pathname}\` |`),
        ]
      : ["_None._"]),
    "",
    "## Warnings (indexable 400–799) — first 40",
    "",
    `| Words | Path |`,
    `| ---: | --- |`,
    ...warns.slice(0, 40).map((r) => `| ${r.words} | \`${r.pathname}\` |`),
    warns.length > 40 ? `| … | +${warns.length - 40} more in CSV |` : "",
    "",
    `Raw data: [wordcount.csv](./wordcount.csv)`,
    "",
  ]
    .filter((line) => line !== "")
    .join("\n");

  // Keep blank lines intentional in md — rewrite cleaner
  await writeFile(
    mdPath,
    [
      `# AdSense wordcount audit — ${new Date().toISOString().slice(0, 10)}`,
      "",
      `Site: \`${SITE}\` · URLs: **${rows.length}**`,
      "",
      "## Thresholds",
      "",
      `- **fail** — indexable, < ${FAIL_UNDER} words in \`<main>\``,
      `- **warn** — indexable, ${FAIL_UNDER}–${WARN_UNDER - 1} words`,
      `- **pass** — ≥ ${WARN_UNDER} words`,
      `- **noindex** — robots contains noindex (excluded from fail)`,
      "",
      "## Totals",
      "",
      "| Status | Count |",
      "| --- | ---: |",
      `| fail | ${counts.fail || 0} |`,
      `| warn | ${counts.warn || 0} |`,
      `| pass | ${counts.pass || 0} |`,
      `| noindex | ${counts.noindex || 0} |`,
      `| error | ${counts.error || 0} |`,
      "",
      "## By group",
      "",
      "| Group | N | fail | warn | pass | noindex | min words* |",
      "| --- | ---: | ---: | ---: | ---: | ---: | ---: |",
      ...Object.entries(byGroup)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([name, g]) => {
          const min = g.min === Infinity ? "—" : g.min;
          return `| ${name} | ${g.n} | ${g.fail || 0} | ${g.warn || 0} | ${g.pass || 0} | ${g.noindex || 0} | ${min} |`;
        }),
      "",
      "* Min among indexable (non-error, non-noindex) URLs.",
      "",
      "## Failures (indexable < 400)",
      "",
      ...(fails.length
        ? [
            "| Words | Path |",
            "| ---: | --- |",
            ...fails.map((r) => `| ${r.words} | \`${r.pathname}\` |`),
          ]
        : ["_None._"]),
      "",
      "## Warnings (indexable 400–799) — first 40",
      "",
      "| Words | Path |",
      "| ---: | --- |",
      ...warns.slice(0, 40).map((r) => `| ${r.words} | \`${r.pathname}\` |`),
      ...(warns.length > 40 ? [`| … | +${warns.length - 40} more in CSV |`] : []),
      "",
      "Raw data: [wordcount.csv](./wordcount.csv)",
      "",
    ].join("\n"),
    "utf8",
  );

  console.log(`Wrote ${csvPath}`);
  console.log(`Wrote ${mdPath}`);
  console.log(
    `Summary: fail=${counts.fail || 0} warn=${counts.warn || 0} pass=${counts.pass || 0} noindex=${counts.noindex || 0} error=${counts.error || 0}`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
