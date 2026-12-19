// DIY Assist: everything the chatbot says, in one place. Edit wording here; the conversation logic is in useChat.js.
// General questions are answered from this file only (no API call). The single API call is in chatApi.js.
import ROUTE_PATHS from "../../routes/RoutePath";

export const BOT_NAME = "DIY Assist";
export const BOT_TAGLINE = "Virtual assistant";

export const WELCOME =
  "Hello! 👋 Welcome to DIY PREFAB. I'm DIY Assist, your virtual assistant. How can I help you today?";

// Quick replies, in display order.
//   id       also the key of the answer in ANSWERS, unless flow is set
//   flow     "enquiry" starts the name > email > phone > review conversation
//   keywords typed messages containing one of these words/phrases open the same option (first match in MATCH_ORDER wins)
export const MENU = [
  {
    id: "about",
    label: "About DIY PREFAB",
    keywords: ["about", "company", "who are you", "who is", "founder", "location", "where are you", "address", "office", "plant"],
  },
  {
    id: "services",
    label: "Explore Our Services",
    keywords: ["service", "services", "warehouse", "shed", "factory", "fabrication", "modular", "epc", "diyva", "consultancy", "installation", "erection", "products"],
  },
  {
    id: "peb",
    label: "What is PEB?",
    keywords: ["peb", "pre engineered", "pre-engineered", "preengineered", "prefab building", "steel building"],
  },
  {
    id: "enquiry",
    label: "Project Enquiry",
    flow: "enquiry",
    keywords: ["enquiry", "inquiry", "enquire", "quote", "quotation", "price", "pricing", "cost", "rate", "estimate", "my project", "new project"],
  },
  {
    id: "expert",
    label: "Talk to Our Expert",
    flow: "enquiry",
    keywords: ["expert", "engineer", "human", "agent", "person", "call me", "call back", "callback", "contact", "talk", "speak", "phone number"],
  },
];

// Someone asking for a quote or a person should reach the team even if the sentence also mentions "PEB" or "shed".
export const MATCH_ORDER = ["enquiry", "expert", "peb", "services", "about"];

// text: one bubble per string. points: optional list under the last bubble. link: optional page to read more.
export const ANSWERS = {
  about: {
    text: [
      "DIY PREFAB designs, fabricates and erects pre-engineered steel buildings and prefab structures, with 7+ years of experience.",
    ],
    points: [
      ["Head office", "Udaipur, Rajasthan"],
      ["Our plant", "10,000+ sq. m in Banswara, Rajasthan"],
      ["Where we work", "Across Rajasthan, Gujarat and Madhya Pradesh, with export projects in South Africa"],
    ],
    link: { to: ROUTE_PATHS.ABOUT_US, label: "Read our story" },
  },
  services: {
    text: ["We offer two core services, so you can come to us with just an idea or with drawings in hand."],
    points: [
      ["EPC Consultancy", "Engineering, BOQ, cost and procurement on one connected platform, DIYVA"],
      ["Prefabricated Construction & Execution", "PEBs, industrial sheds, warehouses, steel fabrication, modular buildings and site installation"],
    ],
    link: { to: ROUTE_PATHS.PRODUCT_SERVICES, label: "See all services" },
  },
  peb: {
    text: [
      "A Pre-Engineered Building (PEB) is a steel building designed and made in a factory, then bolted together on your site.",
    ],
    points: [
      ["Faster", "Factory and site work can overlap"],
      ["Efficient", "Steel goes only where it's needed"],
      ["Flexible", "Wide spans, easy to extend later"],
    ],
    after: "It suits warehouses, factories and large commercial spaces.",
    link: { to: ROUTE_PATHS.APPLICATIONS, label: "See where PEBs are used" },
  },
};

export const FALLBACK = "Sorry, I can't answer that one yet. Here's what I can help you with:";
export const BACK_TO_MENU = "Back to Main Menu";
export const MENU_AGAIN = "What else can I help you with?";

export const ENQUIRY = {
  intro: {
    enquiry: "Great, let's get your project started. I need three quick details.",
    expert: "Happy to connect you with our team. I need three quick details so they can reach you.",
  },
  askName: "Please enter your full name.",
  askEmail: (name) => `Thank you, ${name}! Please enter your email address.`,
  askPhone: "Please enter your phone number.",
  review: "Please check your details before I send them.",
  success: (name) => `Thank you, ${name}! Your enquiry has been submitted successfully. Our team will contact you soon.`,
  failure: "We couldn't send your details just now. Nothing is lost: try again, or reach us directly.",
  cancelled: "No problem, I've cleared your details. How else can I help?",
  consent: "I agree that DIY PREFAB may store these details and contact me about my enquiry.",
};

export const FIELDS = {
  name: { label: "Full name", placeholder: "Type your full name", type: "text", inputMode: "text", autoComplete: "name", maxLength: 80 },
  email: { label: "Email address", placeholder: "name@company.com", type: "email", inputMode: "email", autoComplete: "email", maxLength: 254 },
  phone: { label: "Phone number", placeholder: "10-digit mobile number", type: "tel", inputMode: "tel", autoComplete: "tel", maxLength: 20 },
};
export const FIELD_ORDER = ["name", "email", "phone"];
