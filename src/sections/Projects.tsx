import { motion } from "framer-motion";
import { Download, ExternalLink, Github } from "lucide-react";
import SpotlightCard from "../components/SpotlightCard";
import { projects } from "../data/projects";
import { usePortfolioStore } from "../store/portfolioStore";
import { audio } from "../lib/audio";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

/** Cursor-following glow per project theme — the SpotlightCard animation. */
const spotlightFor = (theme: string): string => {
  switch (theme) {
    case "cyan":
      return "rgba(0, 229, 255, 0.22)";
    case "amber":
      return "rgba(251, 191, 36, 0.22)";
    case "magenta":
      return "rgba(232, 121, 249, 0.22)";
    case "blue":
      return "rgba(96, 165, 250, 0.22)";
    case "violet":
      return "rgba(167, 139, 250, 0.24)";
    case "nightlight":
      return "rgba(79, 111, 255, 0.28)";
    default:
      return "rgba(0, 229, 255, 0.2)";
  }
};

export function Projects() {
  const setHoloCard = usePortfolioStore((s) => s.setHoloCard);
  const setFocusedBody = usePortfolioStore((s) => s.setFocusedBody);

  const openDetail = (id: string) => {
    audio.blip("select");
    setHoloCard({ kind: "project", id });
    setFocusedBody(null);
  };

  return (
    <section id="projects" className="section" style={{ alignItems: "flex-start" }}>
      <div className="section-inner">
        <motion.div {...fadeUp} className="section-head">
          <span className="eyebrow">SELECTED WORK</span>
          <h2 className="h-xl" style={{ marginTop: 14 }}>
            {projects.length} projects, <span className="text-grad">all shipped</span>
          </h2>
          <p className="section-sub">
            Every project here is deployed live — most with public source code on GitHub. Select any card to open the details.
          </p>
        </motion.div>

        <div className="proj-grid">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              className={p.release ? "proj-release" : undefined}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.06 }}
              style={{ height: "100%" }}
            >
              <SpotlightCard
                className="glass proj-card"
                spotlightColor={spotlightFor(p.visualTheme)}
                onClick={() => openDetail(p.id)}
                data-cursor-label="OPEN"
              >
              <div className="pc-top">
                <span className="pc-idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="chip tone-cyan">{p.category}</span>
              </div>
              {p.release && (
                <button type="button" className="release-art" aria-label={`View ${p.title} details`}>
                  <img src={p.release.artwork} width="480" height="480" alt="" loading="lazy" />
                </button>
              )}
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="proj-tags">
                {p.technologies.slice(0, 4).map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="proj-actions" onClick={(e) => e.stopPropagation()}>
                {p.liveUrl && (
                  <a
                    className="btn btn-sm btn-primary"
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="LAUNCH"
                    onClick={() => audio.blip("select")}
                  >
                    <ExternalLink size={12} /> {p.release ? "PLAY ONLINE" : p.id === "nightlight" ? "ENTER NIGHTLIGHT" : "LIVE"}
                  </a>
                )}
                {(p.release || p.githubUrl) && (
                  <a
                    className="btn btn-sm"
                    href={p.release?.downloads ?? p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label={p.release ? "GET" : "CODE"}
                    onClick={() => audio.blip("click")}
                  >
                    {p.release ? <><Download size={12} /> DOWNLOADS</> : <><Github size={12} /> GITHUB</>}
                  </a>
                )}
              </div>
            </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
