<<<<<<< HEAD
import { projects } from "../data/projects";
=======
import { allSkills, type Skill, type SkillTier } from "../data/skills";
import type { PlanetStyle } from "./textures";
>>>>>>> 228bdbd (hacakthon added)

type OrbitId = "major" | SkillTier | "moon";

export interface BodyDef {
  key: string;
  name: string;
  orbit: OrbitId;
  ring: number;
  angle: number;
  speed: number;
  size: number;
  color: string;
  seed: number;
  style: PlanetStyle;
  skill?: Skill;
}

export const orbitKinds = [
  { id: "moon", label: "MOON", ring: 7.5, color: "#94a3b8" },
  { id: "major", label: "CORE SKILLS", ring: 11.5, color: "#67e8f9" },
  { id: "built", label: "BUILT WITH", ring: 17, color: "#22d3ee" },
  { id: "foundation", label: "FOUNDATION", ring: 23, color: "#60a5fa" },
  { id: "exploring", label: "EXPLORING", ring: 29.5, color: "#a78bfa" },
] as const;

const majorPlanets: { name: string; color: string; style: PlanetStyle }[] = [
  { name: "React", color: "#61dafb", style: "earth" },
  { name: "TypeScript", color: "#60a5fa", style: "neptune" },
  { name: "Three.js", color: "#a78bfa", style: "saturn" },
  { name: "JavaScript", color: "#facc15", style: "venus" },
  { name: "Node.js", color: "#86efac", style: "uranus" },
  { name: "Android", color: "#6ee7b7", style: "jupiter" },
  { name: "Java", color: "#fb923c", style: "mars" },
  { name: "Git", color: "#fb7185", style: "mercury" },
];

const otherStyles: PlanetStyle[] = ["mercury", "venus", "mars", "uranus", "neptune", "jupiter"];
const TAU = Math.PI * 2;

function seedOf(name: string): number {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) % 100003;
  return hash + 7;
}

export function skillBodyKey(name: string): string {
  return `skill:${name}`;
}

export const bodyDefs: BodyDef[] = orbitKinds.flatMap<BodyDef>((orbit) => {
  if (orbit.id === "moon") {
    return [{
      key: "moon",
      name: "The Moon",
      orbit: orbit.id,
      ring: orbit.ring,
      angle: 2.1,
      speed: 0.028,
      size: 0.36,
      color: orbit.color,
      seed: seedOf("moon"),
      style: "moon",
    }];
  }

  const skills = orbit.id === "major"
    ? majorPlanets.flatMap(({ name }) => allSkills.filter((skill) => skill.name === name))
    : allSkills.filter((skill) =>
        skill.tier === orbit.id && !majorPlanets.some(({ name }) => name === skill.name)
      );

<<<<<<< HEAD
/* ── ORBIT 1 (inner): the moon of the career sun ── */
const moonBody: BodyDef = {
  key: "moon",
  name: "The Moon",
  kind: "moon",
  ring: 7.5,
  angle: 2.1,
  speed: 0.028,
  size: 0.34,
  color: "#cbd5e1",
  opacity: 1,
  tilt: 0.14,
  seed: seedOf("moon"),
  dwarf: false,
  model: "moon.glb",
  note: "Astronomy mode",
};

/* real 3D model per deployed project — the GLBs live in public/models/ */
const projectModels: Record<string, string> = {
  "spdc-quiz-battle": "jupiter.glb",
  "rishikesh-greens-cafe": "earth.glb",
  "daitya-legion": "mars.glb",
  "dentist-clinic-prototype": "uranus.glb",
  "cricket-field-simulation": "saturn.glb",
  nightlight: "neptune.glb",
  "sagar-web-package": "mercury.glb",
};

/* ── ORBIT 2: the deployed projects — ringed main worlds ── */
const projectBodies: BodyDef[] = projects.map((p, i) => ({
  key: `project:${p.id}`,
  name: p.title,
  kind: "project" as const,
  ring: 11.5,
  angle: spread(i, projects.length, 0.24),
  speed: 0.045 + hash(p.id) * 0.04,
  size: 0.85 + hash(p.id) * 0.2,
  color: themeColors[p.visualTheme] || themeColors.cyan,
  opacity: 1,
  tilt: (hash(p.id) - 0.5) * 0.22,
  seed: seedOf(p.id),
  dwarf: false,
  model: projectModels[p.id],
  projectId: p.id,
  note: p.category,
}));

/* Keep the 3D universe focused: the planets represent shipped work only.
   Skills and tools stay in the dedicated Skills section instead of filling
   every remaining orbit with tiny, overlapping bodies. */
export const bodyDefs: BodyDef[] = [moonBody, ...projectBodies];
=======
  return skills.map((skill, index) => {
    const major = majorPlanets.find(({ name }) => name === skill.name);
    const seed = seedOf(skill.name);
    return {
      key: skillBodyKey(skill.name),
      name: skill.name,
      orbit: orbit.id,
      ring: orbit.ring,
      angle: (index / skills.length) * TAU + (major ? 0.4 : orbit.ring * 0.17),
      speed: 0.04 * (11.5 / orbit.ring) + (seed % 10) * 0.0004,
      size: major ? 0.95 + (skill.confidence ?? 0.7) * 0.3
        : orbit.id === "exploring" ? 0.5 : 0.55 + (skill.confidence ?? 0.7) * 0.26,
      color: major?.color ?? orbit.color,
      seed,
      style: major?.style ?? otherStyles[seed % otherStyles.length],
      skill,
    };
  });
});
>>>>>>> 228bdbd (hacakthon added)

export function findBody(key: string): BodyDef | undefined {
  return bodyDefs.find((body) => body.key === key);
}
<<<<<<< HEAD

/** ring radius → orbit styling */
export const orbitKinds: { ring: number; kind: BodyKind; color: string }[] = [
  { ring: 7.5, kind: "moon", color: "#94a3b8" },
  { ring: 11.5, kind: "project", color: "#fb923c" },
];
=======
>>>>>>> 228bdbd (hacakthon added)
