import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { AppleHelloEffectHindi } from "./AppleHelloEffectHindi";
import { IntroPixelReveal } from "./IntroPixelReveal";
import { IntroVideoInk } from "./IntroVideoInk";
import { usePortfolioStore } from "../store/portfolioStore";

const EXIT_DURATION = 330;
const PLAYBACK_MULTIPLIER = 2;
const HINDI_SPEED = 1.2 * PLAYBACK_MULTIPLIER;
const CLIPS = { hello: "/greeting-hello.mp4", welcome: "/greeting-welcome.mp4" };

interface LoaderProps {
  ready: boolean;
}

/**
 * The HTML shell paints the fallback before React starts. Once React mounts,
 * the handwritten SVG greetings animate above the app while the initial scene starts.
 */
export function Loader({ ready }: LoaderProps) {
  const boot = usePortfolioStore((s) => s.boot);
  const booted = usePortfolioStore((s) => s.booted);
  useEffect(() => { document.getElementById("startup-splash")?.remove(); }, []);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
  const [scene, setScene] = useState<"hello" | "namaste" | "welcome">("hello");
  const [namasteDrawn, setNamasteDrawn] = useState(false);
  const [exited, setExited] = useState(false);

  useEffect(() => {
    if (booted) return;
    const timer = window.setTimeout(boot, reducedMotion ? 430 : 10000);
    return () => window.clearTimeout(timer);
  }, [boot, booted, reducedMotion]);

  useEffect(() => {
    if (booted || !namasteDrawn) return;
    const timer = window.setTimeout(() => setScene("welcome"), 520 / HINDI_SPEED);
    return () => window.clearTimeout(timer);
  }, [booted, namasteDrawn]);

  useEffect(() => {
    if (!booted) return;
    const timer = window.setTimeout(() => setExited(true), reducedMotion ? 0 : EXIT_DURATION);
    return () => window.clearTimeout(timer);
  }, [booted, reducedMotion]);

  if (exited) return null;

  return (
    <div
      className={`loader${booted ? " hidden" : ""}${reducedMotion ? " loader-reduced" : ""}`}
      aria-hidden={booted}
    >
      {!reducedMotion && <IntroPixelReveal />}
      <div className="l-greeting" role="status">
        {reducedMotion ? (
          <span lang="en" className="l-word">Welcome</span>
        ) : (
          <AnimatePresence mode="wait">
            {scene === "namaste" ? (
              <AppleHelloEffectHindi
                key={scene}
                className="l-hindi"
                lang="hi"
                role="img"
                aria-label="नमस्ते"
                durationScale={1 / HINDI_SPEED}
                transition={{ duration: 0.5 / HINDI_SPEED }}
                onAnimationComplete={() => setNamasteDrawn(true)}
              />
            ) : (
              <IntroVideoInk
                key={scene}
                src={CLIPS[scene]}
                label={scene === "hello" ? "Hello" : "Welcome"}
                playbackRate={PLAYBACK_MULTIPLIER}
                onComplete={scene === "hello" ? () => setScene("namaste") : boot}
              />
            )}
          </AnimatePresence>
        )}
      </div>
      <button className="l-skip" onClick={boot} disabled={booted} type="button">
        Skip intro
      </button>
    </div>
  );
}
