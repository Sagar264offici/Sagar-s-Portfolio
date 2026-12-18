export type SkillTier = "built" | "foundation" | "exploring";

export interface Skill {
  name: string;
  tier: SkillTier;
  note: string;
  projects: string[];
  confidence?: number; // self-assessed, from 0 to 1
}

export interface SkillCategory {
  id: SkillTier;
  label: string;
  headline: string;
  blurb: string;
  color: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "built",
    label: "BUILT WITH",
    headline: "What I've shipped with",
    blurb: "Technologies I've actually used in real, deployed projects.",
    color: "#22d3ee",
    skills: [
      {
        name: "TypeScript",
        tier: "built",
        note: "Used in most of my recent projects. I like the type safety — it catches a lot of bugs early.",
        projects: ["SPDC Quiz Battle", "Daitya Legion", "Rishikesh Greens Cafe"],
        confidence: 0.85,
      },
      {
        name: "React",
        tier: "built",
        note: "Used in most of my web projects. Comfortable building components, handling state and managing interactions.",
        projects: ["SPDC Quiz Battle", "Daitya Legion", "Cricket Field Simulation"],
        confidence: 0.85,
      },
      {
        name: "Upstash Redis",
        tier: "built",
        note: "Used it for the quiz platform's real-time state. Serverless and works well with Vercel.",
        projects: ["SPDC Quiz Battle"],
        confidence: 0.7,
      },
      {
        name: "Linux",
        tier: "built",
        note: "My daily OS. Use it for development, tooling and general computing.",
        projects: [],
        confidence: 0.72,
      },
      {
        name: "Git",
        tier: "built",
        note: "Version control for every project. Use branches, commits and history regularly.",
        projects: ["All projects"],
        confidence: 0.8,
      },
      {
        name: "GitHub",
        tier: "built",
        note: "Where all my public projects live. Also use it for issues and collaboration.",
        projects: ["All projects"],
        confidence: 0.8,
      },
      {
        name: "Technical Documentation",
        tier: "built",
        note: "I try to document projects so other people can actually use them.",
        projects: [],
        confidence: 0.68,
      },
      { name: "Unity", tier: "built", note: "Built and released Chimera Hunt for browsers, Android, Windows and macOS.", projects: ["Chimera Hunt"] },
      { name: "Three.js", tier: "built", note: "Built interactive 3D scenes and cameras for the cricket simulation and this portfolio.", projects: ["Cricket Field Simulation", "Sagar Pathak Portfolio"] },
      { name: "Android", tier: "built", note: "Built the Android music experience for NightLight.", projects: ["NightLight"] },
      { name: "Java", tier: "built", note: "Used for the Android side of NightLight.", projects: ["NightLight"] },
      { name: "Media3", tier: "built", note: "Used for media playback in NightLight.", projects: ["NightLight"] },
      { name: "Hono", tier: "built", note: "Used in the NightLight web stack.", projects: ["NightLight"] },
      { name: "MongoDB", tier: "built", note: "Used in the NightLight data stack.", projects: ["NightLight"] },
      { name: "Responsive Design", tier: "built", note: "Built layouts that adapt to phones and desktops.", projects: ["Rishikesh Greens Cafe", "Sagar Web Package"] },
      { name: "State-Driven UI", tier: "built", note: "Used live application state to drive quiz screens and scores.", projects: ["SPDC Quiz Battle"] },
      { name: "Vite", tier: "built", note: "Used for local development and production builds for this portfolio.", projects: ["Sagar Pathak Portfolio"] },
      { name: "React Three Fiber", tier: "built", note: "Used to build and manage the 3D universe with React components.", projects: ["Sagar Pathak Portfolio"] },
      { name: "Zustand", tier: "built", note: "Used to manage shared state for navigation, preferences, and planet selection.", projects: ["Sagar Pathak Portfolio"] },
      { name: "Framer Motion", tier: "built", note: "Used to animate portfolio sections and panels.", projects: ["Sagar Pathak Portfolio"] },
      { name: "WebGL", tier: "built", note: "Used for real-time rendering in the interactive universe.", projects: ["Sagar Pathak Portfolio"] },
    ],
  },
  {
    id: "foundation",
    label: "FOUNDATION",
    headline: "The basics",
    blurb: "Core web technologies everything else is built on.",
    color: "#3b82f6",
    skills: [
      { name: "JavaScript", tier: "foundation", note: "One of the main things I use when building for the web.", projects: ["All projects"], confidence: 0.82 },
      { name: "HTML", tier: "foundation", note: "Semantic, accessible markup — the base of every page.", projects: ["All projects"], confidence: 0.85 },
      { name: "CSS", tier: "foundation", note: "Layout, responsive design and making things look right.", projects: ["All projects"], confidence: 0.82 },
      { name: "REST APIs", tier: "foundation", note: "Building and consuming APIs — used in the quiz platform.", projects: ["SPDC Quiz Battle"], confidence: 0.7 },
      { name: "Node.js", tier: "foundation", note: "JavaScript outside the browser. Use it for tooling and development.", projects: ["SPDC Quiz Battle"], confidence: 0.65 },
      { name: "Vercel", tier: "foundation", note: "Where most of my live projects are deployed.", projects: ["All live projects"], confidence: 0.78 },
      { name: "C", tier: "foundation", note: "Learned it during my degree. Basic systems-level programming.", projects: [], confidence: 0.55 },
      { name: "C++", tier: "foundation", note: "Used in academics and some experiments. Not my main language.", projects: [], confidence: 0.5 },
    ],
  },
  {
    id: "exploring",
    label: "EXPLORING",
    headline: "What I'm exploring",
    blurb: "Things I'm actively learning. None of these have been used in a shipped project yet.",
    color: "#8b5cf6",
    skills: [
      { name: "Flutter", tier: "exploring", note: "Building some cross-platform UI experiments. Still learning the framework.", projects: [], confidence: 0.35 },
      { name: "Dart", tier: "exploring", note: "The language behind Flutter. Learning it alongside the framework.", projects: [], confidence: 0.3 },
      { name: "Blender", tier: "exploring", note: "3D modelling and scene building. Learning the basics.", projects: [], confidence: 0.3 },
    ],
  },
];

export const allSkills = skillCategories.flatMap((c) => c.skills);
