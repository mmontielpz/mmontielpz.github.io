// Owner-provided professional portrait (AI-assisted studio styling; not represented as documentary photography).
// Optimized to 660x660 WebP (with JPEG fallback for JSON-LD/crawlers) and stripped of EXIF/metadata.
// Reusable branding banner is retained separately at /brands/miguel-lopez-banner.webp (not embedded as website hero).
export const portrait = {
  src: "/portraits/miguel-lopez.webp",
  fallbackSrc: "/portraits/miguel-lopez.jpg",
  size: 660,
  alt: "Professional portrait of Miguel López-Montiel wearing glasses, a dark blazer, and a white shirt.",
} as const;
