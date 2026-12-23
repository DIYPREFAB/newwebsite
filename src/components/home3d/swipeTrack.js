import { ScrollTrigger } from "gsap/ScrollTrigger";

const LOCK = 8; // px of finger travel before the gesture counts as sideways or vertical
const clamp = (min, max, v) => Math.min(max, Math.max(min, v));

// Sideways swipes for a pinned horizontal track. The track position comes from the page scroll (1px of scroll = 1px of
// track), so a swipe simply moves the page scroll: swiping and normal scrolling can never disagree about the position.
// The section needs `touch-action: pan-y`, which leaves vertical scrolling to the browser. Returns a clean-up function.
export function swipeTrack(wrap, st, lenis) {
  let g = null; // current gesture

  const go = (y, smooth) => {
    const to = clamp(st.start, st.end, y);
    if (lenis) lenis.scrollTo(to, smooth ? { duration: 0.7, force: true } : { immediate: true, force: true });
    else window.scrollTo(0, to);
    if (!smooth) {
      ScrollTrigger.update();
      st.getTween()?.progress(1); // stay under the finger instead of easing after it
    }
  };

  const start = (e) => {
    if (e.touches.length !== 1) { g = null; return; }
    const t = e.touches[0];
    g = { x: t.clientX, y: t.clientY, lastX: t.clientX, lastT: e.timeStamp, v: 0, side: false };
  };

  const move = (e) => {
    if (!g || e.touches.length !== 1) return;
    const { clientX: x, clientY: y } = e.touches[0];
    if (!g.side) {
      const dx = Math.abs(x - g.x), dy = Math.abs(y - g.y);
      if (Math.max(dx, dy) < LOCK) return;
      if (dy >= dx) { g = null; return; }
      g.side = true;
      g.x = x;
      g.from = window.scrollY;
      // section only partly on screen: line it up when the finger lifts rather than jumping now
      g.pinned = g.from >= st.start - 2 && g.from <= st.end + 2;
    }
    const dt = e.timeStamp - g.lastT;
    if (dt > 0) g.v = 0.6 * ((x - g.lastX) / dt) + 0.4 * g.v;
    g.lastX = x;
    g.lastT = e.timeStamp;
    if (g.pinned) go(g.from - (x - g.x), false);
  };

  const end = (e) => {
    const s = g;
    g = null;
    if (!s?.side) return;
    const v = e.timeStamp - s.lastT > 90 ? 0 : clamp(-2.5, 2.5, s.v); // finger rested before lifting: no glide
    const y = s.pinned ? window.scrollY : clamp(st.start, st.end, s.from) - (s.lastX - s.x);
    if (!s.pinned || Math.abs(v) > 0.1) go(y - v * 220, true);
  };

  const cancel = () => { g = null; };
  const on = { touchstart: start, touchmove: move, touchend: end, touchcancel: cancel };
  Object.entries(on).forEach(([k, f]) => wrap.addEventListener(k, f, { passive: true }));
  return () => Object.entries(on).forEach(([k, f]) => wrap.removeEventListener(k, f));
}
