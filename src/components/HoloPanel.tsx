import { useEffect } from "react";
import { Download, ExternalLink, Github, Music, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { usePortfolioStore } from "../store/portfolioStore";
import { getProjectById } from "../data/projects";
import { allSkills } from "../data/skills";
import { audio } from "../lib/audio";
import { TechLogoMark } from "./techLogos";

export function HoloPanel() {
  const card = usePortfolioStore((s) => s.holoCard);
  const setHoloCard = usePortfolioStore((s) => s.setHoloCard);
  const setFocusedBody = usePortfolioStore((s) => s.setFocusedBody);
  const scrollToProjects = () => {
    setHoloCard(null);
    setFocusedBody(null);
    const el = document.getElementById("projects");
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: Element, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(el!, { offset: 0, duration: 1.2 });
    else el?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (!card) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setHoloCard(null);
        setFocusedBody(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card, setHoloCard, setFocusedBody]);

  const close = () => {
    audio.blip("click");
    setHoloCard(null);
    setFocusedBody(null);
  };

  const project = card?.kind === "project" ? getProjectById(card.id) : undefined;
  const skill = card?.kind === "skill" ? allSkills.find((s) => s.name === card.id) : undefined;

  return (
    <AnimatePresence>
      {card && (project || skill) && (
        <motion.div
          className="project-panel"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          role="dialog"
          aria-modal="true"
          aria-label={project ? `Project: ${project.title}` : `Skill: ${skill?.name}`}
        >
          <motion.div
            className="pp-card corner-lines"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <button className="pp-close" onClick={close} aria-label="Close">
              <X size={16} />
            </button>

            {project ? (
              <>
                <div className="pp-kicker">PROJECT — {project.category.toUpperCase()}</div>
                <h2>{project.title}</h2>
                <span className="pp-status">● {project.status}</span>
                <p className="muted" style={{ margin: 0, fontSize: "var(--text-base)", lineHeight: 1.7 }}>
                  {project.description}
                </p>

                {/* NightLight: subtitle + curated feature grid */}
                {project.id === "nightlight" && (
                  <div style={{ marginTop: "var(--sp-4)", marginBottom: "var(--sp-3)" }}>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.2em", color: "#8b9cff", textTransform: "uppercase", marginBottom: 8 }}>
                      <Music size={12} style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }} />
                      FEEL IT
                    </div>
                    <div className="proj-tags">
                      {project.technologies.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pp-sections">
                  <div className="pp-block">
                    <h4>WHAT IT DOES</h4>
                    <p>{project.purpose}</p>
                  </div>
                  {project.whyBuilt && (
                    <div className="pp-block">
                      <h4>WHY I BUILT IT</h4>
                      <p>{project.whyBuilt}</p>
                    </div>
                  )}
                  {project.id !== "nightlight" && (
                    <div className="pp-block">
                      <h4>TECH STACK</h4>
                      <div className="proj-tags">
                        {project.technologies.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="pp-block">
                    <h4>KEY FEATURES</h4>
                    <ul>
                      {project.capabilities.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pp-actions">
                  {project.liveUrl && (
                    <a className="btn btn-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer" data-cursor-label="LAUNCH">
                      {project.release ? "PLAY ONLINE" : project.id === "nightlight" ? "ENTER NIGHTLIGHT" : "LAUNCH LIVE PROJECT"} <ExternalLink size={14} />
                    </a>
                  )}
                  {(project.release || project.githubUrl) && (
                    <a className="btn" href={project.release?.downloads ?? project.githubUrl} target="_blank" rel="noopener noreferrer" data-cursor-label={project.release ? "GET" : "CODE"}>
                      {project.release ? <><Download size={14} /> DOWNLOADS</> : <><Github size={14} /> OPEN SOURCE</>}
                    </a>
                  )}
                </div>
              </>
            ) : skill ? (
              <>
                <div className="pp-kicker">SKILL BODY — {skill.tier.toUpperCase()} TIER</div>
                <h2 className="pp-skill-title"><TechLogoMark name={skill.name} size={30} />{skill.name}</h2>
                <span className="pp-status" style={{ color: "var(--cyan)", borderColor: "rgba(34,211,238,0.35)" }}>
                  ● {skill.tier === "built" ? "BUILT WITH" : skill.tier === "foundation" ? "FOUNDATION" : "EXPLORING"}
                </span>
                <p className="muted" style={{ margin: 0, fontSize: "var(--text-base)", lineHeight: 1.7 }}>
                  {skill.note}
                </p>
                <div className="pp-sections">
                  {skill.confidence !== undefined && (
                    <div className="pp-block">
                      <h4>SELF-ASSESSED CONFIDENCE</h4>
                      <p><strong>{Math.round(skill.confidence * 100)}%</strong> based on hands-on use.</p>
                    </div>
                  )}
                  <div className="pp-block">
                    <h4>PROJECT EXPERIENCE</h4>
                    {skill.projects.length ? (
                      <ul>
                        {skill.projects.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>
                        Still learning — no shipped project using this yet.
                      </p>
                    )}
                  </div>
                </div>
                <div className="pp-actions">
                  <button className="btn btn-primary" onClick={scrollToProjects} data-cursor-label="GO">
                    VIEW PROJECTS
                  </button>
                  <a className="btn" href="https://github.com/Sagar264offici" target="_blank" rel="noopener noreferrer" data-cursor-label="CODE">
                    <Github size={14} /> VIEW GITHUB
                  </a>
                </div>
              </>
            ) : null}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
