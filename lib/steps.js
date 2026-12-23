/* "How it works" for each project: the steps in order, in plain words,
   each with the picture the dots draw for it (components/world/glyphs.js).
   `loop` describes the step that repeats, if there is one. */
export const STEPS = {
  "dailymattr-newsletter": {
    steps: [
      { text: "News sources", shape: "g-papers" },
      { text: "The agent scrapes them", shape: "g-search" },
      { text: "GPT-4o agents rewrite each story", shape: "g-write" },
      { text: "A person approves the issue", shape: "g-check" },
      { text: "It reaches about 5,000 inboxes", shape: "g-mail" },
    ],
  },
  "nia": {
    steps: [
      { text: "You send a WhatsApp message or photo", shape: "g-chat" },
      { text: "NIA splits it into claims", shape: "g-split" },
      { text: "It checks the source and other outlets", shape: "g-search" },
      { text: "It replies with a score and a verdict", shape: "g-gauge" },
    ],
  },
  "pixie": {
    steps: [
      { text: "Scraped articles come in", shape: "g-papers" },
      { text: "GPT-4o-mini writes the post", shape: "g-write" },
      { text: "The image pipeline makes the picture", shape: "g-photo" },
      { text: "A writer and QA approve it", shape: "g-check" },
      { text: "It’s published to DailyMattr and X", shape: "g-phone" },
    ],
  },
  "cutroom": {
    steps: [
      { text: "Raw video goes in", shape: "g-film" },
      { text: "WhisperX aligns every word", shape: "g-sound" },
      { text: "An LLM plans the edit", shape: "g-plan" },
      { text: "FFmpeg renders it", shape: "g-strip" },
      { text: "Gemini checks every clip", shape: "g-eye" },
      { text: "The final cut comes out", shape: "g-play" },
    ],
    loop: "Clips that fail the check are rendered again.",
  },
  "dash": {
    steps: [
      { text: "Tally, Keka and invoices", shape: "g-invoice" },
      { text: "DASH brings them together", shape: "g-join" },
      { text: "One web app and one mobile app", shape: "g-devices" },
      { text: "About 50 staff use it", shape: "g-people" },
    ],
  },
  "sentinel-ai": {
    steps: [
      { text: "51 built-in attacks", shape: "g-bolt" },
      { text: "The red-team agent sends them", shape: "g-send" },
      { text: "The AI model replies", shape: "g-chat" },
      { text: "Every reply is checked", shape: "g-search" },
      { text: "You get a 0 to 100 score, and fixes", shape: "g-gauge" },
    ],
    loop: "The red-team agent changes its approach each round.",
  },
  "daily-mattr": {
    steps: [
      { text: "News articles come in", shape: "g-papers" },
      { text: "AI summarises them", shape: "g-write" },
      { text: "They’re sorted into categories", shape: "g-grid" },
      { text: "They’re ranked for each reader", shape: "g-rank" },
      { text: "You get a personal feed", shape: "g-phone" },
    ],
  },
  "kiwikoo": {
    steps: [
      { text: "Your photo and a product", shape: "g-photo" },
      { text: "The garment is prepared", shape: "g-shirt" },
      { text: "Your pose and identity are locked", shape: "g-person" },
      { text: "FLUX and Gemini render it", shape: "g-spark" },
      { text: "You see yourself wearing it", shape: "g-wearing" },
    ],
  },
  "hypercut": {
    steps: [
      { text: "Black-and-white video goes in", shape: "g-film" },
      { text: "Claude chooses the colours", shape: "g-palette" },
      { text: "Claude checks the reference frames", shape: "g-eye" },
      { text: "DeOldify carries the colour through", shape: "g-strip" },
      { text: "Colour video comes out", shape: "g-play" },
    ],
    loop: "Reference frames that look wrong are corrected first.",
  },
  "nori-ai-browser": {
    steps: [
      { text: "You ask for something", shape: "g-chat" },
      { text: "Nori reads the page", shape: "g-browser" },
      { text: "It plans the actions", shape: "g-plan" },
      { text: "You approve them", shape: "g-check" },
      { text: "It acts on the site", shape: "g-cursor" },
    ],
  },
  "72-cold": {
    steps: [
      { text: "A customer orders in the app", shape: "g-cup" },
      { text: "Supabase stores the order", shape: "g-data" },
      { text: "Staff see it in their portal", shape: "g-devices" },
    ],
  },
  "stride": {
    steps: [
      { text: "One tap a day", shape: "g-tap" },
      { text: "A momentum score from 0 to 100", shape: "g-gauge" },
      { text: "The sky warms as you build", shape: "g-sunrise" },
    ],
  },
  "pikoos": {
    steps: [
      { text: "Open a browser tab", shape: "g-browser" },
      { text: "Get a desktop with windows", shape: "g-windows" },
      { text: "Use the built-in apps", shape: "g-grid" },
      { text: "Your files stay on your device", shape: "g-folder" },
    ],
  },
};

/* The jobs and services on /contact. */
export const SERVICE_SHAPES = ["g-bot", "g-chat", "g-gear", "g-photo", "g-shield", "g-devices", "g-join", "g-browser"];
