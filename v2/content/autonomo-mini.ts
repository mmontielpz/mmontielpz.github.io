export const autonomoMini = {
  slug: "autonomo-mini",
  name: "autoNOMO Mini",
  subtitle: "Autonomous driving research on a 1:10-scale platform: robotics simulation, team driver-assistance experiments, and graduate perception research.",
  meta: "Institutional R&D · CITEDI-IPN · 2017–2020",
  tagline: "Institutional research on a 1:10-scale autonomous vehicle: ROS and Gazebo simulation, team driver-assistance experiments, and computer vision for lanes and traffic signs.",
  technologies: ["ROS", "Gazebo", "C++", "Python", "OpenCV", "LiDAR"],
  platformReference: "https://github.com/AutoModelCar/AutoModelCarWiki/wiki",
} as const;

export const autonomoTimeline = [
  { date: "2017", title: "Robotics simulation and first competition", detail: "Built the ROS/Gazebo simulation environment during a January–May internship. The team took part in a national scale-vehicle competition in April.", scope: "Individual contribution · Team competition" },
  { date: "2018–2019", title: "Driver-assistance experiments", detail: "Parallel parking, route planning, and traffic-sign perception, shown in team presentations and demonstrations.", scope: "Team research" },
  { date: "2019", title: "Traffic-sign perception", detail: "A shared Best Paper Award and Master’s research on traffic-sign detection with machine learning.", scope: "Coauthored paper · Master’s research" },
  { date: "2020", title: "Lane detection from recorded video", detail: "A coauthored study on sliding-window lane detection and steering-angle estimation.", scope: "Coauthored research" },
] as const;

export const autonomoHighlights = [
  { value: "4th place", title: "National competition", detail: "Scale autonomous vehicles, Mexico, 2017. Team result." },
  { value: "Best Paper", title: "CI2T 2019", detail: "Traffic-sign preprocessing. Shared with coauthors." },
  { value: "2017–2020", title: "Institutional R&D", detail: "Robotics and computer vision at CITEDI-IPN." },
] as const;

export const autonomoContributions = [
  { title: "Robotics simulation", scope: "Individual · 2017", detail: "A modular Xacro vehicle in Gazebo with simulated LiDAR and camera, plus track and maze worlds." },
  { title: "Software integration", scope: "Individual · 2017", detail: "A C++ node that converts the vehicle’s speed and steering commands for the simulator, reusing existing teleoperation." },
  { title: "Computer vision", scope: "Coauthored · 2019–2020", detail: "Traffic-sign preprocessing, and lane detection on recorded video." },
  { title: "Applied research", scope: "Team and individual", detail: "Team driver-assistance experiments, followed by Master’s research on traffic-sign detection." },
] as const;

export const autonomoFlows = [
  { title: "Vehicle platform", note: "Reference design", steps: ["LiDAR · cameras · IMU", "ODROID-XU4 · Arduino Nano", "Motor · steering · lights"] },
  { title: "Command simulation", note: "Simulation development · 2017", steps: ["ROS teleoperation (reused)", "C++ command interface", "Gazebo vehicle"] },
  { title: "Mapping simulation", note: "Simulation development · 2017", steps: ["Simulated LiDAR", "Hector SLAM", "RViz"] },
] as const;

export const autonomoHardware = {
  support: "The reference design also includes a fused battery supply, a USB hub with serial links, and Wi-Fi. This is not a wiring record of the CITEDI-IPN vehicle.",
  components: [
    { name: "ODROID-XU4", basis: "Reference platform", detail: "Single-board computer with a Samsung Exynos 5422: four Cortex-A15 and four Cortex-A7 cores, Mali-T628 graphics, and 2 GB of memory. The platform runs ROS on it under Linux." },
    { name: "Arduino Nano", basis: "Reference platform", detail: "Low-level board for steering PWM, lights, battery monitoring, and the inertial sensor over I2C." },
    { name: "RPLIDAR 360°", basis: "Used on the team vehicle", detail: "Rotating laser scanner for range sensing. Also modeled in the simulation." },
    { name: "MPU6050", basis: "Reference platform", detail: "Six-axis accelerometer and gyroscope." },
    { name: "Cameras", basis: "Used on the team vehicle", detail: "A forward camera supplied the lane-study video. The reference design lists a wide-angle camera and an Intel SR300 depth camera." },
    { name: "Drive and steering", basis: "Used on the team vehicle", detail: "Motor speed and servo steering were commanded through ROS. The reference design specifies a Faulhaber brushless motor and an XciteRC servo." },
  ],
} as const;

export const autonomoRosGraph = {
  title: "ROS nodes and topics in the simulation",
  rows: [
    { from: "test_model_car5_node", topic: "/manual_control/speed, /manual_control/steering", to: "interface_gazebo_node", owner: "Reused teleoperation" },
    { from: "interface_gazebo_node", topic: "/mybot/cmd_vel, wheel effort controller commands", to: "gazebo", owner: "Individual contribution" },
    { from: "gazebo (LiDAR plugin)", topic: "/mybot/laser/scan", to: "Hector SLAM, RViz", owner: "Individual contribution" },
    { from: "gazebo (camera plugin)", topic: "/mybot/camera/image_raw", to: "RViz", owner: "Individual contribution" },
  ],
} as const;

export const autonomoWorkspace = [
  { name: "mybot_description", detail: "Xacro vehicle, materials, macros, LiDAR and camera models." },
  { name: "mybot_gazebo", detail: "Worlds and launch files, including FormulaPi and maze tracks." },
  { name: "mybot_control", detail: "Controller configuration and launch." },
  { name: "interface_gazebo", detail: "C++ conversion from vehicle commands to the simulator." },
  { name: "test_model_car5", detail: "Keyboard teleoperation written for the physical vehicle and reused here." },
] as const;

export const autonomoTechnologies = [
  { name: "ROS Indigo", icon: "coordination" },
  { name: "Gazebo 7", icon: "simulation" },
  { name: "Ubuntu 14.04", icon: "compute" },
  { name: "C++", icon: "compute", brand: "/brands/cplusplus.svg" },
  { name: "Python", icon: "vision", brand: "/brands/python.svg" },
  { name: "OpenCV", icon: "vision" },
  { name: "Arduino Nano", icon: "controller" },
  { name: "ODROID-XU4", icon: "compute" },
  { name: "PID · fuzzy control", icon: "arm" },
] as const;

export const autonomoAwards = [
  { date: "April 2, 2017", dateTime: "2017-04-02", type: "Competition", title: "Fourth place, national scale autonomous vehicle competition", detail: "Competencia de Vehículos Autónomos a Escala en México, Mexico City. Team result for the CITEDI-IPN AutoNOMOS team, with Miguel López as a team member." },
  { date: "September 27–28, 2018", dateTime: "2018-09-27", type: "Demonstration", title: "AutoNomo demonstration, CONATIC 8.0", detail: "Recognition for giving the vehicle demonstration at the 8th national ICT congress in Tijuana." },
  { date: "April 3–5, 2019", dateTime: "2019-04-03", type: "Award", title: "Best Paper Award, CI2T", detail: "Shared with coauthors Yoshio Rubio, Moisés Sánchez, and Ulises Orozco-Rosas for traffic-sign image preprocessing." },
] as const;

export const autonomoRecords = [
  { date: "April 26–28, 2017", dateTime: "2017-04-26", type: "Talk", title: "Motion simulation for AutoNOMOS Mini with Gazebo", detail: "Presented at Congreso Vértice 2017, Ensenada." },
  { date: "May 10, 2017", dateTime: "2017-05-10", type: "Talk", title: "Gazebo simulation for AutoNOMOS Mini", detail: "Presented at CETYS Universidad." },
  { date: "May 10, 2017", dateTime: "2017-05-10", type: "Talk", title: "Parking algorithm for the AutoNOMOS Mini vehicle", detail: "Presented at CETYS Universidad with Luis Enrique Ballinas Bermúdez." },
  { date: "November 7, 2017", dateTime: "2017-11-07", type: "Demonstration", title: "AutoNOMO demonstration, Expo Tracks", detail: "Exhibitor at CITEDI-IPN." },
  { date: "May 22, 2018", dateTime: "2018-05-22", type: "Exhibition", title: "Experimental autoNOMO vehicle, Expo Tracks", detail: "Exhibitor at CITEDI-IPN." },
  { date: "September 27–28, 2018", dateTime: "2018-09-27", type: "Poster", title: "Traffic-sign image preprocessing, CONATIC 8.0", detail: "Poster coauthored with Yoshio Rubio, Moisés Sánchez, and Ulises Orozco-Rosas." },
  { date: "November 6, 2018", dateTime: "2018-11-06", type: "Exhibition", title: "Driver-assistance systems, Expo Tracks", detail: "Exhibitor on team research at CITEDI-IPN." },
  { date: "November 14, 2018", dateTime: "2018-11-14", type: "Talk", title: "Driver-assistance systems for autonomous vehicles", detail: "Videoconference presented at Instituto Tecnológico Superior de Guanajuato." },
] as const;

export const autonomoPublications = [
  { date: "April 2019", dateTime: "2019-04", type: "Journal special issue", title: "Algoritmo de preprocesamiento de imágenes para señales de tránsito", detail: "M. López-Montiel, Y. Rubio, M. Sánchez, U. Orozco-Rosas. Revista Aristas: Investigación Básica y Aplicada 7(14), 101–106, ISSN 2007-9478. CI2T 2019." },
  { date: "August 2019", dateTime: "2019-08", type: "Conference paper", title: "Evaluation of algorithms for traffic sign detection", detail: "M. Lopez-Montiel, Y. Rubio, M. Sánchez, U. Orozco-Rosas. Proc. SPIE 11136, Optics and Photonics for Information Processing XIII. DOI 10.1117/12.2529709.", href: "https://doi.org/10.1117/12.2529709" },
  { date: "April 2020", dateTime: "2020-04", type: "Conference paper", title: "Detección de carril utilizando barrido de ventanas en imágenes", detail: "E. Alemán, M. López-Montiel, Y. Rubio, A. Esquivel Martínez. Accepted for oral presentation, CI2T 2020, Tijuana." },
] as const;
