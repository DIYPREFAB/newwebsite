import { useCallback, useEffect, useRef, useState } from "react";
import { ANSWERS, ENQUIRY, FALLBACK, FIELD_ORDER, MATCH_ORDER, MENU, MENU_AGAIN, WELCOME } from "./chatConfig";
import { VALIDATE, formatPhone } from "./validation";
import { submitLead } from "./chatApi";

// Conversation state machine.
// stage: "idle" (not opened yet) | "menu" | "info" | "name" | "email" | "phone" | "review" | "done"
const EMPTY = { name: "", email: "", phone: "" };

const norm = (s) => ` ${s.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim()} `;
const matchOption = (text) => {
  const t = norm(text);
  const exact = MENU.find((m) => norm(m.label) === t);
  if (exact) return exact;
  return MATCH_ORDER.map((id) => MENU.find((m) => m.id === id)).find((m) => m.keywords.some((k) => t.includes(norm(k))));
};
const isExit = (text) => /^(main menu|back to main menu|menu|cancel|restart)$/i.test(text.trim());

const reducedMotion = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const typingTime = (text) => (reducedMotion() ? 200 : Math.min(1250, 520 + text.length * 6));

export default function useChat() {
  const [messages, setMessages] = useState([]);
  const [stage, setStage] = useState("idle");
  const [typing, setTyping] = useState(false);
  const [lead, setLead] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const run = useRef(0); // bumping this cancels whatever the bot was about to say
  const seq = useRef(0);
  const sendLock = useRef(false);

  useEffect(() => () => { run.current += 1; }, []);

  const add = useCallback((msg) => {
    seq.current += 1;
    const id = seq.current;
    setMessages((list) => [...list, { id, ...msg }]);
  }, []);

  // Says each message after a typing pause, then moves to the next stage (which reveals its buttons or input).
  const say = useCallback(async (list, next) => {
    run.current += 1;
    const mine = run.current;
    setStage("busy");
    for (const m of list) {
      setTyping(true);
      await new Promise((r) => setTimeout(r, typingTime(m.text)));
      if (run.current !== mine) return;
      setTyping(false);
      add({ from: "bot", ...m });
    }
    setStage(next);
  }, [add]);

  const clearLead = () => { setLead(EMPTY); setFailed(false); };

  const start = useCallback(() => {
    run.current += 1;
    setMessages([]);
    setTyping(false);
    setLead(EMPTY);
    setFailed(false);
    say([{ text: WELCOME }], "menu");
  }, [say]);

  const reset = useCallback(() => {
    run.current += 1;
    setMessages([]);
    setTyping(false);
    setLead(EMPTY);
    setFailed(false);
    setStage("idle");
  }, []);

  const answer = (option) => {
    if (option.flow === "enquiry") {
      clearLead();
      say([{ text: ENQUIRY.intro[option.id] }, { text: ENQUIRY.askName }], "name");
      return;
    }
    const a = ANSWERS[option.id];
    const list = a.text.map((text) => ({ text }));
    Object.assign(list[list.length - 1], { points: a.points, after: a.after, link: a.link });
    say(list, "info");
  };

  const choose = (option) => {
    add({ from: "user", text: option.label });
    answer(option);
  };

  const backToMenu = (label) => {
    add({ from: "user", text: label });
    clearLead();
    say([{ text: MENU_AGAIN }], "menu");
  };

  const cancelEnquiry = (label) => {
    add({ from: "user", text: label });
    clearLead();
    say([{ text: ENQUIRY.cancelled }], "menu");
  };

  // Typed message. Returns an error string when an enquiry answer is invalid, so the composer can show it and keep the text.
  const send = (raw) => {
    const text = raw.trim();
    if (FIELD_ORDER.includes(stage)) {
      if (isExit(text)) { cancelEnquiry(text); return null; }
      const { value, error } = VALIDATE[stage](raw);
      if (error) return error;
      setLead((l) => ({ ...l, [stage]: value }));
      add({ from: "user", text: stage === "phone" ? formatPhone(value) : value });
      if (stage === "name") say([{ text: ENQUIRY.askEmail(value) }], "email");
      else if (stage === "email") say([{ text: ENQUIRY.askPhone }], "phone");
      else say([{ text: ENQUIRY.review }], "review");
      return null;
    }
    if (!text) return null;
    if (isExit(text)) { backToMenu(text); return null; }
    add({ from: "user", text });
    const option = matchOption(text);
    if (option) answer(option);
    else say([{ text: FALLBACK }], "menu");
    return null;
  };

  const submit = async () => {
    if (sendLock.current || stage !== "review") return;
    sendLock.current = true;
    setSending(true);
    setFailed(false);
    const mine = run.current;
    try {
      await submitLead(lead);
      if (run.current !== mine) return;
      add({ from: "bot", success: true, text: ENQUIRY.success(lead.name) });
      setStage("done");
      setLead(EMPTY);
    } catch {
      if (run.current === mine) setFailed(true);
    } finally {
      sendLock.current = false;
      setSending(false);
    }
  };

  return { messages, stage, typing, lead, setLead, sending, failed, start, reset, choose, backToMenu, cancelEnquiry, send, submit };
}
