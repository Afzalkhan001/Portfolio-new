"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { world } from "@/lib/world";
import { experience, getProject, profile } from "@/lib/data";
import { LANGS } from "@/components/world/shapes";
import { Fade, Rise } from "./bits";
import Dock from "./Dock";
import useScenes, { useDots } from "./useScenes";
import Constellations from "./Constellations";
import Moons from "./Moons";
import Finale from "./Finale";

/* What the dots draw in each section. The picture is always on the right. */
const SHAPES = ["lake", "letter", "bubble-en", "wall", "wave", "stack", "sphere", "stars", "stars", "sun"];

/* Every project uses the same layout, in the same order:
   name, what it is, result, my role, built with, buttons. */
const PROJECTS = [
  {
    stage: 1,
    slug: "dailymattr-newsletter",
    menu: "Newsletter",
    name: "DailyMattr Newsletter Agent",
    what: "An AI agent that scrapes the news, rewrites it, and emails a newsletter every day.",
    stack: "Supabase, GPT-4o, Amazon SES",
    link: { label: "Visit dailymattr.com", href: "https://dailymattr.com" },
  },
  {
    stage: 2,
    slug: "nia",
    menu: "NIA",
    name: "NIA",
    what: "A WhatsApp bot that fact-checks news. Send it a claim or a photo, and it replies with a score and a verdict.",
    stack: "Next.js, OpenAI, WhatsApp Business API",
    link: { label: "Try it on WhatsApp", href: "https://wa.me/918977533164" },
  },
  {
    stage: 3,
    slug: "pixie",
    menu: "PIXIE",
    name: "PIXIE",
    what: "An AI newsroom that turns articles into vertical news posts. A person approves each one before it’s published.",
    stack: "Node.js, gpt-image-1.5, FLUX, FFmpeg",
    link: { label: "See a post on X", href: "https://x.com/dailymattr_news/status/2132792482496954560" },
  },
  {
    stage: 4,
    slug: "cutroom",
    menu: "CUTROOM",
    name: "CUTROOM",
    what: "An AI video editor. It plans the edit, renders it, checks every clip, and redoes the ones that fail.",
    stack: "Python, WhisperX, Gemini Vision, FFmpeg",
  },
  {
    stage: 5,
    slug: "dash",
    menu: "DASH",
    name: "DASH",
    what: "Tamada Media’s HR, accounts and operations platform, with its own connector to Tally.",
    stack: "Node.js, Supabase, React Native",
  },
  {
    stage: 6,
    slug: "sentinel-ai",
    menu: "Sentinel",
    name: "Sentinel AI",
    what: "An open-source tool that tests AI models, code repos and websites for security problems.",
    stack: "React, TypeScript, FastAPI, Docker",
    link: { label: "Open the live demo", href: "https://sentinel-ai-6xtg.onrender.com" },
  },
];

const MENU = [
  { stage: 0, label: "Intro" },
  ...PROJECTS.map((p) => ({ stage: p.stage, label: p.menu })),
  { stage: 7, label: "More" },
  { stage: 8, label: "Experience" },
  { stage: 9, label: "Contact" },
];

function Project({ p, children }) {
  const { result, did } = getProject(p.slug);
  const facts = [["Result", result], ["My role", did], ["Built with", p.stack]];
  return (
    <section data-stage={p.stage} aria-labelledby={`p-${p.slug}`} className="chapter pinned">
      <div className="pane">
        <div className="copy">
          <Rise id={`p-${p.slug}`} className="t-chapter">{p.name}</Rise>
          <Fade i={1} as="p" className="t-lead mt-4">{p.what}</Fade>
          <Fade i={2} as="dl" className="facts">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </Fade>
          <Fade i={3} className="actions">
            <Link href={`/work/${p.slug}`} className="btn" aria-label={`View project: ${p.name}`}>View project</Link>
            {p.link && (
              <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="btn line">{p.link.label}</a>
            )}
          </Fade>
        </div>
        <Fade i={4} className="demo">{children}</Fade>
      </div>
    </section>
  );
}

export default function Story() {
  const root = useRef(null);
  const [approved, setApproved] = useState(false);
  const [lang, setLang] = useState("en");
  const [posts, setPosts] = useState(true);
  const [review, setReview] = useState("Ready to review 8 clips");
  const [spread, setSpread] = useState(35);
  const [attacks, setAttacks] = useState(0);

  const views = SHAPES.map((shape, sky) => ({ sky, shape, placement: sky === 9 ? "finale" : "story" }));
  if (approved) views[1].shape = "readers";
  views[2].shape = `bubble-${lang}`;
  const { now, goTo } = useScenes(root, views);
  useDots(views[now]);

  useEffect(() => {
    world.on.review = setReview;
    world.on.attacks = setAttacks;
    return () => {
      delete world.on.review;
      delete world.on.attacks;
    };
  }, []);
  useEffect(() => void (world.posts = posts), [posts]);
  useEffect(() => void (world.spread = spread / 100), [spread]);

  const pickLang = async (id) => {
    setLang(id);
    const l = LANGS.find((x) => x.id === id);
    const fam = getComputedStyle(document.documentElement).getPropertyValue(l.font);
    // the dots need the script's own letters before they can draw it
    await document.fonts.load(`700 100px ${fam}`, l.word).catch(() => {});
    world.api?.onFont(`bubble-${id}`);
  };

  /* one control per project, always in the same place: under the picture */
  const demo = {
    1: (
      <>
        <p aria-live="polite">{approved ? "Sent to about 5,000 subscribers." : "Nothing is sent until a person approves it."}</p>
        <button type="button" className="chip" onClick={() => setApproved((v) => !v)}>
          {approved ? "Back to the draft" : "Approve and send"}
        </button>
      </>
    ),
    2: (
      <>
        <p>It replies in 8 languages. Pick one.</p>
        <div className="chips eight" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button
              key={l.id}
              type="button"
              className="chip"
              aria-pressed={lang === l.id}
              aria-label={l.name}
              lang={l.id}
              style={{ fontFamily: `var(${l.font}), sans-serif` }}
              onClick={() => pickLang(l.id)}
            >
              {l.tag || l.name}
            </button>
          ))}
        </div>
      </>
    ),
    3: (
      <>
        <p>200 cards: one day of stories.</p>
        <div className="chips" role="group" aria-label="Before and after">
          <button type="button" className="chip" aria-pressed={!posts} onClick={() => setPosts(false)}>Raw articles</button>
          <button type="button" className="chip" aria-pressed={posts} onClick={() => setPosts(true)}>Finished posts</button>
        </div>
      </>
    ),
    4: (
      <>
        <p aria-live="polite">{review}</p>
        <button type="button" className="chip" onClick={() => world.review++}>Run the review again</button>
      </>
    ),
    5: (
      <>
        <label htmlFor="spread">About 20 lakh Tally vouchers. Slide to spread.</label>
        <input id="spread" className="range" type="range" min="0" max="100" value={spread} onChange={(e) => setSpread(+e.target.value)} />
      </>
    ),
    6: (
      <>
        <p aria-live="polite">{attacks} of 51 attacks launched</p>
        <button type="button" className="chip" onClick={() => (world.attack += 3)}>Launch attacks</button>
      </>
    ),
  };

  return (
    <main ref={root}>
      <Dock items={MENU} now={now} goTo={goTo} />

      <section data-stage={0} aria-label="Introduction" className="chapter on">
        <div className="pane">
          <div className="copy wide">
            <Rise as="h1" className="t-hero">I build AI products people use every day.</Rise>
            <Fade i={2} as="p" className="t-lead mt-6 max-w-[34rem]">
              I’m Afzal Khan, Founding AI Engineer at Tamada Media in Hyderabad. I build AI agents,
              chatbots, image and video pipelines, and the apps around them.
            </Fade>
            <Fade i={4} className="actions">
              <button type="button" className="btn" onClick={() => goTo(1)}>See my work</button>
              <a href={`mailto:${profile.email}?subject=${encodeURIComponent("A project for you")}`} className="btn line">Email me</a>
            </Fade>
          </div>
        </div>
      </section>

      {PROJECTS.map((p) => (
        <Project key={p.slug} p={p}>{demo[p.stage]}</Project>
      ))}

      <section data-stage={7} aria-label="More projects" className="chapter">
        <Constellations />
      </section>
      <section data-stage={8} aria-label="Experience" className="chapter">
        <Moons items={experience} />
      </section>
      <section data-stage={9} aria-label="Contact" className="chapter">
        <Finale />
      </section>
    </main>
  );
}
