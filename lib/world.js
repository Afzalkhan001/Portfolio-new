/* Shared state between the page (React) and the scene (WebGL).
   Plain object on purpose: the scene reads it every frame. */
export const world = {
  // where in the day we are. Pages drive it by scroll.
  stage: 0,
  goal: 0,
  driven: false, // true while a page's scroll is in control

  // what the dots are
  shape: "lake",
  placement: "story", // "story" | "hero" | "steps" | "list" | "finale"

  // the camera
  tilt: 0, // 0 the city is in view, 1 only sky
  pan: 0, // units along the city
  lift: 0, // 1 clears a high sun out of the way of the words

  // chapter controls
  approved: false,
  lang: "en",
  posts: true,
  spread: 0.35,
  attack: 0, // bump to launch one
  review: 0, // bump to run the cut review again

  // the scene's reports back to the page
  sun: { x: 0, y: 0, r: 0, visible: false },
  sunRing: { x: 0, y: 0, r: 0 },
  on: {}, // named callbacks

  ready: false,
  calm: false, // prefers-reduced-motion
};

export const emit = (name, value) => world.on[name]?.(value);
