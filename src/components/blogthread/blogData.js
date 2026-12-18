// Blog & News content for the threaded feed.
// Frontend-only for now: when the backend is ready, replace getPosts()/getPost() with API calls that return the same shape.
//
// Inline markup supported in text fields:  **bold**   [link text](/internal-or-https-url)   [1] -> superscript source marker

const SITE = "https://diyprefab.com";

export const KINDS = {
  guide: { key: "guide", label: "Guide", plural: "Guides" },
  briefing: { key: "briefing", label: "Industry briefing", plural: "Briefings" },
  story: { key: "story", label: "Project story", plural: "Project stories" },
};

const posts = [
  /* ------------------------------------------------------------------ 16 Dec: E-Summit'26, IIT Bombay, Build for Billions ------------ */
  {
    id: "build-for-billions-esummit26",
    territory: "Maharashtra",
    slug: "build-for-billions-iit-bombay-esummit26-meet-the-speakers",
    kind: "briefing",
    title: "Build for Billions: what three words taught us about trust",
    seoTitle: "Build for Billions at IIT Bombay E-Summit’26: What Three Words Taught Us About Trust",
    seoDescription:
      "At E-Summit’26, IIT Bombay, DIYPREFAB founder Garvit Agrawal asked the Build for Billions panel what makes people trust what a creator shares. Three one-word answers now shape how we present our work, and how we intend to grow.",
    dek: "At E-Summit’26, IIT Bombay, a single question about trust drew three one-word answers. Together, they now shape how DIYPREFAB presents its work, and how we intend to grow.",
    publishedAt: "2026-12-16T14:00:00+05:30",
    sourceLine: "Firsthand account by Garvit Agrawal, founder of DIYPREFAB, from the Build for Billions session at E-Summit’26, IIT Bombay",
    tags: ["E-Summit’26", "IIT Bombay", "E-Cell", "Build for Billions", "Trust", "DIYPREFAB", "AmIIT Dabke"],
    cover: "/images/blog/esummit26/iit-bombay-cover.webp",
    // Feed card and "more posts" cards use the photo from slide 1 of the Build for Billions deck; the article page keeps the IIT Bombay photo
    cardCover: "/images/blog/esummit26/cover-slide1.webp",
    ogImage: "/images/blog/og/build-for-billions-esummit26.jpg",
    coverAlt:
      "Garvit Agrawal, founder of DIYPREFAB, standing in front of the Indian Institute of Technology Bombay name wall with the institute emblem above.",
    // Photos for the Blog Gallery page (/blog/<slug>/gallery). Full images open in the viewer; thumbs fill the grid.
    gallery: [
      { src: "/images/blog/esummit26/gallery/01-iit-bombay.webp", w: 1800, h: 1350, caption: "Arriving at IIT Bombay for E-Summit’26.", alt: "Garvit Agrawal in front of the IIT Bombay name wall." },
      { src: "/images/blog/esummit26/gallery/02-the-question.webp", w: 1020, h: 1440, caption: "The question, asked from the floor during the Q&A.", alt: "Garvit Agrawal holding a microphone in the audience." },
      { src: "/images/blog/esummit26/gallery/03-stage.webp", w: 1148, h: 1120, caption: "The Build for Billions panel on stage.", alt: "The panel seated on stage with the speakers’ photos on the screen." },
      { src: "/images/blog/esummit26/gallery/04-vikram-tanna.webp", w: 1140, h: 1160, caption: "With Vikram Tanna, who answered “Creator”.", alt: "Vikram Tanna and Garvit Agrawal smiling together." },
      { src: "/images/blog/esummit26/gallery/05-praveen-das.webp", w: 1440, h: 1600, caption: "With Praveen Das, who answered “Knowledge”.", alt: "Garvit Agrawal with Praveen Das, who holds a framed memento." },
      { src: "/images/blog/esummit26/gallery/07-avinash-mudaliar.webp", w: 1465, h: 1388, caption: "With Avinash Mudaliar, who answered “People”.", alt: "Garvit Agrawal standing beside Avinash Mudaliar." },
      { src: "/images/blog/esummit26/gallery/08-amit-dabke.webp", w: 1162, h: 1104, caption: "AmIIT Dabke, Summit Spotlight Jury Member.", alt: "AmIIT Dabke speaking into a microphone on an orange-lit stage." },
      { src: "/images/blog/esummit26/gallery/09-arena-floor.webp", w: 900, h: 600, caption: "With AmIIT Dabke at the Open Air Theatre (OAT), IIT Bombay.", alt: "Garvit Agrawal and AmIIT Dabke on the arena floor with the stage behind them." },
      { src: "/images/blog/esummit26/gallery/10-team-at-venue.webp", w: 900, h: 600, caption: "With the team at the venue.", alt: "Four men standing together at the E-Summit’26 venue." },
      { src: "/images/blog/esummit26/gallery/11-civil-engineering.webp", w: 1800, h: 819, caption: "Having coffee outside the Civil Engineering department, IIT Bombay.", alt: "A man in a checked blazer holding a coffee cup outside the Civil Engineering building at IIT Bombay, its name shown in Hindi and English." },
    ],
    blocks: [
      {
        t: "p",
        text: "Every pre-engineered building begins long before the first steel is cut. It begins when a client decides to trust the people who will design, fabricate and erect it. Earning that trust has always been central to our work at DIYPREFAB, and today, much of it is earned online, through what we choose to share and how we share it.",
      },
      {
        t: "p",
        text: "That is what brought our founder, Garvit Agrawal, to Build for Billions at E-Summit’26, hosted by E-Cell at IIT Bombay on 12 and 13 December. The session examined the evolution of digital platforms and the new models shaping how content is created and distributed.[1]",
      },
      { t: "h2", id: "the-question", text: "The question we brought" },
      {
        t: "split",
        figure: "es-question",
        items: [
          "During the audience Q&A, Garvit put a single question to the panel:",
          "**“In one word, what makes people trust the content a creator shares?”**",
          "For a company that builds factories and warehouses, this is a practical question. A client reviewing our work online cannot walk the fabrication floor or inspect a weld. Their confidence rests on what we present, and on whether it reflects genuine competence.",
          "Three panellists answered, each in a single word. Taken together, their answers formed a clear framework.",
        ],
      },
      { t: "h2", id: "creator", text: "Creator: who stands behind the work" },
      { t: "word", n: "Answer 01", word: "“Creator”", who: "Vikram Tanna, **CEO, Eros Universe and Eros Now**" },
      {
        t: "split",
        figure: "es-vikram",
        items: [
          "Vikram Tanna is **CEO of Eros Universe and Eros Now**, bringing more than two decades of experience across media and digital platforms.",
          "His answer placed the individual at the centre. People assess the messenger before they assess the message.",
          "**For DIYPREFAB,** this means our projects will be presented by the people who delivered them: the engineers who designed each structure and the site teams who erected it. Clients should hear directly from those accountable for the work.",
        ],
      },
      { t: "h2", id: "knowledge", text: "Knowledge: the reasoning behind it" },
      { t: "word", n: "Answer 02", word: "“Knowledge”", who: "Praveen Das, **Lead Partnerships Manager, South Asia, Wikimedia Foundation**" },
      {
        t: "split",
        figure: "es-praveen",
        items: [
          "Praveen Das is **Lead Partnerships Manager, South Asia** at the **Wikimedia Foundation**, the nonprofit behind Wikipedia.",
          "His answer moved the focus to substance. Once people know who is speaking, they look for evidence of understanding.",
          "**For DIYPREFAB,** this means sharing the reasoning behind each decision, not just the outcome: why a design was revised, and what was verified before the steel left our factory. When the reasoning is visible, clients can judge it for themselves.",
        ],
      },
      { t: "h2", id: "people", text: "People: the client it serves" },
      { t: "word", n: "Answer 03", word: "“People”", who: "Avinash Mudaliar, **Co-founder and CEO, HT Labs (HT Media)**" },
      {
        t: "split",
        figure: "es-avinash",
        items: [
          "Avinash Mudaliar is **Co-founder and CEO of HT Labs** at **HT Media**, and earlier co-founded the music platform **Gaana**.",
          "His answer turned to the audience itself. Content earns trust when it exists to meet a real need.",
          "**For DIYPREFAB,** this means starting with the questions our clients actually ask: how long a project will take, and what happens when site conditions change. Content that answers those questions is content worth reading.",
        ],
      },
      { t: "h2", id: "one-framework", text: "Three answers, one framework" },
      {
        t: "p",
        text: "Read together, the three answers describe a single principle: **trust is built when people know who stands behind the work, can follow the reasoning, and recognise that it was created for them.** This is our own reading of the session, not a position the panel stated jointly.",
      },
      {
        t: "example",
        title: "How DIYPREFAB will present its projects",
        rows: [
          ["Creator", "Each project is presented, by name, by the engineer or site lead who delivered it."],
          ["Knowledge", "Each presentation explains the key decisions: what changed, what was checked, and why."],
          ["People", "Each one begins with a question a client would ask, and answers it clearly."],
        ],
      },
      { t: "h2", id: "trust-within", text: "Trust begins within the organisation" },
      {
        t: "split",
        figure: "es-amit",
        items: [
          "**AmIIT Dabke** | [LinkedIn](https://www.linkedin.com/in/amiit-dabke-7617233)",
          "**Summit Spotlight speaker** and **Eureka! jury member** at E-Summit’26. **Fractional CHRO**, **Certified Independent Director** and **Executive Coach**, working with founder-led companies on leadership and organisational transformation.",
          "The framework raised a further question, one that reaches beyond communication. If clients are to hear from the people who do the work, those people must be empowered to own their decisions. That question shaped our conversation with AmIIT Dabke at the **Open Air Theatre (OAT)**, the outdoor arena in IIT Bombay’s Student Activity Centre that hosts E-Summit’s evening events.",
        ],
      },
      {
        t: "p",
        text: "Garvit shared the direction DIYPREFAB is taking: **quick commerce for industrial construction, built on trust.** Our aim is to connect approved drawings, material requirements, suppliers and site teams, so that the right material reaches the right site with fewer delays, and without compromising engineering or quality checks.",
      },
      {
        t: "p",
        text: "He also shared the challenge that comes with that growth: establishing clear ownership and developing leaders who can make sound decisions independently, without every decision returning to the founders. It reflects a lesson from twelve years as an entrepreneur, more than four of them in pre-engineered steel buildings. Projects move faster when everyone knows who owns the next decision and can rely on the information in front of them.",
      },
      {
        t: "p",
        text: "AmIIT saw ownership, decision-making and reliable information not as operational priorities alone, but as the foundations of an organisation that can scale sustainably. In his experience, the transition from an entrepreneur-led business to a professionally managed one takes more than hiring or HR processes. It requires leadership capability, clear accountability, sound decision-making frameworks, and close alignment between people, performance and business priorities.",
      },
      {
        t: "note",
        title: "AmIIT Dabke’s objective",
        text: "To help founders move from being the centre of every decision to building a team that can take ownership, make sound decisions and deliver results independently.",
      },
      { t: "h2", id: "the-way-forward", text: "The way forward" },
      {
        t: "p",
        text: "This is where the two parts of the summit came together. The panel described how clients come to trust what a company shares. Our conversation with AmIIT showed that the same three principles must first hold true inside the company.",
      },
      {
        t: "example",
        title: "The same three principles, inside DIYPREFAB",
        rows: [
          ["Creator", "Every decision has a clear owner, rather than defaulting to the founders."],
          ["Knowledge", "Every team works from the same reliable information: approved drawings, material requirements and quality checks."],
          ["People", "Leaders are equipped to decide independently, so clients are never kept waiting."],
        ],
      },
      {
        t: "p",
        text: "Clients can trust what we present only if the team behind it owns its decisions and works from shared, reliable information. As DIYPREFAB grows, we are exploring how a fractional CHRO engagement can help us build that foundation.",
      },
      {
        t: "note",
        title: "Our commitment",
        text: "Every project we share will show who delivered it, the reasoning behind it, and the client question it answers. We would value your perspective: in one word, what makes you trust a company’s work?",
      },
      { t: "figure", id: "es-venue" },
      {
        t: "p",
        text: "View the full set of photographs from E-Summit’26 in the [Blog Gallery](/blog/build-for-billions-iit-bombay-esummit26-meet-the-speakers/gallery). Related reading: [Plan before you build: Viral Jasu Bhai on getting PEB projects right](/blog/viral-jasu-bhai-on-getting-peb-projects-right-plan-before-you-build).",
      },
    ],
    sources: [
      {
        n: 1,
        title: "Build for Billions session, E-Summit’26, IIT Bombay",
        meta: "Firsthand account by Garvit Agrawal, founder of DIYPREFAB, with photographs taken at E-Summit’26 (12–13 December 2026).",
      },
    ],
    sourceNote:
      "Only the one-word answers are attributed to the panellists. The interpretation of each answer, the framework and DIYPREFAB’s plans are our own.",
    cta: { label: "Talk to our team", to: "/contact-us" },
    next: "viral-jasu-bhai-on-getting-peb-projects-right-plan-before-you-build",
  },
  /* ------------------------------------------------------------------ 28 Nov: Podcast rapid fire with Viral Jasu Bhai ------------ */
  {
    id: "viral-jasu-bhai-rapid-fire",
    slug: "viral-jasu-bhai-on-getting-peb-projects-right-plan-before-you-build",
    kind: "briefing",
    title: "Plan before you build: Viral Jasu Bhai on getting PEB projects right",
    seoTitle: "Plan Before You Build: Viral Jasu Bhai on Getting PEB Projects Right",
    seoDescription:
      "In a rapid-fire round on the DIYPREFAB podcast, veteran industrial expert Viral Jasu Bhai explains the causes of PEB delays, cost surprises and rework, and how to choose the right vendor.",
    dek: "In a five-minute rapid-fire round on the DIYPREFAB podcast, veteran industrial expert Mr. Viral Jasu Bhai answered six questions on delays, cost, rework, vendors and factory building. His answer kept returning to planning and the right partner.",
    publishedAt: "2026-11-28T18:00:00+05:30",
    sourceLine: "DIYPREFAB Podcast, Rapid Fire Questionnaire with Mr. Viral Jasu Bhai",
    tags: ["Viral Jasu Bhai", "Podcast", "PEB planning", "Vendor selection", "Tekla detailing", "Rapid fire"],
    cover: "/images/blog/viral-jasu-bhai-rapid-fire.svg",
    coverAlt:
      "Six numbered markers along a line labelled delay, cost, rework, vendor, one fix and factory, representing the six rapid-fire questions, with a small inset photo of two men in conversation during the podcast recording.",
    blocks: [
      {
        t: "p",
        text: "When PEB projects run into trouble, the usual explanations are steel prices, site conditions or weather. Mr. Viral Jasu Bhai, a veteran industrial expert, points to a different cause. In a five-minute rapid-fire round on the DIYPREFAB podcast covering delays, cost, rework, vendors and factory building, Viral Jasu Bhai returned to the same conclusion each time: the outcome of a project is decided long before the first column is erected.[1]",
      },
      {
        t: "p",
        text: "The answers were direct, and they reflect the perspective of a veteran industrial expert. Each question received a clear position and a practical reason. This article sets out those positions and explains why they matter to anyone commissioning or managing a steel building.",
      },
      { t: "figure", id: "podcast-recording" },
      {
        t: "p",
        text: "Want a taste of the conversation before reading on? [Watch a sneak peek of the podcast on LinkedIn](https://lnkd.in/p/gfRFwQJ2).",
      },
      {
        t: "note",
        title: "In Viral Jasu Bhai’s words",
        text: "“It is always better to spend three months in designing and planning, rather than jumping into execution and then planning.”",
      },
      { t: "h2", id: "six-answers", text: "The six answers at a glance" },
      {
        t: "ul",
        items: [
          "**Delay:** schedules slip at the planning stage, not on site.",
          "**Cost:** surprises come from variations and modifications that were not optimised for the building.",
          "**Rework:** Tekla modelling and detailing must be precise, and the fabricated weight must match the model.",
          "**Vendor selection:** execution strategy and sequencing matter more than price per kg.",
          "**The one industry fix:** select vendors that are technically and commercially competent end to end.",
          "**First decision for a new factory:** select the right vendor, then plan and visualise the building.",
        ],
      },
      { t: "h2", id: "delay", text: "1. Delay: the problem begins at planning" },
      {
        t: "p",
        text: "Asked at which stage a PEB deadline first slips, Viral Jasu Bhai did not name fabrication or erection. The answer was planning. A project that moves into execution without a settled plan pays for it later through clarifications, revisions and re-sequencing, and this is where schedule is lost.",
      },
      {
        t: "p",
        text: "Planning therefore needs to be treated as a proper phase with defined deliverables, not as an activity carried out in parallel with execution.",
      },
      { t: "h2", id: "cost", text: "2. Cost: optimise the building, not the individual change" },
      {
        t: "p",
        text: "The gap between quotation and final bill is a familiar frustration for clients. Variations and modifications are the main source. Any change after the quote, whether to layout, loads, openings or accessories, adds cost, and late changes cost the most.",
      },
      {
        t: "p",
        text: "The recommendation is not to avoid change altogether. Variations and modifications should be optimised for the building as a whole. This is why Viral Jasu Bhai places such weight on up-front design: three months of planning costs far less than correcting a project that has already started.",
      },
      { t: "h2", id: "rework", text: "3. Rework: precision in Tekla, and a model that matches reality" },
      {
        t: "p",
        text: "On rework, the focus was on detailing. Tekla modelling and detailing must be precise, and the test is simple to state but demanding to meet: the material that is finally fabricated must match, in weight, what the model specifies.",
      },
      {
        t: "p",
        text: "A further gap was highlighted. Between the preparation of GA (general arrangement) drawings and the building of the Tekla model, considerable differences often arise. That is where rework begins. Reconciling the two before release for fabrication, and treating model weight against fabricated weight as a standing check, prevents corrections on the shop floor and on site.",
      },
      { t: "h2", id: "vendor-selection", text: "4. Vendor selection: “Every vendor is the same”" },
      {
        t: "p",
        text: "When two quotes carry the same price per kg, what should be examined first? Track record, followed by something more specific. As Viral Jasu Bhai put it, every vendor is the same on rate; the difference comes in the execution strategy and in the selection of the erection vendor.",
      },
      {
        t: "p",
        text: "The preferred choice is the vendor that is strong in execution and sequencing, one that understands how the work will actually be sequenced and carried out on site. Asking each vendor how erection would be sequenced, and who will run the site, is more revealing than comparing rates.",
      },
      { t: "h2", id: "one-fix", text: "5. The one fix: competent vendors, end to end" },
      {
        t: "p",
        text: "Given the opportunity to change a single process in the PEB industry, the choice was vendor selection. Vendors should be chosen on performance analysis that includes commercial competency, so that the vendor is technically and commercially capable from start to finish.",
      },
      {
        t: "p",
        text: "A financial benchmark was also given. A vendor needs the bandwidth to take on an order and see it through, and for that, at least 50–60% cash should be reserved against the order. A vendor that cannot fund the work will slow it down, however strong the engineering.",
      },
      { t: "h2", id: "building-a-factory", text: "6. The signature question: building a factory" },
      {
        t: "p",
        text: "The DIYPREFAB signature question asked: if you had to build a factory yourself today, what would the first decision be? The answer was the correct vendor selection. Everything that follows, from planning to execution, depends on who is chosen to deliver it. Once the right vendor is in place, the next step is to decide what kind of building the factory should be and to plan it properly.",
      },
      {
        t: "p",
        text: "This links back to the opening theme. Good outcomes depend on early, well-considered decisions, and the choice of partner is one of the most important of them.",
      },
      { t: "h2", id: "key-takeaways", text: "Key takeaways" },
      {
        t: "ul",
        items: [
          "**Plan before you execute.** Time invested in design and conceptualisation is cheaper than time spent on correction.",
          "**Be exact in the model.** Tekla detailing and GA drawings are the source of truth for fabrication.",
          "**Choose partners on capability and execution,** not only on rate per kg.",
        ],
      },
      {
        t: "p",
        text: "Related reading: [Check the material evidence at receiving](/blog/steel-material-certificates-receiving-checklist).",
      },
      {
        t: "p",
        text: "DIYPREFAB works with owners from concept through design, fabrication, supply and erection of modular steel buildings. If you are scoping an industrial building or a factory, start with the planning conversation, and with the selection of the right partner.",
      },
    ],
    sources: [
      {
        n: 1,
        title: "DIYPREFAB Podcast: Rapid Fire Questionnaire with Mr. Viral Jasu Bhai",
        meta: "Company record of the recorded conversation. Statements are paraphrased and translated from Hindi–English.",
      },
    ],
    sourceNote:
      "Views are those expressed by Mr. Viral Jasu Bhai in the podcast conversation. Quotes are translated from Hindi–English. The 50–60% cash reserve is a benchmark stated in conversation, not a DIYPREFAB policy or a contractual figure.",
    cta: { label: "Discuss your project", to: "/contact-us" },
    next: "from-vapi-to-silvassa-olive-realspace-6000-sqm-warehouse-expansion",
  },

  /* ------------------------------------------------------------------ 20 Nov: Olive Realspace and Silvassa expansion story ------------ */
  {
    id: "olive-realspace-silvassa",
    territory: "Gujarat",
    slug: "from-vapi-to-silvassa-olive-realspace-6000-sqm-warehouse-expansion",
    kind: "story",
    title: "From Vapi to Silvassa: Planning a 6,000 m² warehouse expansion with Olive Realspace",
    seoTitle: "From Vapi to Silvassa: 6,000 m² Warehouse Expansion with Olive Realspace",
    seoDescription:
      "DIYPREFAB signs a letter of intent with Olive Realspace for an approx. 6,000 m² warehouse expansion in Naroli, Silvassa, and checks the existing building first.",
    dek: "A letter of intent signed over lunch in Vapi and a site visit in Naroli show why an expansion starts with the existing building: its drawings, inspection records and on-site checks.",
    publishedAt: "2026-11-20T10:00:00+05:30",
    sourceLine: "DIYPREFAB booking record, LOI No. 1 (19 November 2026) and site visit, Naroli, Silvassa",
    tags: ["Silvassa", "Naroli", "Olive Realspace", "Letter of Intent", "Warehouse expansion", "PEB"],
    cover: "/images/blog/from-vapi-to-silvassa.svg",
    coverAlt:
      "Illustration of a plan view showing an existing warehouse as a solid block beside a larger dashed outline marking the new expansion area. Not a photograph.",
    blocks: [
      { t: "h2", id: "booking-in-naroli", text: "A booking in Naroli, Silvassa" },
      {
        t: "p",
        text: "Within six days of our Vapi rollout, DIYPREFAB confirmed the booking for an industrial warehouse expansion of approximately 6,000 m² in Naroli, Silvassa, for Olive Realspace. The letter of intent (LOI) and token payment are complete.[1]",
      },
      {
        t: "p",
        text: "One clarification on the number: the 6,000 m² refers to the new expansion, not the existing building.[1]",
      },
      { t: "h2", id: "over-lunch-in-vapi", text: "Over lunch in Vapi" },
      {
        t: "p",
        text: "The agreement came together in Vapi. Over lunch, DIYPREFAB signed Letter of Intent No. 1 with Olive Realspace, represented by Mr. Jimit Doshi, for the design, supply and erection of a pre-engineered building.[2]",
      },
      { t: "figure", id: "olive-signing" },
      {
        t: "p",
        text: "In the LOI, Olive Realspace expresses its intent to appoint DIYPREFAB for the design, engineering, fabrication, supply, transportation and erection of the building, subject to finalisation of the scope, commercial terms and a detailed purchase order.[2]",
      },
      {
        t: "p",
        text: "The scope, to the extent included in the mutually accepted quotation and technical specifications, comprises:",
      },
      {
        t: "ul",
        items: [
          "Design and engineering, including structural calculations and approval drawings",
          "Fabrication and supply of primary and secondary structural steel",
          "Roofing and wall cladding, along with accessories",
          "Transportation, erection and completion",
        ],
      },
      {
        t: "p",
        text: "The estimated building weight is 360 metric tonnes, based on the drawings provided. A tolerance of ±5% (342 MT to 378 MT) applies until the General Arrangement drawings are finalised, and any variation beyond that range requires mutual written agreement before we proceed.[2]",
      },
      {
        t: "p",
        text: "A token amount was received from Olive Realspace upon signing the LOI. We thank Mr. Jimit Doshi and the Olive Realspace team for their trust. The next steps are to finalise the scope, the commercial terms and the detailed purchase order.",
      },
      { t: "h2", id: "existing-building-first", text: "The existing building comes first" },
      {
        t: "p",
        text: "When an owner expands an existing facility, getting the right drawings, inspection records and technical support can be as important as planning the new floor area.",
      },
      {
        t: "p",
        text: "Our engineering and safety team visited the existing building, which was originally built by a Baroda-based prefab manufacturer. They reviewed:[3]",
      },
      {
        t: "ul",
        items: [
          "Steel connections",
          "Bolt tightening",
          "How the erected structure compared with the drawings",
        ],
      },
      {
        t: "p",
        text: "The visit helped identify the records and on-site checks needed before planning how the new structure would connect to the existing building.[3]",
      },
      {
        t: "p",
        text: "If you are planning an expansion, share the existing drawings, the proposed footprint and your operating constraints with us, so we can identify what needs to be verified on site.",
      },
    ],
    sources: [
      {
        n: 1,
        title: "DIYPREFAB booking record: warehouse expansion, Naroli, Silvassa",
        meta: "Company record. Letter of intent and token payment complete. Area is approximate and refers to the new expansion only.",
      },
      {
        n: 2,
        title: "Letter of Intent for PEB Works, LOI No. 1: Olive Realspace to The Sunil & Company (DIY Prefab)",
        meta: "Company record, dated 19 November 2026. Terms are subject to finalisation of the scope, commercial terms and a detailed purchase order.",
      },
      {
        n: 3,
        title: "DIYPREFAB engineering and safety team site visit: existing building, Naroli, Silvassa",
        meta: "Company record of the visit. Items reviewed: steel connections, bolt tightening and conformity of the erected structure with the drawings.",
      },
    ],
    sourceNote:
      "Figures are approximate and come from DIYPREFAB’s own records. The 6,000 m² is the new expansion only. The Olive Realspace Letter of Intent is subject to finalisation of the scope, commercial terms and a detailed purchase order. The site-visit notes describe what our team reviewed and are not an assessment of any other manufacturer’s work.",
    cta: { label: "Discuss your project", to: "/contact-us" },
    next: "from-navsari-to-vapi-clearer-path-to-your-next-factory-or-warehouse",
  },

  /* ------------------------------------------------------------------ 19 Nov: Navsari to Vapi project story ------------ */
  {
    id: "navsari-to-vapi",
    territory: "Gujarat",
    slug: "from-navsari-to-vapi-clearer-path-to-your-next-factory-or-warehouse",
    kind: "story",
    title: "From Navsari to Vapi: Building a Clearer Path to Your Next Factory or Warehouse",
    seoTitle: "From Navsari to Vapi: Planning Your Next PEB Factory or Warehouse",
    seoDescription:
      "How DIYPREFAB's Navsari PEB project and a Vapi conversation with Sarang ArchiBuild shape planning for factory sheds, warehouses and plant expansions.",
    dek: "DIYPREFAB’s Navsari PEB project and a morning-tea conversation in Vapi point to the same lesson: a factory shed is delivered on time by planning the sequence, not just by supplying the steel.",
    publishedAt: "2026-11-19T09:00:00+05:30",
    sourceLine: "DIYPREFAB project record (Navsari, 2025 to 2026); Vapi meeting, 19 November 2026",
    tags: ["Navsari", "Vapi", "PEB", "Erection sequencing", "Project planning"],
    cover: "/images/assure/cover-aerial.webp",
    ogImage: "/images/assure/cover-aerial.webp",
    coverAlt:
      "Wide aerial view of the large steel-framed industrial building at Kalvach, Gandevi, Navsari, set in open green land under a clear blue sky.",
    blocks: [
      { t: "h2", id: "rooted-in-navsari", text: "Rooted in Navsari" },
      {
        t: "split",
        figure: "navsari-site",
        items: [
          "Our South Gujarat experience comes from real project work. In Navsari, DIYPREFAB supplied and installed a pre-engineered building (PEB) at Kalvach, Gandevi for Assure Buildcon Private Limited: about 411 tonnes of structural steel.[1]",
          "The scope covered PEB components, design and detailing, transportation with loading and unloading at site, erection and installation, and erection supervision with quality-related activities. The purchase order was dated 17 April 2025 and the project was completed on 30 March 2026.[1] That experience shapes how we think about timelines in Vapi.",
        ],
      },
      { t: "h2", id: "over-tea-in-vapi", text: "Over tea in Vapi" },
      {
        t: "p",
        text: "Ask anyone who has built a factory or warehouse what worries them most, and the answer is rarely the steel. It is the calendar: will the building be ready when the business needs it?",
      },
      {
        t: "p",
        text: "That question sat at the heart of a conversation on 19 November 2026, when our Founder, Garvit Agrawal, met Dhiraj Patil, Architect at Sarang ArchiBuild, over morning tea in Vapi. We went in with no agenda beyond listening, comparing notes and exploring how our two teams might work together in the future.",
      },
      { t: "figure", id: "vapi-meeting" },
      {
        t: "p",
        text: "The discussion kept returning to the practical details that decide whether a project finishes on time.[2]",
      },
      { t: "h2", id: "speed-and-planning", text: "Speed is the promise, planning is the proof" },
      {
        t: "p",
        text: "PEB is popular for a good reason: supply is fast and erection is fast. But anyone who has committed to a PEB timeline knows the nagging doubt behind it. The speed is only real if everything around the steel keeps pace.[2]",
      },
      {
        t: "p",
        text: "We talked about what happens when a schedule has to change. Once a timeline is frozen it should ideally stay that way, yet amendments do happen. The difference between a healthy amendment and a messy one is clarity. When each delay is attributed to its cause and recorded properly, everyone knows what moved the date and why, and the conversation stays constructive.[2]",
      },
      { t: "figure", id: "project-flow" },
      { t: "h2", id: "erection-sequence", text: "Erection starts before the first column goes up" },
      {
        t: "p",
        text: "One point was also the simplest: dispatch should follow the erection sequence, not the other way around. If steel reaches site in the wrong order, even a sound schedule stalls while crews wait for the right pieces.[2]",
      },
      {
        t: "p",
        text: "The same logic applies to how steel is released in lots. The civil work, anchor bolting and casting, and steel erection all have to meet on the same grid lines, so the starting grid should be agreed upfront with the client, the consultant and the civil contractor. A good rule of thumb is to make the first lot about three grids, distributed up to the first bracing bay, so erection begins on stable ground.[2]",
      },
      { t: "h2", id: "first-supply", text: "Why the first supply matters most" },
      {
        t: "p",
        text: "It is often the very first dispatch that sets the tone for a project. When that first lot does not match how the building will be erected, small mismatches appear early and have a way of growing. Get it right, and the rest of the project tends to follow.[2]",
      },
      {
        t: "p",
        text: "Section selection also came up. Keeping the range of section types tight, and considering galvanised options where they suit the design, can help balance strength against weight.[2]",
      },
      { t: "h2", id: "bringing-to-vapi", text: "What we are bringing to Vapi" },
      {
        t: "p",
        text: "DIYPREFAB is now bringing industrial prefab and PEB services to Vapi, with a single starting point for factory sheds, warehouses and plant expansions. As agreed for each project, that means:",
      },
      {
        t: "ul",
        items: [
          "Project scoping and budgetary estimates",
          "PEB and prefab engineering coordination",
          "Procurement and fabrication planning",
          "Coordination through dispatch, erection and handover",
        ],
      },
      {
        t: "p",
        text: "We always begin with the intended use, the site conditions and the drawings you already have. From there, we define the engineering and procurement scope before building a delivery plan.",
      },
      { t: "h2", id: "building-next", text: "What we are building next" },
      {
        t: "p",
        text: "With DIY-VA, we are developing a Primavera P6-backed scheduling workflow that connects drawing approvals, supplier lead times, quality checks and site readiness to the erection plan. The goal is to spot delays early and compare recovery options before they affect handover. For now, that is the direction we are heading in rather than a proven result or a delivery promise.",
      },
      { t: "h2", id: "plan-your-project", text: "Planning a factory shed or warehouse in Vapi GIDC?" },
      {
        t: "p",
        text: "Share your project location, approximate area, target date, and any available GA drawing or BOQ with DIYPREFAB for a scope review and budgetary estimate.",
      },
    ],
    sources: [
      {
        n: 1,
        title: "DIYPREFAB project record: PEB supply and installation, Kalvach, Gandevi, Navsari",
        meta: "Company record. Purchase order dated 17 April 2025; completed 30 March 2026; approximately 411 tonnes. Client: Assure Buildcon Private Limited.",
      },
      {
        n: 2,
        title: "DIYPREFAB and Sarang ArchiBuild: Vapi discussion, 19 November 2026",
        meta: "Short video transcript of the meeting. Points are paraphrased and are not statements attributed to any individual.",
      },
    ],
    sourceNote:
      "Navsari project facts come from DIYPREFAB’s own project record. The Primavera P6 workflow is an execution vision, not a proven result or a delivery guarantee. Nothing here implies an endorsement or partnership with Sarang ArchiBuild or Assure Buildcon Private Limited.",
    cta: { label: "Discuss your project", to: "/contact-us" },
    next: "peb-roof-drainage-coordination-checklist",
  },

  /* ------------------------------------------------------------------ 28 Oct: PEB condensation operating cycle ------------ */
  {
    id: "peb-condensation-operating-cycle",
    slug: "peb-condensation-operating-cycle-sheet",
    kind: "guide",
    title: "Map the operating cycle before a PEB condensation review",
    seoTitle: "PEB Condensation Review: Map the Operating Cycle",
    seoDescription:
      "Map dispatch, cleaning and closed hours for a PEB condensation review. Capture zone activities, door routines, moisture evidence and reviewer questions.",
    dek: "A label such as “warehouse” leaves dispatch, cleaning and closed-hour conditions unanswered. An operating-cycle sheet turns them into questions the envelope and mechanical-system reviewers can assess together.",
    publishedAt: "2026-10-28T09:00:00+05:30",
    sourceLine: "US EPA (December 2013); ASHRAE Handbook Fundamentals 2025, Chapter 37",
    tags: ["Condensation", "Operating cycle", "PEB", "Moisture evidence"],
    cover: "/images/blog/peb-condensation-operating-cycle.svg",
    coverAlt:
      "Illustrative PEB operating-cycle sheet linking dispatch, cleaning and closed hours to zone activities, door and system routines, moisture evidence and designer questions.",
    blocks: [
      {
        t: "p",
        text: "A building-use label such as “warehouse” leaves important questions unanswered. Will the space be washed down? Do loading doors stay open between deliveries? Will cooling operate during the night shift? For PEB consultants, the useful next step is to turn those answers into an operating evidence sheet that the envelope and mechanical-system reviewers can assess together.",
      },
      {
        t: "p",
        text: "Condensation can occur when a surface is colder than the dew point of the air reaching it. Relative humidity alone does not establish whether that will happen. These principles are explained in the US EPA’s December 2013 Moisture Control Guidance for Building Design, Construction and Maintenance.[1] They are a reason to document conditions carefully, not a substitute for project-specific assessment.",
      },
      { t: "h2", id: "one-row-per-period", text: "Build one row for each operating period" },
      {
        t: "p",
        text: "Use an operating-cycle sheet rather than a single description of normal use. Start with dispatch, cleaning and closed hours, then add any genuinely different operating state. This is a proposed coordination method, not a design standard. Give each row six fields:",
      },
      {
        t: "ul",
        items: [
          "**Time or period:** Record when the state begins and ends, including planned shutdowns. Use the operator’s actual routine rather than inventing a standard shift.",
          "**Zone:** Identify the affected location; a loading bay and a separate cooled room should not inherit one another’s assumptions.",
          "**Activity:** Describe what people, goods or processes are doing during that period, including cleaning and drying activities.",
          "**Door and system routine:** Note expected door openings and the schedules of extraction, ventilation, cooling or humidity-control equipment. Identify any behaviour still awaiting confirmation.",
          "**Moisture-source evidence:** Record the operator’s account of wet processes, cleaning or incoming wet goods. Attach available readings with their location and time; keep measurements separate from requested conditions.",
          "**Designer question:** State what the appointed envelope or mechanical reviewer needs to resolve about that operating state, and who will supply missing information.",
        ],
      },
      {
        t: "p",
        text: "ASHRAE’s 2025 Fundamentals chapter on moisture management explains that expected indoor humidity matters to envelope and HVAC assessment, with both outdoor air and building use contributing to the moisture balance.[2] The sheet makes those inputs easier to discuss without prescribing the answer.",
      },
      { t: "h2", id: "dispatch-cleaning-closed-hours", text: "Work through dispatch cleaning and closed hours" },
      {
        t: "p",
        text: "Consider an illustrative warehouse, not a DIYPREFAB project or a diagnosed defect. Its initial brief says “dry storage, daytime operation.” The consultant expands that label into three operating rows.",
      },
      {
        t: "p",
        text: "During dispatch, the loading-zone row records goods movement and the operator’s account that doors may remain open. The reviewer question is whether that door routine is represented in the proposed assessment.",
      },
      {
        t: "p",
        text: "During post-dispatch cleaning, the storage-floor row records planned washing. Door and system operation during cleaning are still unanswered. The consultant asks which cleaning and drying information the reviewers need.",
      },
      {
        t: "p",
        text: "During closed hours, the packing-zone row records a proposed cooling shutdown. No corresponding condition readings are available. The question becomes which unoccupied operating state and evidence the reviewers need to assess, rather than assuming daytime conditions continue overnight.",
      },
      {
        t: "p",
        text: "The result is a traceable question set, rather than an unsupported conclusion that a different panel or more ventilation will solve the issue. EPA guidance notes that ventilation’s drying effect depends on the moisture conditions of the incoming air; more outside air is not automatically a moisture-control remedy.[1]",
      },
      { t: "h2", id: "keep-the-sheet-useful", text: "Keep the sheet useful after the first review" },
      {
        t: "p",
        text: "Agree which changes trigger another discussion, such as a new wet process, a future cooled room, altered door routine or different system operating hours. Retain the reviewed version with the project brief so the facilities team can see the assumptions it inherited.",
      },
      {
        t: "p",
        text: "The consultant’s deliverable is a clear record of operating evidence and unresolved questions. Climate assessment, moisture analysis, assembly details and equipment decisions remain with the appropriately qualified project professionals under the applicable project requirements.",
      },
      { t: "figure", id: "operating-cycle-sheet" },
    ],
    sources: [
      {
        n: 1,
        title: "US EPA: Moisture Control Guidance for Building Design, Construction and Maintenance",
        meta: "December 2013. Cited for foundational condensation and ventilation principles only. Accessed 28 October 2026.",
        url: "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100HF07.TXT",
      },
      {
        n: 2,
        title: "ASHRAE: 2025 Handbook Fundamentals, Chapter 37, Moisture Management in Buildings",
        meta: "2025 edition. Cited for expected operating conditions and system interaction background. Accessed 28 October 2026.",
        url: "https://handbook.ashrae.org/Handbooks/F25/SI/F25_Ch37/F25_Ch37_si.aspx",
      },
    ],
    sourceNote:
      "The operating-cycle sheet and the warehouse example are our own editorial coordination method and are illustrative only: not a design standard, a reported customer case, a diagnosis or a technical approval. EPA and ASHRAE material is general background, not an Indian code requirement or a project acceptance criterion. Sources are paraphrased.",
    cta: { label: "Discuss your project", to: "/contact-us" },
    next: "september-2026-steel-output-month-year-to-date",
  },

  /* ------------------------------------------------------------------ 28 Oct: September steel output ------------ */
  {
    id: "september-2026-steel-output",
    slug: "september-2026-steel-output-month-year-to-date",
    kind: "briefing",
    title: "September steel output needs two clearly labelled time windows",
    seoTitle: "September Steel Output: Read Month and Year to Date Separately",
    seoDescription:
      "worldsteel’s 23 October release reports September and year-to-date crude steel output. Keep each period and comparison clear in a project market note.",
    dek: "worldsteel’s 23 October release reports September 2026 output of 142.4 million tonnes and a January–September total of 1,367.5 million tonnes. Why each figure needs its own period and comparison.",
    publishedAt: "2026-10-28T09:30:00+05:30",
    sourceLine: "World Steel Association, crude steel production release (23 October 2026)",
    tags: ["Steel output", "worldsteel", "India", "Market note"],
    cover: "/images/blog/september-2026-steel-output.svg",
    coverAlt:
      "Two labelled time windows for steel output: the month measured, September 2026, and the cumulative period, January to September 2026. Released 23 October 2026. Reported output, not forecast.",
    blocks: [
      {
        t: "note",
        title: "Dates and scope",
        text: "Released: 23 Oct 2026 · Month measured: Sep 2026 · Cumulative: Jan–Sep 2026 · Reported output, not forecast.",
      },
      {
        t: "p",
        text: "worldsteel’s 23 October 2026 crude steel production release reports September output of 142.4 million tonnes across 70 reporting countries, down 0.2% against September 2025. For January–September 2026, the same table records 1,367.5 million tonnes, down 0.7% against the equivalent nine months of 2025.[1]",
      },
      {
        t: "p",
        text: "This is a dated briefing on reported production, not a new demand forecast. It should be read separately from worldsteel’s October Short Range Outlook.[2]",
      },
      { t: "h2", id: "india-monthly-cumulative", text: "Keep India’s monthly and cumulative figures separate" },
      {
        t: "p",
        text: "The release records India’s September production at 13.9 million tonnes, up 1.9% year on year. Its January–September total is 130.0 million tonnes, up 5.6% against the same period in 2025. The monthly and cumulative comparisons answer different questions; neither percentage should be presented without its period.[1]",
      },
      {
        t: "p",
        text: "worldsteel says the 70-country group accounted for approximately 98% of global crude steel production in 2025. That coverage statement concerns the reporting group and its reference year.[1]",
      },
      { t: "h2", id: "audit-a-market-note", text: "Make a market note easy to audit" },
      {
        t: "p",
        text: "**DIYPREFAB editorial interpretation:** Give each statistic four labels before it enters a client update: measure, geography, observation period and comparison period. For example, India’s 1.9% figure belongs beside “crude steel production,” “September 2026” and “versus September 2025.”",
      },
      {
        t: "p",
        text: "Keep the release date separate from the month measured. This prevents an October publication from being described as October output, or a nine-month comparison from being presented as a single-month change.",
      },
      {
        t: "p",
        text: "These aggregates do not establish a project’s material price, stock availability, grade availability or delivery date. Those questions need current, item-specific supplier evidence; this article makes no prediction about them.",
      },
      {
        t: "p",
        text: "Related reading: [worldsteel’s October Outlook: Demand Context, Not a PEB Price Forecast](/blog/october-2026-steel-demand-outlook-peb-context).",
      },
    ],
    sources: [
      {
        n: 1,
        title: "World Steel Association: September 2026 crude steel production",
        meta: "Released 23 October 2026. Observation periods: September 2026 and January–September 2026. Accessed 28 October 2026.",
        url: "https://worldsteel.org/media/press-releases/2026/september-2026-crude-steel-production/",
      },
      {
        n: 2,
        title: "World Steel Association: Short Range Outlook, October 2026",
        meta: "12 October 2026. Cited for comparison context only; no forecast values reused. Accessed 28 October 2026.",
        url: "https://worldsteel.org/media/press-releases/2026/worldsteel-short-range-outlook-october-2026/",
      },
    ],
    sourceNote:
      "All figures are worldsteel’s reported historical crude steel output, not a forecast, price, finished-product availability or lead time. The four-label method is our own editorial interpretation. Sources are paraphrased.",
    cta: { label: "Discuss your project", to: "/contact-us" },
    next: "peb-condensation-operating-cycle-sheet",
  },

  /* ------------------------------------------------------------------ 27 Oct: NHAI design checks ------------ */
  {
    "id": "nhai-design-checks",
    "slug": "nhai-independent-design-checking-december-2026",
    "kind": "briefing",
    "title": "NHAI sets December start for independent design checks",
    "seoTitle": "NHAI Design Checks Start December 2026",
    "seoDescription": "NHAI announces independent design checks for critical National Highway structures from 1 December 2026. Read the scope and consultant takeaway.",
    "dek": "The ministry’s 15 October release gives 1 December 2026 as the effective date for independent checking of designs for major bridges and critical National Highway structures. What it covers, and a process lesson for consultants.",
    "publishedAt": "2026-10-27T09:30:00+05:30",
    "sourceLine": "Ministry of Road Transport & Highways / PIB, 15 October 2026",
    "tags": [
      "NHAI",
      "Design review",
      "National Highways",
      "PIB"
    ],
    "cover": "/images/blog/nhai-independent-design-checking.svg",
    "coverAlt": "Editorial diagram showing design submission, independent review, designer response and revised submission.",
    "blocks": [
      {
        "t": "p",
        "text": "NHAI has announced a system for independent checking of designs for major bridges and other critical structures on its National Highway projects. The Ministry of Road Transport and Highways’ release is dated 15 October 2026 and gives 1 December 2026 as the effective date. This is an October briefing on a forthcoming change, not a report that the system is already operating. [Read the ministry’s announcement](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2323906&lang=1&reg=3)."
      },
      {
        "t": "h2",
        "id": "what-it-covers",
        "text": "What the announcement covers"
      },
      {
        "t": "p",
        "text": "The release says checks will be conducted by empanelled IITs, government technical institutions or experienced technical firms. The work includes design calculations, analysis and drawings, plus hydrological and hydraulic studies where applicable."
      },
      {
        "t": "p",
        "text": "For the identified structures, the policy applies to new EPC, HAM and BOT National Highway projects and projects where design verification or proof checking has not begun. Completed checks are generally outside the policy, although additional verification may be undertaken for major bridges and complex or critical special structures."
      },
      {
        "t": "h2",
        "id": "process-lesson",
        "text": "A process lesson for consultants"
      },
      {
        "t": "p",
        "text": "For industrial-building consultants, the editorial takeaway is to make an appointed review’s scope and response process explicit. Identify the documents being reviewed, assign each observation to a responsible designer and preserve the response with the revised submission. A review appointment should state what it covers and which decisions remain with other parties."
      },
      {
        "t": "p",
        "text": "The announcement concerns identified National Highway structures. It does not establish a new blanket requirement for PEB projects, and it supplies no measured evidence of faster approvals or fewer defects. Project teams should check the operative instructions and their contractual requirements before acting."
      },
      {
        "t": "p",
        "text": "Related reading: [Before a PEB retrofit, reconcile the building records](/blog/existing-peb-retrofit-records-observations-evidence)."
      }
    ],
    "sources": [
      {
        "n": 1,
        "title": "Ministry of Road Transport and Highways / PIB: NHAI Introduces Independent Checking of Designs of Major Bridges and Critical National Highway Structures",
        "meta": "15 October 2026, 5:02 PM. Stated policy effective date: 1 December 2026. Accessed 27 October 2026."
      }
    ],
    "sourceNote": "Source announcement 15 October 2026; editorial briefing prepared 27 October 2026. The takeaway above is our own editorial view, not a government statement or a new obligation. Specific thresholds are deliberately omitted; check the release for applicability.",
    "cta": {
      "label": "Discuss your project",
      "to": "/contact-us"
    },
    "next": "existing-peb-retrofit-records-observations-evidence"
  },

  /* ------------------------------------------------------------------ 27 Oct: existing PEB records ------------ */
  {
    "id": "existing-peb-retrofit-records",
    "slug": "existing-peb-retrofit-records-observations-evidence",
    "kind": "guide",
    "title": "Before a PEB retrofit, reconcile the building records",
    "seoTitle": "Existing PEB Retrofit Evidence Checklist",
    "seoDescription": "Prepare an existing PEB for retrofit assessment with a clear register of building records, site observations, proposed changes and unresolved questions.",
    "dek": "A new production line in an existing PEB raises a practical question: does the available information describe the building that stands today? A three-column evidence register helps keep records, observations and open questions apart.",
    "publishedAt": "2026-10-27T09:00:00+05:30",
    "sourceLine": "MBMA retrofit guide (April 2020); IStructE overview (13 November 2025)",
    "tags": [
      "Existing buildings",
      "Retrofit",
      "PEB",
      "Evidence register"
    ],
    "cover": "/images/blog/existing-peb-retrofit-records.svg",
    "coverAlt": "Example retrofit evidence register separating archived drawings, current observations and an unresolved equipment support question.",
    "blocks": [
      {
        "t": "p",
        "text": "A new production line in an existing pre-engineered building (PEB) raises a practical question: does the available information describe the building that stands today? Before equipment layouts become installation commitments, a consultant can help the owner assemble a record of the existing building, past alterations and proposed changes. The useful starting point is a clear account of what is documented, what has been observed and what still needs investigation. If you are planning an [industrial building](/applications/industrial) change, start there."
      },
      {
        "t": "h2",
        "id": "records-vs-observations",
        "text": "Separate records from observations"
      },
      {
        "t": "p",
        "text": "Create a simple evidence register with three columns: record information, current observations and unresolved questions. Give every entry a location and source. An original drawing belongs in the first column; a dated site observation belongs in the second. Neither should silently replace the other."
      },
      {
        "t": "p",
        "text": "Start with available drawings, specifications, calculations and previous alteration records. MBMA’s April 2020 retrofit guide identifies original manufacturer and contractor records as possible sources of building information and stresses professional review of structural modifications. Its metal-building guidance is useful background, not a project-specific assessment or an Indian approval requirement. [Read MBMA’s retrofit guidance](https://www.cfsei.org/assets/docs/faq-monthly/MBMA_2020_Retrofitting.pdf)."
      },
      {
        "t": "h2",
        "id": "describe-the-change",
        "text": "Describe the proposed change precisely"
      },
      {
        "t": "p",
        "text": "Keep the proposal separate from the building history. For each new machine, service or operational change, identify its location, the supplier document and revision, and the information still awaited. Ask the responsible designers which equipment and support information they need. Do not infer an available capacity from unused floor area or from an adjacent building."
      },
      {
        "t": "p",
        "text": "Use clear status labels such as proposed, confirmed by the responsible party, and awaiting assessment. A supplier layout can describe an intended arrangement without establishing that the existing building can accommodate it. The register should make that distinction easy to see."
      },
      {
        "t": "h2",
        "id": "work-through-a-discrepancy",
        "text": "Work through a discrepancy before it reaches site"
      },
      {
        "t": "p",
        "text": "Consider this hypothetical example. An archived drawing lists no suspended services in a particular bay. A dated site note records existing service supports there. A new supplier layout proposes another installation in that bay, but the file contains no assessment connecting the existing alterations with the new proposal."
      },
      {
        "t": "figure",
        "id": "retrofit-register"
      },
      {
        "t": "p",
        "text": "Enter the drawing and observation references, mark the support question as unresolved and route the question to the appointed structural engineer and services designer. Record the information they request and the decision that follows. Do not translate an unanswered query into an installation detail. This example illustrates how to organise a discrepancy; it does not establish whether either arrangement is suitable."
      },
      {
        "t": "h2",
        "id": "agree-the-assessment",
        "text": "Agree what the assessment will deliver"
      },
      {
        "t": "p",
        "text": "Ask the appointed engineer to define the assessment scope, the information needed and the limitations of each output. A records review, site inspection and structural assessment are different activities. The Institution of Structural Engineers’ November 2025 publication overview describes a process spanning desk study, inspection, investigation, assessment and reporting. It supports a staged discussion rather than an assumption that one visual visit answers every question. [See the existing-building verification overview](https://www.istructe.org/resources/guidance/verification-of-existing-building-structures/)."
      },
      {
        "t": "p",
        "text": "For an Indian project, the responsible professionals must establish the applicable requirements and necessary approvals. This article does not prescribe a code, testing method or structural acceptance criterion."
      },
      {
        "t": "h2",
        "id": "close-the-loop",
        "text": "Close the loop for the next alteration"
      },
      {
        "t": "p",
        "text": "Give the evidence register an owner. Keep the final assessed proposal, any conditions, the relevant design documents and the completed-work records connected by reference. If the equipment arrangement changes again, identify which decisions need to return to the designers."
      },
      {
        "t": "p",
        "text": "A useful handover question is: could a future consultant distinguish the original building from each later alteration without reconstructing the history from emails? Preserve the unresolved items as well as the completed decisions, with the responsible person and next action visible."
      },
      {
        "t": "p",
        "text": "Use this workflow to prepare for a competent, project-specific assessment. It is not permission to modify a PEB, a statement of spare capacity or a substitute for engineering advice."
      }
    ],
    "sources": [
      {
        "n": 1,
        "title": "MBMA: Retrofitting/Reinforcing Metal Building Systems",
        "meta": "April 2020; author publication hosted by the Cold-Formed Steel Engineers Institute. Accessed 27 October 2026."
      },
      {
        "n": 2,
        "title": "Institution of Structural Engineers: Verification of existing building structures",
        "meta": "Public publisher overview dated 13 November 2025. The full book was not accessed. Accessed 27 October 2026."
      }
    ],
    "sourceNote": "Overseas guidance is used as general background only, not as Indian law or a project acceptance criterion. The evidence-register workflow and the hypothetical example are our own editorial material, not reported project experience or an engineering verdict. Sources are paraphrased.",
    "cta": {
      "label": "Discuss your project",
      "to": "/contact-us"
    },
    "next": "nhai-independent-design-checking-december-2026"
  },

  /* ------------------------------------------------------------------ 26 Oct: roof drainage ------------ */
  {
    id: "peb-roof-drainage",
    slug: "peb-roof-drainage-coordination-checklist",
    kind: "guide",
    title: "PEB Roof Drainage: Close the Handoff from Gutter to Outfall",
    seoTitle: "PEB Roof Drainage: A Consultant Coordination Checklist",
    seoDescription:
      "Coordinate PEB roof drainage from catchment to outfall. A consultant checklist for downpipe connections, overflow routes, drawing interfaces and handover.",
    dek: "A PEB roof can look finished on the roofing drawing while the route beyond its downpipes is still open. A coordination checklist that follows the water across package boundaries.",
    publishedAt: "2026-10-26T09:00:00+05:30",
    sourceLine: "Lysaght, Australian manufacturer guidance (updated 6 May 2026)",
    tags: ["Roof drainage", "Coordination", "PEB", "Handover"],
    cover: "/images/blog/peb-roof-drainage.svg",
    coverAlt:
      "Side view of a steel-framed building showing a drainage path from the roof zone through a gutter, downpipe and site-drain connection to an outfall, with an overflow route marked.",
    blocks: [
      {
        t: "p",
        text: "A pre-engineered building (PEB) roof may appear complete on the roofing drawing while the route beyond its downpipes remains unresolved. A useful coordination review follows the water across package boundaries: who designs each part, where the connection occurs and which drawing confirms the receiving system?",
      },
      {
        t: "note",
        title: "Scope of this checklist",
        text: "This is a proposed coordination checklist, not a drainage design or construction instruction. The responsible project engineers must determine design rainfall, capacities, structural checks and applicable local requirements. Do not select gutter sizes, pipe sizes or roof slopes from this article.",
      },
      { t: "h2", id: "map-the-path", text: "Map the complete normal drainage path" },
      {
        t: "p",
        text: "Lysaght’s Australian technical guidance identifies rainfall intensity, catchment area, gutter capacity and fall, outlets, downpipes and overflow provisions as connected design considerations. Its Australian compliance references should not be treated as Indian requirements. [1]",
      },
      { t: "figure", id: "drainage-map" },
      {
        t: "p",
        text: "For the project review, label each roof drainage zone and follow its intended route through the gutter and outlet to the downpipe, receiving site drain and eventual outfall. Ask the civil designer to confirm the downstream route rather than stopping the review at the building line. Keep the drawing references together so reviewers can follow the path.",
      },
      { t: "h2", id: "downpipe-connection", text: "Make the downpipe-to-site-drain connection explicit" },
      {
        t: "p",
        text: "Use one interface entry for each connection or clearly defined group. Our suggested fields are:",
      },
      {
        t: "ul",
        items: [
          "Roof zone and downpipe reference, linked to the current roof plan.",
          "Proposed connection location and level, with the common survey datum identified by the designers.",
          "Receiving drainage element and the civil drawing that shows it.",
          "Designers responsible on both sides, plus the party installing the connection.",
          "Open question, agreed resolution and the drawing revisions that record it.",
        ],
      },
      {
        t: "p",
        text: "Ask both the roof-drainage designer and the receiving-system designer to record their coordination confirmation against the same revisions. “Sent to the civil team” is an open handoff, not confirmation. The project’s authorised reviewer decides when the item can close; this record does not certify hydraulic capacity.",
      },
      { t: "h2", id: "overflow-routes", text: "Review overflow routes as a separate question" },
      {
        t: "p",
        text: "Show the intended overflow arrangements on the review material and ask the designers to explain where excess water would be directed. Identify nearby doors, loading areas, electrical equipment and pedestrian routes for their assessment. The purpose is to make the question visible, not to declare a route safe without review.",
      },
      {
        t: "p",
        text: "Where the arrangement could retain water on the roof, ask the structural and drainage designers to resolve the relevant checks together. Keep design limitations with the details; a drawn arrow does not establish hydraulic or structural acceptance.",
      },
      { t: "h2", id: "changed-location", text: "Test the handoff with one changed location" },
      {
        t: "example",
        title: "Illustrative register entry, not a DIYPREFAB project or design detail",
        rows: [
          ["Interface", "Roof zone R1 / downpipe D1 → proposed civil connection SW-01."],
          ["Current evidence", "Roof plan revision C moves D1 clear of a loading door; civil plan revision B retains the old connection."],
          ["Status", "Open. Roof and receiving-system designers must reconcile the location, level and drawing references."],
          ["Closure evidence", "Both designers’ recorded coordination confirmations and the superseding drawing revisions, reviewed under the project’s approval process."],
        ],
      },
      {
        t: "p",
        text: "Do not fill the missing connection with an assumption. Keep the affected interface visible until the responsible reviewers resolve it.",
      },
      { t: "h2", id: "handover", text: "Carry the drainage information into handover" },
      {
        t: "p",
        text: "Ask the designers and suppliers to identify inspection points, cleaning requirements and the arrangements needed for safe maintenance access. At handover, retain the coordinated drainage drawings, relevant product information and the agreed maintenance responsibility. Do not advise occupants to access a roof without suitable professional arrangements.",
      },
      {
        t: "p",
        text: "The aim is a drainage route the team can explain across each interface. This checklist does not certify performance or replace professional design.",
      },
    ],
    sources: [
      {
        n: 1,
        title: "Lysaght: How Should Roof Drainage Be Designed in Australia?",
        meta: "Last updated 6 May 2026. Accessed 26 October 2026.",
      },
    ],
    sourceNote:
      "Australian manufacturer guidance. Context only, not an Indian code, mandatory Indian requirements or a project acceptance criterion.",
    cta: { label: "Discuss the project’s coordination scope", to: "/contact-us" },
    next: "imc-gaya-october-2026-consultant-checks",
  },

  /* ------------------------------------------------------------------ 26 Oct: IMC Gaya --------------- */
  {
    id: "imc-gaya-update",
    territory: "Bihar",
    slug: "imc-gaya-october-2026-consultant-checks",
    kind: "briefing",
    title: "IMC Gaya’s October 24 Update: What Consultants Should Verify Next",
    seoTitle: "IMC Gaya Update: Consultant Checks After the October Launch",
    seoDescription:
      "PIB’s 24 October 2026 IMC Gaya update reports new MoUs and ongoing infrastructure work. Separate the announcement from plot-level construction readiness.",
    dek: "The official release reports a formal launch, 12 MoUs and trunk infrastructure under construction. A short verification list turns that into something a project team can use.",
    publishedAt: "2026-10-26T09:30:00+05:30",
    sourceLine: "Ministry of Commerce & Industry / PIB, 24 October 2026",
    tags: ["Industrial", "IMC Gaya", "Planning", "PIB"],
    cover: "/images/blog/imc-gaya-update.svg",
    coverAlt:
      "Plan of an industrial cluster with a trunk road, water and power lines, serviced blocks of plots and some plots hatched to show readiness still has to be verified.",
    blocks: [
      { t: "h2", id: "what-it-says", text: "What the official announcement says" },
      {
        t: "p",
        text: "A Ministry of Commerce & Industry release published by PIB on 24 October 2026 reports the formal launch of Bihar Integrated Manufacturing City Gaya Limited (BIMCGL), the implementing agency for the Integrated Manufacturing Cluster at Gaya. The release also reports 12 MoUs covering approximately 300 acres and proposed investment of around ₹4,200 crore. These are announced proposals, not completed investment. [1]",
      },
      {
        t: "p",
        text: "The same release says trunk-infrastructure construction has begun and describes roads, water, wastewater and power infrastructure under development. It does not establish that every individual plot has operational connections or is ready for a particular building project. [1]",
      },
      { t: "figure", id: "status-panel" },
      { t: "h2", id: "consultant-takeaway", text: "Our editorial takeaway for consultants" },
      {
        t: "p",
        text: "For a prospective industrial building, turn the announcement into a short verification list before relying on it in a programme:",
      },
      {
        t: "ul",
        items: [
          "Obtain the specific plot documents and confirm the permissions and project scope with the relevant authority and advisers.",
          "Ask for the applicable access, utility-connection and commissioning information for that plot, including who is responsible for each connection.",
          "Establish what site information the building and civil designers need before developing project-specific solutions.",
          "Keep proposed investment, infrastructure progress and an individual construction appointment as separate facts.",
        ],
      },
      {
        t: "p",
        text: "For PEB teams, this is a useful planning signal, not evidence of an awarded steel-building package, a procurement invitation or a DIYPREFAB project. No plot availability, construction completion date or commercial opportunity is inferred here. If you are planning an [industrial building](/applications/industrial), start from the plot documents and the operating needs.",
      },
    ],
    sources: [
      {
        n: 1,
        title:
          "Ministry of Commerce & Industry / PIB: NICDC Advances Industrial Development in Bihar with Launch of Bihar Integrated Manufacturing City Gaya Limited",
        meta: "24 October 2026, 8:07 PM; release ID 2328067. Accessed 26 October 2026.",
      },
    ],
    sourceNote:
      "Direct official release. It reports announced proposals and infrastructure progress, not completed investments or confirmed plot readiness.",
    cta: { label: "Discuss your project", to: "/contact-us" },
    next: "peb-roof-drainage-coordination-checklist",
  },

  /* ------------------------------------------------------------------ 25 Oct: certificates ------------ */
  {
    id: "steel-material-certificates",
    slug: "steel-material-certificates-receiving-checklist",
    kind: "guide",
    title: "Steel Material Certificates: Keep the Link to the Delivered Steel",
    seoTitle: "Steel Material Certificates: A Practical Receiving Checklist",
    seoDescription:
      "A practical steel receiving checklist for consultants: match material identity, record certificate gaps and preserve the evidence link before fabrication.",
    dek: "A delivery can arrive with a folder of certificates and still leave one question open: which document belongs to the steel in front of the receiving team?",
    publishedAt: "2026-10-25T09:00:00+05:30",
    sourceLine: "Australian Steel Institute, TN017 v1 (March 2024)",
    tags: ["Material certificates", "Receiving", "Traceability", "QA"],
    cover: "/images/blog/steel-material-certificates.svg",
    coverAlt:
      "Two bundles of steel plate. One has a readable tag linked by a dashed line to a row on a certificate; the other has an unreadable tag and no confirmed link.",
    blocks: [
      {
        t: "p",
        text: "A delivery can arrive with a folder of certificates and still leave an important question unanswered: which document belongs to the steel in front of the receiving team? For a PEB project, a useful receiving record should help a reviewer make that connection without relying on someone’s memory.",
      },
      {
        t: "note",
        title: "Scope of this guide",
        text: "This is an original documentation workflow for project teams, not a substitute for engineering acceptance, testing or the project specification. Agree the required identification and traceability level with the responsible engineer before ordering material. The international reference below provides context, not mandatory Indian requirements.",
      },
      { t: "h2", id: "evidence-level", text: "Define the evidence level before delivery" },
      {
        t: "p",
        text: "The Australian Steel Institute’s March 2024 technical note discusses lot, piece-mark and individual-piece traceability in its Australian standards context. Those are different evidence commitments. For an Indian project, the responsible professionals should establish the applicable requirements rather than importing an overseas category by default. [1]",
      },
      {
        t: "p",
        text: "Write the project’s agreed requirement in the purchase and inspection documents. Name who checks records, who can release material, and who resolves a mismatch. A shared folder alone does not answer those questions.",
      },
      { t: "h2", id: "receiving-record", text: "Make one receiving record people can follow" },
      {
        t: "p",
        text: "The following fields are our proposed working template, to adapt to the contract and inspection plan:",
      },
      {
        t: "ul",
        items: [
          "Delivery reference and date, supplier, purchase-order line and receiving location.",
          "Product description, declared grade, section or plate dimensions, and quantity received.",
          "Physical identification observed, with heat or batch reference where applicable.",
          "Certificate filename, issuer, document reference and the specific material entry being checked.",
          "Reviewer, review date, status and any unresolved discrepancy.",
        ],
      },
      { t: "figure", id: "evidence-flow" },
      {
        t: "p",
        text: "Keep observations separate from conclusions. ‘Mark photographed’ is different from ‘document matched’, and neither should automatically mean ‘accepted for fabrication’. Use statuses that the receiving, QA and fabrication teams understand in the same way.",
      },
      { t: "h2", id: "missing-links", text: "Handle missing links visibly" },
      {
        t: "p",
        text: "Consider an illustrative delivery of two plate bundles. One certificate is supplied, but the second bundle’s identification is unreadable. Record exactly that gap; do not assign the first bundle’s identity to the second because their dimensions look similar.",
      },
      {
        t: "p",
        text: "Keep the affected material identifiable under the project’s hold procedure and ask the authorised reviewer for disposition. Preserve the supplier’s clarification and any required follow-up evidence beside the original record. Do not overwrite the first observation with a later corrected answer: the reviewer should be able to see how the issue was resolved.",
      },
      { t: "h2", id: "after-cutting", text: "Plan what happens after cutting" },
      {
        t: "p",
        text: "The same ASI note explains the need to maintain links as steel moves between suppliers, processors and fabricators. The practical question for the team is what happens when a stock item is divided, marked, moved or assembled. [1]",
      },
      {
        t: "p",
        text: "Before the first cut, agree how the required parent-material reference reaches the relevant fabrication record. At handover, try a simple retrieval exercise: can someone outside the receiving team locate the agreed evidence for a selected item and see any unresolved qualification?",
      },
      {
        t: "p",
        text: "A clear, retrievable evidence trail supports review. It does not by itself certify material quality or structural fitness; those decisions remain with the designated professionals and applicable project requirements.",
      },
    ],
    sources: [
      {
        n: 1,
        title: "Australian Steel Institute TN017 v1, Implementing Traceability to AS/NZS 5131",
        meta: "March 2024. Accessed 25 October 2026.",
      },
    ],
    sourceNote:
      "Sources provide international context, not mandatory Indian project requirements. The proposed record fields and the bundle scenario are original editorial guidance.",
    cta: { label: "Discuss your project", to: "/contact-us" },
    next: "october-2026-steel-demand-outlook-peb-context",
  },

  /* ------------------------------------------------------------------ 25 Oct: worldsteel -------------- */
  {
    id: "steel-demand-outlook",
    slug: "october-2026-steel-demand-outlook-peb-context",
    kind: "briefing",
    title: "worldsteel’s October Outlook: Demand Context, Not a PEB Price Forecast",
    seoTitle: "October 2026 Steel Demand Outlook: Context for PEB Projects",
    seoDescription:
      "worldsteel’s October 2026 outlook forecasts growth in Indian steel demand. Here is what that market context can and cannot tell a PEB project team.",
    dek: "worldsteel forecasts Indian steel demand growth of 7.9% in 2026 and 8.0% in 2027. What a dated national forecast can and cannot tell a PEB project team.",
    publishedAt: "2026-10-25T09:30:00+05:30",
    sourceLine: "World Steel Association, Short Range Outlook (12 October 2026)",
    tags: ["Steel market", "Forecast", "Estimating", "worldsteel"],
    cover: "/images/blog/steel-demand-outlook.svg",
    coverAlt:
      "A large steel coil beside a label reading worldsteel Short Range Outlook, released 12 October 2026, forecasts.",
    blocks: [
      { t: "h2", id: "forecast", text: "What the association forecasts" },
      {
        t: "p",
        text: "On 12 October 2026, the World Steel Association released its latest Short Range Outlook. It forecasts Indian steel demand growth of 7.9% in 2026 and 8.0% in 2027. Globally, it expects demand to remain broadly unchanged in 2026 before growing 1.7% in 2027. These are forecasts, not confirmed outcomes. The release says its outlook reflects data available in early September 2026. [1]",
      },
      { t: "figure", id: "forecast-table" },
      { t: "h2", id: "project-team", text: "What a project team should do with it" },
      {
        t: "p",
        text: "For consultants preparing a PEB brief, this is broad market context. It does not establish a project’s steel tonnage, a supplier’s available stock, a fabrication slot or the price of a particular grade and section.",
      },
      {
        t: "p",
        text: "Our editorial takeaway is to keep the market outlook beside, rather than inside, project-specific assumptions. Record when quotations were received and when their validity ends. Verify material availability and delivery commitments directly with the relevant supplier. A national demand-growth forecast should not become an automatic escalation percentage in a client estimate.",
      },
      {
        t: "p",
        text: "Related reading: [Check the material evidence at receiving](/blog/steel-material-certificates-receiving-checklist).",
      },
    ],
    sources: [
      {
        n: 1,
        title: "World Steel Association Short Range Outlook",
        meta: "12 October 2026. Accessed 25 October 2026.",
      },
    ],
    sourceNote:
      "All figures are association forecasts, not outcomes or project prices. Sources are paraphrased.",
    cta: { label: "Discuss your project", to: "/contact-us" },
    next: "steel-material-certificates-receiving-checklist",
  },
];

// Newest first
const sorted = [...posts].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

const wordCount = (post) =>
  post.blocks.reduce((n, b) => {
    const txt = [b.text, b.title, ...(b.items || []), ...((b.rows || []).flat())].filter(Boolean).join(" ");
    return n + txt.split(/\s+/).length;
  }, post.dek.split(/\s+/).length);

export const TERRITORY_GENERAL = "Pan-India"; // posts that are not about one state
export const getPosts = () => sorted.map((p) => ({ ...p, territory: p.territory || TERRITORY_GENERAL, readMin: Math.max(2, Math.round(wordCount(p) / 200)) }));
export const getPost = (slug) => getPosts().find((p) => p.slug === slug) || null;
export const getPostBySlugOrNull = getPost;
export const absoluteUrl = (path) => `${SITE}${path}`;
