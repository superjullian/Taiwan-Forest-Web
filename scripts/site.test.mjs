// Run with node --test scripts/site.test.mjs. Each build uses a disposable copy.
import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { pages, faqGroups, sources } from "./editorial.mjs";
import { articles } from "./articles.mjs";
import { routeGroups, routeIndex } from "./route-index.mjs";
import { validateCatalog } from "./validate.mjs";
import { humanDate } from "./facts.mjs";

const src = new URL("../", import.meta.url);
const root = mkdtempSync(join(tmpdir(), "forest-tests-"));
const origin = "https://taiwan-forest.com";
const read = file => readFileSync(join(root, "dist", file), "utf8");
const photos = JSON.parse(readFileSync(new URL("scripts/photos.json", src))).images;
function build(env) {
  return spawnSync(process.execPath, ["scripts/build.mjs"], {
    cwd: root, encoding: "utf8", env: { VERCEL: "1", VERCEL_ENV: "production", ...env }
  });
}
before(() => {
  for (const file of [...Object.keys(pages), "assets", "scripts", "robots.txt", "sitemap.xml", "article.html", "vercel.json"]) {
    cpSync(new URL(file, src), join(root, file), { recursive: true });
  }
  writeFileSync(join(root, "draft.html"), "Unpublished notes");
  writeFileSync(join(root, "assets/images/draft.jpg"), "Unpublished illustration");
});
after(() => rmSync(root, { recursive: true, force: true }));

test("production links, dates, metadata and public inventory", () => {
  const result = build({ VERCEL_PROJECT_PRODUCTION_URL: "alias.vercel.app" });
  assert.equal(result.status, 0, result.stderr);
  const sitemap = read("sitemap.xml");
  assert.equal(sitemap.match(/<loc>/g).length, Object.keys(pages).length);
  assert(!existsSync(join(root, "dist/draft.html")));
  assert(!existsSync(join(root, "dist/assets/images/draft.jpg")));
  assert(!existsSync(join(root, "dist/scripts")));
  for (const [file, page] of Object.entries(pages)) {
    const html = read(file);
    assert(!/AI[-\s]*(?:generated|illustration|生成|示意)|image-flag|image-label/i.test(html), file);
    assert(html.includes('href="/articles.html"'), file);
    const canonical = origin + (file === "index.html" ? "/" : "/" + file);
    assert(sitemap.includes(`<loc>${canonical}</loc><lastmod>${page.modified.slice(0, 10)}</lastmod>`), file);
    assert(!html.includes("noindex"));
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])["@graph"];
    const node = graph.find(n => n["@id"] === canonical + "#webpage");
    assert.equal(node.inLanguage, page.lang || "en");
    assert.equal(node.dateModified, page.modified);
    assert.equal(node.description, page.description);
    if (page.type === "Article") {
      const article = graph.find(n => n["@type"] === "Article");
      assert.equal(article.headline, page.h1);
      assert.equal(article.datePublished, page.published);
      assert.equal(article.dateModified, page.modified);
      assert.equal(node.lastReviewed, page.reviewed);
      assert(html.includes(`datetime="${page.published}">${humanDate(page.published)}</time>`));
      for (const date of [page.modified, page.reviewed]) assert(html.includes(`datetime="${date.slice(0, 10)}`));
      assert.equal(graph.find(n => n["@id"] === article.image["@id"]).contentUrl,
        origin + "/assets/images/ai-" + page.image + "-1280.webp");
    }
    for (const image of [...graph, ...(node.hasPart ?? [])].filter(i => i["@type"] === "ImageObject")) {
      assert.equal(image.creditText, "ABOVE 3,000");
      assert.equal(image.license, origin + "/usage-policy.html");
      assert.equal(image.acquireLicensePage, image.license + "#contact");
      assert(read("usage-policy.html").includes('id="contact"'));
    }
    if (file === "routes.html") {
      const list = graph.find(n => n["@type"] === "ItemList");
      assert.equal(list.numberOfItems, routeIndex.length);
      assert.equal(list.itemListElement.length, list.numberOfItems);
    }
    if (file === "faq.html") {
      assert.deepEqual(node.mainEntity.map(q => q.acceptedAnswer.text), faqGroups.flatMap(g => g.questions.map(q => q[2])));
    }
  }
  assert(read("404.html").includes("noindex"));
  assert(!read("404.html").includes('rel="canonical"'));
  assert.equal(read("robots.txt").trim(), `User-agent: GPTBot
User-agent: ClaudeBot
Disallow: /

User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml`);
});

test("article directory, home links, timestamps and breadcrumbs match the visible stories", () => {
  assert.equal(build({}).status, 0);
  const graph = file => JSON.parse(read(file).match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])["@graph"];
  const archive = graph("articles.html");
  const list = archive.find(n => n["@type"] === "ItemList");
  assert.equal(archive.find(n => n["@type"] === "CollectionPage").mainEntity["@id"], list["@id"]);
  assert.equal(list.numberOfItems, articles.length);
  assert.deepEqual(list.itemListElement.map(i => i.url), articles.map(a => origin + "/" + a.file));
  const cards = file => [...read(file).matchAll(/<article class="story-card">[\s\S]*?<a href="\/([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(cards("articles.html"), articles.map(a => a.file));
  assert.deepEqual(cards("index.html"), cards("articles.html").slice(0, 3));
  assert.equal(pages["articles.html"].modified, articles.map(a => a.modified).sort().at(-1));
  for (const { file, topic, published } of articles) {
    const nodes = graph(file);
    assert.equal(nodes.find(n => n["@type"] === "Article").articleSection, topic);
    assert.equal(nodes.find(n => n["@type"] === "BreadcrumbList").itemListElement[1].item, origin + "/articles.html");
    assert(read(file).includes('property="article:published_time" content="' + published + '"'));
    assert(read(file).includes('href="/articles.html">Articles</a>'));
    assert(!read(file).includes("data-save="));
    assert(!read("routes.html").includes('href="/' + file + '"'));
  }
});

test("each scheduled Taipei date accepts one Monday or Wednesday feature", () => {
  const copy = structuredClone(pages);
  const check = () => validateCatalog({ pages: copy, sources, photos, routeGroups, routeIndex, faqGroups });
  const first = copy["taiwan-100-peaks-baiyue.html"];
  const sample = { ...first, file: "test-article.html", title: "Test title", h1: "Test heading", description: "Test description" };
  copy[sample.file] = sample;
  assert.throws(check, /Duplicate article slot/);
  sample.slot = "2026-12-13";
  assert.throws(check, /invalid article slot/);
  sample.slot = "2026-12-09";
  check();
  first.slot = sample.slot;
  assert.throws(check, /Duplicate article slot/);
});

test("image labels cannot creep back into shared alt text or social previews", () => {
  const file = join(root, "scripts/photos.json");
  const original = readFileSync(file, "utf8");
  try {
    writeFileSync(file, original.replace('"alt": "', '"alt": "AI-generated illustration. '));
    assert.match(build({}).stderr, /image label/);
  } finally {
    writeFileSync(file, original);
  }
});

test("early morning releases keep the Taipei calendar day and support date-only entries", () => {
  assert.equal(humanDate("2026-12-02T07:24:53+08:00"), "December 2, 2026");
  const copy = structuredClone(pages);
  Object.assign(copy["yushan-permit-guide.html"], { published: "2026-11-29", modified: "2026-12-13" });
  validateCatalog({ pages: copy, sources, photos, routeGroups, routeIndex, faqGroups });
});

test("previews are noindex and never use the build hostname as canonical", () => {
  const result = build({ VERCEL_ENV: "preview", SITE_URL: "https://staging.vercel.app" });
  assert.equal(result.status, 0, result.stderr);
  for (const file of Object.keys(pages)) {
    assert.match(read(file), /name="robots" content="noindex/);
    assert(read(file).includes('rel="canonical" href="' + origin));
  }
  assert(!read("sitemap.xml").includes("staging"));
});

test("incorrect production origin stops the build", () => {
  const result = build({ SITE_URL: "https://example.com/" });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Unexpected production SITE_URL/);
});

for (const [name, fields] of [
  ["empty title", { title: " " }], ["duplicate description", { description: pages["index.html"].description }],
  ["preview", { preview: true }], ["draft", { status: "draft" }], ["impossible date", { modified: "2026-02-30" }],
  ["unknown timezone", { published: "2026-11-29T12:00:00" }],
  ["invalid time", { published: "2026-11-29T25:00:00+08:00" }],
  ["update before publication", { modified: "2026-11-29T09:00:00+08:00" }],
  ["missing source date", { reviewed: undefined }], ["missing artwork", { share: "missing" }]
]) {
  test("rejects " + name, () => {
    const copy = structuredClone(pages);
    Object.assign(copy["yushan-permit-guide.html"], fields);
    assert.throws(() => validateCatalog({ pages: copy, sources, photos, routeGroups, routeIndex, faqGroups }));
  });
}

test("a broken internal link stops publication without replacing previous output", () => {
  assert.equal(build({}).status, 0);
  const previous = read("index.html");
  const file = join(root, "index.html");
  writeFileSync(file, readFileSync(file, "utf8") + '<a href="/routes.html#missing-id">Broken</a>');
  const result = build({});
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /missing fragment/);
  assert.equal(read("index.html"), previous);
});
