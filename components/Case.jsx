"use client";

import { useRef } from "react";
import Link from "next/link";
import Dock from "@/components/story/Dock";
import { Fade, Rise } from "@/components/story/bits";
import Steps, { useSteps } from "@/components/story/Steps";
import useScenes, { useDots } from "@/components/story/useScenes";
import { PROJECT_SHAPE, PROJECT_STAGE, stageIndex } from "@/lib/day";
import { STEPS } from "@/lib/steps";

const MENU = ["Intro", "Overview", "How it works", "Details", "Next project"].map((label, stage) => ({ label, stage }));
const HOW = 2;
const skyOf = (slug) => stageIndex(PROJECT_STAGE[slug]);
const shapeOf = (slug) => PROJECT_SHAPE[slug] || `icon-${slug}`;

export function List({ items }) {
  return (
    <ul className="dots t-body">
      {items.map((x) => <li key={x}>{x}</li>)}
    </ul>
  );
}

/* One project, told in five screens, laid out like the home page:
   words on the left, the dots' picture on the right. */
export default function Case({ p, next }) {
  const root = useRef(null);
  const { steps, loop } = STEPS[p.slug];
  const sky = skyOf(p.slug);

  const views = [
    { sky, shape: shapeOf(p.slug), placement: "hero" },
    { sky, shape: `num-${p.big[0]}`, small: "lake", pan: 1 },
    { sky, placement: "steps", pan: 1.9 },
    { sky, shape: "flock", small: "lake", lift: 1 },
    { sky: skyOf(next.slug), shape: shapeOf(next.slug), placement: "hero" },
  ];
  const { now, goTo } = useScenes(root, views);
  const walk = useSteps(steps.length, now === HOW);
  useDots(now === HOW ? { ...views[now], shape: steps[walk.at].shape } : views[now]);

  const facts = [
    p.result && ["Result", p.result],
    ["My role", p.did],
    ["Made for", `${p.context.replace("Freelance client", "A freelance client").replace("Personal · Open source", "Myself, open source").replace("Personal", "Myself")}, ${p.year}`],
  ].filter(Boolean);

  return (
    <main ref={root}>
      <Dock items={MENU} now={now} goTo={goTo} />

      <section data-stage={0} aria-label="Introduction" className="chapter on hero">
        <div className="pane">
          <div className="copy">
            <Fade><Link href="/work" className="link">All work</Link></Fade>
            <Rise as="h1" className="t-chapter mt-5">{p.name}</Rise>
            <Fade i={1} as="p" className="t-lead mt-4">{p.tagline}</Fade>
            <Fade i={2} as="dl" className="facts all">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </Fade>
            <Fade i={3} className="actions">
              {p.links.map((l, i) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={`btn ${i ? "line" : ""}`}>{l.label}</a>
              ))}
              {!p.links.length && <button type="button" className="btn" onClick={() => goTo(HOW)}>See how it works</button>}
            </Fade>
          </div>
        </div>
      </section>

      <section data-stage={1} aria-label="Overview" className="chapter">
        <div className="pane">
          <div className="copy">
            <Rise className="t-chapter">Overview</Rise>
            <Fade i={1} as="p" className="big">
              <b>{p.big[0]}</b>
              {p.big[1]}
            </Fade>
            <Fade i={2} className="t-body mt-6 space-y-4" data-low>
              {p.overview.map((x) => <p key={x.slice(0, 32)}>{x}</p>)}
            </Fade>
          </div>
          <Fade i={4} className="demo beside"><p>{p.big[1]}</p></Fade>
        </div>
      </section>

      <section data-stage={HOW} aria-label="How it works" className="chapter">
        <Steps title="How it works" items={steps} steps={walk} note={loop} />
      </section>

      <section data-stage={3} aria-label="Details" className="chapter">
        <div className="stack cols">
          <Fade data-low>
            <h2 className="t-title">What it does</h2>
            <List items={p.features} />
          </Fade>
          <Fade i={2} data-low>
            <h2 className="t-title">{p.impact ? "Results" : "Under the hood"}</h2>
            <List items={p.impact || p.depth} />
          </Fade>
          <Fade i={4} data-low>
            <h2 className="t-title">Built with</h2>
            <List items={p.stack} />
            {p.confidential && <p className="t-small mt-7">This is a public summary. Private details are left out.</p>}
          </Fade>
        </div>
      </section>

      <section data-stage={4} aria-label="Next project" className="chapter hero">
        <div className="pane">
          <div className="copy">
            <Fade as="p" className="t-lead">Next project</Fade>
            <Rise className="t-chapter mt-3">{next.name}</Rise>
            <Fade i={1} as="p" className="t-lead mt-4">{next.tagline}</Fade>
            <Fade i={3} className="actions">
              <Link href={`/work/${next.slug}`} className="btn" aria-label={`View project: ${next.name}`}>View project</Link>
              <Link href="/work" className="btn line">All work</Link>
            </Fade>
          </div>
        </div>
      </section>
    </main>
  );
}
