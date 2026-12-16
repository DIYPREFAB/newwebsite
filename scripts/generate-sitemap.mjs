// Generates public/sitemap.xml and public/robots.txt from the SAME route table the router and server use,
// so the sitemap can never list a URL the app does not serve (the old hand-written one listed /about, /services,
// /projects and /contact, which rendered "Page Not Found" with HTTP 200).
//   node scripts/generate-sitemap.mjs        (runs automatically before `npm run build`)
// Blog URLs come from src/components/blogthread/blogData.js, the SAME inventory /blog/:slug renders from (via
// src/seo/indexability.js). The CMS API and src/data/staticBlogs.js are deliberately NOT read here: the article page does
// not render their slugs, so listing them produced Soft 404s (HTTP 200 + "We could not find that post" + index,follow).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { STATIC_PATHS, NOINDEX_PATHS, BLOG_POSTS } from "../src/seo/indexability.js";

const DOMAIN = "https://diyprefab.com";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");
fs.mkdirSync(pub, { recursive: true });

const entries = [
  ...STATIC_PATHS.filter((p) => !NOINDEX_PATHS.includes(p)).map((p) => ({ path: p })),
  // lastmod only where it is real (the article's publish date); a build-day stamp on every URL is ignored by Google
  ...BLOG_POSTS.map((b) => ({ path: `/blog/${b.slug}`, lastmod: String(b.publishedAt).slice(0, 10) })),
  ...BLOG_POSTS.filter((b) => b.hasGallery).map((b) => ({ path: `/blog/${b.slug}/gallery`, lastmod: String(b.publishedAt).slice(0, 10) })),
];
const urls = entries.map((e) => e.path);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((e) => `  <url>\n    <loc>${DOMAIN}${e.path}</loc>${e.lastmod ? `\n    <lastmod>${e.lastmod}</lastmod>` : ""}\n  </url>`).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(pub, "sitemap.xml"), xml, "utf8");
fs.writeFileSync(path.join(pub, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /linkedin/\nDisallow: /card-details\n\nSitemap: ${DOMAIN}/sitemap.xml\n`, "utf8");
console.log(`sitemap.xml: ${urls.length} URLs, robots.txt written to ${pub}`);
