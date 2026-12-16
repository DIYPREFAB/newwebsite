import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useThread } from "./ThreadContext";
import { KINDS } from "./blogData";
import { IconArrow, IconClock, IconPin, IconQuery, IconShare } from "./icons";
import { formatDay } from "./utils";

export const sharePost = async (post, toast) => {
  const url = `${window.location.origin}/blog/${post.slug}`;
  try {
    if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) {
      await navigator.share({ title: post.title, url });
      return;
    }
    await navigator.clipboard.writeText(url);
    toast("Link copied");
  } catch {
    toast("Copy the link from the address bar");
  }
};

// The timeline dot tracks scroll position. It owns that state so the card (and its Read button) is not
// re-rendered every time the dot changes while the page scrolls.
const TimelineNode = () => {
  const nodeRef = useRef(null);
  const reached = useInView(nodeRef, { margin: "-45% 0px -45% 0px" });
  const passed = useInView(nodeRef, { margin: "0px 0px -45% 0px" });
  return <span ref={nodeRef} className={`bt-node${passed ? " is-passed" : ""}${reached ? " is-current" : ""}`} aria-hidden="true" />;
};

const PostCard = ({ post, index }) => {
  const { toast, openQuery } = useThread();
  const kind = KINDS[post.kind];
  const href = `/blog/${post.slug}`;

  return (
    <motion.article
      className="bt-post"
      id={`post-${post.slug}`}
      initial={{ opacity: 0, y: 44, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      exit={{ opacity: 0, y: -12, transition: { duration: 0.18 } }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <TimelineNode />
      <div className="bt-card">
        <header className="bt-post-head">
          <div className="bt-author">
            <span className="bt-mono" aria-hidden="true">D</span>
            <div>
              <strong>DIYPREFAB Editorial</strong>
              <span className="bt-post-meta">
                <time dateTime={post.publishedAt}>{formatDay(post.publishedAt)}</time>
                <span className="bt-read"><IconClock /> {post.readMin} min read</span>
              </span>
            </div>
          </div>
          <span className="bt-badges">
            <span className="bt-terr-pill"><IconPin width={14} height={14} />{post.territory}</span>
            <span className={`bt-kind bt-kind--${post.kind}`}>{kind.label}</span>
          </span>
        </header>

        <Link to={href} className="bt-cover" tabIndex={-1} aria-hidden="true">
          <img src={post.cardCover || post.cover} alt="" loading={index === 0 ? "eager" : "lazy"} width="1200" height="630" />
        </Link>
        {/* cover alt text lives with the article page; in the feed the image is decorative beside the title link */}

        <div className="bt-body">
          <h2 className="bt-title"><Link to={href}>{post.title}</Link></h2>
          <p className="bt-dek">{post.dek}</p>
          <p className="bt-source"><span>Source</span> {post.sourceLine}</p>
          <ul className="bt-tags" aria-label="Topics">
            {post.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>

        <footer className="bt-actions">
          <div className="bt-actions-right">
            <button type="button" className="bt-act" onClick={() => openQuery(post)} aria-haspopup="dialog">
              <IconQuery width={18} height={18} /> Query?
            </button>
            <button type="button" className="bt-act" onClick={() => sharePost(post, toast)}>
              <IconShare width={18} height={18} /> Share
            </button>
            <Link to={href} className="bt-act bt-act--primary">Read <IconArrow width={16} height={16} /></Link>
          </div>
        </footer>
      </div>
    </motion.article>
  );
};

export default PostCard;
