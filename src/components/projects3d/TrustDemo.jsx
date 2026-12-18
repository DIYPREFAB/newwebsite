import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaStar, FaTimes } from "react-icons/fa";
import "./trustdemo.css";

// Trust Demo 01: a small sample that shows what a drawing revision changes, why, and which work pauses.
// Fictional factory, fixed numbers: nothing here is live AI, a takeoff, or an order.
// Rev A has 10 roof bays; Rev B adds bays 11 and 12. One pack per bay.

const BAYS = 12;
const BAYS_A = 10;

const COPY = {
  hi: {
    kicker: "काल्पनिक factory · Sample Demo",
    title: "Drawing बदली, तो क्या बदला?",
    sub: "Revision बदलकर देखिए: क्या बदला, क्यों बदला, और अब कौन-सा काम रोकना है।",
    revs: { A: "पहले की drawing", B: "बदली हुई drawing" },
    sketch: "Roof sketch",
    wall: "Wall: कोई बदलाव नहीं",
    sheets: "Roof sheets",
    quote: "Roof quote",
    A: {
      sheets: "10 packs · मूल scope",
      quote: "Rev A quote · मूल रिकॉर्ड",
      why: "मान लें हर roof bay के लिए 1 pack चाहिए। Rev A में 10 bays × 1 pack = 10 packs।",
    },
    B: {
      sheets: "10 → 12 packs · 2 packs ज़्यादा",
      quote: "HOLD · पुरानी quote फिर confirm करें",
      quoteNote: "रिकॉर्ड में: Rev A · 10 packs",
      why: "इस sample में एक roof bay के लिए 1 pack माना है। 10 पुराने bays + 2 नए bays = 12 packs। पुरानी quote 10 packs के लिए थी, इसलिए उसे फिर confirm करें।",
    },
    whyShow: "क्यों?",
    whyHide: "वजह छिपाएँ",
    foot: "यह sample है, live AI या material takeoff नहीं। कोई order जारी या cancel नहीं होता।",
    bay: (n, added) => `Bay ${n}${added ? " · नया" : ""}`,
    empty: "Rev A में यह bay नहीं है",
    close: "बंद करें",
  },
  en: {
    kicker: "Fictional factory · Sample demo",
    title: "The drawing changed. What changed?",
    sub: "Switch the revision to see what changed, why it changed, and which work should pause now.",
    revs: { A: "Earlier drawing", B: "Revised drawing" },
    sketch: "Roof sketch",
    wall: "Wall: no change",
    sheets: "Roof sheets",
    quote: "Roof quote",
    A: {
      sheets: "10 packs · original scope",
      quote: "Rev A quote · original record",
      why: "Assume each roof bay needs 1 pack. Rev A has 10 bays × 1 pack = 10 packs.",
    },
    B: {
      sheets: "10 → 12 packs · 2 more packs",
      quote: "HOLD · reconfirm the old quote",
      quoteNote: "On record: Rev A · 10 packs",
      why: "This sample assumes 1 pack per roof bay. 10 existing bays + 2 new bays = 12 packs. The old quote covered 10 packs, so reconfirm it.",
    },
    whyShow: "Why?",
    whyHide: "Hide reason",
    foot: "This is a sample, not live AI or a material takeoff. No order is placed or cancelled.",
    bay: (n, added) => `Bay ${n}${added ? " · new" : ""}`,
    empty: "This bay is not in Rev A",
    close: "Close",
  },
};

export default function TrustDemo({ open, onClose, lenisRef, from }) {
  const [lang, setLang] = useState("hi");
  const [rev, setRev] = useState("A");
  const [why, setWhy] = useState(false);
  const panel = useRef(null);
  const reduce = useReducedMotion();
  const t = COPY[lang];
  const r = t[rev];

  // Motion. Open: the backdrop blurs in and the panel grows out of the button that opened it (from = that button's
  // centre, relative to the screen centre), settling with a soft spring while the content steps in.
  // Close: the content fades as the panel shrinks back into the button. Reduced motion: plain fades only.
  const o = from || { x: 0, y: 60 };
  const scrimV = {
    hidden: { opacity: 0, backdropFilter: "blur(0px)" },
    show: { opacity: 1, backdropFilter: "blur(8px)", transition: { duration: 0.35, ease: "easeOut" } },
    exit: { opacity: 0, backdropFilter: "blur(0px)", transition: { duration: 0.3, delay: reduce ? 0 : 0.12, ease: "easeIn" } },
  };
  const panelV = reduce
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.2 } },
        exit: { opacity: 0, transition: { duration: 0.15 } },
      }
    : {
        hidden: { opacity: 0, x: o.x, y: o.y, scale: 0.2, filter: "blur(6px)" },
        show: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: {
            type: "spring",
            stiffness: 210,
            damping: 26,
            mass: 0.9,
            opacity: { duration: 0.2 },
            filter: { duration: 0.3 },
            delayChildren: 0.16,
            staggerChildren: 0.05,
          },
        },
        exit: {
          opacity: 0,
          x: o.x,
          y: o.y,
          scale: 0.2,
          filter: "blur(6px)",
          transition: {
            duration: 0.34,
            ease: [0.55, 0, 0.75, 0.2],
            opacity: { duration: 0.22, delay: 0.1 },
          },
        },
      };
  const itemV = reduce
    ? {}
    : {
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0, transition: { duration: 0.42, ease: [0.2, 0.7, 0.2, 1] } },
        exit: { opacity: 0, y: 8, transition: { duration: 0.12, ease: "easeIn" } },
      };

  // reset to the starting view each time it opens
  useEffect(() => {
    if (open) {
      setRev("A");
      setWhy(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const lastFocus = document.activeElement;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    lenisRef?.current?.stop();
    const f = setTimeout(
      () => panel.current?.querySelector("[data-autofocus]")?.focus(),
      40,
    );
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const els = panel.current.querySelectorAll("button:not([disabled])");
        if (!els.length) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(f);
      html.style.overflow = prev;
      lenisRef?.current?.start();
      document.removeEventListener("keydown", onKey);
      lastFocus?.focus?.();
    };
  }, [open, onClose, lenisRef]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="td"
          className="td-scrim"
          variants={scrimV}
          initial="hidden"
          animate="show"
          exit="exit"
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            ref={panel}
            className="td-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="td-title"
            lang={lang}
            data-lenis-prevent
            variants={panelV}
          >
            <motion.div className="td-top" variants={itemV}>
              <span className="td-brand">
                DIYPREFAB / <FaStar aria-hidden="true" /> TRUST DEMO 01
              </span>
              <div className="td-top-r">
                <div className="td-lang" role="group" aria-label="Language">
                  <button
                    type="button"
                    lang="hi"
                    aria-pressed={lang === "hi"}
                    onClick={() => setLang("hi")}
                  >
                    हिंदी
                  </button>
                  <button
                    type="button"
                    lang="en"
                    aria-pressed={lang === "en"}
                    onClick={() => setLang("en")}
                  >
                    English
                  </button>
                </div>
                <button
                  type="button"
                  className="td-x"
                  onClick={onClose}
                  aria-label={t.close}
                  data-autofocus
                >
                  <FaTimes aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            <motion.p className="td-kicker" variants={itemV}>
              {t.kicker}
            </motion.p>
            <motion.h2 id="td-title" className="td-h" variants={itemV}>
              {t.title}
            </motion.h2>
            <motion.p className="td-sub" variants={itemV}>
              {t.sub}
            </motion.p>

            <motion.div className="td-card" variants={itemV}>
              <div className="td-revs" role="group" aria-label="Revision">
                {["A", "B"].map((k) => (
                  <button
                    key={k}
                    type="button"
                    className="td-rev"
                    aria-pressed={rev === k}
                    onClick={() => setRev(k)}
                  >
                    <b>Rev {k}</b>
                    <span>{t.revs[k]}</span>
                  </button>
                ))}
              </div>

              <p className="td-label">{t.sketch}</p>
              <ol className="td-bays" aria-label={t.sketch}>
                {Array.from({ length: BAYS }, (_, i) => {
                  const n = i + 1;
                  const extra = n > BAYS_A;
                  const shown = !extra || rev === "B";
                  return (
                    <li
                      key={n}
                      className={`td-bay${extra ? (shown ? " is-new" : " is-empty") : ""}`}
                      aria-label={shown ? t.bay(n, extra) : t.empty}
                    >
                      <span aria-hidden="true">{shown ? n : "·"}</span>
                    </li>
                  );
                })}
              </ol>
              <p className="td-wall">{t.wall}</p>

              <div className="td-grid" aria-live="polite">
                <div className="td-tile">
                  <span>{t.sheets}</span>
                  <b>{r.sheets}</b>
                </div>
                <div className={`td-tile${rev === "B" ? " is-hold" : ""}`}>
                  <span>{t.quote}</span>
                  <b>{r.quote}</b>
                  {r.quoteNote && <small>{r.quoteNote}</small>}
                </div>
              </div>

              <button
                type="button"
                className="td-why"
                aria-expanded={why}
                aria-controls="td-why-text"
                onClick={() => setWhy((v) => !v)}
              >
                {why ? t.whyHide : t.whyShow}
              </button>
              <AnimatePresence initial={false}>
                {why && (
                  <motion.div
                    key="why"
                    className="td-why-wrap"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      duration: reduce ? 0 : 0.28,
                      ease: [0.2, 0.7, 0.2, 1],
                    }}
                  >
                    <p id="td-why-text" className="td-why-text">
                      {r.why}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.p className="td-foot" variants={itemV}>
              {t.foot}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
