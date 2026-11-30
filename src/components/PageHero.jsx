import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Plus, MapPin, Layers, ArrowUpRight } from "lucide-react";
import { SlideLayers, SlideDots, useSlides } from "./HeroSlides";
import { useQuote } from "./Quote";
import Counter from "./Counter";
import { projects, services } from "../data";

// Same look as the home hero, for inner pages: photo, gradient, blueprint marks, breadcrumb, wave edge.
// `accent` = how many trailing words of the title get the gold gradient.
export default function PageHero({ eyebrow, title, crumb, text, accent = 2, start = 0, chips = [], children }) {
  const bg = useRef(null);
  const copy = useRef(null);
  const openQuote = useQuote();
  const [i, setI] = useSlides(start);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const on = () => {
      const y = Math.min(window.scrollY, 600);
      if (bg.current) bg.current.style.transform = `translateY(${y * 0.25}px) scale(1.12)`;
      if (copy.current) { copy.current.style.transform = `translateY(${y * 0.15}px)`; copy.current.style.opacity = String(1 - y / 700); }
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const words = title.split(" ");
  return (
    <section className="page-hero">
      <div ref={bg} className="page-hero-bg" style={{ transform: "scale(1.12)" }}><SlideLayers i={i} /></div>
      <div className="hero-shade" />
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-sheen" aria-hidden="true" />
      {[["72%", "20%", 34, 0], ["90%", "78%", 22, 1.2], ["47%", "84%", 26, 2.2], ["62%", "8%", 18, 0.6]].map(([l, t, z, d], n) => (
        <span key={n} className="float-sq" style={{ left: l, top: t, width: z, height: z, animationDelay: `${d}s` }} aria-hidden="true" />
      ))}
      {[["6%", "70%", 0], ["82%", "18%", 0.9], ["92%", "58%", 1.7], ["55%", "12%", 2.4], ["30%", "8%", 1.1], ["68%", "88%", 0.4], ["96%", "30%", 2.9], ["18%", "92%", 1.9]].map(([l, t, d], n) => (
        <Plus key={n} className="twinkle" style={{ left: l, top: t, animationDelay: `${d}s` }} aria-hidden="true" />
      ))}
      <svg className="blueprint" viewBox="0 0 400 310" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {[
          "M10 270 H390",
          "M50 270 V120 H260 V270",
          "M110 120 V56 H340 V120",
          "M340 120 V270 H260",
          "M140 78 H205 V110 H140 Z|w",
          "M240 78 H310 V110 H240 Z|w",
          "M72 150 H132 V212 H72 Z|w",
          "M168 270 V168 H232 V270",
          "M24 120 H36 M30 120 V270 M24 270 H36",
          "M50 290 H260 M50 284 V296 M260 284 V296"
        ].map((d, n) => (
          <path key={n} d={d.split("|")[0]} pathLength="1" className={d.endsWith("|w") ? "bp bpw" : "bp"} style={{ animationDelay: `${0.5 + n * 0.28}s` }} />
        ))}
      </svg>
      <div className="aurora-blob" aria-hidden="true" />
      <div ref={copy} className="wrap page-hero-copy">
        <nav aria-label="Breadcrumb" className="glass-chip crumb animate-wordIn">
          <Link to="/">Home</Link><ChevronRight size={16} aria-hidden="true" /><span>{crumb || title}</span>
        </nav>
        {eyebrow && <p className="hero-eyebrow animate-wordIn" style={{ animationDelay: ".1s" }}>{eyebrow}</p>}
        <h1 aria-label={title}>
          {words.map((w, n) => (
            <span key={n} className="word-mask" aria-hidden="true">
              <span className={`word-up ${n >= words.length - accent ? "text-gradient-light" : ""}`} style={{ animationDelay: `${0.25 + n * 0.09}s` }}>{w}&nbsp;</span>
            </span>
          ))}
        </h1>
        <span className="title-bar" aria-hidden="true" />
        {text && <p className="hero-lead animate-wordIn" style={{ animationDelay: ".35s" }}>{text}</p>}
        {chips.length > 0 && (
          <ul className="chip-row">
            {chips.map(([Icon, label], n) => (
              <li key={label} className="glass-chip animate-popIn" style={{ animationDelay: `${0.7 + n * 0.12}s` }}><Icon size={16} aria-hidden="true" />{label}</li>
            ))}
          </ul>
        )}
        {children && <div className="animate-wordIn" style={{ animationDelay: ".5s", marginTop: "1.75rem" }}>{children}</div>}
        <div className="animate-wordIn" style={{ animationDelay: ".6s", marginTop: "2rem" }}><SlideDots i={i} setI={setI} /></div>
        <div className="hero-bar">
          <div className="hb-item"><span className="hb-ico"><MapPin size={20} aria-hidden="true" /></span><span><b>Arani</b><small>Tamil Nadu</small></span></div>
          <div className="hb-item"><span className="hb-ico"><Layers size={20} aria-hidden="true" /></span><span><b><Counter to={projects.length} /></b><small>Projects showcased</small></span></div>
          <button type="button" className="hb-cta" onClick={openQuote}>Start your project<ArrowUpRight size={18} aria-hidden="true" /></button>
        </div>
      </div>
      <div className="hero-marquee" aria-hidden="true">
        <div className="mq-track">
          {[...services, ...services].map((sv, n) => (<span key={n}><Plus size={14} />{sv.title}</span>))}
        </div>
      </div>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="wave" aria-hidden="true"><path d="M0,40 C240,90 480,0 720,30 C960,60 1200,90 1440,30 L1440,80 L0,80 Z" /></svg>
    </section>
  );
}
