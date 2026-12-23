import { ScrollTrigger } from "gsap/ScrollTrigger";

const LOCK = 6; // px of finger travel before the gesture counts as sideways or vertical
const GLIDE = 325; // ms, how long a flick takes to die down (the same feel as native scrolling)
const clamp = (min, max, v) => Math.min(max, Math.max(min, v));

// Sideways swipes for a pinned horizontal track.
// While swiping, only the track's own timeline moves (one cheap update per frame); the page scroll stays put, because
// moving it would re-run every scroll animation on the page. When the track comes to rest the page scroll is set to the
// matching position in one step, which is invisible as the section is pinned, so normal scrolling carries on from there.
// The section needs `touch-action: pan-y`, which leaves vertical scrolling to the browser. Returns a clean-up function.
export function swipeTrack(wrap, tl, lenis) {
  const st = tl.scrollTrigger;
  let g = null; // current gesture
  let pos = 0; // track offset in px, 0..dist
  let frame = 0;
  let gliding = false;

  const dist = () => st.end - st.start;
  const draw = () => { if (dist() > 0) tl.progress(pos / dist()); };
  const setScroll = (y) => {
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
    ScrollTrigger.update();
    st.getTween()?.progress(1); // no catch-up easing: draw() decides where the track is
  };
  const settle = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    gliding = false;
    setScroll(st.start + pos);
    draw();
  };

  // one continuous ease-out from the finger's speed; also lines the section up if it was only partly on screen
  const glide = (v) => {
    const from = pos;
    const travel = v * GLIDE;
    const y0 = window.scrollY;
    const y1 = clamp(st.start, st.end, y0);
    let t0 = 0;
    gliding = true;
    const step = (now) => {
      if (!t0) t0 = now;
      if (y1 === y0 && Math.abs(window.scrollY - y0) > 2) { gliding = false; frame = 0; return; } // the page was scrolled meanwhile (e.g. back to top): that wins
      const left = Math.exp(-(now - t0) / GLIDE);
      pos = clamp(0, dist(), from + travel * (1 - left));
      const atEdge = (pos === 0 && travel <= 0) || (pos === dist() && travel >= 0);
      const xDone = atEdge || Math.abs(travel) * left < 0.5;
      const yDone = Math.abs(y1 - y0) * left < 1;
      if (y1 !== y0) setScroll(yDone ? y1 : y0 + (y1 - y0) * (1 - left));
      draw();
      if (xDone && yDone) settle();
      else frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  };

  const start = (e) => {
    if (gliding || g?.side) settle(); // a touch stops the glide, like native scrolling
    if (e.touches.length !== 1) { g = null; return; }
    const t = e.touches[0];
    g = { x: t.clientX, y: t.clientY, side: false, trail: [] };
  };

  const move = (e) => {
    if (!g || e.touches.length !== 1) return;
    const { clientX: x, clientY: y } = e.touches[0];
    if (!g.side) {
      const dx = Math.abs(x - g.x), dy = Math.abs(y - g.y);
      if (Math.max(dx, dy) < LOCK) return;
      if (dy >= dx) { g = null; return; }
      st.getTween()?.pause(); // stop any easing left over from normal scrolling, and start from what is on screen
      g.side = true;
      g.x = x;
      g.from = tl.progress() * dist();
    }
    g.trail.push([e.timeStamp, x]);
    while (g.trail.length > 2 && e.timeStamp - g.trail[0][0] > 100) g.trail.shift();
    pos = clamp(0, dist(), g.from - (x - g.x));
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; draw(); });
  };

  const end = (e) => {
    const s = g;
    g = null;
    if (!s?.side) return;
    cancelAnimationFrame(frame);
    frame = 0;
    const [t0, x0] = s.trail[0], [t1, x1] = s.trail[s.trail.length - 1];
    const rested = e.timeStamp - t1 > 80; // finger stopped before lifting: no glide
    glide(rested || t1 === t0 ? 0 : clamp(-3, 3, (x0 - x1) / (t1 - t0)));
  };

  const on = { touchstart: start, touchmove: move, touchend: end, touchcancel: end };
  Object.entries(on).forEach(([k, f]) => wrap.addEventListener(k, f, { passive: true }));
  return () => {
    cancelAnimationFrame(frame);
    Object.entries(on).forEach(([k, f]) => wrap.removeEventListener(k, f));
  };
}
