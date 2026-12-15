import "./globals.css";
import { Inter_Tight, Instrument_Serif, Geist_Mono } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter-tight",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic", "normal"],
  variable: "--font-instrument",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://afzalai.netlify.app"),
  title: "Afzal Khan — AI Engineer",
  description:
    "Afzal Khan, AI Engineer. I build AI products people use every day: a newsletter agent reaching ~5,000 subscribers, a WhatsApp fact-checker used by ~1,000 people, and an AI newsroom publishing 200+ stories a day.",
  alternates: {
    canonical: "https://afzalai.netlify.app",
  },
  openGraph: {
    title: "Afzal Khan — AI Engineer",
    description:
      "AI agents, RAG and generative AI products in production: a ~5,000-subscriber newsletter agent, a WhatsApp fact-checker, an AI newsroom and an open-source LLM security platform.",
    url: "https://afzalai.netlify.app",
    siteName: "Afzal Khan — AI Engineer",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${instrument.variable} ${geistMono.variable}`}
    >
      <body className="grain">
        <SmoothScroll>
          <Nav />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
