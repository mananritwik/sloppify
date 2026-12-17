// Fails if the <pre> copies of llms.txt / robots.txt in index.html drift from the real files.
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const unescape = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
let failed = false;
for (const name of ["llms.txt", "robots.txt"]) {
  const re = new RegExp(`<div class="file-head">${name.replace(".", "\\.")}[\\s\\S]*?<pre>([\\s\\S]*?)</pre>`);
  const m = html.match(re);
  const file = readFileSync(new URL(`./${name}`, import.meta.url), "utf8").trimEnd();
  if (!m) { console.error(`✗ no inline copy of ${name} found in index.html`); failed = true; continue; }
  if (unescape(m[1]).trimEnd() !== file) { console.error(`✗ inline copy of ${name} in index.html differs from ${name}`); failed = true; }
  else console.log(`✓ ${name} inline copy matches`);
}
process.exit(failed ? 1 : 0);
