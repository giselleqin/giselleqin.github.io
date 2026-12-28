export const isMotionPreview = import.meta.env.DEV &&
  new URLSearchParams(window.location.search).get("motion") === "preview";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

export function prefersReducedMotion() {
  return !isMotionPreview && window.matchMedia(reducedMotionQuery).matches;
}
