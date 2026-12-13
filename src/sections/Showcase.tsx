import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Globe, Lock } from "lucide-react";
import { usePortfolioStore } from "../store/portfolioStore";
import { audio } from "../lib/audio";
import "./Showcase.css";

export const LIVE_SITE_URL = "https://sagar-web-package.vercel.app/";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
};

function openLive() {
  audio.blip("select");
  window.open(LIVE_SITE_URL, "_blank", "noopener,noreferrer");
}

export function Showcase() {
  const reduceMotion = useReducedMotion();
  const storeReduced = usePortfolioStore((s) => s.reducedMotion);
  const still = reduceMotion || storeReduced;

  return (
    <section id="showcase" className="section showcase" aria-label="Live website showcase">
      <div className="section-inner showcase-inner">
        <motion.div {...(still ? {} : fadeUp)} className="section-head showcase-head">
          <span className="eyebrow">WEB DEVELOPMENT</span>
          <h2 className="h-xl showcase-title">
            Sagar Web Package
          </h2>
          <p className="section-sub">
            Five website development packages, with scope, delivery details and a quote request.
          </p>
        </motion.div>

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

      </div>
    </section>
  );
}
