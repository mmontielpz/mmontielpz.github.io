import type { ProjectEntry } from "./projects";

export const physicalAiDemo = {
  url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7536676745790394368/",
  embedUrl: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7536676745790394368?compact=1",
  duration: "1:38",
  credits: ["Oliver Atondo", "Miguel López", "Ricardo Santiago"],
} as const;

export const physicalAiContributions = [
  { title: "Arm assembly and embedded control", icon: "arm", detail: "I assembled the robotic arm and experimented with its ESP32 controller during hardware prototyping." },
  { title: "Technical coordination", icon: "coordination", detail: "I planned the project, set technical priorities, and coordinated execution and delivery planning across robotics and computer vision." },
  { title: "Engineering reviews and mentoring", icon: "review", detail: "I led technical reviews and checkpoints, coordinated hardware and software integration, and mentored engineers on the team." },
] as const;

export const physicalAiStatus = [
  { label: "Simulation and tooling", description: "The team developed robotic simulation and motion-planning capabilities in MuJoCo and developed computer vision tooling." },
  { label: "Hardware prototyping", description: "Hardware work included robotic arm assembly and experiments with ESP32-based control." },
  { label: "Demonstration", description: "The video shows the prototype reaching, placing, and releasing objects. Its captions identify object detection on DART, vision-guided manipulation, and inverse kinematics for grasping." },
  { label: "Validation", description: "The demonstration records prototype behavior. Detector identity, NPU execution, and repeatable end-to-end performance remain independently unverified." },
] as const;

export const physicalAiProject = {
  slug: "vision-guided-pick-and-place",
  name: "Vision-Guided Pick and Place System",
  tagline: "An ITJ Labs prototype exploring how computer vision, simulated motion planning, and embedded control can guide a robotic arm.",
  domain: "Industry Engineering Project",
  maturity: "R&D Prototype",
  accent: "#85cddb",
  featured: true,
  industry: {
    organization: "ITJ Labs",
    year: 2026,
    subtitle: "Bridging machine perception and physical action through computer vision, robotic simulation, and embedded control.",
    contributions: physicalAiContributions.map(({ detail }) => detail),
  },
  problem: "A camera can reveal what is in the workspace. A robot still needs to interpret that information, plan a movement, and control the arm and gripper.",
  motivation: "We explored how to connect those steps for a pick-and-place task in a controlled workspace, starting with simulation and developing the hardware in parallel.",
  role: "Project Lead",
  architecture: "The documented setup pairs a Logitech C920 camera with a Variscite DART-MX8M-PLUS for edge vision. Motion planning and inverse kinematics connect perception to ESP32-based control of the project arm and gripper. The team uses MuJoCo to exercise motion plans in simulation.",
  technologies: ["Computer Vision", "MuJoCo", "Motion Planning", "ESP32"],
  decisions: [
    "Start in simulation to exercise motion plans before commanding the physical arm.",
    "Bring up the arm and controller in stages, then check the handoff from vision to motion on hardware.",
    "Use findings from each check to revise the design and repeat the cycle.",
  ],
  resultsAndLimitations: physicalAiStatus.map(({ description }) => description),
} satisfies ProjectEntry;

export const physicalAiTechnologies = [
  { name: "MuJoCo", status: "Simulation", detail: "Physics simulation for exercising robotic motion plans.", icon: "simulation", resource: "https://mujoco.readthedocs.io/en/stable/overview.html" },
  { name: "Logitech C920", status: "Image capture", detail: "Webcam documented for capturing the pick-and-place workspace.", icon: "camera", resource: "https://support.logi.com/hc/en-150/articles/360023307294-C920-Technical-Specifications" },
  { name: "Computer vision", status: "Demonstration", detail: "The video identifies edge object detection. The recorded detector model remains unverified.", icon: "vision" },
  { name: "Motion planning", status: "Simulation", detail: "Planning movements for reaching, picking, and placing in a controlled workspace.", icon: "motion" },
  { name: "ESP32", status: "Hardware exploration", detail: "Microcontroller used in experiments with embedded arm control.", icon: "controller", resource: "https://www.espressif.com/en/products/socs/esp32" },
  { name: "Robotic manipulation", status: "Hardware exploration", detail: "Physical arm assembly and gripper integration scope.", icon: "arm" },
  { name: "DART-MX8M-PLUS", status: "Edge vision", detail: "Variscite module identified for edge detection. NPU execution remains unverified.", icon: "compute", resource: "https://dev.variscite.com/dart-mx8m-plus/" },
] as const;

export const physicalAiDiagrams = {
  perception: {
    title: "Perception to action workflow",
    description: "The intended sequence starts with camera images, interprets objects in the workspace, plans arm motion, and then operates the arm and gripper.",
    caption: "Conceptual workflow for a vision-guided pick-and-place task.",
    stages: [
      { title: "Perception", detail: "Capture the workspace", icon: "camera" },
      { title: "Understanding", detail: "Identify objects", icon: "vision" },
      { title: "Motion planning", detail: "Plan a pick and place", icon: "motion" },
      { title: "Physical action", detail: "Move the arm and gripper", icon: "arm" },
    ],
  },
  architecture: {
    title: "Prototype system architecture",
    description: "The documented workflow shows the Logitech C920, Variscite DART-MX8M-PLUS edge vision module, motion planning, ESP32 control, and the prototype arm. MuJoCo supports simulation and testing.",
    caption: "Schematic hardware illustrations. Dashed links describe the documented workflow. The demonstration does not establish independently validated performance.",
    stages: [
      { title: "Logitech C920", detail: "Workspace images", icon: "camera" },
      { title: "Variscite DART", detail: "DART-MX8M-PLUS", icon: "compute" },
      { title: "Motion planning", detail: "Pick-and-place motion", icon: "motion" },
      { title: "ESP32", detail: "Embedded control", icon: "controller" },
      { title: "Arm and gripper", detail: "Physical action", icon: "arm" },
    ],
    support: { title: "MuJoCo simulation", detail: "Motion planning and testing", icon: "simulation" },
  },
  workflow: {
    title: "Iterative engineering workflow",
    description: "System design leads to simulation, hardware and software integration, and validation. Test findings feed back into system design.",
    caption: "Validation findings feed the next design iteration.",
    stages: [
      { title: "System design", detail: "Define the task and interfaces", icon: "coordination" },
      { title: "Simulation", detail: "Exercise candidate motions", icon: "simulation" },
      { title: "Integration", detail: "Hardware and software", icon: "controller" },
      { title: "Validation", detail: "Test and feed back findings", icon: "review" },
    ],
    cycle: true,
  },
} as const;
