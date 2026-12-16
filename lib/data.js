/* ============================================================
   All portfolio content lives here. Edit this file to update the site.
   Numbers and claims match the résumé and LinkedIn profile.
   ============================================================ */

export const profile = {
  name: "Afzal Khan",
  title: "AI Engineer",
  titles: ["AI Engineer", "LLM Agents", "Generative AI"],
  availability: "Open to remote roles & freelance projects",
  shortBio:
    "Founding AI Engineer at Dridha Technologies. I take AI products from idea to production: agents, RAG, generative image and video pipelines, and the full-stack apps around them.",
  about: [
    "I'm the first technical hire at Tamada Media, where I own AI development across Dridha Technologies, its AI product startup. I take each product from idea to production: the model behaviour and prompts, the backend and infrastructure, and the guardrails that make people trust what the AI says.",
    "A few of those products run every day: a newsletter agent reaching about 5,000 subscribers, a WhatsApp fact-check bot used by roughly 1,000 people, and an AI newsroom that publishes 200+ stories a day.",
    "Before that I spent a year at Outlier training and evaluating AI models, and I hold a B.Tech in Computer Science (Cyber Security), which is why AI security runs through my work. I build AI-native: Claude Code is part of how I plan, build and review every day.",
  ],
  email: "mdafzalkhan8326@gmail.com",
  resume: "/Afzal_Khan_Resume.pdf",
  socials: [
    { label: "Email", href: "mailto:mdafzalkhan8326@gmail.com", handle: "mdafzalkhan8326@gmail.com" },
    { label: "GitHub", href: "https://github.com/Afzalkhan001", handle: "@Afzalkhan001" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/afzal-khan-ab727022a/", handle: "/in/afzal-khan" },
  ],
};

/* headline numbers — shown on the home page */
export const stats = [
  { value: "~5,000", label: "subscribers get the DailyMattr newsletter agent every day" },
  { value: "~1,000", label: "people use NIA, the WhatsApp fact-check bot" },
  { value: "200+", label: "news stories a day published by the PIXIE newsroom" },
  { value: "₹4.13L", label: "vendor quote replaced by an in-house Tally connector" },
];

export const experience = [
  {
    n: "01",
    role: "Founding AI Engineer",
    official: "Associate AI Engineer",
    company: "Tamada Media / Dridha Technologies",
    period: "May 2025 — Present",
    note: "First technical hire. Dridha Technologies is Tamada Media's AI product startup.",
    points: [
      "Product lead and architect for Dridha's AI products, taking each from idea to production",
      "Created the DailyMattr newsletter agent, delivered to about 5,000 subscribers every day",
      "Conceived and led NIA, a news fact-check bot used by roughly 1,000 people",
      "Built PIXIE's image pipeline, behind an AI newsroom publishing 200+ stories a day",
      "Built CUTROOM, an autonomous AI video editor, solo",
      "Built an in-house Tally connector that replaced a ₹4,13,000 vendor quote",
    ],
  },
  {
    n: "02",
    role: "Freelance AI Contributor",
    company: "Outlier",
    period: "Mar 2024 — Feb 2025",
    note: "Remote, freelance.",
    points: [
      "Trained and evaluated image-text models with a focus on alignment, data quality and annotation accuracy",
      "Reduced model failure modes through structured human-in-the-loop feedback",
    ],
  },
  {
    n: "03",
    role: "AI/ML & Cybersecurity Intern",
    company: "AIMER Society (AIMERS)",
    period: "Apr 2023 — Jan 2024",
    note: "Internship.",
    points: [
      "Recognised as a top performer of the internship cohort",
      "Built WikiWizard, a multilingual Wikipedia chatbot with memory and voice, which won the internship contest",
      "Developed internal AI tools and fast summarisation and retrieval pipelines",
    ],
  },
];

export const achievements = [
  "DailyMattr newsletter agent reaching about 5,000 subscribers every day",
  "NIA fact-check bot used by roughly 1,000 people, replying in 8 Indian languages",
  "PIXIE AI newsroom publishing 200+ stories a day",
  "Replaced a ₹4,13,000 vendor quote with an in-house Tally connector that has synced about 20 lakh vouchers across 9,289 ledgers",
  "First technical hire at Tamada Media",
  "Top performer of the AIMERS internship cohort; WikiWizard won its contest",
];

export const services = [
  "AI Agents",
  "RAG Chatbots",
  "AI Automation",
  "Generative Image & Video",
  "LLM Security Testing",
  "Internal Business Tools",
  "API Integrations",
  "Full-Stack MVPs",
];

export const skills = [
  {
    n: "01",
    title: "LLM Systems & Agents",
    items: ["AI agents & tool calling", "RAG & vector search", "Prompt engineering", "Structured JSON output", "Guardrails & human-in-the-loop", "Self-correcting loops", "AI-native development with Claude Code"],
  },
  {
    n: "02",
    title: "Models & Generative Media",
    items: ["OpenAI · Claude · Gemini", "FLUX (fal.ai) · gpt-image", "Groq · Ollama · Hugging Face", "FFmpeg · WhisperX", "CodeFormer · Real-ESRGAN", "Virtual try-on"],
  },
  {
    n: "03",
    title: "AI Security",
    items: ["OWASP LLM Top 10", "LLM red-teaming", "Prompt-injection & jailbreak testing", "PII & secret detection"],
  },
  {
    n: "04",
    title: "Backend & Automation",
    items: ["Python · FastAPI · Flask", "Node.js · Express", "REST APIs & webhooks", "Queues & concurrency", "Playwright browser agents", "Scheduled jobs"],
  },
  {
    n: "05",
    title: "Frontend & Mobile",
    items: ["Next.js · React", "TypeScript", "Tailwind CSS", "React Native / Expo", "Electron"],
  },
  {
    n: "06",
    title: "Data & Infrastructure",
    items: ["Supabase (Postgres, Edge Functions, pg_cron)", "PostgreSQL · SQL", "Upstash Redis", "Docker · Railway · Vercel", "AWS SES"],
  },
];

/* ── Projects ─────────────────────────────────────────────────
   featured: true → gets its own /work/[slug] case page.
   metric: the one number shown on the card.                     */
export const projects = [
  {
    slug: "dailymattr-newsletter",
    featured: true,
    n: "01",
    name: "DailyMattr Newsletter Agent",
    tagline: "An AI newsletter agent that writes and sends the news every day",
    context: "Dridha Technologies",
    year: "2025–26",
    metric: { value: "~5,000", label: "subscribers, every day" },
    role: "Created it — the agent, the pipeline and the delivery.",
    summary:
      "A production agent that scrapes the news, rewrites it with editorial AI agents, puts every issue through human QA, and delivers it to about 5,000 subscribers every day.",
    overview: [
      "Reading, filtering and condensing the news by hand takes hours every day. The DailyMattr newsletter agent (first built as Shortly) does it on a schedule: it scrapes the news, rewrites each story with GPT-4o and category-specific editorial agents, and assembles a daily issue.",
      "A person still approves every issue: a human QA step sits between the agents and the send, so nothing goes out that an editor hasn't seen. Delivery runs through Amazon SES.",
      "It runs on Supabase Edge Functions scheduled by pg_cron, so there is no server to babysit.",
    ],
    features: [
      "Scheduled news scraping across sources",
      "GPT-4o summarisation with category-specific editorial agents",
      "Human QA step before every send",
      "Amazon SES delivery",
      "Supabase Edge Functions + pg_cron scheduling",
    ],
    impact: [
      "Reaches about 5,000 subscribers every day",
      "Turns hours of daily reading and condensing into a scheduled pipeline",
      "Every issue is approved by a person before it goes out",
    ],
    confidential: true,
    stack: ["Supabase", "Edge Functions", "pg_cron", "GPT-4o", "Amazon SES"],
    links: [{ label: "dailymattr.com", href: "https://dailymattr.com" }],
  },
  {
    slug: "nia",
    featured: true,
    n: "02",
    name: "NIA",
    tagline: "A WhatsApp news fact-checker that answers in 8 Indian languages",
    context: "Dridha Technologies",
    year: "2026",
    metric: { value: "~1,000", label: "people use it" },
    role: "Conceived and led the product; built its WhatsApp channel.",
    summary:
      "A news fact-check product that breaks a story into claims, checks them against the source and other outlets, and returns a fact score and verdict — on WhatsApp, in 8 Indian languages.",
    overview: [
      "Misinformation spreads fastest on WhatsApp, so that's where NIA lives. Send it a news claim or a photo of one, and it breaks the story into claims, checks them against the source and other outlets, and replies with a fact score and a verdict.",
      "I conceived and led the product, and personally built the WhatsApp channel: the Pinnacle WhatsApp Business API webhook, photo-claim checking, and Upstash Redis shared state so conversations survive across multiple Vercel instances.",
      "Replies come back in 8 Indian languages — English, Hindi, Telugu, Tamil, Kannada, Malayalam, Marathi and Bengali — with topic explainers and guardrails on top of an OpenAI fact-check pipeline.",
    ],
    features: [
      "Fact score and verdict for any news claim",
      "Photo-claim checking straight from WhatsApp",
      "Replies in 8 Indian languages",
      "Guardrails and topic explainers on the model's output",
      "Shared state across serverless instances (Upstash Redis)",
    ],
    impact: [
      "Used by roughly 1,000 people",
      "Brings fact-checking into the app where misinformation actually spreads",
      "Works in 8 Indian languages, not just English",
    ],
    confidential: true,
    stack: ["Next.js", "TypeScript", "WhatsApp Business API", "Upstash Redis", "OpenAI", "Supabase"],
    links: [{ label: "Try it on WhatsApp", href: "https://wa.me/918977533164" }],
  },
  {
    slug: "pixie",
    featured: true,
    n: "03",
    name: "PIXIE",
    tagline: "An AI newsroom that turns articles into 9:16 news posts",
    context: "Dridha Technologies",
    year: "2026",
    metric: { value: "200+", label: "stories a day" },
    role: "Conceived and led it; built the image pipeline and cost tracking.",
    summary:
      "An AI newsroom CMS that turns scraped articles into vertical news posts with a writer/QA approval workflow, publishing to DailyMattr and X.",
    overview: [
      "PIXIE turns scraped articles into 9:16 news posts. GPT-4o-mini writes the headline, bullet points and tweet; a writer/QA approval workflow keeps a person in charge of what gets published; posts go out to DailyMattr and X, with video export through FFmpeg.",
      "The images run through a gpt-image-1.5 reframe-and-enhance pipeline with FLUX (via fal.ai) as a fallback. Every model call's cost is logged, so it's always clear which steps drive the spend.",
      "It's deployed with Docker on Railway.",
    ],
    features: [
      "Article → 9:16 news post, written by GPT-4o-mini",
      "Writer/QA approval workflow before anything publishes",
      "gpt-image-1.5 image pipeline with FLUX fallback",
      "Per-call cost logging",
      "Publishing to DailyMattr and X, plus FFmpeg video export",
    ],
    impact: [
      "Publishes more than 200 stories a day",
      "Cost per model call is logged, so spend is visible",
      "A person approves every post",
    ],
    confidential: true,
    stack: ["Node.js", "Supabase", "gpt-image-1.5", "FLUX (fal.ai)", "FFmpeg", "Docker", "Railway"],
    links: [
      { label: "Sample post on X", href: "https://x.com/dailymattr_news/status/2132792482496954560" },
      { label: "Another post", href: "https://x.com/dailymattr_news/status/2132789103469224292" },
    ],
  },
  {
    slug: "cutroom",
    featured: true,
    n: "04",
    name: "CUTROOM",
    tagline: "An autonomous AI video editor that reviews and fixes its own cuts",
    context: "Tamada Media",
    year: "2025–26",
    metric: { value: "±50 ms", label: "word-level alignment" },
    role: "Built it solo.",
    summary:
      "An AI video editor that plans an edit, renders it, watches its own output with a vision model, and re-renders the clips that fail.",
    overview: [
      "CUTROOM edits video on its own. WhisperX aligns the transcript word by word (±50 ms), an LLM plans the edit decision list, and FFmpeg renders it.",
      "Then it checks its own work: Gemini vision reviews every clip, and a self-correcting review loop critiques the output and re-renders anything that doesn't pass.",
    ],
    features: [
      "WhisperX word-level alignment (±50 ms)",
      "LLM-planned edit decision lists",
      "FFmpeg rendering",
      "Gemini vision quality checks on every clip",
      "Self-correcting review loop that re-renders failures",
    ],
    impact: [
      "Edits video end to end without a human cutting it",
      "Catches its own bad cuts before anyone sees them",
    ],
    confidential: true,
    stack: ["Python", "WhisperX", "Gemini Vision", "FFmpeg", "LLM planning"],
    links: [],
  },
  {
    slug: "sentinel-ai",
    featured: true,
    n: "05",
    name: "Sentinel AI",
    tagline: "“Burp Suite for LLMs” — an open-source AI security testing platform",
    context: "Personal · Open source",
    year: "2026",
    metric: { value: "51", label: "attacks, OWASP LLM Top 10" },
    role: "Solo build — product design, full-stack engineering, and the autonomous red-team agent.",
    summary:
      "An open-source platform that security-tests AI models, code repos and live websites — probing LLMs for prompt injection, jailbreaks, PII leakage and toxicity, and scoring everything against the OWASP Top 10.",
    overview: [
      "Sentinel AI is a three-in-one security platform for the AI era. It runs 51 adversarial attacks across 8 categories against any LLM or deployed chatbot endpoint; scans GitHub repositories for hardcoded secrets, vulnerable dependencies and insecure code; and checks websites for common flaws.",
      "Every scan produces a 0–100 security score mapped to the OWASP LLM Top 10, with remediation advice. The standout feature is an autonomous red-team agent — an attacker LLM that adapts its jailbreak attempts round by round.",
      "Verdicts come from a heuristic evaluator (PII, secret and refusal detection) with an optional LLM judge, and attacks run on an async, concurrency-limited runner with rate-limit backoff. It supports OpenAI, Anthropic, Gemini, Groq, Ollama, Hugging Face and custom endpoints.",
    ],
    features: [
      "Three scanners in one — LLMs, GitHub repos and websites",
      "51 built-in attacks across 8 categories, mapped to the OWASP LLM Top 10",
      "Autonomous red-team agent that adapts its jailbreaks each round",
      "PII, secret and refusal detection",
      "0–100 security score with remediation guidance",
      "Multi-provider: OpenAI, Anthropic, Gemini, Groq, Ollama, Hugging Face, custom endpoints",
    ],
    depth: [
      "Async, concurrency-limited attack runner with rate-limit backoff",
      "Red-team agent plans, executes and adapts attacks round by round",
      "Heuristic evaluator with an optional LLM judge for deeper review",
      "API keys stay server-side; the client never sees them",
    ],
    stack: ["React", "TypeScript", "FastAPI", "Python", "Docker"],
    links: [
      { label: "Live demo", href: "https://sentinel-ai-6xtg.onrender.com" },
      { label: "GitHub", href: "https://github.com/Afzalkhan001/Sentinel-Ai" },
    ],
  },
  {
    slug: "dash",
    featured: true,
    n: "06",
    name: "DASH",
    tagline: "Tamada Media's HR, accounts and operations platform",
    context: "Tamada Media",
    year: "2026",
    metric: { value: "₹4.13L", label: "vendor quote replaced" },
    role: "Main builder, with one other developer.",
    summary:
      "The internal platform Tamada Media runs on — HR, accounts and operations — used by about 50 staff, with a mobile app and an in-house accounting integration.",
    overview: [
      "DASH is the company's internal operations platform: HR, accounts and day-to-day operations in one place, used by about 50 staff ahead of a wider launch.",
      "The biggest single win was the Tally connector. Instead of paying a vendor ₹4,13,000, I built an in-house connector that syncs 9,289 ledgers into DASH with chunked reads, running as a dependency-free scheduled task. It has synced about 20 lakh vouchers so far.",
      "Around it: an Expo / React Native mobile app covering 116 of 121 web features with WebRTC calling, a migration of all email to Amazon SES with a reminders audit log tracked through SNS webhooks, weekly Keka timesheet imports, and checks of invoice and payslip amounts from PDF and OCR text.",
    ],
    features: [
      "Tally connector: about 20 lakh vouchers synced across 9,289 ledgers",
      "Mobile app with 116 of 121 web features and WebRTC calling",
      "Amazon SES email with delivery and read tracking",
      "Weekly Keka timesheet import",
      "Invoice and payslip validation from PDF and OCR text",
    ],
    impact: [
      "Replaced a ₹4,13,000 vendor quote",
      "About 20 lakh Tally vouchers synced",
      "Used by about 50 staff",
      "Security hardened with regression tests",
    ],
    confidential: true,
    stack: ["Node.js", "Express", "Supabase", "Railway", "Expo", "React Native", "Amazon SES", "WebRTC"],
    links: [],
  },
  {
    slug: "daily-mattr",
    featured: true,
    n: "07",
    name: "DailyMattr",
    tagline: "AI-powered personalised news platform",
    context: "Dridha Technologies",
    year: "2026",
    metric: null,
    role: "Built the platform with the Dridha team — architecture, frontend, backend and AI integration. I designed the NewStudio editorial section from Figma screens through to production.",
    summary:
      "A production news platform that turns high-volume publishing into a personalised daily reading experience, powered by an AI summarisation and recommendation layer.",
    overview: [
      "News readers face the same problem everywhere: too many articles, too little signal. DailyMattr places an AI layer between the newsroom and the reader — every article is summarised on ingestion, classified into categories, and ranked against each reader's interests before it reaches their feed.",
      "The product is a mobile-first web application on Next.js with a Supabase backend handling authentication, content storage and reader state (saved articles, preferences, reading history). The recommendation layer combines category affinity with reading behaviour, so the feed improves the longer a reader uses it.",
      "It sits at the centre of the DailyMattr products: the newsletter agent reaches about 5,000 subscribers a day, and PIXIE publishes 200+ stories a day to the site and to X. Alongside the reader product, NewStudio is a long-form editorial section with a fully custom design language, live at longmattr.com/general.",
    ],
    features: [
      "AI summarisation applied to every ingested article",
      "Personalised feed ranking from reader behaviour and category affinity",
      "Category browsing, saved articles and reading history",
      "Mobile-first responsive interface",
      "Custom-designed NewStudio long-form editorial section",
    ],
    impact: [
      "Replaced manual curation with an automated summarise–classify–rank pipeline",
      "Readers get a personalised daily read instead of scanning full feeds",
      "Custom editorial section delivered from Figma to production",
    ],
    confidential: true,
    stack: ["Next.js", "Supabase", "PostgreSQL", "AI APIs"],
    links: [
      { label: "dailymattr.com", href: "https://dailymattr.com" },
      { label: "longmattr.com/general", href: "https://longmattr.com/general" },
    ],
  },
  {
    slug: "kiwikoo",
    featured: true,
    n: "08",
    name: "Kiwikoo",
    tagline: "Virtual AI try-on commerce platform",
    context: "Dridha Technologies",
    year: "2026",
    metric: null,
    role: "Engineered the AI try-on engine, and designed the admin and brand-side experiences.",
    summary:
      "A virtual try-on platform for fashion commerce — shoppers see products on themselves before buying, while brands and influencers work through dashboards connected by an affiliate system.",
    overview: [
      "Online fashion has a conversion problem: shoppers can't judge how a product will look on them. Kiwikoo's try-on engine (FLUX + Gemini) renders products onto a shopper's own photo — realism, not stylisation, is the constraint that shaped the pipeline.",
      "The engine handles the hard parts: garment preprocessing, pose and identity anchoring, perceptual polish, and a RAG-driven prompt system. A concurrency-limited generation queue keeps it stable at production scale.",
      "Around the AI core sits a three-sided marketplace: brands list products through a brand dashboard, influencers drive traffic through an affiliate system, and operations run through an admin panel. I designed the admin and brand-side experiences.",
    ],
    features: [
      "AI virtual try-on (FLUX + Gemini) tuned for realism",
      "Pose and identity anchoring with garment preprocessing",
      "RAG-driven prompt system",
      "Concurrency-limited generation queue",
      "Brand, influencer and admin dashboards with an affiliate system",
    ],
    impact: [
      "Shoppers see products on themselves before buying",
      "Brand–influencer collaboration runs through the platform",
      "Generation queue keeps the engine stable under load",
    ],
    confidential: true,
    stack: ["Next.js", "Supabase", "FLUX", "Gemini"],
    links: [],
  },
  {
    slug: "hypercut",
    featured: true,
    n: "09",
    name: "HyperCut",
    tagline: "An AI desktop video editor — I built its Claude-directed colorizer",
    context: "Tamada Media",
    year: "2026",
    metric: { value: "4×", label: "faster colorize runs" },
    role: "Co-built the editor; built the AI colorization.",
    summary:
      "An Electron desktop video editor with AI features. I built its colorization for black-and-white video, where Claude directs the colours and checks the result.",
    overview: [
      "HyperCut is an Electron desktop video editor (NLE) with AI features built on the Claude Code CLI and faster-whisper. It's a team project; my part was the colorizer and the editor's restyle.",
      "In the colorizer, Claude labels regions and chooses colours per shot, then reviews and corrects the reference frames that DeOldify propagates through the video. The new pipeline made colorize runs 4× faster than the previous one.",
      "I also added colour style presets, a skin-tone bias fix, a quick before/after preview, and optical-flow colour stabilisation between AI keyframes — and restyled the UI to a professional NLE theme.",
    ],
    features: [
      "Claude-directed colorization of black-and-white video",
      "Reference frames reviewed and corrected before propagation",
      "Skin-tone bias fix and colour style presets",
      "Optical-flow colour stabilisation between keyframes",
      "Before/after preview",
    ],
    impact: [
      "Colorize runs 4× faster than the previous pipeline",
      "More consistent colour across a shot",
    ],
    confidential: true,
    stack: ["Electron", "Python", "Claude Code CLI", "DeOldify (ONNX)", "faster-whisper"],
    links: [],
  },
  {
    slug: "nori-ai-browser",
    featured: true,
    n: "10",
    name: "Nori",
    tagline: "An AI-native browser with hands — it reads the web with you and acts on it",
    context: "Personal · Open source",
    year: "2026",
    metric: { value: "~10k", label: "lines of code" },
    role: "Solo — product, architecture and full implementation.",
    summary:
      "An AI-native desktop browser (Electron) where agents research, write and complete multi-step tasks on real websites — local-first, private and provider-agnostic.",
    overview: [
      "Nori is a full desktop browser with an AI sidebar that doesn't just chat — it acts. It reads the live page, searches, navigates, extracts data to CSV, composes content and exports PDFs, with every real action behind a human-approval gate.",
      "Every page you read is embedded locally for semantic search of your own history (on-device RAG), and research missions can run in the background on a schedule.",
      "It's provider-agnostic and free to run: OpenRouter, Groq, Gemini, OpenAI or a local Ollama model — bring your own key.",
    ],
    features: [
      "Agentic sidebar with tool calling: search, navigate, extract to CSV, compose, PDF",
      "Human-approval gate on every real action",
      "On-device semantic memory over browsing history",
      "Scheduled background research missions",
      "Provider-agnostic — OpenRouter, Groq, Gemini, OpenAI or Ollama",
    ],
    depth: [
      "Web automation via the Chrome DevTools Protocol",
      "Tool-calling loop with approval gating",
      "Local embeddings for semantic memory — no cloud backend",
      "About 10,000 lines of TypeScript",
    ],
    stack: ["Electron", "React", "TypeScript", "Tailwind CSS", "Zustand", "Chrome DevTools Protocol"],
    links: [
      { label: "Download", href: "https://github.com/Afzalkhan001/nori-ai-browser/releases/latest" },
      { label: "GitHub", href: "https://github.com/Afzalkhan001/nori-ai-browser" },
    ],
  },
  {
    slug: "72-cold",
    featured: true,
    n: "11",
    name: "72 Cold",
    tagline: "A coffee-ordering app for a Hyderabad café — freelance client build",
    context: "Freelance client",
    year: "2026",
    metric: { value: "539", label: "automated tests" },
    role: "Built the full product for the client: app, staff portal and backend.",
    summary:
      "A full-stack coffee-ordering product for a café in Jubilee Hills, Hyderabad: a customer app, a staff portal and a Supabase backend, delivered as a prototype for client approval.",
    overview: [
      "The client wanted their own ordering app instead of a marketplace. I built the whole product: an Expo / React Native customer app (menu, cart, UPI-first checkout flow, GST invoice, rewards), a Next.js staff portal, and a Supabase backend with 10 migrations and row-level security.",
      "Before handing it over I ran a security review that fixed 15 findings, added a 40-check attack suite, and covered the codebase with 539 Jest tests. I also wrote a native Kotlin Android haptics module and shipped a preview build with EAS.",
    ],
    features: [
      "Customer app: menu, cart, UPI-first checkout, GST invoice, rewards",
      "Next.js staff portal",
      "Supabase backend with 10 migrations and row-level security",
      "Native Kotlin haptics module",
      "EAS preview build",
    ],
    impact: [
      "15 security findings fixed before handover",
      "40-check attack suite and 539 automated tests",
      "Prototype delivered for client approval",
    ],
    confidential: true,
    stack: ["Expo", "React Native", "Kotlin", "Next.js", "Supabase"],
    links: [],
  },
  {
    slug: "stride",
    featured: true,
    n: "12",
    name: "Stride",
    tagline: "Every day forward — a daily progress companion",
    context: "Personal",
    year: "2026",
    metric: null,
    role: "End-to-end design and development — product direction, the adaptive theme system, the momentum algorithm, and the full React Native build.",
    summary:
      "A mobile self-care app built around a single 5-second daily check-in, where the interface is a living sky that follows your real location and time of day and warms as your momentum builds. Fully on-device — no account, no cloud.",
    overview: [
      "Habit trackers count streaks. To-do apps count tasks. Neither answers the question that matters: am I moving forward? Most wellness apps are abandoned within weeks because they add friction exactly when you're stressed.",
      "Stride reduces the daily loop to one tap. That signal drives a momentum score (0–100) built on three pillars — progress, energy, reflection — exponentially smoothed so one bad day never erases a good month.",
      "The interface is the feature: a theme driven by the phone's real sunrise and sunset, computed on-device, with the momentum sun rising higher as you build. No streaks and no shame.",
    ],
    features: [
      "A 5-second daily check-in is the core loop",
      "Living-sky interface driven by on-device solar maths",
      "Momentum score (0–100): progress · energy · reflection",
      "Sensor-based step and sleep tracking",
      "Private by default — on-device storage with export",
    ],
    depth: [
      "Sunrise and sunset computed locally from device location and time",
      "Exponential smoothing so a single bad day never erases a good month",
      "Fully on-device state — no account, no server, no telemetry",
      "Reanimated-driven sky transitions and native haptics",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Reanimated", "Zustand"],
    links: [
      { label: "Download APK", href: "https://drive.google.com/file/d/1paNuZz0L7Bu3zFkPahL0Qxsn4nnYDpns/view?usp=drivesdk" },
      { label: "GitHub", href: "https://github.com/Afzalkhan001/stride" },
    ],
  },
  {
    slug: "pikoos",
    featured: true,
    n: "13",
    name: "PikoOS",
    tagline: "A browser-based desktop environment",
    context: "Personal",
    year: "2025",
    metric: null,
    role: "Solo — design and full front-end engineering, from the window manager to every built-in app.",
    summary:
      "A desktop-style workspace that runs entirely in the browser — movable windows, built-in apps, local files and media tools, in a bold neo-brutalist interface. No backend, no account.",
    overview: [
      "PikoOS explores what an operating system can feel like as a web app: a persistent desktop with movable windows, a taskbar, a launcher, notifications, file management and settings.",
      "It ships a suite of built-in apps — File Manager, Notes, a Terminal, Music Player, Gallery, Video Player, Calculator, Settings and a Browser launcher — each a draggable, minimisable window.",
      "Built from scratch in vanilla JavaScript, with no framework and no backend.",
    ],
    features: [
      "Window manager: drag, stack, minimise, maximise, close",
      "Built-in apps: Files, Notes, Terminal, Music, Gallery, Video, Calculator, Settings",
      "Terminal with real commands — ls, cat, touch, mkdir, rm, open",
      "Recycle bin, notification centre and context menus",
    ],
    depth: [
      "Local-first: metadata in localStorage, media in IndexedDB",
      "Full window-management system with live taskbar state",
      "Media playback via Web Audio and HTML Media APIs",
      "Vanilla JavaScript — no framework",
    ],
    stack: ["Vanilla JavaScript", "HTML", "CSS", "IndexedDB"],
    links: [
      { label: "Live site", href: "https://pikoos.vercel.app/" },
      { label: "GitHub", href: "https://github.com/Afzalkhan001/pikoos" },
    ],
  },
  /* ── secondary projects (timeline only) ── */
  {
    slug: null,
    featured: false,
    n: "14",
    name: "Agent SARA",
    context: "Tamada Media",
    year: "2026",
    summary:
      "Co-built a desktop workspace where an AI manager plans work and agents carry it out on Claude Code, Codex, Gemini CLIs or Ollama, with a voice interface. I added image generation, voice improvements, guest access and a video-job queue.",
    links: [],
  },
  {
    slug: null,
    featured: false,
    n: "15",
    name: "Autonomous AI News Editor",
    context: "Tamada Media",
    year: "2025",
    summary:
      "Playwright + GPT-4o / Gemini agent that scrapes 8+ trusted sources, translates to Telugu, runs image-quality checks and publishes to a CMS end to end.",
    links: [],
  },
  {
    slug: null,
    featured: false,
    n: "16",
    name: "Centralised Creators Hub",
    context: "Tamada Media",
    year: "2026",
    summary:
      "A shared creator database with field-level edit history, trigram search, and Instagram enrichment through Apify, used across teams.",
    links: [],
  },
  {
    slug: null,
    featured: false,
    n: "17",
    name: "Image Restoration Service",
    context: "Tamada Media",
    year: "2025",
    summary:
      "FLUX generation plus a CodeFormer + Real-ESRGAN restoration and upscaling service, packaged as a Dockerized FastAPI microservice on Railway.",
    links: [],
  },
  {
    slug: null,
    featured: false,
    n: "18",
    name: "AI Telugu Voice Generator",
    context: "Tamada Media",
    year: "2025",
    summary: "Telugu AI voice generation wired into the company's content production workflows.",
    links: [],
  },
  {
    slug: null,
    featured: false,
    n: "19",
    name: "WikiWizard",
    context: "AIMERS internship",
    year: "2023",
    summary:
      "A multilingual Wikipedia summarisation chatbot with memory and voice input/output. Won the internship contest.",
    links: [],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (slug) => projects.find((p) => p.slug === slug);

/* the primary "live" link for a project — first non-GitHub link, if any */
export const primaryLive = (p) =>
  (p.links || []).find((l) => l.label !== "GitHub") || null;
