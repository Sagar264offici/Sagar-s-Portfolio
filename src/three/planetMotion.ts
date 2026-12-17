import * as THREE from "three";
import type { BodyDef } from "./bodyData";
import { getOrbitState, registerPlanetPosition, unregisterPlanetPosition } from "./planetRegistry";

/* how many full turns the whole system makes across a full page scroll */
export const SCROLL_SPIN_TURNS = 0.5;

/** One entry per rendered world, registered once on mount. */
export interface PlanetMotion {
  def: BodyDef;
  group: THREE.Group;
  core: THREE.Group | null;
  clouds: THREE.Mesh | null;
  bobAmp: number;
  bobFreq: number;
  bobPhase: number;
  scale: number;
}

const planets = new Set<PlanetMotion>();

export function registerPlanetMotion(entry: PlanetMotion): () => void {
  planets.add(entry);
  // Registering once is enough: the frame loop mutates this exact Vector3
  // in place, so readers always see the live position.
  registerPlanetPosition(entry.def.key, entry.group.position);
  return () => {
    planets.delete(entry);
    unregisterPlanetPosition(entry.def.key);
  };
}

/**
 * Advance every world in a single frame callback. This used to be one
 * useFrame subscription per planet (22+ callbacks and 44 store reads per
 * frame); the math and the resulting positions are unchanged.
 */
export function stepPlanets(
  delta: number,
  spin: number,
  scrollSpin: number,
  hovered: string | null,
  reduced: boolean,
  elapsed: number
): void {
  for (const p of planets) {
    const orbit = getOrbitState(p.def.key);
    if (!orbit) continue;
    if (!reduced) orbit.angle += p.def.speed * delta;
    // manual spin + scroll spin: as you read, the whole system turns slowly
    const a = orbit.angle + spin + scrollSpin;
    p.group.position.set(
      Math.cos(a) * p.def.ring,
      Math.sin(a * p.bobFreq + p.bobPhase) * p.bobAmp,
      Math.sin(a) * p.def.ring
    );

    if (elapsed > 0) {
      const delay = 0.45 + p.def.ring * 0.024;
      const fall = THREE.MathUtils.smoothstep(elapsed, delay, delay + 1.75);
      p.group.position.multiplyScalar(1 - fall);
      p.group.position.applyAxisAngle(THREE.Object3D.DEFAULT_UP, -fall * 2.6);
      p.group.visible = fall < 1;
    }

    if (!reduced) {
      if (p.core) p.core.rotation.y += delta * 0.08;
      if (p.clouds) p.clouds.rotation.y += delta * 0.028;
    }

    // damp hover scale
    const target = hovered === p.def.key ? 1.3 : 1;
    p.scale = THREE.MathUtils.damp(p.scale, target, 8, delta);
    p.group.scale.setScalar(p.scale);
  }
}
