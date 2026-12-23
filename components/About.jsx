"use client";

import { useRef } from "react";
import Link from "next/link";
import Dock from "@/components/story/Dock";
import { Fade, Rise } from "@/components/story/bits";
import Moons from "@/components/story/Moons";
import Steps, { useSteps } from "@/components/story/Steps";
import useScenes, { useDots } from "@/components/story/useScenes";
import { experience, highlights, profile, skills } from "@/lib/data";

const MENU = ["Intro", "My story", "Highlights", "Experience", "Skills", "Education"].map((label, stage) => ({ label, stage }));

/* About, from sunrise to the next sunrise. */
export default function About() {
  const root = useRef(null);
  const views = [
    { sky: 0, shape: "lake" },
    { sky: 1, shape: "bubble-hello", small: "lake" },
    { sky: 2, placement: "steps" },
    { sky: 7, shape: "stars" },
    { sky: 8, shape: "stars" },
    { sky: 9, shape: "g-cap" },
  ];
  const { now, goTo } = useScenes(root, views);
  const walk = useSteps(highlights.length, now === 2);
  useDots(now === 2 ? { ...views[now], shape: highlights[walk.at].shape } : views[now]);

  return (
    <main ref={root}>
      <Dock items={MENU} now={now} goTo={goTo} />

      <section data-stage={0} aria-label="Introduction" className="chapter on">
        <div className="pane">
          <div className="copy wide">
            <Rise as="h1" className="t-hero">About me</Rise>
            <Fade i={2} as="p" className="t-lead mt-6 max-w-[34rem]">{profile.shortBio}</Fade>
            <Fade i={4} className="actions">
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn">Open my résumé</a>
              <a href={`mailto:${profile.email}`} className="btn line">Email me</a>
            </Fade>
          </div>
        </div>
      </section>

      <section data-stage={1} aria-label="My story" className="chapter">
        <div className="pane">
          <div className="copy">
            <Rise className="t-chapter">My story</Rise>
            <Fade i={2} className="t-body mt-6 space-y-4" data-low>
              {profile.about.map((x) => <p key={x.slice(0, 24)}>{x}</p>)}
            </Fade>
          </div>
        </div>
      </section>

      <section data-stage={2} aria-label="Highlights" className="chapter">
        <Steps title="Highlights" items={highlights} steps={walk} numbered={false} />
      </section>

      <section data-stage={3} aria-label="Experience" className="chapter">
        <Moons items={experience} full />
      </section>

      <section data-stage={4} aria-label="Skills" className="chapter">
        <div className="stack">
          <Rise className="t-chapter">Skills</Rise>
          <dl className="skills">
            {skills.map((g, i) => (
              <Fade key={g.title} i={i + 1}>
                <dt className="t-title">{g.title}</dt>
                <dd className="t-body">{g.items.map((x) => x.replaceAll(" · ", ", ")).join(", ")}</dd>
              </Fade>
            ))}
          </dl>
        </div>
      </section>

      <section data-stage={5} aria-label="Education" className="chapter">
        <div className="pane">
          <div className="copy">
            <Rise className="t-chapter">Education</Rise>
            <Fade i={2} as="p" className="t-lead mt-5">B.Tech in Computer Science Engineering (Cyber Security)</Fade>
            <Fade i={3} as="dl" className="facts all">
              <div><dt>College</dt><dd>GIET College of Engineering, Rajahmundry</dd></div>
              <div><dt>Years</dt><dd>2021 to 2025</dd></div>
            </Fade>
            <Fade i={4} className="actions">
              <Link href="/work" className="btn">See my work</Link>
              <Link href="/contact" className="btn line">Contact me</Link>
            </Fade>
          </div>
        </div>
      </section>
    </main>
  );
}
