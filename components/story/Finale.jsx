"use client";

import { useState } from "react";
import { profile } from "@/lib/data";
import { Fade, Rise } from "./bits";

export function CopyEmail({ className = "link" }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setDone(true);
      setTimeout(() => setDone(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <button type="button" onClick={copy} className={`${className} cursor-pointer`} aria-live="polite">
      {done ? "Copied to your clipboard" : profile.email}
    </button>
  );
}

/* Contact. Used at the end of the home page and on /contact. */
export default function Finale({ as = "h2" }) {
  return (
    <div className="pane">
      <div className="copy wide">
        <Rise as={as} className="t-hero">Let’s build something.</Rise>
        <Fade i={2} as="p" className="t-lead mt-6 max-w-[33rem]">
          I’m open to remote roles and freelance projects: AI agents, chatbots, automation, and image
          and video pipelines. Tell me what you need.
        </Fade>
        <Fade i={4} className="actions items-center">
          <a href={`mailto:${profile.email}?subject=${encodeURIComponent("A project for you")}`} className="btn">Email me</a>
          <CopyEmail />
        </Fade>
        <Fade i={6} className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
          <a className="link" href="https://github.com/Afzalkhan001" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="link" href="https://www.linkedin.com/in/afzal-khan-ab727022a/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="link" href={profile.resume} target="_blank" rel="noopener noreferrer">Résumé</a>
        </Fade>
      </div>
    </div>
  );
}
