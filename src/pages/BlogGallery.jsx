import React, { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import NavBar from "../common/NavBar";
import Footer from "../common/Footer";
import ScrollToTop from "../common/ScrollToTop";
import GalleryViewer from "../components/blogthread/GalleryViewer";
import { FontLinks, useBlogBody } from "../components/blogthread/PageShell";
import { getPost, absoluteUrl } from "../components/blogthread/blogData";
import { IconBack, IconExpand, IconGallery, IconPin } from "../components/blogthread/icons";
import "../components/blogthread/blogthread.css";
import "../components/blogthread/gallery.css";

const ease = [0.2, 0.7, 0.2, 1];

// Blog Gallery: every photo from one post, in an animated grid that opens a full-screen viewer.
const GalleryPage = ({ post }) => {
  useBlogBody();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(null);
  const photos = useMemo(() => post.gallery.map((p) => ({ ...p, thumb: p.thumb || p.src.replace(/\.webp$/, "-thumb.webp") })), [post]);
  const url = absoluteUrl(`/blog/${post.slug}/gallery`);
  const title = `Blog Gallery: ${post.seoTitle}`;
  const desc = `${photos.length} photos from “${post.title}”, by DIYPREFAB.`;

  return (
    <div className="bt-root bt-page bg-page">
      <FontLinks />
      <Helmet>
        <title>{`${title} | DIY PreFab`}</title>
        <meta name="description" content={desc} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={desc} />
        {post.ogImage && <meta property="og:image" content={absoluteUrl(post.ogImage)} />}
      </Helmet>
      <NavBar />

      <header className="bg-head">
        <div className="bg-head-glow" aria-hidden="true" />
        <div className="bt-wrap">
          <motion.nav className="bt-crumb" aria-label="Breadcrumb" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }}>
            <Link to={`/blog/${post.slug}`}><IconBack width={16} height={16} /> Back to the article</Link>
            <span className="bt-badges">
              <span className="bt-terr-pill"><IconPin width={14} height={14} />{post.territory}</span>
              <span className="bt-gallery-pill is-here"><IconGallery />Blog Gallery</span>
            </span>
          </motion.nav>
          <motion.p className="bg-eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05, ease }}>
            Blog Gallery · {photos.length} photos
          </motion.p>
          <h1 className="bg-title">
            {post.title.split(" ").map((w, i) => (
              <motion.span key={i} initial={{ opacity: 0, y: reduce ? 0 : "0.6em" }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.08 + i * 0.04, ease }}>{w}&nbsp;</motion.span>
            ))}
          </h1>
          <motion.div className="bg-head-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.4 }}>
            <button type="button" className="bt-btn bt-btn--solid" onClick={() => setOpen(0)}><IconExpand width={18} height={18} /> Start slideshow</button>
            <Link to={`/blog/${post.slug}`} className="bt-btn bt-btn--ghost">Read the story</Link>
          </motion.div>
        </div>
      </header>

      <main className="bt-wrap bg-main">
        <ul className="bg-grid">
          {photos.map((p, i) => (
            <motion.li
              key={p.src}
              className="bg-item"
              initial={{ opacity: 0, y: reduce ? 0 : 46, scale: reduce ? 1 : 0.94, rotate: reduce ? 0 : (i % 2 ? 1.2 : -1.2) }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.09, ease }}
            >
              <button type="button" onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1}: ${p.caption}`}>
                <span className="bg-frame" style={{ aspectRatio: `${p.w} / ${p.h}` }}>
                  <img src={p.thumb} alt={p.alt} width={640} height={Math.round((640 * p.h) / p.w)} loading={i < 4 ? "eager" : "lazy"} />
                  <span className="bg-shine" aria-hidden="true" />
                  <span className="bg-zoom" aria-hidden="true"><IconExpand width={18} height={18} /></span>
                </span>
                <span className="bg-cap">
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  {p.caption}
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </main>

      <AnimatePresence>
        {open !== null && <GalleryViewer photos={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
      </AnimatePresence>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

const NoGallery = () => {
  useBlogBody();
  return (
    <div className="bt-root bt-page">
      <Helmet>
        <title>Gallery not found | DIY PreFab</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <FontLinks />
      <NavBar />
      <div className="bt-wrap bt-404">
        <h1>We could not find that gallery</h1>
        <p>This post may not have a photo gallery, or the link may be incomplete.</p>
        <Link to="/blog-news" className="bt-btn bt-btn--solid">Back to blog and news</Link>
      </div>
      <Footer />
    </div>
  );
};

const BlogGallery = () => {
  const { slug } = useParams();
  const post = getPost(slug);
  return post?.gallery?.length ? <GalleryPage post={post} /> : <NoGallery />;
};

export default BlogGallery;
