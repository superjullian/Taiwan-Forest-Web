import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { pages, sources, faqGroups } from "./editorial.mjs";
import { articles, latestArticles } from "./articles.mjs";
import { routeGroups, routeIndex } from "./route-index.mjs";
import { icon } from "./icons.mjs";
import { access, humanDate, notice, paiyun, permitMatrixReviewed } from "./facts.mjs";
import { validateCatalog, validateOutput } from "./validate.mjs";

const root = new URL("../", import.meta.url);
const output = new URL("dist/", root);
// Production identity never comes from the request, a preview alias or a developer's port.
const origin = "https://taiwan-forest.com";
if (process.env.VERCEL && !process.env.VERCEL_ENV) {
  throw new Error("Missing VERCEL_ENV. Verify the deployment target before publishing.");
}
const preview = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV !== "production"
  : process.env.SITE_URL?.replace(/\/$/, "") !== origin;
if (!preview && process.env.SITE_URL && process.env.SITE_URL.replace(/\/$/, "") !== origin) {
  throw new Error("Unexpected production SITE_URL. Check the project and canonical domain.");
}
const brand = "ABOVE 3,000";
const siteName = "ABOVE 3,000 — Taiwan Mountain Journal";
const logoPath = "/assets/brand/above-3000.png";
const pixels = value => ({ "@type": "QuantitativeValue", value, unitText: "px" });
const { images: photos } = JSON.parse(await readFile(new URL("scripts/photos.json", root), "utf8"));
const esc = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const pathFor = file => file === "index.html" ? "/" : `/${file}`;
const sourceLink = key => `<a href="${esc(sources[key][1])}">${esc(sources[key][0])}</a>`;
const imagePath = (id, size) => `/assets/images/ai-${id}-${size}.webp`;

function logoImage(size) {
  return `<img class="brand-mark" src="/assets/brand/favicon-96.png" width="${size}" height="${size}" alt="" decoding="async">`;
}

function image(id, sizes, priority = false) {
  return `<img src="${imagePath(id, 640)}" srcset="${imagePath(id, 640)} 640w, ${imagePath(id, 1280)} 1280w" sizes="${sizes}" width="1280" height="800" alt="${esc(photos[id].alt)}" ${priority ? 'fetchpriority="high"' : 'loading="lazy" fetchpriority="low"'} decoding="async">`;
}

// Optimized derivatives are optional so new guides can use the original WebP pair.
function thumbnail(id) {
  const src = "/assets/images/thumbs/ai-" + id + ".webp";
  if (!existsSync(new URL("." + src, root))) return image(id, "164px");
  return `<img src="${src}" width="320" height="200" alt="${esc(photos[id].alt)}" loading="lazy" decoding="async">`;
}

function responsiveImage(id, sizes, priority = false, cover = false) {
  const src = [896, 1280].map(width => `/assets/images/ai-${id}-${width}.avif`)
    .find(path => existsSync(new URL("." + path, root)));
  const fallback = image(id, sizes, priority);
  const media = cover ? ' media="(max-width: 800px), (max-resolution: 1.25dppx)"' : "";
  return src
    ? `<picture><source type="image/avif"${media} srcset="${src}">${fallback}</picture>`
    : fallback;
}

function figure(id, isHero = false) {
  const sizes = isHero ? "(min-width: 1300px) 690px, (min-width: 820px) 53vw, 100vw" : "(min-width: 960px) 744px, 94vw";
  return `<figure class="${isHero ? "cover-photo" : "inline-photo"}">${responsiveImage(id, sizes, isHero, isHero)}
    <figcaption>${esc(photos[id].caption)} <a href="/credits.html#photo-${id}">Image notes</a></figcaption></figure>`;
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
    ${responsiveImage(id, "(min-width: 760px) 305px, 90vw")}
    <figcaption><h3>${esc(p.place)}</h3><p>${esc(p.caption)}</p>
    ${p.sources ? `<p class="source-line">${p.sources.map(sourceLink).join(" · ")}</p>` : ""}
    <a class="original" href="${imagePath(id, 1280)}">View full image<span class="sr-only"> of ${esc(p.place)}</span> ↗</a></figcaption></figure>`).join("\n");
}

function routeUrl(route) {
  return route.official ? sources[route.official][1] : "/" + route.key;
}

function saveButton(route, showText = false) {
  const name = esc(route.name);
  const label = showText ? `<span>Save</span><span class="sr-only"> ${name}</span>` : "";
  const accessibleName = showText ? "" : ` aria-label="Save ${name}"`;
  return `<button type="button" class="save-button${showText ? " with-label" : ""}" hidden data-save="${esc(route.key)}" aria-pressed="false"${accessibleName}>${icon("bookmark")}${label}</button>`;
}

function tripLabel(route) {
  const day = route.categories.includes("day");
  const overnight = route.categories.includes("overnight");
  const type = day && overnight ? "Day or overnight" : day ? "Day hike" : "Overnight";
  const label = day || overnight ? `<span>${icon(day ? "day" : "overnight")}${type}</span>` : "";
  const warning = route.categories.includes("closure") ? `<span class="route-notice">${icon("alert")}Access notice</span>` : "";
  return `<div class="route-kind">${label}${warning}</div>`;
}

function routeRows() {
  return routeIndex.map(route => {
    const [startName, startChinese] = route.trailhead.split(" · ");
    const guide = pages[route.key.split("#")[0]];
    const photo = guide ? `<div class="result-image">${thumbnail(guide.image)}</div>` : "";
    const references = route.indexSources.map(key => `<li>${sourceLink(key)}</li>`).join("");
    return `<li class="route-result${guide ? "" : " agency-result"}" data-route="${route.categories.join(" ")}" data-key="${esc(route.key)}" data-area="${esc(route.area)}" data-aliases="${esc(route.aliases)}">
      ${photo}
      <div class="route-identity">
        ${tripLabel(route)}
        <h3><a href="${esc(routeUrl(route))}">${esc(route.name)}${route.official ? icon("external") : ""} <span lang="zh-Hant">${esc(route.chineseName)}</span></a></h3>
        <p class="trailhead">${icon("pin")}<span><span class="sr-only">Approach </span>${esc(startName)} <span lang="zh-Hant">${esc(startChinese)}</span></span></p>
        ${route.official ? '<span class="agency-label">Official guide</span>' : ""}
      </div>
      <div class="route-planning"><p>${esc(route.indexNote)}</p>
        <details class="route-sources"><summary>Official sources<span class="sr-only"> for ${esc(route.name)}</span>${icon("expand")}</summary><ul>${references}</ul></details>
      </div>
      ${saveButton(route)}
    </li>`;
  }).join("\n");
}

function featuredRoutes() {
  const picks = [
    ["hehuanshan-day-hikes.html#main-peak", "Taroko National Park"],
    ["jiaming-lake-trail.html", "Taitung"],
    ["yushan-north-peak.html", "Yushan National Park"]
  ];
  return picks.map(([key, area], index) => {
    const route = routeIndex.find(item => item.key === key);
    const guide = pages[key.split("#")[0]];
    return `<article class="route-card">
      <div class="card-photo">${responsiveImage(guide.image, "(min-width: 1250px) 400px, (min-width: 801px) 30vw, 90vw", index === 0)}
      </div>
      <div class="card-copy">
        <div class="card-meta">${tripLabel(route)}<span>${area}</span></div>
        <h3><a href="${esc(routeUrl(route))}">${esc(route.name)} ${icon("arrow")}</a></h3>
        <p lang="zh-Hant">${esc(route.chineseName)}</p>
      </div>
      ${saveButton(route)}
    </article>`;
  }).join("\n");
}

function articleCards(items, home = false) {
  const heading = home ? "h3" : "h2";
  const cards = items.map((story, i) => {
    const sizes = i === 0 ? "(min-width: 1300px) 600px, (min-width: 801px) 43vw, 90vw" : "(min-width: 801px) 200px, 90vw";
    return `<article class="story-card">
      <div class="card-photo">${responsiveImage(story.image, sizes, !home && i === 0)}</div>
      <div class="story-copy">
        <p class="eyebrow">${esc(story.topic)} · <span lang="zh-Hant">${esc(story.chineseName)}</span></p>
        <${heading}><a href="/${esc(story.file)}">${esc(story.h1)}</a></${heading}>
        <p class="story-deck">${esc(story.description)}</p>
        <div class="story-meta"><time datetime="${story.published}">${humanDate(story.published)}</time>
          <span aria-hidden="true">Read article ${icon("arrow")}</span></div>
      </div>
    </article>`;
  });
  return `<div class="story-list">${cards.join("\n")}</div>`;
}

function regionalGuides() {
  return routeGroups.map(group => {
    const routes = routeIndex.filter(route => route.area === group.id);
    const links = routes.map(route => {
      const notice = route.categories.includes("closure")
        ? `<span class="access-note">${icon("alert")}${esc(route.indexNote)}</span>` : "";
      const external = route.official ? `<span class="agency-label">Official guide ${icon("external")}</span>` : "";
      return `<li><a href="${esc(routeUrl(route))}">${esc(route.name)} <span lang="zh-Hant">${esc(route.chineseName)}</span>${external}</a>${notice}</li>`;
    });
    return `<details class="regional-group">
      <summary>
        <span class="region-photo">${thumbnail(group.image)}</span>
        <span class="region-name">${esc(group.name)}</span><span class="region-count">${routes.length} routes</span>${icon("expand")}
      </summary>
      <div class="regional-content"><ul>${links.join("")}</ul>
        <a class="arrow-link" href="/routes.html?area=${group.id}#index">Compare all ${routes.length} routes ${icon("arrow")}</a>
      </div>
    </details>`;
  }).join("\n");
}

function renderBody(template, citations) {
  return template.replace(/\{\{(\w+)(?::([\w-]+))?\}\}/g, (_, type, id) => {
    if ((type === "source" || type === "sourceUrl") && Object.hasOwn(sources, id)) {
      citations.add(sources[id][1]);
      return type === "source" ? sourceLink(id) : esc(sources[id][1]);
    }
    if (type === "figure" && photos[id]) return figure(id);
    if (type === "notice" && Object.hasOwn(access, id)) return esc(notice(id));
    if (type === "reviewDate" && Object.hasOwn(access, id)) return humanDate(access[id].reviewed);
    if (type === "paiyunFee") return esc(paiyun.fee);
    if (type === "permitMatrixDate") return humanDate(permitMatrixReviewed);
    if (type === "paiyunDate") return humanDate(paiyun.reviewed);
    if (type === "paiyunAdvance") return esc(paiyun.advance);
    if (type === "icon") return icon(id);
    if (type === "featured") return featuredRoutes();
    if (type === "latestArticles") return articleCards(latestArticles, true);
    if (type === "allArticles") return articleCards(articles);
    if (type === "routeCount") return String(routeIndex.length);
    if (type === "savePeak") {
      const entry = routeIndex.find(route => route.key === "hehuanshan-day-hikes.html#" + id);
      return saveButton(entry, true);
    }
    if (type === "questions") return faqSection();
    if (type === "faqNav") return faqGroups.map(group => `<a href="#${esc(group.id)}">${esc(group.title)}</a>`).join("");
    if (type === "credits") return credits();
    if (type === "routeRows") return routeRows();
    if (type === "routeAreas") return routeGroups.map(group => `<option value="${esc(group.id)}">${esc(group.name)}</option>`).join("");
    if (type === "regionalGuides") return regionalGuides();
    throw new Error(`Unknown template field ${type}:${id}`);
  });
}
function breadcrumbs(file, page) {
  if (file === "index.html") return [];
  const zh = page.lang === "zh-Hant-TW";
  return [
    { name: zh ? "首頁" : "Home", item: "/" },
    ...(page.section === "articles" ? [{ name: "Articles", item: "/articles.html" }]
      : page.type === "Article" ? [{ name: "Route index", item: "/routes.html" }] : []),
    { name: page.name, item: pathFor(file) }
  ];
}

function graph(file, p, canonical, citations) {
  const site = { "@type": "WebSite", "@id": origin + "/#website", name: siteName, alternateName: brand, url: origin + "/", inLanguage: "en", publisher: { "@id": origin + "/#publisher" } };
  const org = {
    "@type": "Organization", "@id": origin + "/#publisher", name: brand, url: origin + "/editorial-policy.html",
    logo: origin + logoPath,
  };
  const page = { "@type": p.type === "Article" ? "WebPage" : p.type, "@id": canonical + "#webpage", url: canonical, name: p.title, description: p.description, inLanguage: p.lang || "en",
    isPartOf: { "@id": site["@id"] }, publisher: { "@id": org["@id"] }, dateModified: p.modified };
  const nodes = [site, org, page];
  if (file === "editorial-policy.html") page.about = { "@id": org["@id"] };
  if (p.image) {
    page.primaryImageOfPage = { "@id": origin + "/credits.html#photo-" + p.image };
    nodes.push(photoNode(p.image));
  }
  const crumbs = breadcrumbs(file, p);
  if (crumbs.length) {
    page.breadcrumb = { "@id": canonical + "#breadcrumbs" };
    nodes.push({ "@type": "BreadcrumbList", ...page.breadcrumb, itemListElement: crumbs.map(({ name, item }, i) =>
      ({ "@type": "ListItem", position: i + 1, name, item: origin + item })) });
  }
  if (p.type === "Article") {
    page.datePublished = p.published;
    page.lastReviewed = p.reviewed;
    page.mainEntity = { "@id": canonical + "#article" };
    nodes.push({ "@type": "Article", ...page.mainEntity, url: canonical, headline: p.h1, description: p.description, inLanguage: page.inLanguage,
      mainEntityOfPage: { "@id": page["@id"] }, image: page.primaryImageOfPage, author: { "@id": org["@id"] }, publisher: { "@id": org["@id"] },
      datePublished: p.published, dateModified: p.modified, citation: [...citations],
      ...(p.section === "articles" ? { articleSection: p.topic, isPartOf: {
        "@type": "CollectionPage", "@id": origin + "/articles.html#webpage", url: origin + "/articles.html", name: pages["articles.html"].title
      } } : {}) });
  }
  if (file === "articles.html") {
    page.mainEntity = { "@id": canonical + "#article-list" };
    nodes.push({
      "@type": "ItemList", ...page.mainEntity, name: p.h1, numberOfItems: articles.length,
      itemListElement: articles.map((article, i) => ({
        "@type": "ListItem", position: i + 1, name: article.h1, url: origin + pathFor(article.file)
      }))
    });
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
  if (p.type === "FAQPage") page.mainEntity = faqGroups.flatMap(g => g.questions.map(([id, q, a, refs]) => ({
    "@type": "Question", "@id": canonical + "#" + id, name: q,
    acceptedAnswer: { "@type": "Answer", text: a, citation: refs.map(key => sources[key][1]) }
  })));
  if (file === "credits.html") {
    page.hasPart = Object.keys(photos).map(photoNode);
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replaceAll("<", "\\u003c");
}

function photoNode(id) {
  const photo = photos[id];
  const url = origin + imagePath(id, 1280);
  return {
    "@type": "ImageObject", "@id": origin + "/credits.html#photo-" + id, name: photo.place, caption: photo.caption,
    url, contentUrl: url, width: pixels(1280), height: pixels(800),
    description: photo.alt, creator: { "@id": origin + "/#publisher" },
    creditText: brand,
    license: origin + "/usage-policy.html",
    acquireLicensePage: origin + "/usage-policy.html#contact"
  };
}

const nav = [["routes.html", "Routes"], ["articles.html", "Articles"], ["faq.html", "Hiking FAQ"], ["editorial-policy.html", "About"]];

function header(file) {
  const links = nav.map(([href, label]) => {
    const current = href === file ? "page" : href === "articles.html" && pages[file]?.section === "articles" ? "true" : "";
    return `<a href="/${href}"${current ? ` aria-current="${current}"` : ""}>${label}</a>`;
  });
  return `<header lang="en" class="bar"><div class="shell bar-inner">
    <a class="wordmark" href="/">${logoImage(58)}<span>${brand}</span><span class="sr-only">Home</span></a>
    <nav id="primary-nav" aria-label="Primary">${links.join("")}
      <a class="bulletin-link" href="${esc(sources.trails[1])}">Trail status ${icon("external")}</a>
    </nav>
    <a class="saved-link" href="/routes.html?saved=1" hidden>${icon("bookmark")}Saved<span data-saved-count hidden></span></a>
    <button type="button" class="menu-toggle" aria-controls="primary-nav" aria-expanded="false" aria-label="Open menu" hidden>${icon("menu")}${icon("close")}</button>
  </div></header>`;
}

function homeMast(page) {
  const scenes = [
    [page.image, "Qilai Ridge", "奇萊山", "qilai-main-north-peaks.html"],
    ["daba-base", "Dabajianshan", "大霸尖山", "daba-base-via-guanwu.html"],
    ["nanhu-cirque", "Nanhu Cirque", "南湖圈谷", "nanhu-main-peak.html"]
  ];
  const options = routeIndex.map(route => ({
    name: route.name, chinese: route.chineseName, start: route.trailhead,
    aliases: route.aliases, url: routeUrl(route)
  }));
  return `<div class="home-mast">
    <div class="landscapes">${scenes.map(([id], i) => i === 0
      ? `<picture><source media="(min-width: 820px)" srcset="/assets/images/ai-qilai-sunrise-panorama.webp"><source type="image/avif" srcset="/assets/images/ai-qilai-sunrise-1280.avif">${image(id, "100vw", true)}</picture>`
      : `<picture hidden>${image(id, "100vw")}</picture>`).join("")}</div>
    <div class="shell home-mast-inner">
      <div class="home-copy">
        <p class="kicker">${esc(page.label)}</p>
        <h1>${esc(page.h1).replace("high mountains.", "<em>high mountains.</em>")}</h1>
        <p class="lead">${esc(page.lead)}</p>
        <form class="finder" role="search" action="/routes.html" method="get" hidden>
          <div class="search-box">${icon("search")}
            <label for="home-query" class="sr-only">Search hiking routes in English or Chinese</label>
            <input id="home-query" name="q" type="search" aria-autocomplete="list" aria-controls="suggestions" role="combobox" aria-expanded="false" placeholder="Search trails" autocomplete="off">
            <button type="submit" aria-label="Search routes">${icon("arrow")}</button>
          </div>
          <div class="suggestion-panel" hidden>
            <ul id="suggestions" role="listbox" aria-label="Matching routes"></ul>
            <p role="status" hidden>No matching routes. Try a different mountain or trailhead.</p>
            <button class="more-results" type="submit" hidden></button>
          </div>
        </form>
        <script type="application/json" id="search-data">${JSON.stringify(options).replaceAll("<", "\\u003c")}</script>
        <noscript><a class="button" href="/routes.html">Browse all routes ${icon("arrow")}</a></noscript>
        <nav class="popular" aria-label="Browse by trip">
          <a href="/routes.html?type=day">${icon("day")}Day hikes</a>
          <a href="/routes.html?type=overnight">${icon("overnight")}Overnight</a>
          <a href="/routes.html?type=closure">${icon("alert")}Access notices</a>
        </nav>
      </div>
      <div class="scene-tools">
        <div aria-live="polite" aria-atomic="true">${scenes.map(([id, name, zh, file], i) =>
          `<div class="scene-info"${i ? " hidden" : ""}>
            <a href="/${file}">${icon("pin")}${esc(name)} <span lang="zh-Hant">${zh}</span></a>
            <a href="/credits.html#photo-${id}">Image notes</a>
          </div>`).join("")}</div>
        <div class="scene-switch" hidden>
          <button type="button" aria-label="Previous landscape">${icon("previous")}</button>
          <button type="button" aria-label="Next landscape">${icon("next")}</button>
        </div>
      </div>
    </div>
  </div>`;
}

function pageMast(file, page) {
  const article = page.type === "Article";
  const heading = page.headingParts
    ? page.headingParts.map(part => `<span style="display:inline-block">${esc(part)}</span>`).join("")
    : esc(page.h1);
  const label = page.label.split(" · ").map(part => /[\p{Script=Han}]/u.test(part) ? `<span lang="zh-Hant">${esc(part)}</span>` : esc(part)).join(" · ");
  const zh = page.lang === "zh-Hant-TW";
  const trail = breadcrumbs(file, page).map(({ name, item }) => item === pathFor(file)
    ? `<span aria-current="page">${esc(name)}</span>` : `<a href="${item}">${esc(name)}</a>`);
  const crumbs = `<nav class="crumbs" aria-label="${zh ? "導覽路徑" : "Breadcrumb"}">${trail.join(icon("next"))}</nav>`;
  const time = iso => `<time datetime="${iso}">${humanDate(iso, page.lang)}</time>`;
  let dates = `${zh ? "更新日期" : "Updated"} ${time(page.modified)}`;
  if (article) {
    const { published, modified, reviewed } = page;
    const checked = esc(page.reviewLabel || "sources checked");
    const firstDay = published.slice(0, 10), lastDay = modified.slice(0, 10);
    dates = `<a href="/editorial-policy.html">${brand}</a> · Published${reviewed === firstDay ? " and " + checked : ""} ${time(published)}`;
    if (lastDay !== firstDay) dates += `<br>Updated${reviewed === lastDay ? " and " + checked : ""} ${time(modified)}`;
    if (reviewed !== firstDay && reviewed !== lastDay) dates += ` · ${checked} ${time(reviewed)}`;
  } else if (file === "routes.html") {
    dates += ` · Route notes checked ${time(page.reviewed)} unless dated separately. Confirm access before departure.`;
  }
  const review = `<p class="review">${dates}</p>`;
  const route = routeIndex.find(item => item.key === file);
  let actions = "";
  if (article) {
    const jump = page.accessSection
      ? `<a class="button attention" href="#${esc(page.accessSection)}">${icon("alert")}Access notice</a>`
      : `<a class="button" href="#guide-contents">In this ${page.section === "articles" ? "article" : "guide"} ${icon("down")}</a>`;
    actions = `<div class="mast-actions">${jump}${route ? saveButton(route, true) : ""}</div>`;
  }
  if (file === "credits.html") actions = `<div class="mast-actions"><a class="arrow-link" href="#sources">Official planning sources ${icon("down")}</a></div>`;
  return `<div class="mast-band"><div class="shell">${crumbs}
    <div class="mast ${article ? "mast-with-photo" : "mast-text"}">
      <div class="mast-copy">${file === "routes.html" ? "" : `<p class="kicker">${label}</p>`}
        <h1>${heading}</h1>${file === "routes.html" ? "" : `<p class="lead">${esc(page.lead)}</p>`}
        ${actions}${review}
      </div>
      ${page.image ? figure(page.image, true) : ""}
    </div>
  </div></div>`;
}

function renderPage(file, page, body) {
  const home = file === "index.html";
  const article = page.type === "Article";
  const canonical = origin + pathFor(file);
  const title = `${page.title} | ${brand}`;
  const shareUrl = `${origin}/assets/images/ai-${page.share}-share.jpg`;
  const shareAlt = page.shareAlt || photos[page.share]?.alt;
  const pageClass = home ? "home" : article ? "guide" : file.slice(0, -5);
  const citations = new Set();
  const content = renderBody(body, citations);
  const unavailable = file === "404.html";
  return `<!doctype html>
<html lang="${esc(page.lang || "en")}"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title><meta name="description" content="${esc(page.description)}">
  <meta name="robots" content="${preview || unavailable ? "noindex,follow" : "max-image-preview:large"}"><meta name="theme-color" content="#13231c">
  <link rel="stylesheet" href="/assets/css/style.css">
  <script defer fetchpriority="high" src="/assets/js/main.js"></script>
  <link rel="preload" href="/assets/fonts/stix-two-text-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/assets/fonts/dm-sans-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="icon" href="/assets/brand/favicon.ico" sizes="16x16 32x32 48x48">
  <link rel="icon" href="/assets/brand/favicon-96.png" type="image/png" sizes="96x96">
  <link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png" sizes="180x180">
  ${unavailable ? "" : `<link rel="canonical" href="${esc(canonical)}">
  <meta property="og:type" content="${article ? "article" : "website"}"><meta property="og:locale" content="${page.lang === "zh-Hant-TW" ? "zh_TW" : "en_US"}">
  ${page.section === "articles" ? `<meta property="article:section" content="${esc(page.topic)}"><meta property="article:published_time" content="${page.published}"><meta property="article:modified_time" content="${page.modified}">` : ""}
  <meta property="og:site_name" content="${esc(siteName)}"><meta property="og:url" content="${esc(canonical)}">
  <meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(page.description)}">
  <meta property="og:image" content="${esc(shareUrl)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(shareAlt)}">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(page.description)}"><meta name="twitter:image" content="${esc(shareUrl)}"><meta name="twitter:image:alt" content="${esc(shareAlt)}">
  <script type="application/ld+json">${graph(file, page, canonical, citations)}</script>`}
</head><body id="top" class="${pageClass}">
<a class="skip-link" href="#main">${page.lang === "zh-Hant-TW" ? "跳至主要內容" : "Skip to content"}</a>
${header(file)}
<main id="main">
  ${unavailable ? "" : home ? homeMast(page) : pageMast(file, page)}
  ${article ? `<div id="guide-contents" tabindex="-1">${content}</div>` : content}
</main>
<footer class="footer" lang="en"><div class="shell foot-inner">
  <div><a class="wordmark" href="/">${logoImage(50)}<span>${brand}</span></a><p>An independent Taiwan mountain journal.</p></div>
  <nav aria-label="Footer"><a href="/routes.html">Route index</a><a href="/articles.html">Articles</a><a href="/faq.html">Hiking FAQ</a><a href="/editorial-policy.html">Editorial standards</a><a href="/credits.html">Image notes &amp; sources</a><a href="/usage-policy.html" lang="zh-Hant">使用規則</a></nav>
  <a class="to-top" href="#top" aria-label="Back to top">${icon("down")}</a>
</div></footer>
<p class="toast" lang="en" role="status" aria-live="polite"></p>
</body></html>\n`;
}

validateCatalog({ pages, sources, faqGroups, routeIndex, routeGroups, photos });
const documents = new Map();
for (const [file, page] of Object.entries(pages)) {
  const body = await readFile(new URL(file, root), "utf8");
  documents.set(pathFor(file), renderPage(file, page, body));
}
const entries = Object.entries(pages).map(([file, p]) => {
  const photo = p.image ? `<image:image><image:loc>${esc(origin + imagePath(p.image, 1280))}</image:loc></image:image>` : "";
  return `  <url><loc>${esc(origin + pathFor(file))}</loc><lastmod>${p.modified.slice(0, 10)}</lastmod>${photo}</url>`;
});
const sitemap = await readFile(new URL("sitemap.xml", root), "utf8");
const legacy = await readFile(new URL("article.html", root), "utf8");
documents.set("/404.html", renderPage("404.html", {
  title: "Page not found", description: "Find a Taiwan hiking route, look up permits or return to the journal."
}, `<div class="shell mast mast-text">
  <p class="kicker">Error 404</p><h1>Page not found</h1>
  <p class="lead">Try the English or Chinese trail name in the route index, or browse questions about permits and mountain huts.</p>
  <div class="mast-actions"><a class="button" href="/routes.html">Find a route ${icon("arrow")}</a><a href="/faq.html">Hiking FAQ</a></div>
</div>`));
const robots = await readFile(new URL("robots.txt", root), "utf8");
const { redirects } = JSON.parse(await readFile(new URL("vercel.json", root), "utf8"));
const exists = path => existsSync(new URL("." + path, root));
const assets = validateOutput({ documents, origin, preview, redirects, exists });
// Keep local drafts and exports out of the public tree. Include the logo and
// font licenses even when they are only referenced from JSON-LD or CSS.
assets.add(logoPath);
assets.add("/assets/fonts/dm-sans-LICENSE.txt");
assets.add("/assets/fonts/stix-two-text-LICENSE.txt");
const css = await readFile(new URL("assets/css/style.css", root), "utf8");
for (const match of css.matchAll(/url\(["']?(\/assets\/[^"')]+)["']?\)/g)) {
  assets.add(new URL(match[1], origin).pathname);
}
for (const path of assets) {
  if (!path.startsWith("/assets/") || !exists(path)) throw new Error(`Missing asset: ${path}`);
}

await rm(output, { recursive: true, force: true });
await mkdir(output);
for (const [path, html] of documents) {
  await writeFile(new URL(path === "/" ? "index.html" : path.slice(1), output), html);
}
await writeFile(new URL("sitemap.xml", output), sitemap.replace("{{ENTRIES}}", entries.join("\n")));
await writeFile(new URL("article.html", output), legacy.replaceAll("{{SITE_ORIGIN}}", origin));
await writeFile(new URL("robots.txt", output), robots.replaceAll("{{SITE_ORIGIN}}", origin));
for (const path of assets) await cp(new URL("." + path, root), new URL("." + path, output));
console.log(`Built ${Object.keys(pages).length} pages for ${origin} (${preview ? "noindex" : "production"}) in ${fileURLToPath(output)}`);
