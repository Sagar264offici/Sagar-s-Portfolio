import { useEffect, useRef } from "react";
import * as THREE from "three";
import { usePortfolioStore } from "../store/portfolioStore";
import { getPlanetPosition } from "../three/planetRegistry";
import { findBody } from "../three/bodyData";

let camRef: THREE.Camera | null = null;
export function registerTooltipCamera(cam: THREE.Camera) {
  camRef = cam;
}

const tierLabel: Record<string, string> = {
  built: "BUILT WITH",
  foundation: "FOUNDATION",
  exploring: "EXPLORING",
};

// scratch vector — the tooltip tracks every frame while hovering
const _projVec = new THREE.Vector3();

export function PlanetTooltip() {
  const hovered = usePortfolioStore((s) => s.hoveredPlanet);
  const overlayOpen = usePortfolioStore((s) => Boolean(s.holoCard) || s.astronomyOpen);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // The tooltip only exists while a planet is hovered, so only then is
    // there a projection to track. Without this guard the loop ran forever
    // in the background, doing nothing.
    if (!hovered || overlayOpen) return;
    let raf = 0;
    const loop = () => {
      const el = root.current;
      if (el) {
        const v = camRef ? getPlanetPosition(hovered) : undefined;
        if (v && camRef) {
          const vec = _projVec.copy(v).project(camRef);
          if (Math.abs(vec.z) < 1 && Math.abs(vec.x) <= 1 && Math.abs(vec.y) <= 1) {
            const x = ((vec.x + 1) / 2) * window.innerWidth;
            const y = ((-vec.y + 1) / 2) * window.innerHeight;
            const left = x + el.offsetWidth + 32 > window.innerWidth ? x - el.offsetWidth - 16 : x + 16;
            const top = Math.max(12, Math.min(y - el.offsetHeight / 2, window.innerHeight - el.offsetHeight - 12));
            el.style.opacity = "1";
            el.style.transform = `translate(${Math.max(12, left)}px, ${top}px)`;
            raf = requestAnimationFrame(loop);
            return;
          }
        }
        el.style.opacity = "0";
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [hovered, overlayOpen]);

  if (!hovered || overlayOpen) return null;

  const def = findBody(hovered);
  if (!def) return null;

  const skill = def.skill;

  return (
    <div
      ref={root}
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        zIndex: 45,
        pointerEvents: "none",
        opacity: 0,
        transition: "opacity 0.15s ease",
        willChange: "transform",
      }}
    >
      <div
        className="glass"
        style={{
          padding: "12px 16px",
          width: "max-content",
          maxWidth: "min(260px, calc(100vw - 24px))",
          background: "rgba(8,11,18,0.88)",
          borderRadius: 10,
        }}
      >
        <div className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", color: def.color, textTransform: "uppercase" }}>
          {skill ? tierLabel[skill.tier] : "ASTRONOMY"}
        </div>
        <div style={{ fontWeight: 600, fontSize: 14, marginTop: 4 }}>{def.name}</div>
        {skill && (
          <div style={{ fontSize: 13, color: "var(--text-2)", marginTop: 6, lineHeight: 1.5 }}>
            {skill.note}
          </div>
        )}
        <div className="mono" style={{ fontSize: 10, color: "var(--text-2)", marginTop: 8, letterSpacing: "0.14em" }}>
          {skill ? "SELECT TO INSPECT" : "OPEN ASTRONOMY"}
        </div>
      </div>
    </div>
  );
}
