import { privateMedia } from "./private-media";

export type ResearchImage = {
  kind: "image";
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  fullSize?: boolean;
};

export type ResearchVideo = {
  kind: "video";
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
  caption: string;
};

export type ResearchMedia = ResearchImage | ResearchVideo;

export type MediaSlot =
  | "autonomoCover"
  | "autonomoPlatform"
  | "autonomoSimulation"
  | "autonomoFeatured"
  | "autonomoAdas"
  | "autonomoParkingSimulation"
  | "autonomoTerminals"
  | "autonomoSigns"
  | "autonomoHardware"
  | "autonomoSoftware"
  | "autonomoAwards"
  | "autonomoTeam"
  | "autonomoPerception"
  | "autonomoEvents";

// Publication-cleared media only. Record provenance and clearance in
// research-media-provenance.md.
const publishedMedia: Partial<Record<MediaSlot, readonly ResearchMedia[]>> = {
  autonomoAwards: [
    { kind: "image", src: "/projects/autonomo-mini/certificate-fourth-place.webp", width: 1040, height: 672, fullSize: true, alt: "Recognition from IPN and CITEDI awarding Miguel Ángel López Montiel, member of the AutoNOMOS team, fourth place.", caption: "Fourth place, April 2, 2017. Recognition issued by IPN-CITEDI." },
  ],
  autonomoSimulation: [
    { kind: "image", src: "/projects/autonomo-mini/sim-model.webp", width: 536, height: 333, fullSize: true, alt: "Simplified Gazebo vehicle with four wheels, a range sensor, and a camera mount.", caption: "Vehicle model in Gazebo with LiDAR and camera mounts, 2017." },
    { kind: "image", src: "/projects/autonomo-mini/sim-lidar.webp", width: 912, height: 541, fullSize: true, alt: "Simulated vehicle among obstacles with its laser scan drawn as blue rays.", caption: "Simulated 360-degree LiDAR against obstacles, 2017." },
    { kind: "image", src: "/projects/autonomo-mini/sim-map.webp", width: 699, height: 406, fullSize: true, alt: "Occupancy map of a looped track with the vehicle model on it.", caption: "Hector SLAM map built under manual teleoperation in simulation, 2017." },
    { kind: "image", src: "/projects/autonomo-mini/sim-rviz.webp", width: 835, height: 801, fullSize: true, alt: "RViz view with red laser returns along the track and a camera image inset.", caption: "Simulated LiDAR and camera streams in RViz on a FormulaPi track world, 2017." },
  ],
};

export function mediaFor(slot: MediaSlot): readonly ResearchMedia[] {
  return [...(privateMedia[slot] ?? []), ...(publishedMedia[slot] ?? [])];
}
