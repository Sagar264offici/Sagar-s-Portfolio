import { motion } from "framer-motion";
import { TechLogoMark } from "../components/techLogos";
import { skillBodyKey } from "../three/bodyData";
import { skillCategories } from "../data/skills";
import { usePortfolioStore } from "../store/portfolioStore";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

export function Skills() {
  const setHoloCard = usePortfolioStore((s) => s.setHoloCard);
  const setFocusedBody = usePortfolioStore((s) => s.setFocusedBody);

  const built = skillCategories.find((c) => c.id === "built")!;
  const foundation = skillCategories.find((c) => c.id === "foundation")!;
  const exploring = skillCategories.find((c) => c.id === "exploring")!;

  const renderPanel = (cat: typeof built, delay: number) => (
    <motion.div
      {...fadeUp}
      transition={{ ...fadeUp.transition, delay }}
      className="glass skill-panel corner-lines"
      style={{ borderColor: `color-mix(in srgb, ${cat.color} 28%, transparent)` }}
    >
      <div className="sp-head">
        <span className="orb" style={{ color: cat.color, background: cat.color }} />
        <h3>{cat.headline}</h3>
      </div>
      <p className="sp-blurb">{cat.blurb}</p>
      <div className="skill-list">
        {cat.skills.map((skill) => (
          <div
            key={skill.name}
            className="skill-row"
            role="button"
            tabIndex={0}
            data-cursor-label="INSPECT"
            onClick={() => {
              setHoloCard({ kind: "skill", id: skill.name });
              setFocusedBody(skillBodyKey(skill.name));
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setHoloCard({ kind: "skill", id: skill.name });
                setFocusedBody(skillBodyKey(skill.name));
              }
            }}
          >
            <span className="sr-name">
              <TechLogoMark name={skill.name} size={15} />
              {skill.name}
            </span>
            <span className="sr-note">{skill.note}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="section" style={{ alignItems: "flex-start" }}>
      <div className="section-inner">
        <motion.div {...fadeUp} className="section-head">
          <span className="eyebrow">SKILLS</span>
          <h2 className="h-xl" style={{ marginTop: 14 }}>
            Tools I use and what I’m learning
          </h2>
        </motion.div>

        <div className="skills-legend" aria-hidden>
          {skillCategories.map((c) => (
            <div key={c.id} className="lg-item">
              <span className="lg-dot" style={{ background: c.color, boxShadow: `0 0 10px ${c.color}` }} />
              {c.label}
            </div>
          ))}
        </div>

        <div className="skills-grid">
          {renderPanel(built, 0)}
          {renderPanel(foundation, 0.08)}
          {renderPanel(exploring, 0.16)}
        </div>
      </div>
    </section>
  );
}
