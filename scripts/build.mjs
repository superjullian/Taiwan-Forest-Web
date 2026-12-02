import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { pages, sources, checked, faqGroups } from "./editorial.mjs";
import { routeGroups, routeIndex } from "./route-index.mjs";

const root = new URL("../", import.meta.url);
const output = new URL("dist/", root);
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.SITE_URL || (productionHost && `https://${productionHost}`);
if (process.env.VERCEL && !siteUrl) throw new Error("Configure the site origin before building.");
const originUrl = new URL(siteUrl || "http://localhost:8080");
const local = !process.env.VERCEL && ["localhost", "127.0.0.1", "[::1]"].includes(originUrl.hostname);
if ((originUrl.protocol !== "https:" && !(local && originUrl.protocol === "http:")) ||
    originUrl.pathname !== "/" || originUrl.search || originUrl.hash || originUrl.username || originUrl.password) {
  throw new Error("SITE_URL must be the HTTPS origin of the website.");
}
const origin = originUrl.origin;
const brand = "ABOVE 3,000";
const siteName = "ABOVE 3,000 — Taiwan Mountain Journal";
const logoPath = "/assets/brand/above-3000.png";
const logoSize = 256;
const { generator, images: photos } = JSON.parse(await readFile(new URL("scripts/photos.json", root), "utf8"));
const esc = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const pathFor = file => file === "index.html" ? "/" : `/${file}`;
const humanDate = iso => new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(iso));
const sourceLink = key => `<a href="${esc(sources[key][1])}">${esc(sources[key][0])}</a>`;
const imagePath = (id, size) => `/assets/images/ai-${id}-${size}.webp`;

function logoImage(size) {
  return `<img class="brand-mark" src="${logoPath}" width="${size}" height="${size}" alt="" decoding="async">`;
}

function image(id, sizes, priority = false) {
  return `<img src="${imagePath(id, 640)}" srcset="${imagePath(id, 640)} 640w, ${imagePath(id, 1280)} 1280w" sizes="${sizes}" width="1280" height="800" alt="${esc(photos[id].alt)}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
function figure(id, isHero = false) {
  const sizes = isHero ? "(min-width: 1300px) 690px, (min-width: 820px) 53vw, 100vw" : "(min-width: 960px) 744px, 94vw";
  return `<figure class="${isHero ? "cover-photo" : "inline-photo"}">${image(id, sizes, isHero)}
    <figcaption><b>AI illustration</b> · ${esc(photos[id].caption)} <a href="/credits.html#photo-${id}">Image notes</a></figcaption></figure>`;
}
function faqSection() {
  return faqGroups.map(group => `<section class="chapter" id="${group.id}"><h2>${esc(group.title)}</h2>
    ${group.questions.map(([id, q, a, refs, guide]) => `<details id="${id}" class="question"><summary>${esc(q)}</summary><div><p>${esc(a)}</p>
      ${guide ? `<p><a href="/${esc(guide[0])}">${esc(guide[1])} →</a></p>` : ""}
      <p class="source-line">${refs.map(sourceLink).join(" · ")}</p></div></details>`).join("\n")}
  </section>`).join("\n");
}
function credits() {
  return Object.entries(photos).map(([id, p]) => `<figure class="credit-tile" id="photo-${id}">
    ${image(id, "(min-width: 760px) 305px, 90vw")}
    <figcaption><p class="image-label">AI illustration</p><h3>${esc(p.place)}</h3><p>${esc(p.caption)}</p>
    ${p.sources ? `<p class="source-line">${p.sources.map(sourceLink).join(" · ")}</p>` : ""}
    <a class="original" href="${imagePath(id, 1280)}">View full image<span class="sr-only"> of ${esc(p.place)}</span> ↗</a></figcaption></figure>`).join("\n");
}

function routeUrl(route) {
  return route.official ? sources[route.official][1] : "/" + route.key;
}

function routeRows() {
  return routeIndex.map(route => {
    const [startName, startChinese] = route.trailhead.split(" · ");
    const trip = [route.categories.includes("day") && "Day hike", route.categories.includes("overnight") && "Overnight"].filter(Boolean).join(" or ");
    const notice = route.categories.includes("closure") ? '<span class="route-notice">Access notice</span>' : "";
    const linkLabel = route.official ? '<span class="agency-label">Official guide ↗</span>' : "";
    const references = route.indexSources.map(key => `<li>${sourceLink(key)}</li>`).join("");
    return `<li class="route-result" data-route="${route.categories.join(" ")}" data-area="${esc(route.area)}" data-aliases="${esc(route.aliases)}">
      <div class="route-identity"><h3><a href="${esc(routeUrl(route))}">${esc(route.name)} <span lang="zh-Hant">${esc(route.chineseName)}</span></a></h3>${linkLabel}
        <p class="trailhead">${esc(startName)} <span lang="zh-Hant">${esc(startChinese)}</span></p>
      </div><div class="route-planning"><div class="route-kind">${trip ? `<span>${esc(trip)}</span>` : ""}${notice}</div><p>${esc(route.indexNote)}</p>
        <details class="route-sources"><summary>Official sources<span class="sr-only"> for ${esc(route.name)}</span></summary><ul>${references}</ul></details>
      </div></li>`;
  }).join("\n");
}

function regionalGuides() {
  return routeGroups.map(group => {
    const guides = new Map();
    for (const route of routeIndex.filter(route => route.area === group.id && !route.official)) {
      const file = route.key.split("#")[0];
      if (!guides.has(file)) guides.set(file, route);
    }
    const links = Array.from(guides, ([file, route]) => {
      const page = pages[file];
      const notice = route.categories.includes("closure") ? `<p class="access-note">${esc(route.indexNote)}</p>` : "";
      return `<li><a href="/${file}">${esc(page.name)} <span lang="zh-Hant">${esc(page.chineseName)}</span></a>${notice}</li>`;
    });
    return `<section class="regional-group"><div class="card-photo">${image(group.image, "(min-width: 1000px) 300px, (min-width: 600px) 45vw, 92vw")}<span class="image-flag">AI illustration</span></div>
      <h3>${esc(group.name)}</h3><ul>${links.join("")}</ul></section>`;
  }).join("\n");
}

function renderBody(template) {
  return template.replace(/\{\{(\w+)(?::([\w-]+))?\}\}/g, (_, type, id) => {
    if (type === "source" && sources[id]) return sourceLink(id);
    if (type === "figure" && photos[id]) return figure(id);
    if (type === "card" && photos[id]) return image(id, "(min-width: 1180px) 380px, (min-width: 640px) 31vw, 92vw") + '<span class="image-flag" aria-hidden="true">AI illustration</span>';
    if (type === "questions") return faqSection();
    if (type === "faqNav") return faqGroups.map(group => `<a href="#${esc(group.id)}">${esc(group.title)}</a>`).join("");
    if (type === "credits") return credits();
    if (type === "routeRows") return routeRows();
    if (type === "routeAreas") return routeGroups.map(group => `<option value="${esc(group.id)}">${esc(group.name)}</option>`).join("");
    if (type === "regionalGuides") return regionalGuides();
    throw new Error(`Unknown template field ${type}:${id}`);
  });
}
function graph(file, p, canonical) {
  const site = { "@type": "WebSite", "@id": origin + "/#website", name: siteName, alternateName: brand, url: origin + "/", inLanguage: "en", publisher: { "@id": origin + "/#publisher" } };
  const org = {
    "@type": "Organization", "@id": origin + "/#publisher", name: brand, url: origin + "/editorial-policy.html",
    logo: { "@type": "ImageObject", url: origin + logoPath, width: logoSize, height: logoSize },
  };
  const page = { "@type": p.type === "Article" ? "WebPage" : p.type, "@id": canonical + "#webpage", url: canonical, name: p.title, description: p.description, inLanguage: "en",
    isPartOf: { "@id": site["@id"] }, publisher: { "@id": org["@id"] }, dateModified: p.modified || checked };
  const nodes = [site, org, page];
  if (file !== "index.html") {
    const crumbs = [{ name: "Home", item: origin + "/" }, { name: p.name, item: canonical }];
    if (p.type === "Article") crumbs.splice(1, 0, { name: "Route index", item: origin + "/routes.html" });
    page.breadcrumb = { "@id": canonical + "#breadcrumbs" };
    nodes.push({ "@type": "BreadcrumbList", ...page.breadcrumb, itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })) });
  }
  if (p.type === "Article") {
    page.mainEntity = { "@id": canonical + "#article" };
    nodes.push({ "@type": "Article", ...page.mainEntity, headline: p.h1, description: p.description, inLanguage: "en", mainEntityOfPage: { "@id": page["@id"] }, image: origin + "/assets/images/ai-" + p.share + "-share.jpg", author: { "@id": org["@id"] }, publisher: { "@id": org["@id"] },
      datePublished: (p.published || checked) + "T00:00:00+08:00", dateModified: (p.modified || checked) + "T00:00:00+08:00", citation: p.sources.map(key => sources[key][1]) });
  }
  if (file === "routes.html") {
    page.mainEntity = { "@id": canonical + "#route-results" };
    nodes.push({
      "@type": "ItemList", ...page.mainEntity, name: "Taiwan hiking route directory",
      numberOfItems: routeIndex.length,
      itemListElement: routeIndex.map((route, index) => ({
        "@type": "ListItem", position: index + 1, name: route.name,
        url: new URL(routeUrl(route), origin).href
      }))
    });
  }
  if (p.type === "FAQPage") page.mainEntity = faqGroups.flatMap(g => g.questions.map(([id, q, a]) => ({
    "@type": "Question", "@id": canonical + "#" + id, name: q, acceptedAnswer: { "@type": "Answer", text: a }
  })));
  if (file === "credits.html") {
    page.hasPart = Object.entries(photos).map(([id, photo]) => ({
      "@type": "ImageObject", "@id": canonical + "#photo-" + id, name: photo.place, caption: photo.caption,
      contentUrl: origin + imagePath(id, 1280), width: 1280, height: 800,
      description: photo.alt, creator: { "@id": org["@id"] },
      creditText: `AI illustration created with ${generator} for ${brand}`
    }));
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replaceAll("<", "\\u003c");
}

const nav = [["routes.html", "Routes"], ["faq.html", "Hiking FAQ"], ["editorial-policy.html", "About"]];
function renderPage(file, page, body) {
  const home = file === "index.html";
  const article = page.type === "Article";
  const canonical = origin + pathFor(file);
  const title = `${page.title} | ${brand}`;
  const heroClass = page.image ? "mast mast-with-photo" : "mast mast-text";
  const date = page.modified || checked;
  const byline = `<p class="review">${article ? '<a href="/editorial-policy.html">ABOVE 3,000 editorial</a><span aria-hidden="true"> · </span>Sources checked' : "Updated"} <time datetime="${date}">${humanDate(date)}</time></p>`;
  const crumbs = home ? "" : `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span>${article ? '<a href="/routes.html">Route index</a><span aria-hidden="true">/</span>' : ""}<span aria-current="page">${esc(page.name)}</span></nav>`;
  const shareUrl = `${origin}/assets/images/ai-${page.share}-share.jpg`;
  const label = page.label.split(" · ").map(part => /[\p{Script=Han}]/u.test(part) ? `<span lang="zh-Hant">${esc(part)}</span>` : esc(part)).join(" · ");
  let actions = "";
  if (home) actions = '<div class="mast-actions"><a class="button" href="/routes.html#index">Find a hiking route <span aria-hidden="true">→</span></a><a href="#notes">Check trail and road conditions</a></div>';
  if (file === "routes.html") actions = '<div class="mast-actions"><a class="button" href="#index">Browse routes <span aria-hidden="true">↓</span></a></div>';
  if (file === "credits.html") actions = '<div class="mast-actions"><a href="#sources">Official planning sources ↓</a><a href="#imagery">Mountain illustrations ↓</a></div>';
  if (article) {
    const access = page.accessSection ? `<a class="notice-link" href="#${esc(page.accessSection)}">Check the access notice</a>` : "";
    actions = `<div class="mast-actions"><a href="#guide-contents">In this guide <span aria-hidden="true">↓</span></a>${access}</div>`;
  }
  return `<!doctype html>
<html lang="en"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title><meta name="description" content="${esc(page.description)}">
  <meta name="robots" content="index,follow,max-image-preview:large"><meta name="theme-color" content="#13231c">
  <link rel="canonical" href="${esc(canonical)}"><link rel="stylesheet" href="/assets/css/style.css">
  <link rel="icon" href="/assets/brand/favicon.ico" sizes="16x16 32x32 48x48">
  <link rel="icon" href="/assets/brand/favicon-96.png" type="image/png" sizes="96x96">
  <link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png" sizes="180x180">
  <meta property="og:type" content="${article ? "article" : "website"}"><meta property="og:locale" content="en_US">
  <meta property="og:site_name" content="${esc(siteName)}"><meta property="og:url" content="${esc(canonical)}">
  <meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(page.description)}">
  <meta property="og:image" content="${esc(shareUrl)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(photos[page.share].alt)}">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(page.description)}"><meta name="twitter:image" content="${esc(shareUrl)}"><meta name="twitter:image:alt" content="${esc(photos[page.share].alt)}">
  <script type="application/ld+json">${graph(file, page, canonical)}</script>
  ${["routes.html", "faq.html"].includes(file) ? '<script defer src="/assets/js/main.js"></script>' : ""}
</head><body id="top">
<a class="skip-link" href="#main">Skip to content</a>
<header class="bar"><div class="shell bar-inner">
  <a class="wordmark" href="/">
    ${logoImage(52)}<span class="wordmark-type"><b>${brand}</b><small>Taiwan Mountain Journal</small></span><span class="sr-only">Home</span>
  </a>
  <nav aria-label="Primary">${nav.map(([href,label]) => `<a href="/${href}"${href===file?' aria-current="page"':""}>${label}</a>`).join("")}
    <a class="bulletin-link" href="${sources.trails[1]}">Trail status ↗</a></nav>
</div></header>
<main id="main"><div class="mast-band"><div class="shell">${crumbs}
  <div class="${heroClass}"><div class="mast-copy"><p class="eyebrow">${label}</p>
    <h1>${esc(page.h1)}</h1><p class="lead">${esc(page.lead)}</p>
    ${actions}
    ${byline}</div>${page.image ? figure(page.image, true) : ""}</div>
</div></div>${article ? `<div id="guide-contents" tabindex="-1">${renderBody(body)}</div>` : renderBody(body)}</main>
<footer class="footer"><div class="shell foot-inner"><div><a class="foot-name" href="/">${logoImage(38)}${brand}</a><p>An independent, noncommercial Taiwan mountain journal.</p></div>
  <nav aria-label="Footer"><a href="/routes.html">Route index</a><a href="/faq.html">Hiking FAQ</a><a href="/editorial-policy.html">Editorial standards</a><a href="/credits.html">Image notes &amp; sources</a></nav></div></footer>
</body></html>\n`;
}

await rm(output, { recursive: true, force: true });
await mkdir(output);
for (const [file, page] of Object.entries(pages)) {
  const body = await readFile(new URL(file, root), "utf8");
  await writeFile(new URL(file, output), renderPage(file, page, body));
}
const entries = Object.entries(pages).map(([file, p]) => {
  const photo = p.image ? `<image:image><image:loc>${esc(origin + imagePath(p.image, 1280))}</image:loc></image:image>` : "";
  return `  <url><loc>${esc(origin + pathFor(file))}</loc><lastmod>${p.modified || checked}</lastmod>${photo}</url>`;
});
const sitemap = await readFile(new URL("sitemap.xml", root), "utf8");
await writeFile(new URL("sitemap.xml", output), sitemap.replace("{{ENTRIES}}", entries.join("\n")));
const legacy = await readFile(new URL("article.html", root), "utf8");
await writeFile(new URL("article.html", output), legacy.replaceAll("{{SITE_ORIGIN}}", origin));
const robots = await readFile(new URL("robots.txt", root), "utf8");
await writeFile(new URL("robots.txt", output), robots.replaceAll("{{SITE_ORIGIN}}", origin));
await cp(new URL("assets/", root), new URL("assets/", output), { recursive: true });
console.log(`Built ${Object.keys(pages).length} pages for ${origin} in ${fileURLToPath(output)}`);
