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
  | "autonomoEvents"
  | "doctoralCover"
  | "doctoralExperiments"
  | "doctoralPlots"
  | "doctoralDetections"
  | "doctoralOutreach";

// Publication-cleared media only. Record provenance and clearance in
// research-media-provenance.md.
const access = "Lopez-Montiel et al., IEEE Access 9, 2021, CC BY 4.0";
const folder = "/projects/traffic-sign-research";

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
  doctoralExperiments: [
    { kind: "image", src: `${folder}/predoctoral-presentation.webp`, width: 1156, height: 868, fullSize: true,
      alt: "Six people standing in a presentation room, with another on a projected video call.",
      caption: "Academic presentation, predoctoral period." },
  ],
  doctoralOutreach: [
    { kind: "image", src: `${folder}/expo-poster.webp`, width: 720, height: 1280, fullSize: true,
      alt: "Miguel López standing beside a research poster on traffic-sign detection.",
      caption: "Poster on traffic-sign detection, EXPO Proyectos de Ingeniería 2023-1." },
    { kind: "image", src: `${folder}/outreach-talk.webp`, width: 1600, height: 900, fullSize: true,
      alt: "Miguel López presenting a slide to an audience.",
      caption: "Academic outreach talk." },
  ],
  doctoralPlots: [
    { kind: "image", src: `${folder}/loss-s1.webp`, width: 800, height: 400, fullSize: true,
      alt: "Training loss over 100 epochs for the MobileNet detector. Total loss ends at 0.3512.",
      caption: `MobileNet v1 training loss. Figure 11(a), cropped to one panel. ${access}.` },
    { kind: "image", src: `${folder}/loss-s2.webp`, width: 800, height: 400, fullSize: true,
      alt: "Training loss over 100 epochs for the ResNet50 detector. Total loss ends at 0.1607.",
      caption: `ResNet50 v1 training loss. Figure 11(b), cropped to one panel. ${access}.` },
    { kind: "image", src: `${folder}/pr-s1.webp`, width: 800, height: 400, fullSize: true,
      alt: "Precision and recall curves for MobileNet on GPU. Mean average precision 88.31 percent.",
      caption: `MobileNet v1 precision–recall. Figure 14(a), cropped to one panel. ${access}.` },
    { kind: "image", src: `${folder}/pr-s2.webp`, width: 800, height: 400, fullSize: true,
      alt: "Precision and recall curves for ResNet50 on GPU. Mean average precision 87.30 percent.",
      caption: `ResNet50 v1 precision–recall. Figure 14(b), cropped to one panel. ${access}.` },
  ],
};

export function mediaFor(slot: MediaSlot): readonly ResearchMedia[] {
  return [...(privateMedia[slot] ?? []), ...(publishedMedia[slot] ?? [])];
}
