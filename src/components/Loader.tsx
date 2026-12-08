<<<<<<< HEAD
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence } from "framer-motion";
import { usePortfolioStore } from "../store/portfolioStore";
import { AppleHelloEffectEnglish } from "./apple-hello-effect/AppleHelloEffectEnglish";
import { AppleHelloEffectHindi } from "./apple-hello-effect/AppleHelloEffectHindi";
import { AppleHelloEffectJapanese } from "./apple-hello-effect/AppleHelloEffectJapanese";
=======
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
>>>>>>> 228bdbd (hacakthon added)

interface LoaderProps {
  ready: boolean;
}

/**
 * The HTML shell paints the fallback before React starts. Once React mounts,
 * the handwritten SVG greetings animate above the app while the initial scene starts.
 */
export function Loader({ ready }: LoaderProps) {
  const boot = usePortfolioStore((s) => s.boot);
  const reducedMotion = usePortfolioStore((s) => s.reducedMotion);
<<<<<<< HEAD
  const [index, setIndex] = useState(0);
  const [animationTarget, setAnimationTarget] = useState<HTMLElement | null>(null);
  const [animationFinished, setAnimationFinished] = useState(false);
  const readyRef = useRef(ready);
  const animationFinishedRef = useRef(animationFinished);
  const finishRef = useRef<(() => void) | null>(null);
  const minimumElapsed = reducedMotion ? 400 : 800;

  useEffect(() => {
    readyRef.current = ready;
    animationFinishedRef.current = animationFinished;

    if (
      ready &&
      performance.now() >= minimumElapsed &&
      (reducedMotion || animationFinished)
    ) {
      finishRef.current?.();
    }
  }, [ready, reducedMotion, animationFinished, minimumElapsed]);

  useEffect(() => {
    const splash = document.getElementById("startup-splash");
    const target = document.getElementById("startup-animation");
    if (target && splash && !reducedMotion) {
      splash.classList.add("has-animated-hello");
      setAnimationTarget(target);
    } else {
      splash?.classList.remove("has-animated-hello");
      setAnimationTarget(null);
    }

    let finished = false;
    let removeTimer = 0;

    const finish = () => {
      if (finished) return;
      finished = true;
      splash?.classList.add("is-leaving");
      removeTimer = window.setTimeout(() => {
        splash?.remove();
        boot();
        window.setTimeout(() => usePortfolioStore.getState().setGithubLoading(false), 0);
      }, 650);
    };

    finishRef.current = finish;

    // Wait for the complete three-language sequence. This timeout is only a
    // safety net for a browser that fails to dispatch an animation-end event.
    const maximumElapsed = reducedMotion ? 2400 : 9000;
    const minTimer = window.setTimeout(() => {
      if (
        readyRef.current &&
        (reducedMotion || animationFinishedRef.current)
      ) {
        finish();
      }
    }, Math.max(0, minimumElapsed - performance.now()));
    const maxTimer = window.setTimeout(finish, maximumElapsed);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      if (removeTimer) window.clearTimeout(removeTimer);
      finishRef.current = null;
    };
  }, [boot, reducedMotion, minimumElapsed]);

  const handleAnimationEnd = () => {
    if (index === 2) {
      setAnimationFinished(true);
      if (readyRef.current && performance.now() >= minimumElapsed) {
        finishRef.current?.();
      }
      return;
    }

    setIndex((current) => current + 1);
  };

  const demos = [
    <AppleHelloEffectEnglish
      key="english"
      durationScale={0.5}
      onAnimationComplete={handleAnimationEnd}
    />,
    <AppleHelloEffectHindi
      key="namaste"
      durationScale={0.5}
      onAnimationComplete={handleAnimationEnd}
    />,
    <AppleHelloEffectJapanese
      key="japanese-hello"
      durationScale={1.6}
      onAnimationComplete={handleAnimationEnd}
    />,
  ];

  if (!animationTarget || reducedMotion) return null;
  return createPortal(
    <AnimatePresence mode="wait">{demos[index]}</AnimatePresence>,
    animationTarget
=======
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
>>>>>>> 228bdbd (hacakthon added)
  );
}
