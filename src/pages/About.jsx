import { Link } from "react-router-dom";
import { ArrowRight, Building2, Target, Eye, Sparkles } from "lucide-react";
import Reveal from "../components/Reveal";
import Tilt from "../components/Tilt";
import PageHero from "../components/PageHero";
import { Cta } from "./Home";
import { pillars, values, approach, images } from "../data";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT RVR BUILDERS"
        title="Built on Quality. Driven by Vision."
        crumb="About"
        accent={3}
        start={2}
        text="Creating thoughtfully designed and quality-built spaces that add lasting value."
        chips={[[Building2, "Construction"], [Sparkles, "Interiors"], [Target, "Customer focused"]]}
      />

      <section className="block wrap">
        <div className="split">
          <div>
            <Reveal dir="blur">
              <span className="eyebrow">Who we are</span>
              <h2 className="sec-title">Creating better spaces through <span className="text-gradient">construction &amp; design</span></h2>
            </Reveal>
            <Reveal delay={100}><p className="lead">At RVR Builders, we believe every space begins with an idea. Our approach is to understand that idea, plan it carefully, and transform it into a space that is practical, beautiful, and built to last.</p></Reveal>
            <Reveal delay={180}><p className="lead">We provide building construction and interior solutions with a commitment to quality, design, and customer satisfaction.</p></Reveal>
            <Reveal delay={260}><Link to="/contact" className="btn btn-primary btn-shine lg" style={{ marginTop: "1.5rem" }}>Start your project <ArrowRight size={16} /></Link></Reveal>
          </div>
          <Reveal dir="zoom"><Tilt className="about-img"><img src={images.designBedroomTv} alt="RVR Builders interior design" loading="lazy" /></Tilt></Reveal>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <Reveal dir="blur" className="center narrow">
            <span className="eyebrow center-eyebrow">Our approach</span>
            <h2 className="sec-title">A complete approach to <span className="text-gradient">every space</span></h2>
            <p className="sec-sub">From understanding your requirements to delivering the final space, we focus on quality, functionality, thoughtful design, and customer satisfaction.</p>
          </Reveal>
          <div className="grid g2 mt-lg">
            {approach.map(([t, d], n) => (
              <Reveal key={t} delay={n * 90}>
                <div className="spot lift approach-card">
                  <span className="approach-no">{String(n + 1).padStart(2, "0")}</span>
                  <div><h3>{t}</h3><p>{d}</p></div>
                  <ArrowRight size={20} className="approach-arrow" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="block wrap">
        <Reveal dir="blur" className="center narrow">
          <span className="eyebrow center-eyebrow">Purpose &amp; direction</span>
          <h2 className="sec-title">Our vision &amp; mission</h2>
          <p className="sec-sub">The principles that guide the way we design, build, and serve our customers.</p>
        </Reveal>
        <div className="grid g2 mt-lg">
          <Reveal dir="left">
            <div className="vm-card">
              <span className="vm-ico"><Eye size={22} /></span>
              <span className="eyebrow">Vision</span>
              <h3>Create spaces with <span className="text-gradient">lasting value.</span></h3>
              <p>To create thoughtfully designed and quality-built spaces that add lasting value to our customers.</p>
            </div>
          </Reveal>
          <Reveal dir="right">
            <div className="vm-card">
              <span className="vm-ico"><Target size={22} /></span>
              <span className="eyebrow">Mission</span>
              <h3>Deliver with <span className="text-gradient">commitment.</span></h3>
              <p>To deliver reliable construction and interior solutions through quality workmanship, professional execution, and a customer-focused approach.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="spotlight tight">
        <div className="blob b1" aria-hidden="true" /><div className="blob b2" aria-hidden="true" />
        <div className="wrap">
          <Reveal dir="blur" className="center narrow">
            <span className="eyebrow gold center-eyebrow">Why RVR Builders</span>
            <h2 className="sec-title light">Built around <span className="text-gradient-light">what matters</span></h2>
            <p className="sec-sub light">A professional approach to quality, design, execution, and customer experience.</p>
          </Reveal>
          <div className="grid g4 mt-lg">
            {pillars.map(({ icon: Icon, t, d }, n) => (
              <Reveal key={t} delay={n * 90}>
                <div className="feat">
                  <span className="feat-no">{String(n + 1).padStart(2, "0")}</span>
                  <Icon size={28} />
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="block wrap">
        <Reveal dir="blur" className="center narrow">
          <span className="eyebrow center-eyebrow">Our values</span>
          <h2 className="sec-title">Principles behind <span className="text-gradient">every project</span></h2>
          <p className="sec-sub">The values that shape our work and our relationship with every customer.</p>
        </Reveal>
        <div className="grid g4 mt-lg">
          {values.map(([t, d], n) => (
            <Reveal key={t} dir="zoom" delay={n * 90}>
              <div className="spot lift value-card">
                <b>0{n + 1}</b>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Cta />
    </>
  );
}
