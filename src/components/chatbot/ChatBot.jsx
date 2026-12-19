import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ROUTE_PATHS from "../../routes/RoutePath";
import { PHONE_HREF, PHONE_LABEL } from "../contact3d/contactData";
import { BACK_TO_MENU, BOT_NAME, BOT_TAGLINE, ENQUIRY, FIELDS, FIELD_ORDER, MENU } from "./chatConfig";
import { VALIDATE, formatPhone } from "./validation";
import { DEMO_MODE } from "./chatApi";
import useChat from "./useChat";
import "./chatbot.css";

// DIY-VA: the bottom-right launcher and its chat panel. Mounted once in App.jsx, so the conversation survives page changes.
// Minimise keeps the conversation; Close ends it; Restart begins again.

const Svg = ({ size = 18, children, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
    {children}
  </svg>
);

const ICONS = {
  restart: <Svg><path d="M19.5 12a7.5 7.5 0 1 1-2.3-5.4" /><path d="M19.8 3.5v4h-4" /></Svg>,
  minimise: <Svg><path d="M6 12.5h12" /></Svg>,
  close: <Svg><path d="m6.5 6.5 11 11M17.5 6.5l-11 11" /></Svg>,
  send: <Svg><path d="M12 19V5.5M6 11l6-6 6 6" strokeWidth="2.1" /></Svg>,
  next: <Svg size={15}><path d="m9 6 6 6-6 6" /></Svg>,
};

// DIY-VA's face: a site robot in a hard hat. Colours come from the CSS variables on .da-bot, so it works on dark and mint.
const BotIcon = ({ size }) => (
  <svg className="da-bot" viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
    <path className="da-bot-hat" d="M8.5 25.5a1.9 1.9 0 0 1-1.9 1.9H6A2.5 2.5 0 0 1 3.5 24.9v-1.8A2.5 2.5 0 0 1 6 20.6h2.5zM31.5 25.5a1.9 1.9 0 0 0 1.9 1.9h.6a2.5 2.5 0 0 0 2.5-2.5v-1.8a2.5 2.5 0 0 0-2.5-2.5h-2.5z" />
    <path className="da-bot-head" d="M9 17h22v11.5a7 7 0 0 1-7 7h-8a7 7 0 0 1-7-7z" />
    <rect className="da-bot-visor" x="11.8" y="20" width="16.4" height="9.6" rx="4.8" />
    <g className="da-bot-eyes"><rect x="15" y="22.6" width="3" height="4.4" rx="1.5" /><rect x="22" y="22.6" width="3" height="4.4" rx="1.5" /></g>
    <path className="da-bot-hat" d="M16.2 5.4v7.2h1.6V4.3c0-.7.5-1.2 1.2-1.2h2c.7 0 1.2.5 1.2 1.2v8.3h1.6V5.4A10.5 10.5 0 0 1 31 15h.8a1.6 1.6 0 0 1 0 3.2H8.2a1.6 1.6 0 0 1 0-3.2H9a10.5 10.5 0 0 1 7.2-9.6z" />
  </svg>
);

// One aligned list for every set of choices: no boxes, just rows with a hairline between them.
const Options = ({ label, items }) => (
  <div className="da-options" role="group" aria-label={label}>
    {items.map(([text, onClick]) => <button type="button" key={text} onClick={onClick}><span>{text}</span>{ICONS.next}</button>)}
  </div>
);

const ENQUIRY_OPTION = MENU.find((o) => o.id === "enquiry");

function Message({ m, onLink }) {
  if (m.from === "user") return <li className="da-msg is-user"><span className="da-sr">You: </span><p className="da-bubble">{m.text}</p></li>;
  return (
    <li className="da-msg is-bot">
      <span className="da-sr">{BOT_NAME}: </span>
      {m.success ? (
        <div className="da-success">
          <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" /><path d="m15 24.8 6.2 6.2L33.5 18" /></svg>
          <p>{m.text}</p>
        </div>
      ) : (
        <div className="da-text">
          <p>{m.text}</p>
          {m.points && <dl>{m.points.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>}
          {m.after && <p>{m.after}</p>}
          {m.link && <Link className="da-link" to={m.link.to} onClick={onLink}>{m.link.label}{ICONS.next}</Link>}
        </div>
      )}
    </li>
  );
}

function Review({ lead, onSave, onSubmit, sending, failed, onLink }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(lead);
  const [errors, setErrors] = useState({});
  const [consent, setConsent] = useState(false);
  const [nudge, setNudge] = useState(false);
  const form = useRef(null);
  const editBtn = useRef(null);
  const wasEditing = useRef(false);

  useEffect(() => {
    if (editing) form.current?.querySelector("input")?.focus();
    else if (wasEditing.current) editBtn.current?.focus();
    wasEditing.current = editing;
  }, [editing]);

  // say what is missing, and bring that message into view even if the person had scrolled away
  const askConsent = () => {
    setNudge(true);
    requestAnimationFrame(() => document.getElementById("da-consent-err")?.scrollIntoView({ block: "nearest" }));
  };

  const save = (e) => {
    e.preventDefault();
    const clean = {};
    const errs = {};
    FIELD_ORDER.forEach((f) => {
      const r = VALIDATE[f](draft[f]);
      if (r.error) errs[f] = r.error; else clean[f] = r.value;
    });
    setErrors(errs);
    const bad = FIELD_ORDER.find((f) => errs[f]);
    if (bad) { form.current.elements[bad].focus(); return; }
    onSave(clean);
    setEditing(false);
  };

  if (editing) {
    return (
      <form className="da-card" ref={form} onSubmit={save} noValidate aria-label="Edit your details">
        {FIELD_ORDER.map((f) => (
          <div className="da-field" key={f}>
            <label htmlFor={`da-${f}`}>{FIELDS[f].label}</label>
            <input
              id={`da-${f}`} name={f} type={FIELDS[f].type} inputMode={FIELDS[f].inputMode} autoComplete={FIELDS[f].autoComplete} maxLength={FIELDS[f].maxLength}
              value={draft[f]}
              onChange={(e) => { const v = e.target.value; setDraft((d) => ({ ...d, [f]: v })); setErrors((x) => ({ ...x, [f]: undefined })); }}
              aria-invalid={!!errors[f]} aria-describedby={errors[f] ? `da-${f}-err` : undefined}
            />
            {errors[f] && <p className="da-err" id={`da-${f}-err`}>{errors[f]}</p>}
          </div>
        ))}
        <div className="da-row">
          <button type="button" className="da-btn is-quiet" onClick={() => { setErrors({}); setEditing(false); }}>Cancel</button>
          <button type="submit" className="da-btn is-main">Save changes</button>
        </div>
      </form>
    );
  }

  return (
    <div className="da-card" role="group" aria-label="Your details">
      <dl className="da-details">
        {FIELD_ORDER.map((f) => <div key={f}><dt>{FIELDS[f].label}</dt><dd>{f === "phone" ? formatPhone(lead[f]) : lead[f]}</dd></div>)}
      </dl>
      <label className={`da-consent${nudge && !consent ? " is-missing" : ""}`}>
        <input type="checkbox" checked={consent} disabled={sending} onChange={(e) => { setConsent(e.target.checked); setNudge(false); }} aria-describedby={nudge ? "da-consent-err" : undefined} />
        <span>{ENQUIRY.consent}</span>
      </label>
      <Link className="da-policy" to={ROUTE_PATHS.PRIVACY_POLICY} onClick={onLink}>Read our privacy policy</Link>
      {nudge && !consent && <p className="da-err" id="da-consent-err" role="alert">Please tick the box above so we can contact you.</p>}
      {failed && (!nudge || consent) && (
        <div className="da-fail" role="alert">
          <p>{ENQUIRY.failure}</p>
          <a href={PHONE_HREF}>Call {PHONE_LABEL}</a>
        </div>
      )}
      <div className="da-row">
        <button type="button" className="da-btn is-quiet" ref={editBtn} disabled={sending} onClick={() => { setDraft({ ...lead, phone: formatPhone(lead.phone) }); setEditing(true); }}>Edit</button>
        <button type="button" className="da-btn is-main" aria-busy={sending} onClick={() => { if (sending) return; if (consent) onSubmit(); else askConsent(); }}>
          {sending ? <><i className="da-spin" aria-hidden="true" />Submitting…</> : failed ? "Try again" : "Submit"}
        </button>
      </div>
    </div>
  );
}

export default function ChatBot() {
  const chat = useChat();
  const { messages, stage, typing, lead, sending } = chat;
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(null); // null | "close" | "restart"
  const panel = useRef(null);
  const log = useRef(null);
  const input = useRef(null);
  const launcher = useRef(null);
  const keep = useRef(null);

  const asking = FIELD_ORDER.includes(stage);
  const hasData = !!lead.name;
  const enquiring = asking || stage === "review" || (stage === "busy" && hasData);
  const stepIndex = FIELD_ORDER.filter((f) => lead[f]).length; // 0..3 answers given; 3 = review
  const stepName = ["Name", "Email", "Phone", "Review"][stepIndex];
  const locked = stage === "busy" || sending;

  const openChat = () => {
    setOpen(true);
    if (stage === "idle") chat.start();
  };
  const minimise = () => {
    setOpen(false);
    setConfirm(null);
    launcher.current?.focus({ preventScroll: true });
  };
  const doClose = () => { minimise(); chat.reset(); setDraft(""); setError(""); };
  const doRestart = () => { setConfirm(null); setDraft(""); setError(""); chat.start(); };
  const ask = (what) => { if (hasData) setConfirm(what); else if (what === "close") doClose(); else doRestart(); };
  const onLink = () => { if (matchMedia("(max-width: 640px)").matches) setOpen(false); };

  // keep the newest message in view; an answer taller than the space left is shown from its first line
  useEffect(() => {
    const el = log.current;
    if (!el || !open) return undefined;
    const raf = requestAnimationFrame(() => {
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const newest = stage === "info" ? el.querySelector("ol > li:last-child") : null;
      const end = el.scrollHeight - el.clientHeight;
      const top = newest ? Math.min(end, newest.offsetTop - 12) : end;
      el.scrollTo({ top, behavior: calm ? "auto" : "smooth" });
    });
    return () => cancelAnimationFrame(raf);
  }, [messages, typing, stage, open, error, chat.failed]);

  // Put the cursor where the next answer goes, unless the person is busy elsewhere on the page.
  // On touch screens only the three detail questions raise the keyboard.
  useEffect(() => {
    if (!open || stage === "idle") return;
    const a = document.activeElement;
    if (a && a !== document.body && a !== launcher.current && !panel.current?.contains(a)) return;
    const touch = matchMedia("(pointer: coarse)").matches;
    const target = stage !== "review" && (!touch || FIELD_ORDER.includes(stage)) ? input.current : null;
    (target || panel.current)?.focus({ preventScroll: true });
  }, [open, stage]);

  useEffect(() => { if (confirm) keep.current?.focus(); }, [confirm]);

  // Phones: the panel is a full-screen sheet. Follow the visible area so the keyboard never covers the input.
  useEffect(() => {
    if (!open) return undefined;
    const mq = matchMedia("(max-width: 640px)");
    const vv = window.visualViewport;
    const html = document.documentElement;
    const before = html.style.overflow;
    const fit = () => {
      const el = panel.current;
      if (!el) return;
      if (mq.matches && vv) {
        el.style.setProperty("--vv-h", `${vv.height}px`);
        el.style.setProperty("--vv-top", `${vv.offsetTop}px`);
      }
      html.style.overflow = mq.matches ? "hidden" : before;
    };
    fit();
    vv?.addEventListener("resize", fit);
    vv?.addEventListener("scroll", fit);
    mq.addEventListener("change", fit);
    return () => {
      vv?.removeEventListener("resize", fit);
      vv?.removeEventListener("scroll", fit);
      mq.removeEventListener("change", fit);
      html.style.overflow = before;
    };
  }, [open]);

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      if (confirm) setConfirm(null); else minimise();
      return;
    }
    // the phone sheet and the confirm box cover what is behind them, so Tab stays inside
    if (e.key !== "Tab" || !(confirm || matchMedia("(max-width: 640px)").matches)) return;
    const scope = confirm ? panel.current.querySelector(".da-confirm") : panel.current;
    const list = [...scope.querySelectorAll("button:not([disabled]), a[href], input:not([disabled])")];
    const firstEl = list[0];
    const lastEl = list[list.length - 1];
    if (e.shiftKey && (document.activeElement === firstEl || document.activeElement === panel.current)) { e.preventDefault(); lastEl.focus(); }
    else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
  };

  const onSend = (e) => {
    e.preventDefault();
    if (locked) return;
    const problem = chat.send(draft);
    setError(problem || "");
    if (!problem) setDraft("");
    input.current?.focus({ preventScroll: true });
  };

  const field = asking ? FIELDS[stage] : null;

  return (
    <>
      <button
        ref={launcher}
        type="button"
        className={`fab-chat${open ? " is-hidden" : ""}`}
        aria-label={stage === "idle" ? `Chat with ${BOT_NAME}` : `Return to your chat with ${BOT_NAME}`}
        aria-expanded={open}
        aria-controls="da-panel"
        onClick={openChat}
        tabIndex={open ? -1 : 0}
      >
        <BotIcon size={32} />
        <i className="fab-dot" aria-hidden="true" />
        <span className="fab-tip fab-tip--l" aria-hidden="true">{stage === "idle" ? `Ask ${BOT_NAME}` : "Continue your chat"}</span>
      </button>

      <section
        id="da-panel"
        ref={panel}
        className={`da${open ? " is-open" : ""}`}
        role="dialog"
        aria-label={`${BOT_NAME}, ${BOT_TAGLINE}`}
        aria-hidden={!open}
        tabIndex={-1}
        onKeyDown={onKeyDown}
        data-lenis-prevent
      >
        <header className="da-head">
          <span className="da-avatar"><BotIcon size={30} /></span>
          <div className="da-id">
            <strong>{BOT_NAME}</strong>
            <span>{enquiring ? `Step ${stepIndex + 1} of 4: ${stepName}` : BOT_TAGLINE}</span>
          </div>
          <div className="da-tools">
            <button type="button" onClick={() => ask("restart")} disabled={sending} aria-label="Restart chat" title="Restart">{ICONS.restart}</button>
            <button type="button" onClick={minimise} aria-label="Minimise chat" title="Minimise">{ICONS.minimise}</button>
            <button type="button" onClick={() => ask("close")} disabled={sending} aria-label="Close and end chat" title="Close">{ICONS.close}</button>
          </div>
        </header>

        <div className={`da-progress${enquiring ? " is-on" : ""}`} aria-hidden="true"><i style={{ transform: `scaleX(${enquiring ? (stepIndex + 1) / 4 : 0})` }} /></div>

        <div className="da-log" ref={log}>
          <ol role="log" aria-live="polite" aria-label="Conversation">
            {messages.map((m) => <Message key={m.id} m={m} onLink={onLink} />)}
          </ol>

          {typing && <div className="da-msg is-bot"><div className="da-typing"><span className="da-sr">{BOT_NAME} is typing</span><i /><i /><i /></div></div>}

          {stage === "menu" && <Options label="Choose a topic" items={MENU.map((o) => [o.label, () => chat.choose(o)])} />}

          {stage === "info" && (
            <Options
              label="What next?"
              items={[[ENQUIRY_OPTION.label, () => chat.choose(ENQUIRY_OPTION)], [BACK_TO_MENU, () => chat.backToMenu(BACK_TO_MENU)]]}
            />
          )}

          {asking && (
            <button type="button" className="da-cancel" onClick={() => { setDraft(""); setError(""); chat.cancelEnquiry("Cancel enquiry"); }}>Cancel enquiry</button>
          )}

          {stage === "review" && <Review lead={lead} onSave={chat.setLead} onSubmit={chat.submit} sending={sending} failed={chat.failed} onLink={onLink} />}

          {stage === "done" && <Options label="What next?" items={[[BACK_TO_MENU, () => chat.backToMenu(BACK_TO_MENU)]]} />}
        </div>

        {stage !== "review" && (
          <form className="da-compose" onSubmit={onSend} noValidate>
            {error && <p className="da-err" id="da-error" role="alert">{error}</p>}
            <div className={`da-inputrow${error ? " is-bad" : ""}`}>
              <input
                ref={input}
                type={field?.type || "text"}
                inputMode={field?.inputMode || "text"}
                autoComplete={field?.autoComplete || "off"}
                name={asking ? stage : "message"}
                maxLength={field?.maxLength || 300}
                placeholder={field?.placeholder || "Type your question"}
                aria-label={field?.label || "Type your question"}
                aria-invalid={!!error}
                aria-describedby={error ? "da-error" : undefined}
                value={draft}
                onChange={(e) => { setDraft(e.target.value); if (error) setError(""); }}
              />
              <button type="submit" aria-label="Send" aria-disabled={locked || !draft.trim()}>{ICONS.send}</button>
            </div>
            {DEMO_MODE && <p className="da-demo">Demo mode: enquiries are not saved yet</p>}
          </form>
        )}

        {confirm && (
          <div className="da-confirm" role="alertdialog" aria-labelledby="da-confirm-t" aria-describedby="da-confirm-d">
            <div>
              <strong id="da-confirm-t">{confirm === "close" ? "End this chat?" : "Start over?"}</strong>
              <p id="da-confirm-d">The details you&apos;ve entered haven&apos;t been sent and will be cleared.</p>
              <div className="da-row">
                <button type="button" className="da-btn is-quiet" onClick={confirm === "close" ? doClose : doRestart}>{confirm === "close" ? "End chat" : "Start over"}</button>
                <button type="button" className="da-btn is-main" ref={keep} onClick={() => setConfirm(null)}>Keep going</button>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
