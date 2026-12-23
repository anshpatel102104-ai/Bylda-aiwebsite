import { align } from "./align.mjs";
import { JSDOM } from "jsdom";
import { mkdir, readFile, writeFile, readdir } from "node:fs/promises";
import { render, routes, questions } from "../dist-ssr/entry-server.js";
const parent = "..";
const template = await readFile("dist/index.html", "utf8");
const page = process.env.VERCEL_ENV === "production"
  ? template.replace(/\s*<meta name="robots" content="noindex, nofollow"\s*\/?>/, "")
  : template;
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const articles = new Map();
for (const folder of ["", "blog/", "integrations/"]) {
  for (const file of await readdir(parent + "/" + folder)) {
    if (!file.endsWith(".html") || file === "404.html") continue;
    const route = ("/" + folder + file.slice(0, -5)).replace(/\/index$/, "");
    if (routes.includes(route)) continue;
    const dom = new JSDOM(await readFile(parent + "/" + folder + file, "utf8"));
    const doc = dom.window.document,
      main = doc.querySelector("main");
    if (!main) throw Error(route);
    main
      .querySelectorAll(
        'script,style,.atmo,.fog,.orbit,.card-icon,.window,.arr,.ind,.cta-row,.chain-mark,.ba-mark,.node-glyph,img,svg,[aria-label="Get started"],[aria-label="Subscribe"],[aria-label="Write log example"],[aria-label="Architecture"],.crumbs',
      )
      .forEach((x) => x.remove());
    main.querySelectorAll(".acc-item").forEach((x) => {
      x.outerHTML =
        "<details><summary>" +
        x.querySelector("button").textContent +
        "</summary>" +
        x.querySelector(".acc-a").innerHTML +
        "</details>";
    });
    main.querySelectorAll("*").forEach((x) => {
      for (const a of [...x.attributes])
        if (
          a.name === "style" ||
          a.name.startsWith("on") ||
          a.name.startsWith("data-")
        )
          x.removeAttribute(a.name);
    });
    main.querySelectorAll("a[href]").forEach((a) => {
      a.setAttribute(
        "href",
        a
          .getAttribute("href")
          .replace(/^https:\/\/(www\.)?usebylda.com\//, "/")
          .replace(/\.html$/, ""),
      );
    });
    align(route, main);
    for (const label of main.querySelectorAll(".kicker")) {
      const container = label.parentElement;
      if (container.querySelector("h1,h2,h3")) {
        label.remove();
      } else if (container.classList.contains("section-head")) {
        const heading = doc.createElement("h2");
        heading.textContent = label.textContent;
        label.replaceWith(heading);
      }
    }
    for (const metadata of main.querySelectorAll(".post-meta")) {
      const parts = Array.from(metadata.children);
      if (parts.length < 2) continue;
      const separator = doc.createElement("span");
      separator.setAttribute("aria-hidden", "true");
      separator.textContent = "·";
      parts[0].after(" ", separator, " ");
    }
    main.querySelectorAll("a[href]").forEach((a) => {
      const u = a.getAttribute("href");
      if (/^\/[a-z0-9/-]+$/.test(u) && !u.endsWith("/"))
        a.setAttribute("href", u + "/");
    });
    main.querySelectorAll(".grid-2,.grid-3,.grid-4").forEach((g) => {
      if (!g.textContent.trim()) g.remove();
    });
    articles.set(route, {
      article: main.innerHTML,
      title: doc.title,
      description: doc.querySelector("meta[name=description]")?.content,
    });
    dom.window.close();
  }
}
const names = {
  "/product": "Explore Bylda",
  "/how-it-works": "How Bylda works",
  "/faq": "Frequently asked questions",
  "/waitlist": "Request access",
};
for (const path of [...routes, ...articles.keys()]) {
  const a = articles.get(path),
    r = render(path, a?.article);
  const title = esc(
    a?.title ||
      r.title ||
      (names[path]
        ? names[path] + " | Bylda"
        : "Bylda | Sales call analysis and coaching"),
  );
  const description = esc(
    a?.description ||
      r.description ||
      (path === "/" || path === "/how-it-works"
        ? "Bylda analyzes sales calls, spots missed opportunities, coaches each rep and refines your sales scripts to help convert more leads."
        : "Find the sales calls worth reviewing, coach one behavior and check what your reps do on later calls."),
  );
  let html = page
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + r.html + "</div>",
    )
    .replace(/<title>.*?<\/title>/, () => "<title>" + title + "</title>")
    .replace(
      /(<meta (?:property|name)="(?:og:|twitter:)?(title|description)" content=")[^"]+"/g,
      (_, prefix, key) =>
        prefix + (key === "title" ? title : description) + '"',
    );
  html = html
    .replaceAll(
      'href="https://usebylda.com/"',
      'href="https://usebylda.com' + path + '"',
    )
    .replaceAll(
      'content="https://usebylda.com/"',
      'content="https://usebylda.com' + path + '"',
    );
  if (path === "/" || path === "/faq")
    html = html.replace(
      "</head>",
      '<script type="application/ld+json">' +
        JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: questions.map(([name, text]) => ({
            "@type": "Question",
            name,
            acceptedAnswer: { "@type": "Answer", text },
          })),
        }) +
        "</script></head>",
    );
  html = html.replaceAll("https://usebylda.com/", "https://www.usebylda.com/");
  await mkdir("dist" + path, { recursive: true });
  if (path !== "/") await writeFile("dist" + path + ".html", html);
  await writeFile("dist" + path + "/index.html", html);
}
console.log("Built", routes.length + articles.size, "marketing pages");
