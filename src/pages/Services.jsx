import { Link } from "react-router-dom";
import { ArrowRight, Building2, Sofa, Ruler } from "lucide-react";
import Reveal from "../components/Reveal";
import PageHero from "../components/PageHero";
import { useQuote } from "../components/Quote";
import { Cta } from "./Home";
import { services } from "../data";

export default function Services() {
  const openQuote = useQuote();
  return (
    <>
      <PageHero
        eyebrow="OUR SERVICES"
        title="Complete Construction & Interior Solutions."
        crumb="Services"
        accent={2}
        start={4}
        text="From planning and construction to interiors and finishing, RVR Builders brings quality, functionality, and thoughtful design together under one roof."
        chips={[[Building2, "Construction"], [Sofa, "Interiors"], [Ruler, "Renovation"]]}
      />

      <section className="block wrap">
        <div className="intro-grid">
          <Reveal dir="blur">
            <span className="eyebrow">What we do</span>
            <h2 className="sec-title">Solutions built around your <span className="text-gradient">vision</span></h2>
          </Reveal>
          <Reveal delay={120}><p className="lead">Whether you are planning a new home, commercial space, renovation, or complete interiors, our services are designed to take your project from idea to finished space with a clear and professional approach.</p></Reveal>
        </div>
        <div className="grid g2 mt-lg">
          {services.map((s, n) => (
            <Reveal key={s.id} dir="zoom" delay={(n % 2) * 100}>
              <article id={s.id} className="show-card">
                <img src={s.image} alt={s.title} loading="lazy" />
                <div className="show-shade" />
                <span className="show-arrow"><ArrowRight size={19} /></span>
                <div className="show-text">
                  <span>{String(n + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="wrap bottom-grid">
          <Reveal dir="blur">
            <span className="eyebrow">From idea to execution</span>
            <h2 className="sec-title">One team. <span className="text-gradient">Complete solutions.</span></h2>
            <p className="lead">From concept and planning to construction, interiors, and final finishing, RVR Builders focuses on creating spaces that are practical, elegant, and built to last.</p>
          </Reveal>
          <Reveal dir="right">
            <div className="contact-box">
              <span>START YOUR PROJECT</span>
              <h3>Let’s discuss your construction or interior requirements.</h3>
              <div className="contact-box-actions">
                <button type="button" className="btn btn-primary btn-shine" onClick={openQuote}>Get a quote <ArrowRight size={16} /></button>
                <Link to="/contact" className="btn btn-glass">Contact us</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Cta />
    </>
  );
}
