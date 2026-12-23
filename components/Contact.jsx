"use client";

import { useRef } from "react";
import Finale from "@/components/story/Finale";
import Steps, { useSteps } from "@/components/story/Steps";
import useScenes, { useDots } from "@/components/story/useScenes";
import { services } from "@/lib/data";
import { SERVICE_SHAPES } from "@/lib/steps";

const items = services.map((text, i) => ({ text, shape: SERVICE_SHAPES[i] }));

export default function Contact() {
  const root = useRef(null);
  const views = [
    { sky: 9, shape: "sun", placement: "finale" },
    { sky: 8, placement: "steps" },
  ];
  const { now } = useScenes(root, views);
  const walk = useSteps(items.length, now === 1);
  useDots(now === 1 ? { ...views[now], shape: items[walk.at].shape } : views[now]);

  return (
    <main ref={root}>
      <section data-stage={0} aria-label="Contact" className="chapter on"><Finale as="h1" /></section>
      <section data-stage={1} aria-label="What I can build for you" className="chapter">
        <Steps title="What I can build for you" items={items} steps={walk} numbered={false} />
      </section>
    </main>
  );
}
