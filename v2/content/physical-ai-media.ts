export type ProjectImage = {
  src: `/projects/physical-ai/${string}`;
  compactSrc?: ProjectImage["src"];
  width: number;
  height: number;
  alt: string;
  caption: string;
};

// List only publication-approved project media. Record its provenance in the asset manifest.
export const physicalAiMedia: {
  cover?: ProjectImage;
  architectureStill?: ProjectImage;
  hardware: readonly ProjectImage[];
  simulation: readonly ProjectImage[];
  vision: readonly ProjectImage[];
} = {
  cover: {
    src: "/projects/physical-ai/arm-cover.webp",
    compactSrc: "/projects/physical-ai/arm-cover-compact.webp",
    width: 1200,
    height: 800,
    alt: "Prototype arm with exposed wiring next to a wooden receiving tray.",
    caption: "ITJ Labs prototype arm and receiving tray on the test bench."
  },
  hardware: [
    {
      src: "/projects/physical-ai/physical-test.webp",
      compactSrc: "/projects/physical-ai/physical-test-compact.webp",
      width: 604,
      height: 453,
      alt: "The arm gripper holds a small black block above a wooden work surface.",
      caption: "Physical bench test with a block held by the gripper."
    },
    {
      src: "/projects/physical-ai/electronics.webp",
      compactSrc: "/projects/physical-ai/electronics-compact.webp",
      width: 808,
      height: 606,
      alt: "Servo leads, jumper wires, and clips around the clamped base of the prototype arm.",
      caption: "Prototype wiring at the arm base during a bench test."
    },
    {
      src: "/projects/physical-ai/published-edge-compute.webp",
      compactSrc: "/projects/physical-ai/published-edge-compute-compact.webp",
      width: 1280,
      height: 720,
      alt: "The arm gripper is positioned over the wooden bin.",
      caption: "The published demonstration shows the release in slow motion."
    }
  ],
  simulation: [
    {
      src: "/projects/physical-ai/simulation.webp",
      compactSrc: "/projects/physical-ai/simulation-compact.webp",
      width: 1008,
      height: 567,
      alt: "Simulated arm and gripper beside red and green blocks and trays.",
      caption: "The team exercised motion plans in MuJoCo using a virtual arm and objects."
    }
  ],
  vision: [
    {
      src: "/projects/physical-ai/vision-workspace.webp",
      compactSrc: "/projects/physical-ai/vision-workspace-compact.webp",
      width: 1152,
      height: 648,
      alt: "Overhead view of the workspace with lettered outlines around objects and distance markings around a tray.",
      caption: "Overhead workspace experiment with object outlines, letter labels, and distance guides."
    },
    {
      src: "/projects/physical-ai/published-dart-detection.webp",
      compactSrc: "/projects/physical-ai/published-dart-detection-compact.webp",
      width: 1280,
      height: 720,
      alt: "The prototype arm and workbench in a scene labeled Object detection on DART Edge AI.",
      caption: "The video identifies object detection on DART Edge AI. The frame shows the physical workspace."
    }
  ],
  architectureStill: {
    src: "/projects/physical-ai/published-workspace.webp",
    compactSrc: "/projects/physical-ai/published-workspace-compact.webp",
    width: 1280,
    height: 720,
    alt: "A camera stand, control equipment, wiring, and the robotic arm are arranged on the workbench.",
    caption: "The camera stand and control setup share the bench with the arm."
  }
};
