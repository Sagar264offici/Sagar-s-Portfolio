import { useEffect, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { CareerSun } from "./CareerSun";
import { OrbitRings } from "./OrbitRings";
import { Planet } from "./Planet";
import { Starfield } from "./Starfield";
import { Dust } from "./Dust";
import { SpaceStation } from "./SpaceStation";
import { CameraRig } from "./CameraRig";
import { BlackHole } from "./BlackHole";
import { Nebula } from "./Nebula";
import { OrbitCollider } from "./OrbitCollider";
import { bodyDefs } from "./bodyData";
import { usePortfolioStore } from "../store/portfolioStore";
import { qualitySettings } from "../lib/device";
import { registerTooltipCamera } from "../components/PlanetTooltip";
import { loadRealTexture, REAL_TEX } from "./realTextures";
import { stepPlanets, SCROLL_SPIN_TURNS } from "./planetMotion";

const TAU = Math.PI * 2;

/* One frame callback drives every world. Orbital math, hover scale and
   cloud spin are identical to the old per-planet useFrame hooks. */
function SolarSystem({ visibleCount }: { visibleCount: number }) {
  const system = useRef<THREE.Group>(null);
  useFrame(({ camera }, delta) => {
    const st = usePortfolioStore.getState();
    // manual spin: the ROTATE slider rotates the whole system on demand
    const spin = (st.orbitSpin / 360) * TAU;
    // scroll spin: motion comes from the worlds moving past the camera
    const scrollSpin = st.reducedMotion ? 0 : st.scrollProgress * SCROLL_SPIN_TURNS * TAU;
    const elapsed = st.collapseStart === null || st.reducedMotion
      ? 0 : (performance.now() - st.collapseStart) / 1000;
    stepPlanets(delta, spin, scrollSpin, st.hoveredPlanet, st.reducedMotion, elapsed);
    if (!elapsed || !system.current) return;
    const group = system.current;
    const t = THREE.MathUtils.smoothstep(elapsed, 0.55, 3);
    // Tilt the orbital plane into view and aim at the viewport centre.
    group.position.set(0, 0, -19).applyQuaternion(camera.quaternion).add(camera.position).multiplyScalar(t);
    group.rotation.set(t * 0.68, 0, t * 1.6);
    group.scale.setScalar(1 - THREE.MathUtils.smoothstep(elapsed, 1.4, 3));
    group.visible = elapsed < 3;
  });
  return (
    <group ref={system}>
      <CareerSun />
      <OrbitRings />
      {bodyDefs.slice(0, visibleCount).map(def => <Planet key={def.key} def={def} />)}
      <BlackHole position={[-48, 9, -54]} />
      <SpaceStation />
    </group>
  );
}

function CameraProbe() {
  const camera = useThree((s) => s.camera);
  registerTooltipCamera(camera as THREE.Camera);
  return null;
}

export function UniverseScene() {
  const quality = usePortfolioStore((s) => s.quality);
  const reduced = usePortfolioStore((s) => s.reducedMotion);
  const settings = qualitySettings(quality, reduced);
  // Mount the main worlds first, then add outer worlds in small batches.
  const [visibleCount, setVisibleCount] = useState(Math.min(3, bodyDefs.length));
  useEffect(() => {
    if (visibleCount >= bodyDefs.length) return;
    const timer = window.setTimeout(() => setVisibleCount((count) => Math.min(count + 2, bodyDefs.length)), 300);
    return () => window.clearTimeout(timer);
  }, [visibleCount]);

  useEffect(() => {
    // Keep the first paint lean: load the sun first, then progressively fill
    // in high-resolution planet maps after the page is already interactive.
    loadRealTexture("sun");
    const rest = Object.keys(REAL_TEX).filter((key) => key !== "sun");
    let index = 0;
    let cancelled = false;
    const schedule = () => {
      if (cancelled || index >= rest.length) return;
      loadRealTexture(rest[index++]);
      const idleWindow = window as Window & {
        requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      };
      if (idleWindow.requestIdleCallback) {
        idleWindow.requestIdleCallback(schedule, { timeout: 1200 });
      } else {
        window.setTimeout(schedule, 350);
      }
    };
    schedule();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      {/* near-black space — the sun is the only real light source */}
      <ambientLight intensity={0.05} />
      <hemisphereLight args={["#1c1530", "#020208", 0.15]} />
      <directionalLight position={[6, 9, 5]} intensity={0.6} color="#fff2e2" />
      <directionalLight position={[-7, 4, -6]} intensity={0.28} color="#7c5cff" />

      <Nebula />
      <Starfield count={settings.starCount} />
      <Dust count={settings.dustCount} reduced={reduced} />
      <SolarSystem visibleCount={visibleCount} />

      {/* keep every world out of its neighbors — a mesh collider for the solar system */}
      {visibleCount >= bodyDefs.length && <OrbitCollider />}

      <CameraRig />
      <CameraProbe />
    </>
  );
}
