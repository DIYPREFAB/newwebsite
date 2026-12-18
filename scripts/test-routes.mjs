// Direct-navigation / refresh test for the real deployment (server.js serving dist/).
//   npm run build && node scripts/test-routes.mjs
// Every known route (nested ones included) must answer 200 on a cold request, moved URLs 301, unknown URLs 404,
// and every URL in public/sitemap.xml must be a 200 route.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { server } from "../server.js";
import { STATIC_PATHS, BLOG_SLUGS, JOB_DETAIL_PATHS } from "../src/seo/indexability.js";
import ROUTE_PATHS from "../src/routes/RoutePath.js";
import staticBlogs from "../src/data/staticBlogs.js";
import LEGACY_REDIRECTS from "../src/routes/redirects.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
if (!fs.existsSync(path.join(root, "dist/index.html"))) { console.error("dist/index.html missing: run `npm run build` first"); process.exit(2); }
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;
let fail = 0;
// Pages that were retired on purpose: they must stay real 404s (never 200, never in the sitemap, never indexable).
const RETIRED = [
  "/about-us/company-overview",
  "/about-us/our-vision-mission",
  "/about-us/sustainability-eco-friendly-initiatives",
  "/about-us/manufacturing-process",
  "/production-plant",
  "/product-services/diy-prefab-kits",
  "/product-services/diy-prefab-kits/home-kit",
  "/product-services/diy-prefab-kits/office-workspaces",
  "/product-services/diy-prefab-kits/storage-warehousing",
  "/product-services/diy-prefab-kits/farmhouses-cottages",
  "/product-services/wall-roofing-solutions",
  "/product-services/wall-roofing-solutions/fiber-cement-boards",
  "/product-services/wall-roofing-solutions/sandwich-panels",
  "/product-services/wall-roofing-solutions/steel-metal-roofing",
  "/product-services/portable-structures",
  "/product-services/portable-structures/site-office",
  "/product-services/portable-structures/security-cabins",
  "/product-services/portable-structures/mobile-homes",
  "/product-services/accessories-customization",
  "/product-services/accessories-customization/doors-windows",
  "/product-services/accessories-customization/insulation-materials",
  "/product-services/accessories-customization/electrical-plumbing-add-ons",
  "/applications/residential",
  "/applications/commercial",
  "/applications/industrial",
  "/applications/educational-institutions",
  "/applications/healthcare-facilities",
  "/blog-news/industry-trends",
  "/blog-news/construction-tips-tricks",
  "/blog-news/sustainability-in-prefab",
];

const check = async (p, status, loc) => {
  const res = await fetch(base + p, { redirect: "manual" });
  const ok = res.status === status && (!loc || res.headers.get("location") === loc);
  if (!ok) { fail += 1; console.log(`FAIL ${p}: got ${res.status} ${res.headers.get("location") || ""}, wanted ${status} ${loc || ""}`); }
  return res;
};
for (const p of STATIC_PATHS) await check(p, 200);
for (const p of ["/details/anything", ...JOB_DETAIL_PATHS, ...[...BLOG_SLUGS].map((s) => `/blog/${s}`)]) await check(p, 200);

// Vercel serves only what vercel.json rewrites: every concrete route and every real job page needs its own exact
// rewrite there, and no job id that does not exist may have one (it would turn a real 404 into a soft 404).
const vercel = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));
const rewrites = new Set((vercel.rewrites || []).map((r) => r.source));
for (const p of [...STATIC_PATHS.filter((p) => p !== "/"), ...JOB_DETAIL_PATHS]) {
  if (!rewrites.has(p)) { fail += 1; console.log(`FAIL vercel.json: no rewrite for ${p} (direct load would 404 on Vercel)`); }
}
for (const s of rewrites) {
  if (s.startsWith(`${ROUTE_PATHS.JOB_OPENINGS}/`) && !JOB_DETAIL_PATHS.includes(s)) { fail += 1; console.log(`FAIL vercel.json: rewrite ${s} is not a current job`); }
}
for (const [from, to] of Object.entries(LEGACY_REDIRECTS)) await check(from, 301, to);
await check("/about-us/", 301, "/about-us");
// unknown / retired article slugs (including the old staticBlogs ones) must be a real 404, not a 200 "not found" page
const deadBlog = ["/blog/some-post", ...staticBlogs.filter((b) => !BLOG_SLUGS.has(b.slug)).map((b) => `/blog/${b.slug}`)];
for (const p of [...RETIRED, "/nope", "/careers/nothing", "/careers/job-openings/99", "/careers/job-openings/abc", "/contact-us/locate-our-dealers", "/blog-news/x/y", ...deadBlog]) {
  const res = await check(p, 404);
  if (res.headers.get("x-robots-tag") !== "noindex") { fail += 1; console.log(`FAIL ${p}: missing X-Robots-Tag noindex`); }
}
const sm = path.join(root, "public/sitemap.xml");
if (fs.existsSync(sm)) {
  const urls = [...fs.readFileSync(sm, "utf8").matchAll(/<loc>https:\/\/diyprefab\.com([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
  for (const u of urls) await check(u, 200);
  for (const u of urls) if (RETIRED.includes(u)) { fail += 1; console.log(`FAIL ${u}: retired page is still in the sitemap`); }
  console.log(`sitemap: ${urls.length} URLs checked`);
}
server.close();
console.log(fail ? `${fail} failure(s)` : "all route checks passed");
process.exit(fail ? 1 : 0);
