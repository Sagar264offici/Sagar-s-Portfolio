import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { usePortfolioStore } from "../store/portfolioStore";
import { isTouchDevice, qualitySettings } from "../lib/device";
import { UniverseScene } from "./UniverseScene";

interface Props {
  onReady?: () => void;
  booted: boolean;
}

// Signal readiness after the renderer has completed its first scene frame.
// onCreated alone fires before the first visible frame is guaranteed.
function SceneFirstFrame({ onReady }: { onReady?: () => void }) {
  const signalled = useRef(false);
  useFrame(() => {
    if (signalled.current) return;
    signalled.current = true;
    onReady?.();
  });
  return null;
}

export function UniverseCanvas({ onReady, booted }: Props) {
  const quality = usePortfolioStore((s) => s.quality);
  const reduced = usePortfolioStore((s) => s.reducedMotion);
  const webgl = usePortfolioStore((s) => s.webgl);

  if (!webgl) return null;

  const settings = qualitySettings(quality, reduced);
  // Phones get a hard DPR cap — full-res pixels on a 120Hz panel cost more
  // than the scene's visual payoff there.
  const dprMax = !booted ? 1 : isTouchDevice() ? 1.5 : reduced ? 1.5 : 2;

  // Keep the scene in demand mode while the HTML splash is visible. Texture
  // downloads can complete without driving a continuous startup render loop.
  return (
    <Canvas
      dpr={[1, dprMax]}
      camera={{ fov: 55, near: 0.1, far: 400, position: [0, 1.9, 20] }}
      gl={{
        antialias: settings.postprocessing ? false : true,
        powerPreference: "high-performance",
        alpha: false,
        stencil: false,
        // Power-of-two textures + no depth pre-pass for faster rendering
        toneMapping: 0, // NoToneMapping — faster, and the scene is already dark
      }}
      onCreated={({ gl }) => {
        gl.setClearColor("#01030a");
      }}
      performance={{ min: 0.5 }}
      frameloop={booted ? "always" : "demand"}
    >
      <fog attach="fog" args={["#01030a", 45, 150]} />
      <UniverseScene />
      <SceneFirstFrame onReady={onReady} />

      {booted && settings.postprocessing && (
        <EffectComposer multisampling={reduced || quality === "low" || quality === "medium" ? 0 : 2}>
          <Bloom
            intensity={settings.bloomIntensity * 0.85}
            luminanceThreshold={0.88}
            luminanceSmoothing={0.35}
            mipmapBlur
            radius={0.4}
          />
          <Vignette eskil={false} offset={0.22} darkness={0.85} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
