import type { MediaSlot, ResearchMedia } from "./research-media";

// Always empty in the repository. The owner-review preview replaces this file
// in a copy outside the repository; uncleared media never belongs here.
export const privateMedia: Partial<Record<MediaSlot, readonly ResearchMedia[]>> = {};
