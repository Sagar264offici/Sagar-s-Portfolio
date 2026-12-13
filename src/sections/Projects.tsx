import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { projects } from "../data/projects";
import { usePortfolioStore } from "../store/portfolioStore";
import { audio } from "../lib/audio";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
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
            Selected projects
          </h2>
          <p className="section-sub">
            Web applications, prototypes and interactive experiments.
          </p>
        </motion.div>

        <div className="proj-grid">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.06 }}
              style={{ height: "100%" }}
            >
              <article className="glass proj-card" style={{ height: "100%", cursor: "default", transform: "none", boxShadow: "none" }}>
              <div className="pc-top">
                <span className="pc-idx">{p.status === "LIVE" ? "Live" : p.status === "PROTOTYPE" ? "Prototype" : "Experiment"}</span>
                <span className="chip">{p.category}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="proj-tags">
                {p.technologies.slice(0, 4).map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="proj-actions">
                <button type="button" className="btn btn-sm" onClick={() => openDetail(p.id)}>Details</button>
                {p.liveUrl && (
                  <a
                    className="btn btn-sm btn-primary"
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="LAUNCH"
                    onClick={() => audio.blip("select")}
                  >
                    <ExternalLink size={12} /> {p.status === "PROTOTYPE" || p.status === "EXPERIMENT" ? "Demo" : "Visit"}
                  </a>
                )}
                {p.githubUrl && (
                  <a
                    className="btn btn-sm"
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="CODE"
                    onClick={() => audio.blip("click")}
                  >
                    <Github size={12} /> Source
                  </a>
                )}
              </div>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
