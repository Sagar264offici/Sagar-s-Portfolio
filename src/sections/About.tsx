import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

const facts = [
  { k: "LOCATION", v: "Rishikesh, Uttarakhand, India" },
  { k: "DEGREE", v: "BSc Information Technology — Final Year" },
  { k: "WORK", v: "Web projects, interactive experiments, 3D simulations" },
  { k: "INTERESTS", v: "Cricket · Chess · Astronomy · Game dev · Learning" },
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="section-inner">
        <div className="about-grid">
          <motion.div {...fadeUp}>
            <div className="section-head">
              <span className="eyebrow">ABOUT</span>
              <h2 className="h-xl" style={{ marginTop: 14 }}>
                A little about me
              </h2>
            </div>
            <div className="about-copy">
              <p>
                I'm a final-year BSc IT student in Rishikesh. I build web applications with React,
                JavaScript and TypeScript, and experiment with 3D simulations and game development.
              </p>
              <p>
                Outside programming, I enjoy cricket, chess and astronomy.
              </p>
            </div>
            <ul className="about-facts">
              {facts.map((f) => (
                <li key={f.k}>
                  <b>{f.k}</b>
                  {f.v}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...fadeUp} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="glass corner-lines" style={{ padding: 22 }}>
              <span className="eyebrow" style={{ marginBottom: 10 }}>
                AVAILABILITY
              </span>
              <p className="mono" style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.8, margin: 0 }}>
                Open to internships, collaborative projects and remote work across India,
                including on-site opportunities in Uttarakhand.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
