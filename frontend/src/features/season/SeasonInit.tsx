import { SEASON_END_MS, SEASON_ID, SEASON_PARAM } from "./config";

/**
 * Pages are cached, so the server can't know whether the season is on. This runs
 * in <head> before first paint and marks <html>; `season.css` does the rest.
 * Keep the rules in step with `applySeason` in `useSeason.ts`.
 */
const script = `(function(){try{
if(location.pathname.indexOf("/embed/")===0)return;
var q=new URLSearchParams(location.search).get("${SEASON_PARAM}");
if(q==="off")return;
if(q==="${SEASON_ID}"||Date.now()<=${SEASON_END_MS})document.documentElement.setAttribute("data-season","${SEASON_ID}");
}catch(e){}})()`;

export function SeasonInit() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
