import { Component, Suspense, useMemo, useRef, type ReactNode } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { TextureLoader, RepeatWrapping, Vector2, type Mesh } from "three";
import { usePortfolioStore } from "../store/portfolioStore";
import fragmentShader from "./accretion.frag?raw";

const vertexShader = `
  varying vec2 screen;
  void main() {
    screen = position.xy;
    gl_Position = vec4(screen, 0., 1.);
  }
`;

function Model({ onReady }: { onReady: () => void }) {
  const { nodes } = useGLTF("/models/singularity.glb", false, false);
  const texture = useLoader(TextureLoader, "/models/disk.webp");
  const { width, height } = useThree(s => s.size);
  const radius = Math.min(height * .26, width * .355);
  const ready = useRef(false);
  const uniforms = useMemo(() => {
    texture.wrapS = texture.wrapT = RepeatWrapping;
    return {
      time: { value: 0 }, dust: { value: texture },
      extent: { value: new Vector2(width, height).divideScalar(2 * radius) },
    };
  }, [texture, width, height, radius]);

  useFrame((_, delta) => {
    const { reducedMotion } = usePortfolioStore.getState();
    if (!reducedMotion) uniforms.time.value += Math.min(delta, .05);
    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });

  return (
    <>
      {/* Original FBX shadow mesh has a radius of 176 model units. */}
      <mesh geometry={(nodes.Horizon as Mesh).geometry} scale={radius / 176}>
        <meshBasicMaterial color="black" />
      </mesh>
      <mesh frustumCulled={false}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader}
          transparent premultipliedAlpha depthWrite={false} depthTest={false} />
      </mesh>
    </>
  );
}

class ModelBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Singularity({ animate, onReady }: {
  animate: boolean; onReady: () => void;
}) {
  return (
    <ModelBoundary>
      <Canvas resize={{ offsetSize: true }} orthographic camera={{ position: [0, 0, 1000], far: 3000 }}
        dpr={[1, 1.5]} frameloop={animate ? "always" : "demand"}
        gl={{ alpha: true, antialias: false }} flat>
        <Suspense fallback={null}><Model onReady={onReady} /></Suspense>
      </Canvas>
    </ModelBoundary>
  );
}
