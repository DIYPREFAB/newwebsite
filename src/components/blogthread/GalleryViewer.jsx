import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IconClose, IconExpand, IconNext, IconPrev, IconZoomIn, IconZoomOut } from "./icons";

const MIN = 1;
const MAX = 4;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

// Full-screen photo viewer: slide left/right (buttons, arrow keys, swipe or drag), zoom (buttons, wheel,
// double-click / double-tap, pinch) and pan while zoomed. Thumbnails along the bottom jump to any photo.
export default function GalleryViewer({ photos, index, onIndex, onClose }) {
  const reduce = useReducedMotion();
  const [dir, setDir] = useState(0);
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [panning, setPanning] = useState(false);
  const stageRef = useRef(null);
  const imgRef = useRef(null);
  const thumbsRef = useRef(null);
  const closeRef = useRef(null);
  const pan = useRef(null);
  const pinch = useRef(null);
  const lastTap = useRef(0);
  const touchZoomAt = useRef(0);
  const n = photos.length;
  const photo = photos[index];

  const resetZoom = useCallback(() => { setScale(1); setPos({ x: 0, y: 0 }); }, []);
  const go = useCallback((step) => {
    setDir(step);
    resetZoom();
    onIndex((index + step + n) % n);
  }, [index, n, onIndex, resetZoom]);
  const jump = (i) => { if (i === index) return; setDir(i > index ? 1 : -1); resetZoom(); onIndex(i); };

  // Keep the picture inside its frame while zoomed
  const bound = useCallback((p, s) => {
    const el = imgRef.current;
    if (!el || s <= 1) return { x: 0, y: 0 };
    const mx = (el.offsetWidth * (s - 1)) / 2;
    const my = (el.offsetHeight * (s - 1)) / 2;
    return { x: clamp(p.x, -mx, mx), y: clamp(p.y, -my, my) };
  }, []);

  // Zoom towards a point (client coordinates), or the centre when no point is given
  const zoomTo = useCallback((next, cx, cy) => {
    const s = clamp(next, MIN, MAX);
    const st = stageRef.current?.getBoundingClientRect();
    setScale((prev) => {
      setPos((p) => {
        if (s === 1) return { x: 0, y: 0 };
        if (!st || cx == null) return bound({ x: (p.x * s) / prev, y: (p.y * s) / prev }, s);
        const px = cx - (st.left + st.width / 2);
        const py = cy - (st.top + st.height / 2);
        return bound({ x: px - ((px - p.x) * s) / prev, y: py - ((py - p.y) * s) / prev }, s);
      });
      return s;
    });
  }, [bound]);

  // Keyboard, scroll lock and focus
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "+" || e.key === "=") zoomTo(scale * 1.5);
      else if (e.key === "-") zoomTo(scale / 1.5);
      else if (e.key === "0") resetZoom();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose, resetZoom, scale, zoomTo]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.body.style.overflow = prevOverflow; prevFocus?.focus?.(); };
  }, []);

  // Wheel zoom (non-passive so the page does not scroll behind the viewer)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const onWheel = (e) => { e.preventDefault(); zoomTo(scale * Math.exp(-e.deltaY * 0.0018), e.clientX, e.clientY); };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [scale, zoomTo]);

  // Active thumbnail stays in view; neighbours are preloaded so sliding feels instant
  useEffect(() => {
    thumbsRef.current?.querySelector(`[data-i="${index}"]`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", inline: "center", block: "nearest" });
    [1, -1].forEach((s) => { const img = new Image(); img.src = photos[(index + s + n) % n].src; });
  }, [index, n, photos, reduce]);

  // Pan with one pointer while zoomed
  const onPointerDown = (e) => {
    if (scale <= 1 || e.pointerType === "touch" && pinch.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pan.current = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y };
    setPanning(true);
  };
  const onPointerMove = (e) => {
    const p = pan.current;
    if (!p || p.id !== e.pointerId) return;
    setPos(bound({ x: p.ox + e.clientX - p.sx, y: p.oy + e.clientY - p.sy }, scale));
  };
  const endPan = () => { pan.current = null; setPanning(false); };

  // Pinch with two fingers; double-tap toggles zoom
  const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  const onTouchStart = (e) => {
    if (e.touches.length === 2) {
      pan.current = null;
      pinch.current = { d: dist(e.touches), s: scale, cx: (e.touches[0].clientX + e.touches[1].clientX) / 2, cy: (e.touches[0].clientY + e.touches[1].clientY) / 2 };
    } else if (e.touches.length === 1) {
      const now = Date.now();
      if (now - lastTap.current < 300) { touchZoomAt.current = now; zoomTo(scale > 1 ? 1 : 2.5, e.touches[0].clientX, e.touches[0].clientY); lastTap.current = 0; }
      else lastTap.current = now;
    }
  };
  const onTouchMove = (e) => {
    if (e.touches.length === 2 && pinch.current) zoomTo((pinch.current.s * dist(e.touches)) / pinch.current.d, pinch.current.cx, pinch.current.cy);
  };
  const onTouchEnd = (e) => { if (e.touches.length < 2) pinch.current = null; };

  const slide = {
    enter: (d) => ({ x: reduce ? 0 : `${d * 55}%`, opacity: 0, scale: reduce ? 1 : 0.94 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d) => ({ x: reduce ? 0 : `${d * -55}%`, opacity: 0, scale: reduce ? 1 : 0.94 }),
  };

  return createPortal(
    <motion.div
      className="bg-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${n}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="bg-viewer-top">
        <span className="bg-viewer-count" aria-live="polite">{String(index + 1).padStart(2, "0")} <i>/ {String(n).padStart(2, "0")}</i></span>
        <div className="bg-viewer-tools">
          <button type="button" onClick={() => zoomTo(scale / 1.5)} disabled={scale <= MIN} aria-label="Zoom out"><IconZoomOut /></button>
          <span className="bg-viewer-zoom">{Math.round(scale * 100)}%</span>
          <button type="button" onClick={() => zoomTo(scale * 1.5)} disabled={scale >= MAX} aria-label="Zoom in"><IconZoomIn /></button>
          <button type="button" onClick={resetZoom} disabled={scale === 1} aria-label="Fit to screen"><IconExpand /></button>
          <button type="button" ref={closeRef} onClick={onClose} className="bg-viewer-close" aria-label="Close gallery"><IconClose /></button>
        </div>
      </div>

      <div
        className={`bg-viewer-stage${scale > 1 ? " is-zoomed" : ""}${panning ? " is-panning" : ""}`}
        ref={stageRef}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={index}
            className="bg-viewer-slide"
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ x: { type: "spring", stiffness: 260, damping: 32 }, opacity: { duration: 0.25 }, scale: { duration: 0.35 } }}
            drag={scale === 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.55}
            onDragEnd={(e, info) => {
              if (info.offset.x < -70 || info.velocity.x < -500) go(1);
              else if (info.offset.x > 70 || info.velocity.x > 500) go(-1);
            }}
          >
            <div
              className="bg-viewer-zoomer"
              style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${scale})`, transition: panning || pinch.current ? "none" : "transform .28s cubic-bezier(.2,.7,.2,1)" }}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endPan}
              onPointerCancel={endPan}
              onDoubleClick={(e) => Date.now() - touchZoomAt.current > 600 && zoomTo(scale > 1 ? 1 : 2.5, e.clientX, e.clientY)}
            >
              <img ref={imgRef} src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} draggable={false} />
            </div>
          </motion.div>
        </AnimatePresence>

        <button type="button" className="bg-viewer-nav bg-viewer-nav--prev" onClick={() => go(-1)} aria-label="Previous photo"><IconPrev width={26} height={26} /></button>
        <button type="button" className="bg-viewer-nav bg-viewer-nav--next" onClick={() => go(1)} aria-label="Next photo"><IconNext width={26} height={26} /></button>
      </div>

      <AnimatePresence mode="wait">
        <motion.p key={index} className="bg-viewer-caption" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
          {photo.caption}
        </motion.p>
      </AnimatePresence>
      <p className="bg-viewer-hint">Swipe or use the arrow keys to move. Double-tap, pinch or scroll to zoom.</p>

      <div className="bg-viewer-thumbs" ref={thumbsRef}>
        {photos.map((p, i) => (
          <button key={p.src} type="button" data-i={i} className={i === index ? "is-on" : undefined} onClick={() => jump(i)} aria-label={`Show photo ${i + 1}: ${p.caption}`} aria-current={i === index ? "true" : undefined}>
            <img src={p.thumb} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </motion.div>,
    document.body
  );
}
