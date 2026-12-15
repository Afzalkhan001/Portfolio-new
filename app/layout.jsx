import "./globals.css";
import { Inter, Instrument_Serif } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic", "normal"],
  variable: "--font-instrument",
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
    <html lang="en" className={`${inter.variable} ${instrument.variable}`}>
      <body>
        <SmoothScroll>
          <Nav />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
