import { Component, Suspense, lazy, useEffect, useState, type ReactNode } from "react";
import { FallbackBackground } from "./components/FallbackBackground";
import { Loader } from "./components/Loader";
import { Navbar } from "./components/Navbar";
import { OrbitNav } from "./components/OrbitNav";
import { Terminal } from "./components/Terminal";
import { HoloPanel } from "./components/HoloPanel";
import { RecruiterModal } from "./components/RecruiterModal";
import { AstronomyOverlay } from "./components/AstronomyOverlay";
import { PlanetTooltip } from "./components/PlanetTooltip";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Showcase } from "./sections/Showcase";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";
import { GitHubSection } from "./sections/GitHubSection";
import { Journey } from "./sections/Journey";
import { Hobbies } from "./sections/Hobbies";
import { Contact } from "./sections/Contact";
import { Hackathons } from "./sections/Hackathons";
import { Footer } from "./sections/Footer";
import { EventHorizon } from "./components/EventHorizon";
import { WarpDrive } from "./components/WarpDrive";
import { useLenis } from "./hooks/useLenis";
import { useKonami } from "./hooks/useKonami";
import { useGithubData } from "./hooks/useGithubData";
import { usePortfolioStore } from "./store/portfolioStore";
import { audio } from "./lib/audio";

// Keep the expensive renderer isolated from the portfolio content.
const importUniverse = () => import("./three/UniverseCanvas");
const UniverseCanvas = lazy(() => importUniverse().then((m) => ({ default: m.UniverseCanvas })));

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function App() {
  const universeGone = usePortfolioStore(s => s.universeGone);
  const soundOn = usePortfolioStore((s) => s.soundOn);
  const professionalMode = usePortfolioStore((s) => s.professionalMode);
  const secretMode = usePortfolioStore((s) => s.secretMode);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const webgl = usePortfolioStore((s) => s.webgl);
  const booted = usePortfolioStore((s) => s.booted);
  const setReducedMotion = usePortfolioStore((s) => s.setReducedMotion);
  const [sceneReady, setSceneReady] = useState(false);
  const [prepareScene, setPrepareScene] = useState(false);

  useEffect(() => {
    if (!webgl || professionalMode) return;
    // Fetch code and the first texture during the intro, but do not mount WebGL yet.
    const timer = window.setTimeout(() => {
      void importUniverse().then(() => import("./three/realTextures")).then((m) => {
        m.loadRealTexture("sun");
        m.loadRealTexture("earth");
      }).catch(() => undefined);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [webgl, professionalMode]);

  useEffect(() => {
    if (!booted || !webgl || professionalMode) return;
    const timer = window.setTimeout(() => setPrepareScene(true), 500);
    return () => window.clearTimeout(timer);
  }, [booted, webgl, professionalMode]);
  const [showFallback, setShowFallback] = useState(true);
  const [portraitReady, setPortraitReady] = useState(false);

  // Keep the first-paint splash until the hero portrait is decoded. The 3D
  // scene can use procedural textures immediately and refine in the background.
  useEffect(() => {
    const portrait = document.querySelector<HTMLImageElement>(".hero-photo img");
    if (!portrait) {
      setPortraitReady(true);
      return;
    }

    let cancelled = false;
    const markReady = () => {
      void portrait.decode().catch(() => undefined).then(() => {
        if (!cancelled) setPortraitReady(true);
      });
    };

    if (portrait.complete) {
      markReady();
    } else {
      portrait.addEventListener("load", markReady, { once: true });
      portrait.addEventListener("error", markReady, { once: true });
    }

    return () => {
      cancelled = true;
      portrait.removeEventListener("load", markReady);
      portrait.removeEventListener("error", markReady);
    };
  }, []);

  const splashReady = portraitReady;

  // Keep global interaction features active. These were imported but never
  // invoked, leaving scroll-aware navigation, lazy GitHub data, and the
  // keyboard easter egg inactive.
  useLenis();
  useKonami();
  useGithubData();

  useEffect(() => {
    // If 3D is unavailable, keep the lightweight fallback permanently visible.
    if (professionalMode || !webgl) setSceneReady(false);
  }, [professionalMode, webgl]);

  useEffect(() => {
    if (!sceneReady) {
      setShowFallback(true);
      return;
    }
    // Crossfade the fallback out instead of flashing to a blank canvas.
    const timer = window.setTimeout(() => setShowFallback(false), 480);
    return () => window.clearTimeout(timer);
  }, [sceneReady]);

  // Root data attributes for CSS modes.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.pro = professionalMode ? "1" : "0";
    root.dataset.secret = secretMode ? "1" : "0";
    root.dataset.reduced = reducedMotion ? "1" : "0";
  }, [professionalMode, secretMode, reducedMotion]);

  // Follow prefers-reduced-motion unless the user explicitly overrode it.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stored = (() => {
      try {
        return localStorage.getItem("sp-reduced-motion");
      } catch {
        return null;
      }
    })();
    if (stored !== null) return;
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, [setReducedMotion]);

  // Sound engine lifecycle.
  useEffect(() => {
    if (soundOn) void audio.enable();
    else audio.disable();
    return () => audio.disable();
  }, [soundOn]);

  // Ensure we start at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Loader ready={splashReady} />

      <div className="canvas-wrap">
        {/* A lightweight sky is visible immediately while the 3D chunk/GPU
            starts, then unmounts so it cannot compete with WebGL for frames. */}
        {(universeGone || showFallback) && <FallbackBackground fadeOut={!universeGone && sceneReady && webgl && !professionalMode} />}
        {!universeGone && prepareScene && booted && webgl && !professionalMode ? (
          <SceneBoundary onFailure={() => setSceneReady(false)}>
            <Suspense fallback={null}>
              <UniverseCanvas onReady={() => setSceneReady(true)} booted={booted} />
            </Suspense>
          </SceneBoundary>
        ) : null}
      </div>

      <Navbar />
      <OrbitNav />

      <main className="scroll-content">
        <Hero />
        <About />
        <Showcase />
        <Projects />
        <Skills />
        <GitHubSection />
        <Journey />
        <Hobbies />
        <Contact />
        <Hackathons />
        <EventHorizon />
        <Footer />
        <WarpDrive />
      </main>

      <Terminal />
      <HoloPanel />
      <RecruiterModal />
      <AstronomyOverlay />
      <PlanetTooltip />
    </>
  );
}
