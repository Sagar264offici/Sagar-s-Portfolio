import { allSkills, type Skill, type SkillTier } from "../data/skills";
import type { PlanetStyle } from "./textures";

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

export function findBody(key: string): BodyDef | undefined {
  return bodyDefs.find((body) => body.key === key);
}
