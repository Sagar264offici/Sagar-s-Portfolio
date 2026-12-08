import { useState, type CSSProperties } from "react";
<<<<<<< HEAD
import { Orbit, X } from "lucide-react";
import { bodyDefs, type BodyDef } from "../three/bodyData";
=======
import { Orbit, RotateCw, X } from "lucide-react";
import { bodyDefs, orbitKinds, type BodyDef } from "../three/bodyData";
>>>>>>> 228bdbd (hacakthon added)
import { scrollToSection, usePortfolioStore } from "../store/portfolioStore";
import { audio } from "../lib/audio";
import { TechLogoMark } from "./techLogos";

interface Station {
  id: string;
  label: string;
  color: string;
  bodies: BodyDef[];
}

const STATIONS: Station[] = [
  { id: "sun", label: "SUN", color: "#fbbf24", bodies: [] },
  ...orbitKinds.map(({ id, label, color }) => ({
    id,
    label,
    color,
    bodies: bodyDefs.filter((body) => body.orbit === id),
  })),
];

export function OrbitNav() {
  const [open, setOpen] = useState<string | null>(null);
  const professional = usePortfolioStore((s) => s.professionalMode);
  const setFocusedBody = usePortfolioStore((s) => s.setFocusedBody);
  const setHoloCard = usePortfolioStore((s) => s.setHoloCard);
  const setAstronomyOpen = usePortfolioStore((s) => s.setAstronomyOpen);

  const go = (def?: BodyDef) => {
    audio.blip("select");
    setOpen(null);
    if (!def) {
      // SUN — release focus and fly back to the center of the universe
      setHoloCard(null);
      setFocusedBody(null);
      scrollToSection("home");
      return;
    }
    if (def.skill) {
      setHoloCard({ kind: "skill", id: def.skill.name });
      setFocusedBody(def.key);
    } else {
      setAstronomyOpen(true);
    }
  };

  if (professional) return null;

  const station = STATIONS.find((s) => s.id === open);

  return (
    <div className="orbit-nav" role="navigation" aria-label="Skill orbits">
      {open && station && (
        <div className="on-pop" role="menu">
          <div className="on-pop-head">
            <span style={{ color: station.color }}>{station.label} ORBIT</span>
            <button onClick={() => setOpen(null)} aria-label="Close orbit menu">
              <X size={12} />
            </button>
          </div>
          {station.bodies.length > 0 ? (
            <div className="on-grid">
              {station.bodies.map((b) => (
                <button key={b.key} className="on-chip" onClick={() => go(b)} role="menuitem" data-cursor-label="EXPLORE">
                  {b.skill
                    ? <TechLogoMark name={b.skill.name} size={14} />
                    : <span className="on-dot" style={{ background: b.color }} />}
                  {b.name}
                </button>
              ))}
            </div>
          ) : (
            <button className="on-chip" onClick={() => go(undefined)} data-cursor-label="EXPLORE">
              <span className="on-dot" style={{ background: station.color, boxShadow: `0 0 8px ${station.color}` }} />
              Fly to the career sun
            </button>
          )}
        </div>
      )}
      <div className="on-bar">
        <span className="on-title">
          <Orbit size={11} /> ORBITS
        </span>
        {STATIONS.map((s) => (
          <button
            key={s.id}
            className={`on-station ${open === s.id ? "active" : ""}`}
            style={{ "--od": s.color } as CSSProperties}
            onClick={() => {
              audio.blip("click");
              setOpen(open === s.id ? null : s.id);
            }}
            aria-expanded={open === s.id}
            aria-haspopup="menu"
          >
            {s.label}
          </button>
        ))}
      </div>


    </div>
  );
}
