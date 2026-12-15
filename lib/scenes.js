/* ============================================================
   3D system scenes — one per project, plus the home page.
   Coordinates are on the ground plane: x = left→right, z = back→front.
   kinds:  source (sphere) · stage (slab) · hub (main engine) · out (puck)
   links:  [from, to]  or  [from, to, "loop label"] for feedback loops
   ============================================================ */

const n = (id, kind, x, z, label, extra = {}) => ({ id, kind, p: [x, z], label, ...extra });

export const SCENES = {
  "dailymattr-newsletter": {
    nodes: [
      n("s1", "source", -5.2, -1.3),
      n("s2", "source", -5.6, 0, "News sources"),
      n("s3", "source", -5.2, 1.3),
      n("scrape", "stage", -2.8, 0, "Scrape"),
      n("write", "hub", 0, 0, "GPT-4o editorial agents"),
      n("qa", "stage", 2.8, 0, "Human QA"),
      n("out", "out", 5.3, 0, "~5,000 inboxes daily"),
    ],
    links: [["s1", "scrape"], ["s2", "scrape"], ["s3", "scrape"], ["scrape", "write"], ["write", "qa"], ["qa", "out"]],
  },

  nia: {
    nodes: [
      n("user", "source", -5, 0, "WhatsApp message"),
      n("hook", "stage", -2.4, 0, "Webhook · Redis state"),
      n("check", "hub", 0.6, 0, "Claims · sources · verdict"),
      n("news", "source", 0.6, -2.4, "Other outlets"),
      n("reply", "out", 4, 0, "Reply in 8 languages"),
    ],
    links: [["user", "hook"], ["hook", "check"], ["news", "check"], ["check", "reply"]],
  },

  pixie: {
    nodes: [
      n("a1", "source", -5, -1.2),
      n("a2", "source", -5.3, 0.1, "Scraped articles"),
      n("a3", "source", -5, 1.3),
      n("gen", "hub", -1.6, 0, "Write · image (gpt-image + FLUX)"),
      n("qa", "stage", 1.6, 0, "Writer / QA approval"),
      n("site", "out", 4.6, -1.2, "DailyMattr"),
      n("x", "out", 4.6, 1.2, "X"),
    ],
    links: [["a1", "gen"], ["a2", "gen"], ["a3", "gen"], ["gen", "qa"], ["qa", "site"], ["qa", "x"]],
  },

  cutroom: {
    nodes: [
      n("raw", "source", -5.6, 0, "Raw video"),
      n("align", "stage", -3.2, 0, "WhisperX alignment"),
      n("plan", "hub", -0.3, 0, "LLM edit plan"),
      n("render", "stage", 2.6, 0, "FFmpeg render"),
      n("cut", "out", 5.2, 0, "Final cut"),
    ],
    links: [["raw", "align"], ["align", "plan"], ["plan", "render"], ["render", "cut"], ["render", "plan", "Gemini vision check"]],
  },

  "sentinel-ai": {
    nodes: [
      n("p1", "source", -5, -1.3),
      n("p2", "source", -5.3, 0, "51 attacks"),
      n("p3", "source", -5, 1.3),
      n("agent", "hub", -1.6, 0, "Red-team agent"),
      n("target", "stage", 1.8, 0, "Target LLM"),
      n("report", "out", 4.8, 0, "OWASP report"),
    ],
    links: [["p1", "agent"], ["p2", "agent"], ["p3", "agent"], ["agent", "target"], ["target", "report"], ["target", "agent", "Adapts the jailbreak"]],
  },

  dash: {
    nodes: [
      n("tally", "source", -4.8, -1.4, "Tally"),
      n("keka", "source", -5.1, 0, "Keka"),
      n("ses", "source", -4.8, 1.4, "Amazon SES"),
      n("dash", "hub", -1, 0, "DASH"),
      n("web", "out", 3, -1.2, "Web app"),
      n("mobile", "out", 3, 1.2, "Expo mobile app"),
    ],
    links: [["tally", "dash"], ["keka", "dash"], ["ses", "dash"], ["dash", "web"], ["dash", "mobile"]],
  },

  "daily-mattr": {
    nodes: [
      n("r1", "source", -4.6, -1.3),
      n("r2", "source", -4.9, 0, "Raw news"),
      n("r3", "source", -4.6, 1.3),
      n("engine", "hub", 0, 0, "Summarize · classify · rank"),
      n("o1", "out", 4.4, -1.3),
      n("o2", "out", 4.7, 0, "Readers"),
      n("o3", "out", 4.4, 1.3),
    ],
    links: [["r1", "engine"], ["r2", "engine"], ["r3", "engine"], ["engine", "o1"], ["engine", "o2"], ["engine", "o3"]],
  },

  kiwikoo: {
    nodes: [
      n("photo", "source", -4.4, -0.9, "Your photo"),
      n("product", "source", -4.4, 0.9, "Product"),
      n("engine", "hub", -0.4, 0, "Try-on engine (FLUX + Gemini)"),
      n("shopper", "out", 3.8, -1.4, "Shopper"),
      n("brand", "out", 4.1, 0, "Brand"),
      n("creator", "out", 3.8, 1.4, "Creator"),
    ],
    links: [["photo", "engine"], ["product", "engine"], ["engine", "shopper"], ["engine", "brand"], ["engine", "creator"]],
  },

  hypercut: {
    nodes: [
      n("bw", "source", -5, 0, "B&W footage"),
      n("ref", "stage", -2.4, 0, "Reference frames"),
      n("color", "hub", 0.6, 0, "Claude-directed colorizer"),
      n("out", "out", 4, 0, "Color video, 4× faster"),
    ],
    links: [["bw", "ref"], ["ref", "color"], ["color", "out"], ["color", "ref", "Review & correct"]],
  },

  "nori-ai-browser": {
    nodes: [
      n("you", "source", -4.4, 0, "You"),
      n("nori", "hub", -0.8, 0, "Nori browser"),
      n("rag", "stage", 2.8, -1.2, "On-device RAG"),
      n("tools", "stage", 2.8, 1.2, "Agent tool calls"),
    ],
    links: [["you", "nori"], ["nori", "rag"], ["nori", "tools"]],
  },

  "72-cold": {
    nodes: [
      n("app", "stage", -3.8, 0, "Customer app (Expo)"),
      n("db", "hub", 0, 0, "Supabase · RLS"),
      n("portal", "stage", 3.8, 0, "Staff portal"),
    ],
    links: [["app", "db"], ["db", "app"], ["db", "portal"], ["portal", "db"]],
  },

  stride: {
    nodes: [
      n("core", "hub", 0, 0.2, "Daily check-in"),
      n("am", "stage", 0, -2.2, "Morning"),
      n("dusk", "stage", 2.9, 1.5, "Dusk"),
      n("night", "stage", -2.9, 1.5, "Night"),
    ],
    links: [["am", "dusk"], ["dusk", "night"], ["night", "am"], ["core", "am"]],
  },

  pikoos: {
    nodes: [
      n("os", "hub", 0, 0, "Desktop environment"),
      n("win", "stage", -3.4, -1.2, "Window manager"),
      n("apps", "stage", -3.4, 1.2, "Built-in apps"),
      n("store", "out", 3.6, 0, "Local-first storage"),
    ],
    links: [["win", "os"], ["apps", "os"], ["os", "store"]],
  },
};

/* Home page: an agent core with the shipped products around it. */
const ring = [
  ["dailymattr-newsletter", "DailyMattr"],
  ["nia", "NIA"],
  ["pixie", "PIXIE"],
  ["cutroom", "CUTROOM"],
  ["sentinel-ai", "Sentinel AI"],
  ["dash", "DASH"],
];

const slots = [[-4.5, -2.15], [-4.9, 0], [-4.5, 2.15], [4.5, -2.15], [4.9, 0], [4.5, 2.15]];

export const HOME_SCENE = {
  nodes: [
    n("core", "core", 0, 0, null),
    ...ring.map(([slug, label], i) => n(slug, "tile", slots[i][0], slots[i][1], label, { href: `/work/${slug}` })),
  ],
  links: ring.map(([slug]) => [slug, "core"]),
};
