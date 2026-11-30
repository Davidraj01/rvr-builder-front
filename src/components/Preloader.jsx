import { useEffect, useState } from "react";
import { BRAND, rvrLogo } from "../data";

// Short branded splash, shown once per browser session.
export default function Preloader({ onDone }) {
  const seen = (() => { try { return sessionStorage.getItem("rvr_splash"); } catch { return "1"; } })();
  const [phase, setPhase] = useState(seen ? "gone" : "show");
  useEffect(() => {
    if (phase === "gone") { onDone?.(); return; }
    try { sessionStorage.setItem("rvr_splash", "1"); } catch { /* ignore */ }
    const a = setTimeout(() => setPhase("out"), 1500);
    const b = setTimeout(() => { setPhase("gone"); onDone?.(); }, 2200);
    return () => { clearTimeout(a); clearTimeout(b); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (phase === "gone") return null;
  return (
    <div aria-hidden="true" className={`preloader ${phase === "out" ? "out" : ""}`}>
      <div className="preloader-glow" />
      <img src={rvrLogo} alt="" className="preloader-logo" />
      <p className="preloader-name">{BRAND.name}</p>
      <p className="preloader-tag">{BRAND.tagline}</p>
      <div className="preloader-bar"><div /></div>
    </div>
  );
}
