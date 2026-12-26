const originalAsset = (name) => `/assets/portfolio-original/${name}.webp`;

const cover = (project) => ({
  cover: originalAsset(`${project}-cover`),
  thumbnail: originalAsset(`${project}-thumb`),
});

const board = (page, alt) => {
  const name = `board-${String(page).padStart(2, "0")}`;
  return {
    src: originalAsset(name),
    srcSet: `${originalAsset(`${name}-1920`)} 1920w, ${originalAsset(name)} 3840w`,
    width: 3840,
    height: page < 11 ? 2718 : 2704,
    alt,
  };
};

export const featuredProjects = [
  {
    slug: "lasermorph",
    title: "LaserMorph",
    eyebrow: "Programmable materials · Team research",
    summary: "From flat sheets to three-dimensional forms",
    ...cover("lasermorph"),
    year: "2026",
    role: "Application design, experimental validation, user research, and service design",
    overview: "LaserMorph uses laser patterning to encode latent three-dimensional forms in compressed cellulose sponge. Water activates the material and releases the programmed volume.",
    challenge: "Desktop laser cutters are well suited to cutting and engraving flat sheets. Forming a continuous, reversible volume directly from a flat sheet is harder.",
    insight: "Engraving the sheet to different depths controls how much each area expands. A design tool and educational platform support designers as they plan and test their own forms.",
    images: [
      board(1, "LaserMorph background, material study, mechanism, and fabrication workflow"),
      board(2, "LaserMorph design space, design tool, and educational platform"),
      board(3, "LaserMorph application experiments across prototyping, logistics, objects, and interfaces"),
      board(4, "LaserMorph user study, service design, limitations, and reflection"),
    ],
    video: "AjbHIgBfY7k",
  },
  {
    slug: "borrowed-growth",
    title: "Borrowed Growth",
    eyebrow: "Interactive installation · Individual project",
    summary: "The ecological costs behind effortless AI interaction",
    ...cover("borrowed-growth"),
    year: "2026",
    role: "Research, installation design, prototyping, programming, and testing",
    overview: "Borrowed Growth places digital growth alongside the decline of living plants to make the ecological costs of AI infrastructure more tangible.",
    challenge: "A prompt appears to produce an instant result. Most of the infrastructure and resource use behind that interaction stays out of view.",
    insight: "The installation puts living plants next to their digital counterparts. Gesture tracking and soil moisture sensing connect visitors’ actions to changes in the installation.",
    images: [
      board(5, "Borrowed Growth background, infrastructure mapping, and desktop research"),
      board(6, "Borrowed Growth user research and installation concept"),
      board(7, "Borrowed Growth installation setup, code, testing, and outcome"),
    ],
    video: "W_np3eVrg3Q",
  },
  {
    slug: "onda",
    title: "Onda",
    eyebrow: "Affective interaction · Individual project",
    summary: "Tactile support for families waiting in critical care",
    ...cover("onda"),
    year: "2025–2026",
    role: "Research, interaction design, interface design, and physical prototyping",
    overview: "Onda combines a tactile object and digital interface to explore emotional support for families waiting for a critically ill loved one.",
    challenge: "Waiting in a critical-care environment can involve prolonged uncertainty and a loss of control. Another screen can add effort for people already under stress.",
    insight: "Tactile feedback and ambient interactions give people a way to engage through touch during the wait.",
    images: [
      board(8, "Onda critical-care waiting context, research, and user journey"),
      board(9, "Onda interviews, design development, model making, and interaction flow"),
      board(10, "Onda physical prototype and companion interface in use"),
    ],
  },
  {
    slug: "the-7th-pier",
    title: "The 7th Pier",
    eyebrow: "Narrative game · Team project",
    summary: "Signals from a forgotten harbor",
    ...cover("the-7th-pier"),
    role: "Game UI, radio interaction design, Blender modeling, and Unity prototyping",
    overview: "In a playable narrative prototype set in an abandoned harbor, a radio and scattered clues lead players toward a seventh pier rumored to appear in the fog.",
    challenge: "The team wanted players to reconstruct the story through details they encountered in the environment.",
    insight: "The radio’s frequency tuning and signal locking work with environmental changes and an investigation log to pace the discovery of clues.",
    images: [
      board(11, "The 7th Pier story introduction and individual contributions"),
      board(12, "The 7th Pier background research, concept, and design direction"),
      board(13, "The 7th Pier game flow, documentation, and prop design"),
      board(14, "The 7th Pier interface and scene design"),
      board(15, "The 7th Pier development process and interaction prototyping"),
      board(16, "The 7th Pier final prototype, playtesting, and reflection"),
    ],
    video: "U0OqXXNEQjI",
  },
];

export const earlierProjects = [
  {
    slug: "lumaskin",
    title: "LumaSkin",
    eyebrow: "Digital health · Product & UX",
    summary: "A guided, multi-channel skin monitoring experience for consistent at-home follow-up.",
    cover: "/assets/lumaskin-hero.jpg",
    year: "2026",
    role: "Research, product concept, user flow, UI and interactive prototype",
    theme: "aqua",
    overview:
      "LumaSkin combines a smartphone attachment with a companion app to capture comparable skin images across visible and optical channels. The experience helps people follow changes over time and prepare clearer evidence for a clinical conversation.",
    challenge:
      "Ordinary smartphone photos vary in lighting, framing and scale. Professional multi-spectral equipment is costly and difficult to use for frequent home follow-up.",
    insight:
      "The design prioritizes controlled capture before analysis. A guided workflow supports attachment setup, multi-channel capture, quality checks and a longitudinal report.",
    detail:
      "The project responds to three connected gaps: the long-term burden of acne scarring, the cost and limited accessibility of clinical multi-spectral equipment, and the inconsistency of ordinary smartphone photographs. LumaSkin combines a compact optical attachment with a guided app workflow so people can capture the same region under comparable conditions, review change across multiple optical indicators, and prepare a clearer trend report for consultation.",
    images: [
      { src: "/assets/lumaskin-01.png", width: 2481, height: 3508, alt: "LumaSkin multi-channel optical skin monitoring project board" },
      { src: "/assets/lumaskin-02.png", width: 2481, height: 3508, alt: "LumaSkin controlled imaging approach and app interface project board" },
    ],
    external: { label: "Open prototype", href: "https://lumaskin-puce.vercel.app/" },
  },
  {
    slug: "active-footrest",
    title: "Active Footrest",
    eyebrow: "Mobility experience · Product interaction",
    summary: "An interactive footrest system that supports movement and in-flight entertainment in long-haul economy class.",
    cover: "/assets/active-footrest-cover.jpg",
    year: "2026",
    role: "User research, product structure, interaction system, rendering and interface concept",
    theme: "blue",
    overview:
      "Active Footrest transforms a passive support component into an interactive surface for lower-limb movement during long-haul flights.",
    challenge:
      "Economy passengers remain seated for long periods with limited room for posture changes and lower-limb movement.",
    insight:
      "Pressure sensing connects simple foot and ankle movements with an in-flight entertainment experience while retaining passive support.",
    detail:
      "The concept combines a supportive footrest, pressure-sensing interaction zones and in-flight entertainment to encourage subtle lower-limb movement without requiring passengers to leave their seats.",
    images: [
      { src: "/assets/active-footrest-01.png", width: 2481, height: 3509, alt: "Active Footrest research and medical evidence project board" },
      { src: "/assets/active-footrest-02.png", width: 2481, height: 3509, alt: "Active Footrest stakeholder analysis and design definition project board" },
      { src: "/assets/active-footrest-03.png", width: 2481, height: 3509, alt: "Active Footrest product structure and dimensions project board" },
      { src: "/assets/active-footrest-04.png", width: 2481, height: 3509, alt: "Active Footrest key features and interaction modes project board" },
    ],
  },
  {
    slug: "buffer-zone",
    title: "Buffer Zone",
    eyebrow: "Healthcare experience · Individual project",
    summary: "A psycho-spatial waiting concept for family members of critically ill patients.",
    cover: "/assets/buffer-zone-preview.jpg",
    year: "2025",
    role: "Literature review, interviews, user analysis, concept and interaction workflow",
    theme: "violet",
    overview:
      "Buffer Zone explores the waiting experience of family members who live with uncertainty, information gaps and a prolonged loss of control while a loved one receives critical care.",
    challenge:
      "Clinical waiting areas are often treated as circulation and seating. For secondary patients, they can intensify helplessness, sensory overload and anxiety.",
    insight:
      "Interviews and literature research pointed to three design needs: calming ambient support, clearer information and embodied interaction that restores a small sense of agency.",
    detail:
      "Based on literature review and semi-structured interviews, Buffer Zone reframes relatives in critical-care waiting areas as “secondary patients” affected by uncertainty, sensory overload and loss of agency. The concept brings together calm ambient feedback, more legible updates and simple embodied interactions to support emotional regulation while respecting the sensitivity and privacy of a clinical setting.",
    images: [
      { src: "/assets/buffer-zone-full.png", width: 2481, height: 3509, alt: "Complete Buffer Zone research and interaction design project board" },
    ],
  },
  {
    slug: "lattice-plus",
    title: "Lattice Plus",
    eyebrow: "Rehabilitation · Product interaction",
    summary: "A wearable muscle recovery system combining modular massage and electrical stimulation.",
    cover: "/assets/lattice-preview.jpg",
    year: "2025",
    role: "Research, product structure, interaction concept, rendering and app UI",
    theme: "blue",
    overview:
      "Lattice Plus supports post-operative, older and long-term bedridden users through a modular wearable system designed for safer and more accessible active recovery.",
    challenge:
      "Home rehabilitation often depends on repeated manual assistance, while professional resources are unevenly distributed and difficult to sustain over time.",
    insight:
      "A distributed module layout adapts to different body areas. Magnetic fluid massage and EMS create complementary recovery modes, while the app coordinates setup and sessions.",
    detail:
      "Lattice Plus addresses the fragile transition from hospital rehabilitation to sustained recovery at home. Its distributed wearable modules adapt to different body areas and combine magnetic-fluid massage with electrical muscle stimulation, while a companion interface coordinates setup and treatment sessions. The system is designed to make repeated training easier to access for post-operative, older and long-term bedridden users.",
    images: [
      { src: "/assets/lattice-plus-full.png", width: 2481, height: 3508, alt: "Complete Lattice Plus wearable rehabilitation system project board" },
    ],
  },
];
