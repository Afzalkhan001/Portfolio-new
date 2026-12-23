import "./globals.css";
import {
  Anek_Bangla,
  Anek_Devanagari,
  Anek_Kannada,
  Anek_Latin,
  Anek_Malayalam,
  Anek_Tamil,
  Anek_Telugu,
} from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import World from "@/components/world/World";
import Nav from "@/components/Nav";

/* Anek: one type family, drawn in India, for every script NIA answers in. */
const latin = Anek_Latin({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-anek", display: "swap" });
const telu = Anek_Telugu({ subsets: ["telugu"], variable: "--font-telu", display: "swap", preload: false });
const deva = Anek_Devanagari({ subsets: ["devanagari"], variable: "--font-deva", display: "swap", preload: false });
const taml = Anek_Tamil({ subsets: ["tamil"], variable: "--font-taml", display: "swap", preload: false });
const knda = Anek_Kannada({ subsets: ["kannada"], variable: "--font-knda", display: "swap", preload: false });
const mlym = Anek_Malayalam({ subsets: ["malayalam"], variable: "--font-mlym", display: "swap", preload: false });
const beng = Anek_Bangla({ subsets: ["bengali"], variable: "--font-beng", display: "swap", preload: false });
const fonts = [latin, telu, deva, taml, knda, mlym, beng].map((f) => f.variable).join(" ");

export const metadata = {
  metadataBase: new URL("https://afzalai.netlify.app"),
  title: "Afzal Khan, AI Engineer",
  description:
    "Afzal Khan, AI Engineer. I build AI products people use every day: a newsletter agent reaching ~5,000 subscribers, a WhatsApp fact-checker used by ~1,000 people, and an AI newsroom publishing 200+ stories a day.",
  alternates: {
    canonical: "https://afzalai.netlify.app",
  },
  openGraph: {
    title: "Afzal Khan, AI Engineer",
    description:
      "AI agents, RAG and generative AI products in production: a ~5,000-subscriber newsletter agent, a WhatsApp fact-checker, an AI newsroom and an open-source LLM security platform.",
    url: "https://afzalai.netlify.app",
    siteName: "Afzal Khan, AI Engineer",
    type: "website",
  },
};

export const viewport = { themeColor: "#8fbccf" };

/* Runs before anything is drawn: the home page opens in the dark, before dawn.
   If the scene never starts, the page shows itself anyway. */
const OPENING = `if(location.pathname==="/"&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var h=document.documentElement;h.classList.add("opening");window.__opening=setTimeout(function(){h.classList.remove("opening")},9000)}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fonts} suppressHydrationWarning>
      {/* Nothing of ours goes in <head>: Netlify adds a comment there, and React
          would then rebuild the whole page and lose the opening. */}
      <body>
        <script dangerouslySetInnerHTML={{ __html: OPENING }} />
        <noscript>
          <style>{`.rise > span > span, .fade { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        <a href="#content" className="skip">Skip to content</a>
        <World />
        <SmoothScroll>
          <Nav />
          <div id="content">{children}</div>
        </SmoothScroll>
      </body>
    </html>
  );
}
