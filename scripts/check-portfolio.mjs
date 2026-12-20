// Run after next build. This is a static smoke test, not an accessibility audit.
import { readFile, access } from "node:fs/promises";
import assert from "node:assert/strict";

const queue = new Set(["/", "/projects/unlv-parking", "/playground"]);
for (const url of queue) {
  const html = await readFile(".next/server/app" + (url === "/" ? "/index" : url) + ".html", "utf8");
  assert.match(html, /<main[ >]/, url);
  assert.match(html, /<h1[ >]/, url);
  assert.match(html, /href="#content"/, url);
  assert.match(html, /id="content"/, url);
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) assert.match(img, /\balt="/, url);
  for (const [, path] of html.matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"/g)) {
    const route = path.split(/[?#]/)[0];
    if (route.includes(".")) await access("public" + route);
    else queue.add(route);
  }
  if (url === "/") assert.ok(html.includes('href="/resume/Victor_Sarmiento_Resume.pdf"'));
}
const pdf = await readFile("public/resume/Victor_Sarmiento_Resume.pdf");
assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
console.log("Checked", queue.size, "static routes and the résumé.");
