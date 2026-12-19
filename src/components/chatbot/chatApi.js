// The chatbot's only network call: POST <VITE_APP_API_URL>/api/chatbot/leads  { name, email, phone }
// Expected answer: { success: true, message: "Enquiry submitted successfully" }
//
// Until the backend exists, `npm run dev` simulates that answer and the chat shows a "Demo mode" strip.
// A production build always calls the real endpoint, so the live site can never thank someone for an enquiry nobody received.
//   VITE_CHATBOT_API=live   use the real endpoint in `npm run dev` too (set this when the backend is ready to test)
//   In demo mode, an email starting with "fail" simulates a server error.
import config from "../../../config";

export const DEMO_MODE = import.meta.env.DEV && import.meta.env.VITE_CHATBOT_API !== "live";

const ENDPOINT = `${(config.apiUrl || "").replace(/\/+$/, "")}/api/chatbot/leads`;
const TIMEOUT_MS = 15000;

export async function submitLead({ name, email, phone }) {
  if (DEMO_MODE) {
    await new Promise((r) => setTimeout(r, 1300));
    if (/^fail/i.test(email)) throw new Error("Simulated failure");
    return { success: true, message: "Enquiry submitted successfully" };
  }

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, email, phone }),
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => null);
    // an HTML page answered with status 200 is not a saved enquiry: insist on success: true
    if (!res.ok || data?.success !== true) throw new Error(data?.message || `Request failed (${res.status})`);
    return data;
  } finally {
    clearTimeout(timer);
  }
}
