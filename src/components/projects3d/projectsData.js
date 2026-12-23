// Projects & Case Studies page content (redesign: project cards that open into a parallax project sheet).
// Everything in PROJECTS comes from the project brief (dates, areas, scope, specifications, purchase orders).
// CASES are written from those same facts only (no invented numbers). TESTIMONIALS shows what the completion
// paperwork confirms; when a client gives a written quote, put it in the `words` field of that entry and the card
// switches to a proper quotation automatically. The photos (hero, project covers, project galleries) are the plant / fabrication
// photos already in /images/ab/; swap `src` for real site photos whenever you have them.
export const RESPECT_REDUCED_MOTION = false; // same switch as the other 3D pages

const AB = (n) => `/images/ab/${n}.webp`;
const ZM = (n) => `/images/zambia/${n}.webp`; // Zambia site photos
const BS = (n) => `/images/banswara/${n}.webp`; // Banswara Syntex site photos
const AS = (n) => `/images/assure/${n}.webp`; // Assure Buildcon site photos
const RS = (n) => `/images/rswm/${n}.webp`; // RSWM Limited (Lodha) photos
const AL = (n) => `/images/alpha/${n}.webp`; // Alpha Natural Minerals site photos
const MB = (n) => `/images/mubea/${n}.webp`; // Mubea Sanand: views of the 3D review model

// ---------------------------------------------------------------------------------------------------------------
// TEMPORARILY HIDDEN CLIENTS
// A client listed here is hidden from the Projects page (featured cards, case studies, testimonials, hero count) and
// its detail page (the URL redirects back to the list). Nothing is deleted: the full data below is untouched.
// To hide a project again, add its client name here, e.g. ["Banswara Syntex Limited"] (and drop it from the SEO text in routeMeta.js).
const HIDDEN_CLIENTS = [];
const isVisible = (x) => !HIDDEN_CLIENTS.includes(x.client);
// keep "01, 02, 03..." in sequence after hiding so there is no gap
const renumber = (list) => list.map((x, i) => ({ ...x, n: String(i + 1).padStart(2, "0") }));

export const NAV_SECTIONS = [
  { id: "projects", n: "01", label: "Featured projects" },
  { id: "cases", n: "02", label: "Case studies" },
  { id: "approach", n: "03", label: "Our approach" },
  { id: "testimonials", n: "04", label: "Testimonials" },
];

export const HERO = {
  tag: "Projects & Case Studies",
  lines: [
    { text: "Engineering That Takes Shape.", hl: [] },
    { text: "Projects That Deliver.", hl: ["Projects", "That", "Deliver."] },
  ],
  text:
    "From prefabricated steel structures to large-scale industrial PEB facilities, our project experience reflects a commitment to engineering, quality and reliable execution.",
  sub: "Explore our work across industrial buildings, structural steel fabrication, supply and installation.",
  chips: [
    { b: "06", t: "Featured projects", e: "Rajasthan, Gujarat, Zambia & more" },
    { b: "46,167+", t: "Sq. m documented", e: "Across our featured buildings" },
  ],
};

// Photos for the hero collage. All of these are the plant / fabrication photos already in /images/ab/.
// Swap `src` for real site photos whenever you have them (same shape: src + alt).
export const HERO_PHOTOS = {
  bg: { src: AB("a-truss"), alt: "Steel truss ready for erection" },
  a: { src: AB("welding"), alt: "Automatic beam welding machine" },
  b: { src: AB("a-laser"), alt: "Laser cutting of steel plate" },
};

export const PROJECTS_HEAD = {
  tag: "01 · Featured Projects",
  title: "Featured work, built in steel.",
  hl: ["built", "in", "steel."],
  text: "Selected projects from our recent work, each one engineered, fabricated and delivered by one team. Open any project for its scope and specifications, or see what is in progress now.",
};

const ALL_PROJECTS = [
  {
    // ONGOING: `ongoing: true` keeps a project out of the delivered-project count, swaps "Project outcome" for
    // "Project status", and shows `status` where the others show their purchase order. `preview` adds the hero button.
    // Dimensions are nominal, from the GA drawings of 20 December 2026; update them when the revised GA is verified.
    // When it is completed: remove `ongoing`, `status` and `preview`, and write the outcome from the completion paperwork.
    id: "mubea",
    logo: "/images/clients/mubea.svg",
    logoBg: "#ffffff",
    ongoing: true,
    status: "Under engineering review",
    preview: { url: "https://j301-side-wall-expansion-review.garvitagrawal08.chatgpt.site/", label: "Click to preview in 3D" },
    cover: { src: MB("hero-overview"), alt: "Overhead 3D view of the existing building with a proposed lean-to expansion along each side wall", cap: "Proposed expansion, full view" },
    kpi: { big: "6,250", unit: "Sq. Mtr.", label: "Nominal expansion area" },
    share: {
      tag: "Lean-to expansion",
      tagR: "Key dimensions",
      label: "Length, width and high-side peak height of each expansion area, compared with its longest side",
      bars: [
        { name: "Length", value: "125 m", pct: 100 },
        { name: "Width, each area", value: "25 m", pct: 20 },
        { name: "High-side peak height", value: "14.694 m", pct: 11.8 },
      ],
    },
    galleryWide: true,
    galleryNote: "Views from the 3D review model. For review only, not for construction.",
    galleryStack: true, // wide pictures: one per row on phones
    gallery: [
      { src: MB("end-view"), alt: "End view of the 3D model with an expansion area on each side of the existing building", cap: "End view, both areas" },
      { src: MB("roof-junction"), alt: "3D model of two lean-to rafters meeting the existing columns below the existing roof", cap: "Lean-to and existing building" },
      { src: MB("inside-area"), alt: "View inside the 3D model, looking along the existing columns towards expansion area 01", cap: "Inside the expansion" },
      { src: MB("connection-detail"), alt: "Close view of the bolted rafter connections at the existing columns in the 3D model", cap: "Rafter connection, for review" },
    ],
    n: "01",
    client: "Mubea Sanand",
    title: "Side-wall / Lean-to Expansion",
    location: "Sanand, Gujarat",
    territory: "Gujarat",
    badge: "Ongoing project",
    area: "6,250 Sq. Mtr.",
    overview:
      "A proposed side-wall expansion for Mubea Sanand, with a lean-to along each side of the existing building. Each area is 125 m long and 25 m wide on the column grid, about 6,250 Sq. Mtr. in total.",
    scope: [
      "Two expansion areas: One lean-to along each side wall, 3,125 Sq. Mtr. each.",
      "Main frames and end columns: Steel framing on a 125 m × 25 m column grid per area.",
      "Purlins and girts: Secondary members that carry the roof and wall sheeting.",
      "Roof and wall sheeting: Lean-to roofs at a slope of 1 in 20.",
      "Roof junction: The detail where the new roofs meet the existing building.",
      "Drawings and 3D model: General arrangement drawings and an interactive review model.",
    ],
    outcome:
      "The expansion is under engineering review. The general arrangement drawings of 20 December 2026 were returned with comments on 22 December 2026. All dimensions are nominal, exclude the existing building and canopies, and may change in the revised drawings.",
    specs: [
      ["Length (c/c)", "125 m"],
      ["Width per area (c/c)", "25 m"],
      ["Clear Height", "12.154 m"],
      ["Eave Height", "13.440 m"],
      ["High-side Peak Height", "14.694 m"],
      ["Roof Slope", "1 in 20"],
    ],
    meta: [["Client", "Mubea Sanand"], ["Status", "Under engineering review"], ["Total area", "6,250 Sq. Mtr. (approx. 67,300 Sq. Ft.)"], ["Drawings dated", "20 December 2026"]],
  },
  {
    id: "wonder",
    logo: "/images/clients/wonder-cement.png",
    logoBg: "#ffffff",
    cover: { src: AB("scaffold"), alt: "Steel frame of a prefabricated shed" },
    kpi: { big: "2,196", unit: "Sq. Mtr.", label: "Covered area" },
    // Same specification block on every project page: client logo + bars (share) + six key figures.
    // `share.bars[].pct` is the bar length (0-100); `value` is the label shown at the right of the bar.
    share: {
      tag: "Parking shed",
      tagR: "Key dimensions",
      label: "Length, width and clear height of the shed, compared with its longest side",
      bars: [
        { name: "Width", value: "48.8 m", pct: 100 },
        { name: "Length", value: "45 m", pct: 92.2 },
        { name: "Side clear height", value: "10 m", pct: 20.5 },
      ],
    },
    galleryWide: true,
    galleryNote: "A look at the shed’s steel, from the primary frame and fit-up to CNC cutting and dispatch.",
    gallery: [
      { src: AB("scaffold"), alt: "Primary steel frame standing", cap: "Primary frame" },
      { src: AB("fittup"), alt: "Fit-up section with structural members", cap: "Fit-up & check before dispatch" },
      { src: AB("cutting"), alt: "Plasma and oxyfuel cutting", cap: "CNC cutting of members" },
      { src: AB("dispatch"), alt: "Packing and dispatch bay", cap: "Packing & dispatch" },
    ],
    n: "01",
    client: "Wonder Cement Limited",
    title: "Prefabricated Steel Parking Shed",
    location: "R.K. Nagar, Nimbahera, Chittorgarh, Rajasthan",
    territory: "Rajasthan",
    badge: "Completed 29 March 2026",
    area: "2,196 Sq. Mtr.",
    overview:
      "Design, engineering, fabrication, supply and installation of a prefabricated steel parking shed at Wonder Cement’s Nimbahera plant.",
    scope: [
      "Structural design and engineering.",
      "Steel fabrication and manufacturing.",
      "Supply of structural steel and sheeting.",
      "On-site erection and installation.",
      "Quality inspection before dispatch.",
      "Final project handover.",
    ],
    outcome:
      "The complete parking shed was successfully executed and handed over. Completion was confirmed through the Work Completion Certificate dated 29 March 2026.",
    specs: [
      ["Length", "45 m"],
      ["Width", "48.8 m"],
      ["Side Clear Height", "10 m"],
      ["Covered Area", "2,196 Sq. Mtr."],
      ["Perimeter", "187.6 m"],
      ["PO to completion", "61 Days"],
    ],
    meta: [["Client", "Wonder Cement Limited"], ["Purchase Order", "27 January 2026"]],
  },
  {
    id: "banswara",
    logo: "/images/clients/banswara-syntex.png",
    logoBg: "#ffffff",
    cover: { src: BS("cover-structure"), alt: "Completed pre-engineered steel structure against a clear sky", cap: "Completed steel structure" },
    kpi: { big: "5,565", unit: "Sq. Mtr.", label: "Across 3 facilities" },
    share: {
      tag: "Multi-facility PEB",
      tagR: "Share of 5,565 Sq. Mtr.",
      label: "Area of each building as a share of the total project area",
      bars: [
        { name: "Loom Shed", value: "2,380 Sq. Mtr.", pct: 42.8 },
        { name: "Thermopack TFH6000", value: "735 Sq. Mtr.", pct: 13.2 },
        { name: "Warehouse (Fiber & Yarn)", value: "2,450 Sq. Mtr.", pct: 44 },
      ],
    },
    galleryWide: true,
    galleryNote: "A look at the Banswara Syntex structures: roof framing, decking and the finished interior bays.",
    gallery: [
      { src: BS("roof-framing"), alt: "Steel roof framing with purlins and skylights seen from below", cap: "Roof framing and purlins" },
      { src: BS("deck-sheeting"), alt: "Steel frame with bracing and deck sheeting on the upper floor", cap: "Bracing and deck sheeting" },
      { src: BS("interior-bay"), alt: "Interior bay with steel columns, bracing and a mezzanine stair", cap: "Interior bay and mezzanine access" },
      { src: BS("clear-span"), alt: "Clear-span interior with portal frames and a polished floor", cap: "Finished clear-span interior" },
    ],
    n: "02",
    client: "Banswara Syntex Limited",
    title: "Multi-Facility Pre-Engineered Building Project",
    location: "Banswara, Rajasthan",
    territory: "Rajasthan",
    badge: "5,565 Sq. Mtr. in total",
    area: "5,565 Sq. Mtr.",
    overview:
      "A multi-facility PEB project involving the supply, fabrication and erection of industrial structures to support manufacturing, thermal utility and warehousing operations.",
    buildings: [
      { name: "Loom Shed", area: "2,380 Sq. Mtr." },
      { name: "Thermopack TFH6000", area: "735 Sq. Mtr." },
      { name: "Warehouse (Fiber & Yarn)", area: "2,450 Sq. Mtr." },
    ],
    scope: [
      "Primary and secondary structural fabrication.",
      "Procurement and erection of structural components.",
      "Roofing and wall cladding installation.",
      "Walkways, handrails and cage ladders.",
      "Turbo ventilators and insulation.",
      "False ceilings and drainage systems.",
      "Fasteners and associated structural accessories.",
    ],
    outcome:
      "The Work Completion Letter dated 19 February 2025 confirms the successful completion of the Spinning 4T and Waste Godown projects as per the engineering team’s instructions. The facilities are officially in use, with the pending work list confirmed as completed.",
    specs: [
      ["Loom Shed", "2,380 Sq. Mtr."],
      ["Thermopack TFH6000", "735 Sq. Mtr."],
      ["Warehouse (Fiber & Yarn)", "2,450 Sq. Mtr."],
      ["Total Project Area", "5,565 Sq. Mtr."],
      ["Facilities", "3 Buildings"],
      ["PO to completion letter", "15 Months"],
    ],
    meta: [["Client", "Banswara Syntex Limited"], ["Purchase Order", "17 November 2023"]],
  },
  {
    id: "assure",
    logo: "/images/clients/assure-buildcon.svg",
    logoBg: "#16181b",
    cover: { src: AS("cover-aerial"), alt: "Aerial view of the pre-engineered steel frame on site", cap: "Aerial view of the steel frame" },
    kpi: { big: "9,150", unit: "Sq. Mtr.", label: "Built-up area" },
    share: {
      tag: "PEB supply & installation",
      tagR: "Scope of work",
      label: "Status of each package in the supply and installation scope",
      bars: [
        { name: "Supply of PEB components", value: "Completed", pct: 100 },
        { name: "Installation of PEB structures", value: "Completed", pct: 100 },
      ],
    },
    galleryWide: true,
    galleryNote: "A look at the Assure Buildcon site: the steel frame under erection, from the air and from inside.",
    gallery: [
      { src: AS("aerial-angle"), alt: "Aerial view of the steel frame with materials laid out on site", cap: "Steel frame and site layout" },
      { src: AS("frames-equipment"), alt: "Steel frame bays with process equipment in place", cap: "Frame bays with equipment" },
      { src: AS("frames-sun"), alt: "Portal frames and roof purlins under erection with workers below", cap: "Portal frames under erection" },
      { src: AS("site-plan-view"), alt: "Top-down view of the building footprint and surrounding site", cap: "Building footprint from above" },
    ],
    n: "03",
    client: "Assure Buildcon Private Limited",
    title: "Pre-Engineered Building Supply & Installation",
    location: "Kalvach, Gandevi, Navsari, Gujarat",
    territory: "Gujarat",
    badge: "Completed 30 March 2026",
    area: "9,150 Sq. Mtr.",
    overview:
      "A PEB project involving the supply and installation of pre-engineered building structures at Kalvach, Gandevi, Navsari.",
    scope: [
      "Supply of pre-engineered building components.",
      "Primary and secondary structural framing.",
      "Roof and wall sheeting with associated accessories.",
      "Installation of PEB structures.",
      "Site coordination and supervision during erection.",
      "Final project handover.",
    ],
    outcome: "The pre-engineered building structures were supplied and installed at Kalvach, Gandevi, Navsari, and the project was completed on 30 March 2026.",
    specs: [
      ["Length", "192 m"],
      ["Width", "46 m"],
      ["Eave Height", "12.035 m"],
      ["Clear Height", "11 m"],
      ["Roof Slope", "1 in 10"],
      ["Built-up Area", "9,150 Sq. Mtr."],
    ],
    meta: [["Client", "Assure Buildcon Private Limited"], ["Purchase Order", "17 April 2025"]],
  },
  {
    id: "zambia",
    logo: "/images/clients/tyre-technocrats.png",
    logoBg: "#ffffff",
    cover: { src: ZM("cover"), alt: "Pre-engineered steel building frame under erection in Zambia", cap: "Steel frame under erection" },
    kpi: { big: "5,600", unit: "Sq. Mtr.", label: "Main building area" },
    share: {
      tag: "Main building & mezzanine",
      tagR: "Share of 6,110 Sq. Mtr.",
      label: "Main building and mezzanine area as a share of the combined floor area",
      bars: [
        { name: "Main building", value: "5,600 Sq. Mtr.", pct: 91.7 },
        { name: "Mezzanine", value: "510 Sq. Mtr.", pct: 8.3 },
      ],
    },
    gallery: [
      { src: ZM("gallery-1"), alt: "Long column line of the Zambia PEB with foundation plinths and frames under erection", cap: "Frame line & foundations" },
      { src: ZM("gallery-2"), alt: "Primary steel column with rafters and roof purlins in place", cap: "Primary columns & purlins" },
      { src: ZM("gallery-3"), alt: "Telehandler lifting a crew to the roof framing during erection", cap: "Roof framing erection" },
      { src: ZM("gallery-4"), alt: "Interior bays of the steel frame under erection with site works below", cap: "Interior bays under erection" },
    ],
    galleryWide: true, // all four photos shown landscape (3:2)
    galleryNote: "A look at the building on site, from foundations to primary frames and roof framing.",
    n: "04",
    client: "Tyre Technocrats (India) Pvt. Ltd.",
    title: "PEB Supply & Erection, Zambia",
    location: "Zambia, Africa",
    territory: "Zambia",
    badge: "Contract dated 4 December 2025",
    area: "5,600 Sq. Mtr.",
    overview:
      "Complete pre-engineered building package for Tyre Technocrats (India) Pvt. Ltd. in Zambia: a 70 m by 80 m rigid-frame building with one interior column line and an additional mezzanine, covering design, fabrication, supply and erection.",
    scope: [
      "Structural design and detailing.",
      "Fabrication and supply of primary structural steel.",
      "Secondary structural components, purlins, girts and bracing.",
      "Roof and wall sheeting, skylights and louvers.",
      "Gutters, downspouts, anchor bolts and connection systems.",
      "Engineering and technical supervision.",
      "Installation and commissioning.",
    ],
    outcome:
      "Material delivery is planned within 6 to 8 weeks, with erection and commissioning in 8 to 10 weeks after the material reaches site. Design follows AISC 360-2016 (ASD), AISI-12, IS 875 (Part 3), IS 1893 (Part 1):2016, AWS D1.1 and MBMA guidelines.",
    specs: [
      ["Length", "80 m"],
      ["Width", "70 m"],
      ["Eave Height", "8.25 m"],
      ["Main Building Area", "5,600 Sq. Mtr."],
      ["Mezzanine Area", "510 Sq. Mtr."],
      ["Total Building Weight", "2,72,047 kg"],
    ],
    meta: [["Client", "Tyre Technocrats (India) Pvt. Ltd."], ["Contract Date", "4 December 2025"]],
  },
  {
    id: "rswm",
    logo: "/images/clients/rswm-limited.png",
    logoBg: "#ffffff",
    cover: { src: RS("plant-aerial"), alt: "Aerial view of the RSWM manufacturing plant with large industrial roofs and a tree-lined internal road", cap: "RSWM plant from above" },
    kpi: { big: "22,750", unit: "Sq. Mtr.", label: "Roof sheet replaced" },
    share: {
      tag: "Roof replacement",
      tagR: "Share of 22,750 Sq. Mtr.",
      label: "Roof sheet area of each mill, as a share of the total",
      bars: [
        { name: "Mill No. 1 & 2", value: "2,750 Sq. Mtr.", pct: 12.1 },
        { name: "Mill No. 4 & 5", value: "20,000 Sq. Mtr.", pct: 87.9 },
      ],
    },
    galleryWide: true,
    galleryNote: "A look at RSWM’s sites: the new roofing from above, the Mordi steel erection site, roof sheet fixing and a steel-framed interior bay.",
    gallery: [
      { src: RS("new-roof-aerial"), alt: "Aerial view of a building with a new silver roof sheet and skylights beside older roofs", cap: "New roof sheeting from above" },
      { src: RS("mordi-site-aerial"), alt: "Top-down view of steel erection at RSWM’s Mordi site, with a crane, roof sheeting and stacked steel", cap: "RSWM Mordi site, steel erection" },
      { src: RS("steel-erection"), alt: "Workers fixing roof sheets on a steel frame above concrete columns", cap: "Roof sheet fixing in progress" },
      { src: RS("interior-bays"), alt: "Interior of a long steel-framed bay with roof sheeting and skylights", cap: "Steel-framed interior bay" },
    ],
    n: "05",
    client: "RSWM Limited (Lodha)",
    title: "Roof Replacement, Civil & Structural Works",
    location: "Banswara, Rajasthan",
    territory: "Rajasthan",
    badge: "Completed 31 March 2025",
    area: "22,750 Sq. Mtr.",
    overview:
      "Roof replacement, associated civil works, GI weldmesh supply and installation, and structural consultancy at RSWM Limited’s manufacturing facility in Banswara, Rajasthan, delivered across five purchase orders between June and October 2024.",
    scope: [
      "Mill No. 1 & 2 (PO 324043XX, 24 Oct 2024): replacement of existing AC roofing sheets, removal of old sheets and associated civil works over 2,750 Sq. Mtr.",
      "Mill No. 4 & 5 (PO 324036XX, 16 Sep 2024): turnkey roof sheet replacement over 20,000 Sq. Mtr., with bubble insulation over 15,000 Sq. Mtr., GI weldmesh fixing and associated civil works.",
      "GI weldmesh supply (PO 324043XX, 24 Oct 2024): 11,000 Sq. Mtr., about 4.785 MT, hot-dip galvanised, 75 × 75 mm mesh and 1.6 mm wire.",
      "GI weldmesh installation (PO 324062XX): installation of the weldmesh. Quantity and weight are not specified in the available PO documentation.",
      "Structural audit and solar panel consultancy (PO 324017XX, 25 Jun 2024): site survey, steel and concrete testing, stability analysis, additional load assessment for solar panels and engineering recommendations across about 15,000 Sq. Mtr.",
      "Associated civil and waterproofing works.",
    ],
    outcome:
      "The roof replacement, insulation, weldmesh, civil and structural consultancy scope at RSWM’s Banswara facility was completed on 31 March 2025.",
    specs: [
      ["Total roof sheet area", "22,750 Sq. Mtr."],
      ["Bubble insulation area", "15,000 Sq. Mtr."],
      ["GI weldmesh supplied", "11,000 Sq. Mtr."],
      ["GI weldmesh weight (approx.)", "4.785 MT"],
      ["Structural audit coverage (approx.)", "15,000 Sq. Mtr."],
      ["Purchase orders", "5 POs"],
    ],
    meta: [[ "Client", "RSWM Limited (Lodha)" ], [ "Purchase Order", "25 June – 24 October 2024" ]],
  },
  {
    id: "alpha",
    logo: "/images/clients/alpha-natural-minerals.png",
    logoBg: "#ffffff",
    cover: { src: AL("cover"), alt: "Pre-engineered steel building frame under erection with a mobile crane on site", cap: "Crane on site, frame going up" },
    kpi: { big: "906", unit: "Sq. Mtr.", label: "Building area" },
    share: {
      tag: "PEB supply & erection",
      tagR: "Scope of work",
      label: "Status of each package in the supply and erection scope",
      bars: [
        { name: "Supply of steel structure", value: "Completed", pct: 100 },
        { name: "Erection of steel structure", value: "Completed", pct: 100 },
        { name: "Roofing & wall sheeting", value: "Completed", pct: 100 },
      ],
    },
    galleryWide: true,
    galleryNote: "A look at the Alpha Natural Minerals site: the steel frame going up, with the crane and the primary structure in place.",
    gallery: [
      { src: AL("gallery-2"), alt: "Mobile crane lifting a rafter into place on the steel frame", cap: "Rafter lifting" },
      { src: AL("gallery-3"), alt: "Portal frames with foundations and stacked steel sections on site", cap: "Frames and foundations" },
      { src: AL("site-1"), alt: "Steel columns, rafters and purlins under erection with a crane beside the building", cap: "Frame under erection" },
      { src: AL("site-2"), alt: "Curved primary frames with roof sheeting going on and steel sections laid out below", cap: "Roof framing and sheeting" },
    ],
    n: "06",
    client: "Alpha Natural Minerals",
    title: "Pre-Engineered Building Supply & Erection",
    location: "India",
    territory: "",
    badge: "Completed",
    area: "906 Sq. Mtr.",
    overview:
      "We successfully completed a Pre-Engineered Building (PEB) project for Alpha Natural Minerals, involving the supply and erection of a steel structure with complete roofing and wall sheeting. The project included a 75 ft × 130 ft building with a clear height of 20 ft, covering approximately 9,750 sq. ft., plus an additional lean-to section.",
    scope: [
      "Supply of the pre-engineered steel structure.",
      "Primary and secondary structural framing.",
      "Complete roofing and wall sheeting.",
      "Additional lean-to section.",
      "Erection of the steel structure on site.",
      "Final project handover.",
    ],
    outcome: "The pre-engineered building was supplied and erected with complete roofing and wall sheeting, a 75 ft × 130 ft building with an additional lean-to, about 30 tonnes of structural steel in total.",
    specs: [
      ["Length", "130 ft"],
      ["Width", "75 ft"],
      ["Clear Height", "20 ft"],
      ["Building Area", "9,750 Sq. Ft."],
      ["Lean-to Section", "1 Additional Bay"],
      ["Total Structural Weight", "30 Tonnes"],
    ],
    meta: [["Client", "Alpha Natural Minerals"]],
  },
];
// The cover photo shown in a project’s hero is also part of that project’s gallery. It is added once, as the last photo,
// unless the gallery already contains it (so Wonder Cement, whose cover is already its first photo, is left as it is).
const withCoverInGallery = (p) => {
  if (!p.cover?.src) return p;
  const gallery = p.gallery || [];
  if (gallery.some((g) => g.src === p.cover.src)) return p;
  return { ...p, gallery: [...gallery, { src: p.cover.src, alt: p.cover.alt, cap: p.cover.cap || p.cover.alt }] };
};

export const PROJECTS = renumber(ALL_PROJECTS.map(withCoverInGallery).filter(isVisible));
// Delivered projects only: ongoing ones are listed on the page but never counted as delivered work
export const DELIVERED_COUNT = PROJECTS.filter((p) => !p.ongoing).length;

export const CASES_HEAD = {
  tag: "02 · Case Studies",
  title: "How each project was delivered.",
  hl: ["delivered."],
  text: "The same coordinated path, a different brief each time. Here is how each project went from purchase order to a working building.",
};

const ALL_CASES = [
  {
    n: "01",
    client: "Wonder Cement Limited",
    title: "A parking shed, delivered start to finish",
    place: "Nimbahera, Rajasthan",
    metric: { big: "61", unit: "days", cap: "From purchase order to the Work Completion Certificate" },
    timeline: ["Purchase Order · 27 Jan 2026", "Completed · 29 Mar 2026"],
    stages: [
      { k: "Brief", d: "A 2,196 Sq. Mtr. covered parking shed, 45 m by 48.8 m with a 10 m side clear height, inside Wonder Cement’s Nimbahera plant." },
      { k: "Engineering & fabrication", d: "Structural design, engineering and steel fabrication handled in-house as one scope, so the drawings and the steel stayed in step." },
      { k: "Supply & installation", d: "Structural steel and sheeting supplied by us, followed by on-site erection and installation." },
      { k: "Outcome", d: "Handed over complete. A Work Completion Certificate dated 29 March 2026 confirms it." },
    ],
  },
  {
    n: "02",
    client: "Banswara Syntex Limited",
    title: "Three facilities, one integrated PEB package",
    place: "Banswara, Rajasthan",
    metric: { big: "5,565", unit: "Sq. Mtr.", cap: "Loom shed, thermopack building and warehouse in one package" },
    timeline: ["Purchase Order · 17 Nov 2023", "Completion Letter · 19 Feb 2025"],
    stages: [
      { k: "Brief", d: "Industrial structures for manufacturing, thermal utility and warehousing operations, spread across three buildings." },
      { k: "Engineering & fabrication", d: "Primary and secondary structural fabrication, with procurement of structural components under one roof." },
      { k: "Supply & installation", d: "Erection, roofing and wall cladding, walkways, handrails, cage ladders, turbo ventilators, insulation, false ceilings and drainage." },
      { k: "Outcome", d: "The completion letter confirms the facilities are officially in use and the pending work list is completed." },
    ],
  },
  {
    n: "03",
    client: "Assure Buildcon Private Limited",
    title: "PEB supply and installation in Gujarat",
    place: "Kalvach, Gandevi, Navsari",
    metric: { big: "30 Mar", unit: "2026", cap: "Completion of the supply and installation scope" },
    timeline: ["Purchase Order · 17 Apr 2025", "Completed · 30 Mar 2026"],
    stages: [
      { k: "Brief", d: "Pre-engineered building structures to be supplied and installed at Kalvach, Gandevi, Navsari." },
      { k: "Engineering & fabrication", d: "Pre-engineered building components prepared to the project’s requirements." },
      { k: "Supply & installation", d: "Components supplied to site and the PEB structures installed." },
      { k: "Outcome", d: "Project completed on 30 March 2026." },
    ],
  },
  {
    n: "04",
    client: "Tyre Technocrats (India) Pvt. Ltd.",
    title: "A 5,600 Sq. Mtr. PEB, supplied and erected in Zambia",
    place: "Zambia, Africa",
    metric: { big: "5,600", unit: "Sq. Mtr.", cap: "Main building, plus a 510 Sq. Mtr. mezzanine" },
    timeline: ["Contract · 4 Dec 2025", "Erection · 8–10 weeks after delivery"],
    stages: [
      { k: "Brief", d: "A 70 m by 80 m rigid-frame building with one interior column line and 8.25 m eave height, for Tyre Technocrats (India) Pvt. Ltd. in Zambia." },
      { k: "Engineering & fabrication", d: "Structural design and detailing to AISC 360-2016, AISI-12, IS 875 and IS 1893, with primary and secondary steel, purlins, girts and bracing fabricated in-house." },
      { k: "Supply & erection", d: "Roof and wall sheeting, skylights, louvers, gutters and anchor bolts supplied with the steel. Material delivery in 6 to 8 weeks, then erection and commissioning in 8 to 10 weeks." },
      { k: "Site supervision", d: "Engineering and technical supervision through installation and commissioning, about 2,72,047 kg of building in total." },
    ],
  },
  {
    n: "05",
    client: "RSWM Limited (Lodha)",
    title: "Replacing 22,750 Sq. Mtr. of roof in one programme",
    place: "Banswara, Rajasthan",
    metric: { big: "22,750", unit: "Sq. Mtr.", cap: "Roof sheet replaced across Mill No. 1, 2, 4 and 5" },
    timeline: ["First PO · 25 Jun 2024", "Completed · 31 Mar 2025"],
    stages: [
      { k: "Brief", d: "Replace the existing roofing at RSWM’s Banswara mills, with insulation, weldmesh, civil works and a structural check for future solar panels." },
      { k: "Engineering & fabrication", d: "A structural audit, site survey and steel and concrete testing across about 15,000 Sq. Mtr., with a load assessment for solar panels." },
      { k: "Supply & installation", d: "AC sheet removal and new roof sheets on 22,750 Sq. Mtr., bubble insulation over 15,000 Sq. Mtr., and 11,000 Sq. Mtr. of hot-dip galvanised weldmesh supplied and installed." },
      { k: "Outcome", d: "The full scope was completed on 31 March 2025." },
    ],
  },
  {
    n: "06",
    client: "Alpha Natural Minerals",
    title: "A 9,750 sq. ft. PEB with a lean-to, supplied and erected",
    place: "India",
    metric: { big: "9,750", unit: "Sq. Ft.", cap: "75 ft × 130 ft building, plus an additional lean-to section" },
    timeline: ["Scope · Supply & erection", "Status · Completed"],
    stages: [
      { k: "Brief", d: "A pre-engineered building of 75 ft by 130 ft with a 20 ft clear height, plus a lean-to section, for Alpha Natural Minerals." },
      { k: "Engineering & fabrication", d: "Primary and secondary structural steel designed and fabricated in-house, about 30 tonnes in total with the lean-to." },
      { k: "Supply & erection", d: "Steel structure supplied to site and erected, with complete roofing and wall sheeting." },
      { k: "Outcome", d: "Handed over complete: the building, lean-to, roofing and wall sheeting all delivered." },
    ],
  },
];
export const CASES = renumber(ALL_CASES.filter(isVisible));

export const APPROACH = {
  tag: "03 · Our Project Approach",
  title: "From Engineering to Execution",
  hl: ["Execution"],
  text: "Every project follows a coordinated approach focused on translating requirements into reliable built structures.",
  steps: [
    { n: "01", t: "Understand", d: "Evaluate project requirements, specifications and technical documentation." },
    { n: "02", t: "Engineer", d: "Develop structural designs and engineering solutions." },
    { n: "03", t: "Manufacture", d: "Fabricate structural components to project specifications." },
    { n: "04", t: "Supply", d: "Coordinate material supply and project requirements." },
    { n: "05", t: "Execute", d: "Carry out erection, installation and project completion activities." },
  ],
};

export const TESTIMONIALS_HEAD = {
  tag: "04 · Testimonials",
  title: "In our clients’ own paperwork.",
  hl: ["clients’", "own", "paperwork."],
  text: "Completion is confirmed in writing. Here is what each client’s completion record says about the work we delivered.",
};

// `words` (optional): a written quote from the client, e.g. words: "…", by: "Name, Designation".
// `logo`   : client logo (falls back to a monogram tile if the file is missing).
// `photo`  : landscape project photo { src, alt } (falls back to the matching project cover).
// `tag`    : optional eyebrow text on the photo (default "Documented client confirmation").
// `carousel: false` hides an entry from the carousel (its project sheet still uses it).
// `letter` : URL of the scanned completion letter / certificate (PDF or image). Opens in a new tab; leave "" to show it as a plain, non-clickable row.
const ALL_TESTIMONIALS = [
  {
    client: "Wonder Cement Limited",
    project: "Prefabricated Steel Parking Shed",
    place: "Nimbahera, Rajasthan",
    confirm: "The complete parking shed was successfully executed and handed over.",
    doc: "Work Completion Certificate",
    date: "29 March 2026",
    logo: "/images/clients/wonder-cement.png",
    letter: "", // add public/docs/completion/wonder-cement-work-completion-certificate.pdf, then set "/docs/completion/wonder-cement-work-completion-certificate.pdf" (file was never committed, link 404'd)
  },
  {
    client: "Tyre Technocrats (India) Pvt. Ltd.",
    project: "PEB Supply & Erection, Zambia",
    place: "Zambia, Africa",
    tag: "Documented client contract",
    confirm: "Awarded the complete package for a 70 m by 80 m pre-engineered building in Zambia: design, fabrication, supply and erection.",
    doc: "Contract",
    docLabel: "Contract record",
    date: "4 December 2025",
    logo: "/images/clients/tyre-technocrats.png",
    letter: "",
  },
  {
    client: "Banswara Syntex Limited",
    project: "Multi-Facility PEB Project",
    place: "Banswara, Rajasthan",
    confirm: "The facilities are officially in use, and the pending work list is confirmed as completed.",
    doc: "Work Completion Letter",
    date: "19 February 2025",
    logo: "/images/clients/banswara-syntex.png",
    letter: "", // add public/docs/completion/banswara-syntex-work-completion-letter.pdf, then set "/docs/completion/banswara-syntex-work-completion-letter.pdf" (file was never committed, link 404'd)
  },
  {
    client: "Assure Buildcon Private Limited",
    project: "PEB Supply & Installation",
    place: "Gandevi, Navsari, Gujarat",
    confirm: "Supply and installation of the pre-engineered building structures was completed.",
    doc: "Project completion",
    date: "30 March 2026",
    logo: "/images/clients/assure-buildcon.svg",
    logoBg: "#16181b",
    letter: "", // add public/docs/completion/assure-buildcon-project-completion.pdf, then set "/docs/completion/assure-buildcon-project-completion.pdf" (file was never committed, link 404'd)
  },
  {
    client: "RSWM Limited (Lodha)",
    project: "Roof Replacement, Civil & Structural Works",
    place: "Banswara, Rajasthan",
    confirm: "Roof replacement, insulation, GI weldmesh, civil works and structural consultancy at the Banswara facility were completed.",
    doc: "Project completion",
    date: "31 March 2025",
    logo: "/images/clients/rswm-limited.png",
    logoBg: "#ffffff",
    photo: { src: RS("new-roof-aerial"), alt: "Aerial view of a new silver roof at the RSWM facility" },
    letter: "",
  },
  {
    client: "Alpha Natural Minerals",
    project: "PEB Supply & Erection",
    place: "India",
    tag: "Completed project",
    confirm: "Supply and erection of the pre-engineered steel building, with complete roofing and wall sheeting, was successfully completed.",
    doc: "Project completion",
    date: "",
    logo: "/images/clients/alpha-natural-minerals.png",
    logoBg: "#ffffff",
    letter: "",
  },
];
export const TESTIMONIALS = ALL_TESTIMONIALS.filter(isVisible);

export const CTA = {
  tag: "Let’s build what’s next",
  title: "Let’s Build What’s Next",
  hl: ["What’s", "Next"],
  text: "Have an industrial building or infrastructure project in mind?",
  sub: "Connect with our team to discuss your requirements and explore the right engineering and execution approach.",
  btn: "Discuss Your Project",
};