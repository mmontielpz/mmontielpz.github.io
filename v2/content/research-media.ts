import { privateMedia } from "./private-media";

export type ResearchImage = {
  kind: "image";
  src: string;
  mobileAvifSrc?: string;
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
  | "doctoralMatrices"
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
  autonomoCover: [
    { kind: "image", src: "/projects/autonomo-mini/vehicle.webp", mobileAvifSrc: "/projects/autonomo-mini/vehicle-hero.avif", width: 700, height: 369, fullSize: false, alt: "The autoNOMO Mini, a 1:10-scale car with a depth camera on top.", caption: "The autoNOMO Mini. From the team’s CONATIC 8.0 presentation." },
  ],
  autonomoFeatured: [
    { kind: "video", src: "/projects/autonomo-mini/parking-lidar.mp4", poster: "/projects/autonomo-mini/parking-lidar-poster.jpg", width: 960, height: 540, label: "Scale vehicle performing a parking run between two boxes", caption: "LiDAR-based parking experiment on the physical vehicle. CITEDI-IPN team research; no sound." },
  ],
  autonomoTeam: [
    { kind: "image", src: "/projects/autonomo-mini/team-interview.webp", width: 1600, height: 900, fullSize: true, alt: "Research team members being interviewed in a large institute hall.", caption: "Research team interview, including Miguel López. From the team’s CONATIC 8.0 presentation." },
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
  doctoralDetections: [
    { kind: "image", src: `${folder}/det-mandatory.webp`, width: 494, height: 340,
      alt: "A road with a mandatory-direction sign detected at 96.86 percent.",
      caption: "mandatory: 96.86%" },
    { kind: "image", src: `${folder}/det-warning.webp`, width: 494, height: 340,
      alt: "A highway with a warning sign detected at 98.84 percent.",
      caption: "warning: 98.84%" },
    { kind: "image", src: `${folder}/det-prohibitory.webp`, width: 494, height: 340,
      alt: "A street corner with a stop sign detected as prohibitory at 96.23 percent.",
      caption: "prohibitory: 96.23%" },
  ],
  doctoralMatrices: [
    { kind: "image", src: `${folder}/confusion-gtsrb.webp`, width: 1309, height: 1165, fullSize: true,
      alt: "Normalized confusion matrix for EGENet Medium across the 43 GTSRB classes, concentrated on the diagonal.",
      caption: "GTSRB, EGENet Medium. Doctoral thesis, Figure 4.13. Axes: actual and predicted class." },
    { kind: "image", src: `${folder}/confusion-lisac.webp`, width: 993, height: 887, fullSize: true,
      alt: "Normalized confusion matrix for EGENet Medium across the 15 LISAC classes, mostly diagonal with a few confused classes.",
      caption: "LISAC, EGENet Medium. Doctoral thesis, Figure 4.14. Axes: actual and predicted class." },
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
