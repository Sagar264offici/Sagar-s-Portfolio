import { AnimatePresence, motion } from "framer-motion";
import { usePortfolioStore } from "../store/portfolioStore";

function microcopy(progress: number): string {
  if (progress < 0.12) return "CAREER ORBIT: ACTIVE";
  if (progress < 0.28) return "PERSONNEL SIGNAL: LOCKED";
  if (progress < 0.48) return "PROJECT MATRIX: SYNCHRONIZED";
  if (progress < 0.62) return "SKILL ORBITS: CALIBRATED";
  if (progress < 0.74) return "GITHUB LINK: CONNECTED";
  if (progress < 0.85) return "TRAJECTORY: TRACKED";
  return "EXPERIMENTAL SYSTEMS: ONLINE";
}

export function Hud() {
  // Subscribe to the *displayed* values, not the raw progress. The store
  // updates every scroll frame; selecting the derived percentage and
  // microcopy keeps this component from re-rendering 60×/s when neither
  // visible string changed.
  const pct = usePortfolioStore((s) => Math.round(s.scrollProgress * 100));
  const copy = usePortfolioStore((s) => microcopy(s.scrollProgress));
  const quality = usePortfolioStore((s) => s.quality);
  const secret = usePortfolioStore((s) => s.secretMode);
  const githubSource = usePortfolioStore((s) => s.github.source);
  const systemMessage = usePortfolioStore((s) => s.systemMessage);
  const systemMessageKey = usePortfolioStore((s) => s.systemMessageKey);

  return (
    <>
<<<<<<< HEAD
=======
      <div className="hud" aria-hidden>
        <div className="row">
          <span className="dot" style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--green)", boxShadow: "0 0 8px var(--green)" }} />
          <span>SYSTEM STATUS: <span className="val">ONLINE</span></span>
        </div>
        <div className="row">
          <span>{copy}</span>
        </div>
        <div className="row">
          <span>RENDER: <span className="val">{quality.toUpperCase()}</span></span>
        </div>
        <div className="row">
          <span>GITHUB: <span className="val">{githubSource === "live" ? "LIVE" : githubSource === "fallback" ? "OFFLINE CACHE" : "UNREACHABLE"}</span></span>
        </div>
      </div>

      <div className="hud-corner" aria-hidden>
        <span>UNIVERSE MAP {pct}%</span>
      </div>

>>>>>>> 228bdbd (hacakthon added)
      {secret && (
        <div className="secret-badge" role="status">
          DEV SECRET MODE
        </div>
      )}

      <AnimatePresence>
        {systemMessage && (
          <motion.div
            key={systemMessageKey}
            className="sys-msg"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            role="status"
          >
            {systemMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
