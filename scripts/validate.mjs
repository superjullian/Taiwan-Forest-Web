import assert from "node:assert/strict";
import { articles } from "./articles.mjs";

const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Taipei" }).format(new Date());
const types = new Set(["WebPage", "Article", "CollectionPage", "FAQPage", "AboutPage"]);

function required(value, field) {
  assert(typeof value === "string" && value.trim() && !/\b(?:undefined|null|NaN)\b|{{|}}|(?:localhost|\.vercel\.app|\.test)\b/.test(value),
    `Invalid or missing ${field}`);
}

function date(value, name) {
  required(value, name);
  assert(/^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().slice(0, 10) === value && value <= today, name);
}

// A calendar date is sufficient when no time is documented. For timestamped
// editorial releases, keep Taiwan local days consistent with the visible dates.
function publicationDate(value, name) {
  required(value, name);
  date(value.slice(0, 10), name);
  if (value.length !== 10) {
    assert(/^T([01]\d|2[0-3]):[0-5]\d:[0-5]\d\+08:00$/.test(value.slice(10)) &&
      Date.parse(value) <= Date.now(), name);
  }
}

function unique(values, label) {
  const seen = new Set();
  for (const value of values) {
    assert(!seen.has(value), `Duplicate ${label}: ${value}`);
    seen.add(value);
  }
}

export function validateCatalog({ pages, photos, sources, routeIndex, routeGroups, faqGroups }) {
  const refs = (keys, label) => {
    assert(Array.isArray(keys) && keys.length && keys.every(key => Object.hasOwn(sources, key)), label + " sources");
  };
  for (const [id, [label, url]] of Object.entries(sources)) {
    required(label, id);
    required(url, id);
    const u = new URL(url);
    assert(u.protocol === "https:" && !u.username && !u.password && !/^(127\.|0\.0\.0\.0|\[::1\]|example\.)/.test(u.hostname), id);
  }
  for (const [id, photo] of Object.entries(photos)) {
    for (const key of ["place", "alt", "caption"]) required(photo[key], id + "." + key);
    refs(photo.sources, id);
  }
  unique(articles.map(a => a.file), "article URL");
  assert(articles.every(a => pages[a.file]?.section === "articles"), "Article URL conflicts with another page");
  const stories = Object.values(pages).filter(page => page.section === "articles");
  unique(stories.map(p => p.slot), "article slot");
  for (const [file, p] of Object.entries(pages)) {
    assert(/^[a-z0-9-]+\.html$/.test(file) && !["404.html", "article.html"].includes(file), file);
    assert(types.has(p.type) && (p.lang === undefined || ["en", "zh-Hant-TW"].includes(p.lang)), file);
    assert(!p.draft && !p.preview && (p.status === undefined || p.status === "published"), file + " is not public");
    for (const key of ["title", "description", "name", "label", "lead"]) required(p[key], file + "." + key);
    if (p.type === "Article" || file === "index.html") required(p.h1, file + ".h1");
    required(p.headingParts?.join("") ?? p.h1, file + ".heading");
    assert(p.title !== p.description && Object.hasOwn(photos, p.share), file + " metadata");
    if (p.lang === "zh-Hant-TW") required(p.shareAlt, file + ".shareAlt");
    publicationDate(p.modified, file + ".modified");
    if (p.image || p.type === "Article" || file === "index.html") assert(Object.hasOwn(photos, p.image), file + " image");
    if (p.type === "Article") {
      publicationDate(p.published, file + ".published");
      const length = Math.min(p.published.length, p.modified.length);
      assert(p.published.slice(0, length) <= p.modified.slice(0, length), file + " publication date");
      const inRoutes = routeIndex.some(r => r.key.split("#")[0] === file);
      if (p.section === "articles") {
        assert(!inRoutes && p.file === file, file + " article directory");
        required(p.topic, file + ".topic");
        required(p.chineseName, file + ".chineseName");
        if (p.slot !== "launch") {
          date(p.slot, file + ".slot");
          assert([1, 3].includes(new Date(p.slot).getUTCDay()) && p.slot <= p.published.slice(0, 10), file + " invalid article slot");
        }
      } else {
        assert(inRoutes, file + " missing from directory");
      }
    }
    if (p.type === "Article" || file === "routes.html") date(p.reviewed, file + ".reviewed");
  }
  for (const key of ["title", "description"]) unique(Object.values(pages).map(p => p[key].trim().toLowerCase()), key);
  unique(Object.values(pages).map(p => (p.headingParts?.join("") ?? p.h1).trim().toLowerCase()), "heading");
  unique(routeGroups.map(r => r.id), "area");
  unique(routeIndex.map(r => r.key), "route");
  for (const route of routeIndex) {
    const file = route.key.split("#")[0];
    assert(route.official ? Object.hasOwn(sources, route.official) : pages[file]?.type === "Article", route.key);
    assert(route.trailhead.split(" · ").length === 2 && route.trailhead.split(" · ").every(s => s.trim()) && route.categories.length &&
      route.categories.every(k => ["day", "overnight", "closure"].includes(k)), route.key);
    for (const k of ["name", "chineseName", "indexNote", "trailhead"]) required(route[k], route.key + "." + k);
    refs(route.indexSources, route.key);
  }
  for (const group of faqGroups) {
    required(group.title, group.id);
    for (const [id, q, a, keys] of group.questions) {
      required(q, id); required(a, id); refs(keys, id);
    }
  }
}

// Check the generator's own markup before replacing any files in dist.
export function validateOutput({ documents, origin, exists, redirects, preview }) {
  const ids = new Map();
  const links = new Map();
  const assets = new Set();
  for (const [path, html] of documents) {
    assert(!/\b(?:undefined|NaN)\b|{{|localhost|\.vercel\.app/.test(html), path + " unresolved output");
    assert(!/\bAI[\s-]*(?:generated|illustration|image|artwork)\b|AI\s*(?:生成|示意)/i.test(html), path + " image label");
    const anchors = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
    unique(anchors, path + " id");
    ids.set(path, new Set(anchors));
    links.set(path, new Set());
    assert.equal(html.match(/<h1\b/g)?.length, 1, path + " h1");
    assert.equal(html.match(/<title>/g)?.length, 1, path + " title");
    const error = path === "/404.html";
    assert.equal(html.includes('name="robots" content="noindex'), preview || error, path + " robots");
    assert.equal((html.match(/rel="canonical"/g) || []).length, error ? 0 : 1, path + " canonical");
    if (error) continue;
    assert(html.includes('rel="canonical" href="' + origin + path + '"'), path);
    assert(html.includes('property="og:url" content="' + origin + path + '"'), path);
    const share = html.match(/property="og:image" content="([^"]+)"/)?.[1];
    assert(share?.startsWith(origin + "/assets/") && exists(share.slice(origin.length)), path + " share image");
    assets.add(new URL(share).pathname);
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/g)];
    assert.equal(blocks.length, 1, path + " JSON-LD");
    const nodes = JSON.parse(blocks[0][1])["@graph"];
    unique(nodes.map(n => n["@id"]), path + " node");
    const article = nodes.find(n => n["@type"] === "Article");
    if (article) {
      assert(article.citation.length && html.includes("<article") && html.includes("<h2"), path + " missing article or sources");
      const cited = [...html.split("<article")[1].split("</article>")[0].matchAll(/href="(https:\/\/[^"]+)"/g)]
        .map(m => m[1].replaceAll("&amp;", "&"));
      assert.deepEqual(new Set(article.citation), new Set(cited), path + " article citations");
    }
  }
  function target(from, raw) {
    const url = new URL(raw.replaceAll("&amp;", "&"), origin + from);
    if (url.protocol === "mailto:") return;
    assert(url.protocol === "https:" && !url.username && !url.password, from + " invalid link " + raw);
    if (url.origin !== origin) return;
    const path = url.pathname;
    if (path.startsWith("/assets/")) {
      assert(exists(path), from + " missing asset " + path);
      assets.add(path);
      return;
    }
    assert(ids.has(path), from + " unknown target " + raw);
    if (url.hash) assert(ids.get(path).has(decodeURIComponent(url.hash.slice(1))), from + " missing fragment " + raw);
    links.get(from)?.add(path);
  }
  for (const [path, html] of documents) {
    for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
      assert(m[1], path + " blank link");
      target(path, m[1]);
    }
    for (const m of html.matchAll(/\ssrcset="([^"]+)"/g)) {
      for (const candidate of m[1].split(",")) target(path, candidate.trim().split(/\s/)[0]);
    }
  }
  const reachable = new Set(["/"]);
  for (const path of reachable) for (const next of links.get(path)) reachable.add(next);
  for (const path of documents.keys()) assert(path === "/404.html" || reachable.has(path), "Orphan " + path);
  for (const { source, destination, has } of redirects) {
    if (has || source.includes(":")) continue;
    assert(!documents.has(source), "Redirect hides a published page " + source);
    target(source, destination);
  }
  return assets;
}
