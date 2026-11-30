// Writes src/lib/lastmod.json: the real last content change date of each page, read from git history.
// Run by `npm run build:hostinger` so sitemap.xml carries true last-modified dates.
import { execSync } from "node:child_process";
import { existsSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const APP = "src/app";
const out = {};
const date = (p) => execSync(`git log -1 --format=%cs -- "${p}"`, { encoding: "utf8" }).trim();

function walk(dir, route) {
  for (const f of readdirSync(dir)) {
    const full = join(dir, f);
    if (statSync(full).isDirectory()) {
      if (f.startsWith("[") || f === "api") continue;
      walk(full, `${route}/${f}`);
    }
  }
  if (existsSync(join(dir, "page.tsx"))) {
    const d = date(dir === APP ? join(dir, "page.tsx") : dir);
    if (d) out[route || "/"] = d;
  }
}
walk(APP, "");
// The home page renders src/app/v2, so use the newer of the two dates.
if (out["/v2"] && out["/v2"] > (out["/"] ?? "")) out["/"] = out["/v2"];
writeFileSync("src/lib/lastmod.json", JSON.stringify(out, null, 2) + "\n");
console.log(`lastmod.json: ${Object.keys(out).length} routes`);
