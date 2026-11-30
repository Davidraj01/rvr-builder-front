import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown, ChevronLeft, ChevronRight, ArrowRight, Plus, Building2, Hammer,
  MessageSquare, PencilRuler, KeyRound, ShieldCheck, MapPin, Layers
} from "lucide-react";
import Reveal from "../components/Reveal";
import Tilt from "../components/Tilt";
import Counter from "../components/Counter";
import Lightbox from "../components/Lightbox";
import { SlideLayers, SlideDots, useSlides } from "../components/HeroSlides";
import { useQuote } from "../components/Quote";
import VideoShowcase from "../components/VideoShowcase";
import { BRAND, CONTACT, services, projects, pillars, images } from "../data";

function Hero() {
  const [i, setI] = useSlides(0);
  const openQuote = useQuote();
  const copy = useRef(null);
  const glow = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const on = () => {
      const y = Math.min(window.scrollY, 700);
      if (copy.current) { copy.current.style.transform = `translateY(${y * 0.22}px)`; copy.current.style.opacity = String(1 - y / 900); }
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const lines = [["Building", "Your", "Vision."], ["Crafting", "Your", "Future."]];
  let k = 0;
  return (
    <section
      className="hero"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const g = glow.current;
        if (g) { g.style.setProperty("--hx", `${e.clientX - r.left}px`); g.style.setProperty("--hy", `${e.clientY - r.top}px`); g.style.opacity = 1; }
      }}
      onPointerLeave={() => { if (glow.current) glow.current.style.opacity = 0; }}
    >
      <SlideLayers i={i} />
      <div className="hero-shade" />
      <div className="hero-grain" aria-hidden="true" />
      <div ref={glow} className="hero-glow" aria-hidden="true" />
      {[["12%", "18%", 0], ["78%", "14%", 0.8], ["88%", "48%", 1.6], ["62%", "30%", 2.4], ["30%", "10%", 1.2]].map(([l, t, d], n) => (
        <Plus key={n} className="twinkle lg" style={{ left: l, top: t, animationDelay: `${d}s` }} aria-hidden="true" />
      ))}
      <div ref={copy} className="wrap hero-copy">
        <p className="hero-eyebrow animate-wordIn">{BRAND.name} · {BRAND.short}</p>
        <h1 aria-label="Building Your Vision. Crafting Your Future.">
          {lines.map((line, li) => (
            <span key={li} className="h1-line">
              {line.map((w, n) => {
                const delay = 0.05 + (k++) * 0.07;
                return <span key={w} className={`word animate-wordIn ${n === line.length - 1 ? "text-gradient-light" : ""}`} style={{ animationDelay: `${delay}s` }}>{w}</span>;
              })}
            </span>
          ))}
        </h1>
        <p className="hero-lead animate-wordIn" style={{ animationDelay: ".45s" }}>Quality building construction and interior solutions designed around your needs, lifestyle, and vision.</p>
        <div className="hero-actions animate-wordIn" style={{ animationDelay: ".55s" }}>
          <Link to="/contact" className="btn btn-primary btn-shine lg">Start your project <ArrowRight size={17} /></Link>
          <button type="button" className="btn btn-glass lg" onClick={openQuote}>Get a free quote</button>
        </div>
        <div style={{ marginTop: "2.5rem" }}><SlideDots i={i} setI={setI} /></div>
      </div>
      <a href="#work" aria-label="Scroll down" className="scroll-cue"><ChevronDown size={28} /></a>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="wave" aria-hidden="true"><path d="M0,40 C240,90 480,0 720,30 C960,60 1200,90 1440,30 L1440,80 L0,80 Z" /></svg>
    </section>
  );
}

function WorkStrip() {
  const row = useRef(null);
  const go = (d) => row.current?.scrollBy({ left: d * 320, behavior: "smooth" });
  return (
    <section id="work" className="block" aria-label="Recent work">
      <div className="wrap strip-head">
        <Reveal dir="blur">
          <span className="eyebrow">Our work</span>
          <h2 className="sec-title">Spaces we have built and <span className="text-gradient">transformed</span></h2>
          <p className="sec-sub">A look at construction and interior projects from RVR Builders.</p>
        </Reveal>
        <div className="arrows">
          <button type="button" onClick={() => go(-1)} aria-label="Previous"><ChevronLeft size={20} /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next"><ChevronRight size={20} /></button>
        </div>
      </div>
      <div ref={row} className="strip no-scrollbar">
        {projects.map((p, n) => (
          <Link to="/projects" key={p.name} className="strip-card">
            <img src={p.image} alt="" loading="lazy" />
            <div className="strip-shade" />
            <span className="strip-num">{String(n + 1).padStart(2, "0")}</span>
            <span className="strip-info"><b>{p.name}</b><span>{p.category} <ArrowRight size={14} /></span></span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section className="band" aria-label="Why RVR Builders">
      <div className="wrap">
        <Reveal dir="blur" className="center narrow">
          <span className="eyebrow center-eyebrow">Why RVR Builders</span>
          <h2 className="sec-title">Built around <span className="text-gradient">what matters</span></h2>
          <p className="sec-sub">A professional approach to quality, design, execution, and customer experience.</p>
        </Reveal>
        <div className="grid g4 mt-lg">
          {pillars.map(({ icon: Icon, t, d, c }, n) => (
            <Reveal key={t} dir="zoom" delay={n * 90}>
              <article className="pillar">
                <span className="pillar-no" aria-hidden="true">{String(n + 1).padStart(2, "0")}</span>
                <span className={`pillar-ico ${c}`}><Icon size={24} aria-hidden="true" /></span>
                <h3>{t}</h3>
                <p>{d}</p>
                <span className={`pillar-bar ${c}`} />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesHome() {
  return (
    <section className="block wrap">
      <Reveal className="row-head">
        <div>
          <span className="eyebrow">What we do</span>
          <h2 className="sec-title">Complete solutions for <span className="text-gradient">your space</span></h2>
          <p className="sec-sub">From the first idea to the final finish, our services are built around quality, functionality, and your vision.</p>
        </div>
        <Link to="/services" className="btn btn-ghost">Explore all services <ArrowRight size={16} /></Link>
      </Reveal>
      <div className="grid g3 mt-lg">
        {services.slice(0, 6).map((s, n) => {
          const Icon = s.icon;
          return (
            <Reveal key={s.id} delay={n * 90}>
              <Link to={`/services#${s.id}`} className="spot lift svc-card">
                <span className="svc-top"><span className="svc-ico"><Icon size={22} /></span><span className="svc-no">{String(n + 1).padStart(2, "0")}</span></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="more">Read more <ArrowRight size={16} /></span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

const tiles = [
  { t: "Contemporary elevations", img: images.elevationNightRed, c: "t-big", d: "Modern facades designed and built with attention to every detail." },
  { t: "Bedrooms", img: images.designBedroomTv, c: "", d: "Calm, comfortable and made to measure." },
  { t: "Bathrooms", img: images.designBathroom, c: "", d: "Clean lines and practical layouts." },
  { t: "Wardrobes", img: images.designWardrobe, c: "", d: "Smart storage that fits your room." },
  { t: "Foyers", img: images.designFoyer, c: "", d: "A strong first impression at the door." },
  { t: "Living halls", img: images.siteHallWide, c: "t-wide", d: "Spacious, bright and finished with care." },
  { t: "False ceilings", img: images.siteCeilingSwing, c: "t-wide", d: "Layered lighting and detailing overhead." }
];
function Bento() {
  return (
    <section className="block wrap">
      <Reveal dir="blur">
        <span className="eyebrow">Inside and out</span>
        <h2 className="sec-title">Work that shows in the <span className="text-gradient">details</span></h2>
        <p className="sec-sub">From the elevation to the last interior finish.</p>
      </Reveal>
      <div className="bento mt-lg">
        {tiles.map((x, n) => (
          <Reveal key={x.t} dir="zoom" delay={n * 70} className={x.c}>
            <Tilt className="bento-tile">
              <img src={x.img} alt={x.t} loading="lazy" />
              <div className="bento-shade" />
              <div className="bento-text"><h3>{x.t}</h3><p>{x.d}</p></div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Spotlight() {
  const [idx, setIdx] = useState(null);
  const items = projects.filter((p) => p.category === "Construction");
  const row = useRef(null);
  const go = (d) => row.current?.scrollBy({ left: d * 380, behavior: "smooth" });
  return (
    <section className="spotlight" aria-labelledby="spot-h">
      <div className="blob b1" aria-hidden="true" /><div className="blob b2" aria-hidden="true" />
      <Reveal className="wrap row-head light">
        <div>
          <span className="eyebrow gold">Construction</span>
          <h2 id="spot-h" className="sec-title light">Homes built to <span className="text-gradient-light">stand the test of time</span></h2>
          <p className="sec-sub light">Elevations and completed residences. Swipe or use the arrows, then tap any photo to see it full size.</p>
        </div>
        <div className="arrows on-dark">
          <button type="button" onClick={() => go(-1)} aria-label="Previous"><ChevronLeft size={20} /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next"><ChevronRight size={20} /></button>
        </div>
      </Reveal>
      <div ref={row} className="carousel no-scrollbar">
        {items.map((p, n) => (
          <button type="button" key={p.name} className="car-card" onClick={() => setIdx(n)} aria-label={`Open ${p.name}`}>
            <img src={p.image} alt={p.name} loading="lazy" />
            <span className="car-cap">{p.name}</span>
          </button>
        ))}
      </div>
      <div className="wrap" style={{ marginTop: "2rem" }}><Link to="/projects" className="btn btn-glass">View all projects <ArrowRight size={16} /></Link></div>
      {idx !== null && <Lightbox items={items} index={idx} onChange={setIdx} onClose={() => setIdx(null)} />}
    </section>
  );
}

function Who() {
  return (
    <section className="block wrap">
      <div className="split">
        <div>
          <Reveal dir="blur">
            <span className="eyebrow">Who we are</span>
            <h2 className="sec-title">Building spaces that stand the <span className="text-gradient">test of time</span></h2>
          </Reveal>
          <Reveal delay={100}><p className="lead">RVR Builders is committed to delivering quality construction and interior solutions with a focus on thoughtful design, skilled execution, and customer satisfaction.</p></Reveal>
          <Reveal delay={200}>
            <ul className="checks">
              {["Quality at every stage of the project", "Construction and interiors under one roof", "Your requirements and vision at the centre"].map((t) => <li key={t}><ShieldCheck size={20} />{t}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={300}><Link to="/about" className="btn btn-primary btn-shine lg" style={{ marginTop: "2rem" }}>Discover RVR Builders <ArrowRight size={16} /></Link></Reveal>
        </div>
        <div className="mosaic">
          <Reveal dir="zoom" className="m1"><Tilt className="m-img"><img src={images.siteExterior} alt="Completed RVR Builders residence" loading="lazy" /></Tilt></Reveal>
          <Reveal dir="zoom" delay={120} className="m2"><Tilt className="m-img"><img src={images.designBedroom} alt="Bedroom interior" loading="lazy" /></Tilt></Reveal>
          <Reveal dir="zoom" delay={240} className="m3"><Tilt className="m-img"><img src={images.siteLivingTv} alt="Living room and TV unit" loading="lazy" /></Tilt></Reveal>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { icon: Hammer, to: services.length, label: "Construction and interior services" },
    { icon: Layers, to: projects.length, label: "Projects showcased on this site" },
    { icon: Building2, text: "2-in-1", label: "Construction and interiors under one roof" },
    { icon: MapPin, text: "Arani", label: "Based in Tamil Nadu" }
  ];
  return (
    <section className="stats">
      <div className="dots" aria-hidden="true" />
      <dl className="wrap stats-grid">
        {stats.map(({ icon: Icon, to, text, label }, n) => (
          <Reveal key={label} delay={n * 100} className="center">
            <Icon size={28} className="stat-ico" aria-hidden="true" />
            <dd>{text ? text : <Counter to={to} />}</dd>
            <dt>{label}</dt>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

const steps = [
  { icon: MessageSquare, t: "Share your requirement", d: "Tell us about your construction or interior project through the quote form, a call or WhatsApp." },
  { icon: PencilRuler, t: "Plan and design", d: "We understand your idea, plan it carefully and shape it into a practical design." },
  { icon: KeyRound, t: "Build and finish", d: "Skilled execution from construction to final finishing, delivered with care." }
];
function Steps() {
  return (
    <section className="block wrap">
      <Reveal className="center"><span className="eyebrow center-eyebrow">How we work</span><h2 className="sec-title">From idea to finished space</h2></Reveal>
      <ol className="steps">
        <div className="steps-line" aria-hidden="true" />
        {steps.map(({ icon: Icon, t, d }, n) => (
          <Reveal as="li" key={t} delay={n * 140} className="step">
            <span className="step-ico"><Icon size={28} /><em>{n + 1}</em></span>
            <h3>{t}</h3>
            <p>{d}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

export function Cta() {
  const openQuote = useQuote();
  return (
    <section className="cta">
      <div className="blob b1" aria-hidden="true" /><div className="blob b2" aria-hidden="true" />
      <Reveal className="wrap cta-in">
        <span className="eyebrow gold center-eyebrow">Let’s build together</span>
        <h2>Ready to build your <span className="text-gradient-light">dream space?</span></h2>
        <p>Send us your requirement and our team will get in touch with you.</p>
        <div className="cta-actions">
          <button type="button" className="btn btn-primary btn-shine lg" onClick={openQuote}>Get a free quote <ArrowRight size={16} /></button>
          <a className="btn btn-glass lg" href={`tel:+${CONTACT.phoneRaw}`}>Call {CONTACT.phone}</a>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return <><Hero /><WorkStrip /><Pillars /><ServicesHome /><Bento /><Spotlight /><VideoShowcase /><Who /><Stats /><Steps /><Cta /></>;
}
