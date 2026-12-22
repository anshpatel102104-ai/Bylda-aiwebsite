import fs from "node:fs";
import { JSDOM } from "jsdom";
const root = "http://127.0.0.1:5265";
const pages = fs
  .readdirSync("dist", { recursive: true })
  .filter((f) => f.endsWith("index.html"));
const urls = new Set();
const issues = [];
if (fs.existsSync("dist/workspace")) issues.push("Workspace files are present in the public site.");
for (const file of pages) {
  const route = "/" + file.slice(0, -10);
  const html = fs.readFileSync("dist/" + file, "utf8");
  const doc = new JSDOM(html, { url: root + route });
  const d = doc.window.document;
  if (d.querySelector('iframe[src*="/workspace"]'))
    issues.push(route + " embeds a workspace");
  if (
    d.querySelectorAll("h1").length !== 1 ||
    !d.querySelector("title") ||
    d.body.textContent.includes("Page not found")
  )
    issues.push(route + " invalid page");
  for (const el of d.querySelectorAll(
    "a[href],link[href],script[src],iframe[src],img[src]",
  )) {
    const url = new URL(el.href || el.src, root + route);
    if (url.origin !== root) continue;
    if (
      url.hash &&
      url.pathname === route &&
      !d.getElementById(url.hash.slice(1))
    )
      issues.push(route + " missing " + url.hash);
    urls.add(url.pathname + url.search);
  }
  urls.add(route);
  if (process.argv.includes("--server")) {
    const res = await fetch(root + route);
    if (!res.ok || (await res.text()) !== html)
      issues.push(route + " server did not return the expected page");
  }
  doc.window.close();
}
for (const u of urls) {
  if (!fs.existsSync("dist" + u.split("?")[0]))
    issues.push(u + " missing from build");
}
console.log(
  "Checked " +
    pages.length +
    " pages and " +
    urls.size +
    " unique internal destinations and assets. " +
    issues.length +
    " issues.",
);
if (issues.length) {
  console.log(issues.slice(0, 15));
  process.exitCode = 1;
}
