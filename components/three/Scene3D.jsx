"use client";

import dynamic from "next/dynamic";
import { SCENES, HOME_SCENE } from "@/lib/scenes";

/* three.js loads only in the browser, after the page text is readable */
const SystemScene = dynamic(() => import("./SystemScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
});

export function ProjectScene({ slug, className = "" }) {
  const scene = SCENES[slug];
  if (!scene) return null;
  return <SystemScene scene={scene} className={className} />;
}

export function HomeScene({ className = "" }) {
  return <SystemScene scene={HOME_SCENE} interactive fan className={className} />;
}
