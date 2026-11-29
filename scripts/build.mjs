import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const output = new URL("dist/", root);
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.SITE_URL || (productionHost && `https://${productionHost}`);
if (process.env.VERCEL && !siteUrl) {
  throw new Error("Set SITE_URL or enable Vercel's system environment variables before building.");
}

const url = new URL(siteUrl || "http://localhost:8080");
const localPreview = !process.env.VERCEL && url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
if ((!localPreview && url.protocol !== "https:") || url.pathname !== "/" || url.search || url.hash || url.username || url.password) {
  throw new Error("SITE_URL must be the HTTPS origin of the website.");
}

const pages = (await readdir(root, { withFileTypes: true }))
  .filter(entry => entry.isFile() && entry.name.endsWith(".html"))
  .map(entry => entry.name);

await rm(output, { recursive: true, force: true });
await mkdir(output);
for (const name of [...pages, "sitemap.xml", "robots.txt"]) {
  const template = await readFile(new URL(name, root), "utf8");
  await writeFile(new URL(name, output), template.replaceAll("{{SITE_ORIGIN}}", url.origin));
}
await cp(new URL("assets/", root), new URL("assets/", output), { recursive: true });
console.log(`Built ${pages.length} pages for ${url.origin} in ${fileURLToPath(output)}`);
