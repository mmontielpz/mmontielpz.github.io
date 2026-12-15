import { Box, Camera, ClipboardCheck, Route, ScanLine, Waypoints } from "lucide-react";

export type EngineeringIconName = "camera" | "compute" | "motion" | "controller" | "arm" | "simulation" | "vision" | "coordination" | "review";

const outlineIcons = {
  camera: Camera,
  motion: Route,
  simulation: Box,
  vision: ScanLine,
  coordination: Waypoints,
  review: ClipboardCheck,
} as const;

export default function EngineeringIcon({ name, size = 28 }: { name: EngineeringIconName; size?: number }) {
  if (name !== "compute" && name !== "controller" && name !== "arm") {
    const Icon = outlineIcons[name];
    return <Icon size={size} strokeWidth={1.5} aria-hidden="true" />;
  }

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "compute" && (
        <>
          <rect x="3" y="6" width="26" height="20" rx="2" />
          <rect x="10" y="10" width="12" height="12" rx="1.5" />
          <path d="M6 10v12m20-12v12M13 13h6v6h-6z" />
        </>
      )}
      {name === "controller" && (
        <>
          <rect x="8" y="2.5" width="16" height="27" rx="2" />
          <path d="M5 7v17M27 7v17M12 7h8v8h-8zm1 17h6v5h-6zm1-5h4M14 5h4" />
        </>
      )}
      {name === "arm" && (
        <>
          <path d="M4 28h24M8 28v-4h12v4m-10-4 4-12m4 12 2-12M15 9l11 3-1 5m-8-4 6 2M22 17l-1 3 2 2m2-5 3 1-1 4" />
          <circle cx="17" cy="9" r="3" />
        </>
      )}
    </svg>
  );
}
