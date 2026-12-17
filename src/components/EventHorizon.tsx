import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { usePortfolioStore } from "../store/portfolioStore";
import "./EventHorizon.css";

const Singularity = lazy(() => import("../three/Singularity"));

// Sample a curved path once, then let the browser interpolate it during the collapse.
function pull(rect: DOMRect, reduced: boolean): Keyframe[] {
  if (reduced) return [{ opacity: 1 }, { opacity: 0 }];
  const x = innerWidth / 2 - rect.left - rect.width / 2;
  const y = innerHeight / 2 - rect.top - rect.height / 2;
  return Array.from({ length: 25 }, (_, i) => {
    const t = i / 24;
    const bend = t * (1 - t);
    return {
      translate: `${x * t + y * bend}px ${y * t - x * bend}px`,
      scale: 1 - t * t,
      rotate: `${100 * t * t}deg`,
      opacity: 1 - t ** 4,
    };
  });
}

export function EventHorizon() {
  const section = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [phase, setPhase] = useState<"idle" | "pull" | "empty">("idle");
  const reduced = usePortfolioStore(s => s.reducedMotion);
  const webgl = usePortfolioStore(s => s.webgl);
  const professional = usePortfolioStore(s => s.professionalMode);

  useEffect(() => {
    const el = section.current!;
    const preload = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        preload.disconnect();
      }
    }, { rootMargin: "600px" });
    const visibility = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    preload.observe(el);
    visibility.observe(el);
    return () => {
      preload.disconnect();
      visibility.disconnect();
    };
  }, []);

  useEffect(() => {
    if (phase !== "pull") return;
    const root = document.documentElement;
    const lenis = (window as Window & { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    root.classList.add("collapsing");
    const animations: Animation[] = [];
    const sweep = (selector: string, delay: number, stagger: number, duration: number) => {
      document.querySelectorAll(selector).forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < innerHeight) {
          animations.push(el.animate(pull(rect, reduced), {
            duration, delay: delay + i * stagger, easing: "cubic-bezier(.36,0,.68,.48)", fill: "forwards",
          }));
        }
      });
    };
    const textAt = reduced ? 0 : 3000;
    const uiAt = reduced ? 220 : 4350;
    sweep(".hackathons-head, .hackathons-photo, .horizon-hint, .footer > *", textAt, reduced ? 0 : 65, reduced ? 200 : 860);
    sweep(".nav-top > *, .orbit-nav > *", uiAt, reduced ? 0 : 105, reduced ? 200 : 980);
    const end = reduced ? 540 : 6100;
    // Fade the 3D sky before releasing the WebGL renderer.
    const sky = document.querySelector(".canvas-wrap");
    const fade = reduced ? 160 : 800;
    if (sky && !professional && webgl) {
      animations.push(sky.animate([{ opacity: 1 }, { opacity: 0 }], {
        delay: end - fade, duration: fade, easing: "ease-in-out", fill: "forwards",
      }));
    }
    const timer = window.setTimeout(() => {
      usePortfolioStore.setState({ universeGone: true });
      setPhase("empty");
    }, end);
    return () => {
      clearTimeout(timer);
      animations.forEach(a => a.cancel());
      root.classList.remove("collapsing");
      if (!usePortfolioStore.getState().universeGone) lenis?.start();
    };
  }, [phase, reduced, professional, webgl]);

  function activate() {
    if (phase === "empty") {
      history.scrollRestoration = "manual";
      history.replaceState(history.state, "", location.pathname + location.search);
      window.scrollTo(0, 0);
      location.reload();
      return;
    }
    if (phase !== "idle") return;
    const el = dialog.current!;
    const rect = button.current!.getBoundingClientRect();
    el.close();
    el.showModal();
    if (!reduced) {
      el.animate([
        { translate: `${rect.left + rect.width / 2 - innerWidth / 2}px ${rect.top + rect.height / 2 - innerHeight / 2}px` },
        { translate: "0px 0px" },
      ], { duration: 850, easing: "cubic-bezier(.22,.7,.25,1)" });
    }
    usePortfolioStore.setState({ collapseStart: performance.now(), hoveredPlanet: null });
    setPhase("pull");
    button.current?.focus({ preventScroll: true });
  }

  const label = phase === "empty" ? "Restart the universe" : phase === "pull" ? "Collapsing the universe" : "Click for an Easter egg — enter the black hole";
  return (
    <section ref={section} className="horizon-stage" id="gargantua" aria-label="Gargantua">
      <p className="horizon-hint">Click for an Easter egg</p>
      <dialog open ref={dialog} className="horizon" data-phase={phase}
        aria-label="Black hole" onCancel={e => e.preventDefault()}>
        {phase === "pull" && !reduced && (professional || !webgl) &&
          ["#d99865", "#699bdc", "#ede1ba", "#a5bbce", "#e47443", "#8e79bf"].map((color, i) =>
            <i key={color} style={{ color, rotate: `${i * 60}deg`, animationDelay: `${i * 160}ms` }} />)}
        <div className="horizon-art" data-ready={ready} aria-hidden="true">
          {near && webgl && <Suspense fallback={null}>
            <Singularity animate={!reduced && (inView || phase !== "idle")}
              onReady={() => setReady(true)} />
          </Suspense>}
        </div>
        <button type="button" ref={button} onClick={activate}
          aria-disabled={phase === "pull"} aria-label={label} />
      </dialog>
    </section>
  );
}
