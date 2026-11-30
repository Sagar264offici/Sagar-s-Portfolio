import { useEffect, useMemo, useRef, useState } from "react";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { BodyDef } from "./bodyData";
import { registerOrbit, unregisterOrbit } from "./planetRegistry";
import { registerPlanetMotion, type PlanetMotion } from "./planetMotion";
import { createPlanetTexture, createRingTexture, createTrailTexture } from "./textures";
import { getRealTexture, onRealTextures, remapRingUvs } from "./realTextures";
import { usePortfolioStore } from "../store/portfolioStore";
import { audio } from "../lib/audio";
import { TechLogoMark } from "../components/techLogos";

const TAU = Math.PI * 2;
const fallbackSurfaces = new Map<BodyDef["style"], THREE.Texture>();

export function Planet({ def }: { def: BodyDef }) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Group>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const entryRef = useRef<PlanetMotion | null>(null);
  const quality = usePortfolioStore((s) => s.quality);
  const major = def.orbit === "major";
  const earth = def.style === "earth";
  const saturn = def.style === "saturn";

  const [, setTextureRevision] = useState(0);
  useEffect(() => {
    const textureKeys: string[] = [def.style];
    if (earth) textureKeys.push("earthClouds");
    if (saturn) textureKeys.push("saturnRing");
    return onRealTextures(() => setTextureRevision((revision) => revision + 1), textureKeys);
  }, [def.style, earth, saturn]);

  let surface = getRealTexture(def.style) ?? fallbackSurfaces.get(def.style);
  if (!surface) {
    surface = createPlanetTexture(def.style, def.seed);
    fallbackSurfaces.set(def.style, surface);
  }
  const clouds = earth ? getRealTexture("earthClouds") : undefined;
  const ring = saturn ? getRealTexture("saturnRing") : undefined;
  const trail = useMemo(() => quality === "ultra" ? createTrailTexture(def.color) : null, [quality, def.color]);
  const ringFallback = useMemo(() => saturn ? createRingTexture() : null, [saturn]);
  const ringGeometry = useMemo(() => {
    if (!saturn) return null;
    const geometry = new THREE.RingGeometry(def.size * 1.42, def.size * 2.14, 64);
    return ring ? remapRingUvs(geometry) : geometry;
  }, [def.size, ring, saturn]);

  useEffect(() => {
    registerOrbit(def.key, { key: def.key, angle: def.angle, ring: def.ring, size: def.size });
    return () => unregisterOrbit(def.key);
  }, [def.key, def.angle, def.ring, def.size]);

  useEffect(() => {
    if (!group.current) return;
    const entry: PlanetMotion = {
      def,
      group: group.current,
      core: core.current,
      clouds: cloudsRef.current,
      bobAmp: 0.35 + ((def.seed % 47) / 47) * 0.35,
      bobFreq: 1.1 + ((def.seed % 31) / 31) * 1.2,
      bobPhase: ((def.seed % 19) / 19) * TAU,
      scale: 1,
    };
    entryRef.current = entry;
    const unregister = registerPlanetMotion(entry);
    return () => {
      unregister();
      entryRef.current = null;
      const state = usePortfolioStore.getState();
      if (state.hoveredPlanet === def.key) state.setHoveredPlanet(null);
    };
  }, [def]);

  useEffect(() => {
    if (entryRef.current) entryRef.current.clouds = cloudsRef.current;
  }, [clouds]);

  const segments = quality === "ultra" && major ? 48 : quality === "high" ? 32 : 24;

  return (
    <group ref={group}>
      {trail && (
        <mesh position={[-def.size * 1.5, 0, 0]}>
          <planeGeometry args={[def.size * 3, def.size * 0.7]} />
          <meshBasicMaterial map={trail} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.8} side={THREE.DoubleSide} toneMapped={false} />
        </mesh>
      )}

      <group
        ref={core}
        rotation={[((def.seed % 19) - 9) * 0.018, 0, 0]}
        onClick={(event) => {
          event.stopPropagation();
          audio.blip("select");
          const state = usePortfolioStore.getState();
          state.setHoveredPlanet(null);
          if (def.skill) {
            state.setHoloCard({ kind: "skill", id: def.skill.name });
            state.setFocusedBody(def.key);
          } else {
            state.setAstronomyOpen(true);
          }
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          const state = usePortfolioStore.getState();
          if (!state.holoCard && !state.astronomyOpen) state.setHoveredPlanet(def.key);
        }}
        onPointerOut={() => {
          const state = usePortfolioStore.getState();
          if (state.hoveredPlanet === def.key) state.setHoveredPlanet(null);
        }}
      >
        <mesh>
          <sphereGeometry args={[def.size, segments, segments]} />
          <meshStandardMaterial map={surface} emissiveMap={surface} emissive="#ffffff" emissiveIntensity={major ? 0.24 : 0.15} roughness={0.88} />
        </mesh>
      </group>

      {ringGeometry && (
        <mesh geometry={ringGeometry} rotation={[Math.PI / 2 + 0.32, 0, 0.5]}>
          <meshBasicMaterial map={ring ?? ringFallback} transparent side={THREE.DoubleSide} depthWrite={false} opacity={0.8} />
        </mesh>
      )}

      {clouds && (
        <mesh ref={cloudsRef} scale={1.012}>
          <sphereGeometry args={[def.size, segments, segments]} />
          <meshBasicMaterial map={clouds} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.45} />
        </mesh>
      )}

      {def.skill && (
        <Html center distanceFactor={major ? 23 : 19} zIndexRange={[40, 0]} style={{ pointerEvents: "none" }}>
          <div
            className={`tech-chip${major ? " tech-chip-major" : ""}`}
            style={{ borderColor: `${def.color}a0` }}
            aria-hidden="true"
          >
            <TechLogoMark name={def.skill.name} size={major ? 24 : 20} />
          </div>
        </Html>
      )}
    </group>
  );
}
