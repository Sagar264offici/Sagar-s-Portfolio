import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  Blocks,
  ExternalLink,
  Globe,
  Layers,
  Lock,
  Palette,
  Plug,
  Rocket,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import SpotlightCard from "../components/SpotlightCard";
import { scrollToSection, usePortfolioStore } from "../store/portfolioStore";
import { audio } from "../lib/audio";
import "./Showcase.css";

export const LIVE_SITE_URL = "https://sagar-web-package.vercel.app/";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
};

const capabilities = [
  {
    icon: Atom,
    title: "React Development",
    copy: "Component-based, scalable frontend architecture.",
    color: "rgba(0, 229, 255, 0.12)",
  },
  {
    icon: Palette,
    title: "Modern UI / UX",
    copy: "Clear visual hierarchy and purposeful interface design.",
    color: "rgba(232, 121, 249, 0.10)",
  },
  {
    icon: Sparkles,
    title: "Motion & Interaction",
    copy: "Smooth animations and micro-interactions without sacrificing usability.",
    color: "rgba(139, 92, 246, 0.12)",
  },
  {
    icon: Smartphone,
    title: "Responsive Development",
    copy: "Layouts designed for desktop, tablet, and mobile.",
    color: "rgba(52, 211, 153, 0.10)",
  },
  {
    icon: Rocket,
    title: "Production Deployment",
    copy: "Real deployment and production-ready implementation.",
    color: "rgba(251, 191, 36, 0.10)",
  },
  {
    icon: Zap,
    title: "Performance",
    copy: "Performance-conscious frontend implementation.",
    color: "rgba(34, 211, 238, 0.12)",
  },
  {
    icon: Plug,
    title: "Integrations",
    copy: "Forms, maps, WhatsApp flows, analytics and other practical integrations.",
    color: "rgba(59, 130, 246, 0.12)",
  },
  {
    icon: Blocks,
    title: "Custom Experiences",
    copy: "Ability to move beyond templates and build custom interfaces.",
    color: "rgba(232, 121, 249, 0.10)",
  },
];

const facts = [
  { k: "PROJECT TYPE", v: "Web Development Package Platform", color: "rgba(34, 211, 238, 0.10)" },
  { k: "STATUS", v: "● Live", live: true, color: "rgba(52, 211, 153, 0.12)" },
  { k: "STACK", v: "React + TypeScript + Tailwind + Framer Motion + Canvas", color: "rgba(139, 92, 246, 0.10)" },
  { k: "DEPLOYMENT", v: "Production / Vercel", color: "rgba(251, 191, 36, 0.08)" },
  { k: "FOCUS", v: "Responsive UI • UX • Motion • Performance", color: "rgba(232, 121, 249, 0.08)" },
];

function openLive() {
  audio.blip("select");
  window.open(LIVE_SITE_URL, "_blank", "noopener,noreferrer");
}

export function Showcase() {
  const reduceMotion = useReducedMotion();
  const storeReduced = usePortfolioStore((s) => s.reducedMotion);
  const still = reduceMotion || storeReduced;

  const anim = (delay = 0) =>
    still
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-70px" },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="showcase" className="section showcase" aria-label="Live website showcase">
      <div className="section-inner showcase-inner">
        <div className="showcase-glow" aria-hidden />

        {/* ── 02 · Section intro ─────────────────────────── */}
        <motion.div {...(still ? {} : fadeUp)} className="section-head showcase-head">
          <span className="eyebrow">LIVE WEBSITE • BUILT BY SAGAR</span>
          <h2 className="h-xl showcase-title">
            SEE WHAT I <span className="text-grad">CAN BUILD</span>
          </h2>
          <p className="section-sub">
            A real, live example of my web development work — combining modern UI, responsive
            design, interactive experiences, animations, and production deployment.
          </p>
          <p className="section-sub showcase-sub2">
            From focused business websites to custom interactive web experiences, I build
            websites designed to look good, feel fast, and work across devices.
          </p>
        </motion.div>

        {/* ── 03/04/05/06 · Browser showcase ─────────────── */}
        <motion.div
          {...(still
            ? {}
            : {
                initial: { opacity: 0, y: 44, scale: 0.96 },
                whileInView: { opacity: 1, y: 0, scale: 1 },
                viewport: { once: true, margin: "-70px" },
                transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
              })}
          className="browser-wrap"
        >
          <div className="browser-frame">
            {/* browser chrome */}
            <div className="browser-bar">
              <span className="traffic" aria-hidden>
                <i className="t-red" />
                <i className="t-yellow" />
                <i className="t-green" />
              </span>
              <span className="address" title={LIVE_SITE_URL}>
                <Lock size={11} aria-hidden />
                <span className="address-url">sagar-web-package.vercel.app</span>
              </span>
              <button
                className="address-open"
                onClick={openLive}
                aria-label="Open live website in a new tab"
                data-cursor-label="OPEN"
              >
                <ExternalLink size={12} aria-hidden />
                <span>LIVE</span>
              </button>
            </div>

            <a className="package-preview" href={LIVE_SITE_URL} target="_blank" rel="noopener noreferrer" aria-label="Visit Sagar Web Development Packages in a new tab" onClick={() => audio.blip("select")} data-cursor-label="OPEN">
              <div className="package-preview-nav" aria-hidden="true"><strong>SP <span>• PACKAGES</span></strong><span>Packages · Foundation · Growth · Contact</span></div>
              <div className="package-preview-hero">
                <div className="package-preview-copy">
                  <span className="package-preview-kicker">SAGAR PATHAK • WEB DEVELOPMENT • 01</span>
                  <h3>WEB<br />DEVELOPMENT<br /><span>PACKAGES</span></h3>
                  <p className="package-preview-tagline">Websites <em>built to work.</em></p>
                  <p>Professional websites for businesses, institutes and creators, designed for clarity, speed and real-world use.</p>
                  <span className="package-preview-action">View packages <ArrowUpRight size={16} aria-hidden /></span>
                </div>
                <img src="https://sagar-web-package.vercel.app/portrait.png" alt="Sagar Pathak with a glowing sphere of web technologies" loading="lazy" decoding="async" width={640} height={640} />
              </div>
            </a>
          </div>

          <div className="browser-caption">
            <span className="mono browser-name">
              <Globe size={12} aria-hidden /> SAGAR WEB PACKAGE
            </span>
            <a
              href={LIVE_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line mono"
              data-cursor-label="VISIT"
            >
              {LIVE_SITE_URL.replace("https://", "")} ↗
            </a>
          </div>
        </motion.div>

        {/* ── 11 · Project facts ─────────────────────────── */}
        <div className="facts-strip" role="list" aria-label="Project facts">
          {facts.map((f, i) => (
            <motion.div key={f.k} {...anim(i * 0.06)} role="listitem" style={{ display: "contents" }}>
              <SpotlightCard className="fact-card" spotlightColor={f.color}>
                <span className="fact-k mono">{f.k}</span>
                <span className={`fact-v ${f.live ? "fact-live" : ""}`}>{f.v}</span>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* ── 12 · Visual statement ──────────────────────── */}
        <motion.p {...anim(0)} className="showcase-statement" aria-label="Don't just see my projects. See what I can build.">
          DON&rsquo;T JUST SEE MY PROJECTS.
          <span className="stmt-accent"> SEE WHAT I CAN BUILD.</span>
        </motion.p>

        {/* ── 09/10 · Capabilities ───────────────────────── */}
        <motion.div {...anim(0)} className="cap-head">
          <span className="eyebrow">WHAT THIS DEMONSTRATES</span>
          <p className="section-sub">
            More than a static page — this is an example of how I approach real-world
            web development.
          </p>
        </motion.div>

        <div className="cap-grid">
          {capabilities.map((c, i) => (
            <motion.div key={c.title} {...anim(i * 0.05)} style={{ display: "contents" }}>
              <SpotlightCard className="capability-card" spotlightColor={c.color}>
                <span className="cap-icon" aria-hidden>
                  <c.icon size={17} />
                </span>
                <h3>{c.title}</h3>
                <p>{c.copy}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Demonstrated vs. capabilities */}
        <motion.div {...anim(0)} className="scope-split">
          <div className="glass corner-lines scope-card">
            <span className="eyebrow">DEMONSTRATED BY THIS WEBSITE</span>
            <ul>
              <li>Professional business-style websites</li>
              <li>Landing pages &amp; multi-page websites</li>
              <li>Portfolio &amp; creator websites</li>
              <li>Responsive UI with motion &amp; production deployment</li>
            </ul>
          </div>
          <div className="glass corner-lines scope-card">
            <span className="eyebrow">CAPABILITIES I CAN BUILD</span>
            <ul>
              <li>Institute &amp; creator platforms, dashboards</li>
              <li>Auth systems &amp; database-backed apps</li>
              <li>Booking systems, payments &amp; API integrations</li>
              <li>Automation workflows &amp; CMS-backed websites</li>
            </ul>
          </div>
        </motion.div>

        <p className="scope-note mono">
          <Layers size={11} aria-hidden /> Package &amp; pricing details live on the external
          website — this showcase is proof of skill, not a pricing page.
        </p>

        {/* ── 13 · CTA ───────────────────────────────────── */}
        <motion.div {...anim(0)} className="showcase-cta-wrap">
          <SpotlightCard className="showcase-cta" spotlightColor="rgba(34, 211, 238, 0.10)">
            <span className="eyebrow">LIKE WHAT YOU SEE?</span>
            <h2>
              LET&rsquo;S BUILD <span className="text-grad">SOMETHING REAL.</span>
            </h2>
            <p>
              Whether you need a focused business website, a polished portfolio, or a custom
              web application, let&rsquo;s turn the idea into a working product.
            </p>
            <div className="cta-row">
              <button
                className="btn btn-primary"
                onClick={() => {
                  audio.blip("select");
                  scrollToSection("contact");
                }}
                data-cursor-label="HIRE"
              >
                LET&rsquo;S WORK TOGETHER <ArrowRight size={14} aria-hidden />
              </button>
              <button
                className="btn"
                onClick={() => {
                  audio.blip("click");
                  scrollToSection("projects");
                }}
                data-cursor-label="VIEW"
              >
                VIEW MY PROJECTS <ArrowRight size={14} aria-hidden />
              </button>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
