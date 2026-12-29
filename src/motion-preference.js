const motionPreviewRequested = new URLSearchParams(window.location.search).get("motion") === "preview";

export const isMotionPreview = import.meta.env.DEV && motionPreviewRequested;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

export function prefersReducedMotion({ allowProductionPreview = false } = {}) {
  const preview = isMotionPreview || (allowProductionPreview && motionPreviewRequested);
  return !preview && window.matchMedia(reducedMotionQuery).matches;
}
