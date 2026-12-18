import ROUTE_PATHS from "../routes/RoutePath.js";
import { getPosts } from "../components/blogthread/blogData.js";
import { JOB_IDS } from "../components/careers3d/jobsData.js";

// Pure data (no JSX / assets) so the build scripts and the Node server can import it too.
// Routes that exist but must not be indexed: campaign landing pages and thin utility pages.
export const NOINDEX_PATHS = [
  ROUTE_PATHS.LINKEDIN_FREE_ASSESSMENT,
  ROUTE_PATHS.LINKEDIN_CASE_STUDIES,
  ROUTE_PATHS.LINKEDIN_CONSULTATION,
  ROUTE_PATHS.CARD_DETAILS,
  ROUTE_PATHS.INQUIRY_FORM,
];

// Every concrete (parameter-free) route the router serves, plus "/".
export const STATIC_PATHS = [
  "/",
  ...Object.values(ROUTE_PATHS).filter((p) => !p.includes(":") && p !== ROUTE_PATHS.WE_OFFER_CARD_DETAILS),
];

// Parameterised routes, as regular expressions (same shapes as the <Route path> patterns).
export const PATTERN_PATHS = [/^\/details\/[^/]+$/, /^\/project-case-studies\/[^/]+$/];

// Job detail pages: only the ids of jobs that exist answer 200 (an unknown id stays a real 404, never a soft 404).
export const JOB_DETAIL_PATHS = JOB_IDS.map((id) => `${ROUTE_PATHS.JOB_OPENINGS}/${id}`);
export const isKnownJobPath = (pathname) => JOB_DETAIL_PATHS.includes(pathname);

// Blog articles: ONE inventory, read from the same module the article page renders from (blogData.js).
// The sitemap, the Node server, the route meta tags and the blog list pages all use it, so a slug can never be
// advertised (or answered with HTTP 200 / index,follow) unless /blog/:slug really renders an article.
export const BLOG_POSTS = getPosts().map((p) => ({ slug: p.slug, publishedAt: p.publishedAt, hasGallery: !!p.gallery?.length }));
export const BLOG_SLUGS = new Set(BLOG_POSTS.map((p) => p.slug));
export const BLOG_GALLERY_SLUGS = new Set(BLOG_POSTS.filter((p) => p.hasGallery).map((p) => p.slug));
export const isKnownBlogGalleryPath = (pathname) => {
  const m = /^\/blog\/([^/]+)\/gallery$/.exec(pathname);
  return !!m && BLOG_GALLERY_SLUGS.has(m[1]);
};
// An article, or the Blog Gallery page of an article that has photos
export const isKnownBlogPath = (pathname) => {
  const m = /^\/blog\/([^/]+)$/.exec(pathname);
  return (!!m && BLOG_SLUGS.has(m[1])) || isKnownBlogGalleryPath(pathname);
};

