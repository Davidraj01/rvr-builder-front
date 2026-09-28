import React, { useEffect, useState } from "react";
import { Routes, Route, NavLink, Link, useLocation } from "react-router-dom";
import {
  ArrowRight, Menu, X, Building2, Sofa, ShieldCheck, Users,
  Sparkles, Ruler, CheckCircle2, Phone, Mail, MapPin, MessageCircle,
  Facebook, Instagram, Globe
} from "lucide-react";

import elevationNightRed from "./assets/projects/elevation-night-red.jpg";
import elevationYellow from "./assets/projects/elevation-yellow.jpg";
import elevationNavyFront from "./assets/projects/elevation-navy-front.jpg";
import elevationDetail from "./assets/projects/elevation-detail.jpg";
import designBedroomTv from "./assets/projects/design-bedroom-tv.jpg";
import designBedroom from "./assets/projects/design-bedroom.jpg";
import designBathroom from "./assets/projects/design-bathroom.jpg";
import designWardrobe from "./assets/projects/design-wardrobe.jpg";
import designFoyer from "./assets/projects/design-foyer.jpg";
import siteExterior from "./assets/projects/site-exterior.jpg";
import siteLivingTv from "./assets/projects/site-living-tv.jpg";
import siteCeilingSwing from "./assets/projects/site-ceiling-swing.jpg";
import siteHallWide from "./assets/projects/site-hall-wide.jpg";
import rvrLogo from "./assets/rvr-logo.png";

const CONTACT = {
  phone: "+91 93448 11434",
  phoneRaw: "919344811434",
  email: "rvrbuildersarani@gmail.com",
  addressLine: "88, Bharathiyar Street (Back Side), Kosapalaiyam",
  city: "Arani, Tamil Nadu",
  pincode: "632301"
};

const SOCIAL_LINKS = [
  { label: "Google", href: "https://www.google.com/search?kgmid=%2Fg%2F11xgg638l_&hl=en-IN&q=RVR%20BUILDERS&shem=epsd1%2Cltae%2Crimspwouoe&shndl=30&source=sh%2Fx%2Floc%2Fosrp%2Fm1%2F4&kgs=8801c6c57af8122d", icon: Globe },
  { label: "Facebook", href: "https://www.facebook.com/share/19EA98i7xh/", icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com/rvr_builders", icon: Instagram }
];

const services = [
  { title: "Building Construction", text: "Quality-focused construction solutions for residential and commercial spaces.", icon: Building2 },
  { title: "Residential Construction", text: "Homes designed around your lifestyle, requirements, and long-term comfort.", icon: Ruler },
  { title: "Commercial Construction", text: "Professional construction solutions for offices, commercial buildings, and business spaces.", icon: Building2 },
  { title: "Renovation & Remodeling", text: "Transform existing spaces with carefully planned renovation and remodeling.", icon: Sparkles },
  { title: "Residential Interiors", text: "Personalized interiors balancing comfort, functionality, and style.", icon: Sofa },
  { title: "Commercial Interiors", text: "Professional environments designed to support your business and brand.", icon: Users },
  { title: "Modular Kitchen", text: "Smart, functional, and stylish kitchen solutions for modern living.", icon: Ruler },
  { title: "Complete Interior Solutions", text: "From concept and planning to execution and finishing, we create complete spaces.", icon: Sofa }
];

const projects = [
  { name: "Contemporary Residence", location: "Arani, Tamil Nadu", category: "Construction", image: elevationNightRed },
  { name: "Modern Elevation Design", location: "Arani, Tamil Nadu", category: "Construction", image: elevationYellow },
  { name: "Residential Facade", location: "Arani, Tamil Nadu", category: "Construction", image: elevationNavyFront },
  { name: "Elevation Detailing", location: "Arani, Tamil Nadu", category: "Construction", image: elevationDetail },
  { name: "Completed Residence", location: "Arani, Tamil Nadu", category: "Construction", image: siteExterior },
  { name: "Master Bedroom & TV Unit", location: "Arani, Tamil Nadu", category: "Interiors", image: designBedroomTv },
  { name: "Bedroom Interior", location: "Arani, Tamil Nadu", category: "Interiors", image: designBedroom },
  { name: "Bathroom Design", location: "Arani, Tamil Nadu", category: "Interiors", image: designBathroom },
  { name: "Wardrobe & Storage", location: "Arani, Tamil Nadu", category: "Interiors", image: designWardrobe },
  { name: "Foyer Design", location: "Arani, Tamil Nadu", category: "Interiors", image: designFoyer },
  { name: "Living Room & TV Unit", location: "Arani, Tamil Nadu", category: "Interiors", image: siteLivingTv },
  { name: "False Ceiling Detail", location: "Arani, Tamil Nadu", category: "Interiors", image: siteCeilingSwing },
  { name: "Living Hall", location: "Arani, Tamil Nadu", category: "Interiors", image: siteHallWide }
];

const projectVideos = [
  { name: "3D Elevation Walkthrough", video: "/videos/elevation-walkthrough.mp4", poster: "/videos/elevation-walkthrough-poster.jpg" },
  { name: "Completed Home Walkthrough", video: "/videos/home-walkthrough.mp4", poster: "/videos/home-walkthrough-poster.jpg" }
];

function QuotePopup({ onClose }) {
  function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("popupName");
    const phone = data.get("popupPhone");
    const email = data.get("popupEmail");
    const project = data.get("popupProject");

    const message = `New Free Quote Request - RVR Builders\n\nName: ${name}\nMobile: ${phone}\nEmail: ${email}\nProject Requirement: ${project}`;
    const whatsappUrl = `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank");
    form.reset();
    onClose();
  }

  return (
    <div className="quote-popup-backdrop" role="dialog" aria-modal="true" aria-label="Get a free quote">
      <div className="quote-popup">
        <button className="quote-popup-close" onClick={onClose} aria-label="Close quote form"><X size={22}/></button>

        <div className="quote-popup-brand">
          <img src={rvrLogo} alt="RVR Construction and Builders - We Build Your Dreams" />
        </div>

        <div className="quote-popup-grid">
          <div className="quote-popup-copy">
            <span className="quote-popup-kicker">RVR BUILDERS</span>
            <h2>Let’s build your <em>vision.</em></h2>
            <p>Tell us a little about your project and our team will get in touch with you.</p>
            <div className="quote-popup-line"/>
            <div className="quote-popup-note"><Phone size={17}/><span>{CONTACT.phone}</span></div>
            <div className="quote-popup-note"><MapPin size={17}/><span>{CONTACT.city}</span></div>
          </div>

          <form className="quote-popup-form" onSubmit={handleSubmit}>
            <div className="quote-popup-form-head">
              <span>GET A FREE QUOTE</span>
              <small>Start your project today</small>
            </div>
            <label>Name *<input name="popupName" required placeholder="Enter your name"/></label>
            <label>Mobile Number *<input name="popupPhone" required type="tel" placeholder="+91 XXXXX XXXXX"/></label>
            <label>Email ID<input name="popupEmail" type="email" placeholder="Enter your email"/></label>
            <label>Project Requirement
              <select name="popupProject" defaultValue="Building Construction">
                <option>Building Construction</option>
                <option>Residential Construction</option>
                <option>Commercial Construction</option>
                <option>Interior Design</option>
                <option>Renovation & Remodeling</option>
              </select>
            </label>
            <button className="quote-popup-submit" type="submit">GET FREE QUOTE <ArrowRight size={17}/></button>
            <p className="quote-popup-privacy">Your details are used only to contact you regarding your enquiry.</p>
          </form>
        </div>
      </div>
    </div>
  );
}

function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.body.classList.add("motion-ready");
    const targets = document.querySelectorAll("section, .project-card, .service-card, .feature, .value, .video-card, .service-showcase-card");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    targets.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      document.body.classList.remove("motion-ready");
    };
  }, [location.pathname]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const timer = window.setTimeout(() => setQuoteOpen(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = quoteOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [quoteOpen]);

  return (
    <>
      <header className="navbar">
        <div className="container nav-inner">
          <Link to="/" className="brand" aria-label="RVR Builders home">
            <img src={rvrLogo} alt="RVR Construction and Builders" />
          </Link>
          <nav className={`nav-links ${open ? "open" : ""}`}>
            {["/", "/about", "/services", "/projects", "/contact"].map((path) => {
              const label = path === "/" ? "Home" : path.slice(1);
              return <NavLink key={path} to={path} className={({isActive}) => isActive ? "active" : ""}>{label}</NavLink>;
            })}
            <button type="button" className="nav-cta" onClick={() => setQuoteOpen(true)}>Get a Quote <ArrowRight size={16}/></button>
          </nav>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            {open ? <X/> : <Menu/>}
          </button>
        </div>
      </header>
      <main>{children}</main>
      <Footer />
      <a className="whatsapp" href={`https://wa.me/${CONTACT.phoneRaw}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <MessageCircle size={23}/>
      </a>
      {quoteOpen && <QuotePopup onClose={() => setQuoteOpen(false)} />}
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand footer-brand"><img src={rvrLogo} alt="RVR Construction and Builders" /></Link>
          <p>Building your vision with quality construction and thoughtful interior solutions.</p>
          <div className="footer-social">
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}><Icon size={17}/></a>
            ))}
          </div>
        </div>
        <div><h4>Explore</h4><Link to="/about">About</Link><Link to="/services">Services</Link><Link to="/projects">Projects</Link><Link to="/contact">Contact</Link></div>
        <div><h4>Services</h4><span>Building Construction</span><span>Interior Design</span><span>Renovation</span><span>Turnkey Solutions</span></div>
        <div><h4>Contact</h4><span><Phone size={15}/> {CONTACT.phone}</span><span><Mail size={15}/> {CONTACT.email}</span><span><MapPin size={15}/> {CONTACT.city}</span></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} RVR Builders. All rights reserved.</span><span>Construction • Interiors • Quality</span></div>
    </footer>
  );
}

function SectionHeading({ eyebrow, title, text, light=false }) {
  return <div className={`section-heading ${light ? "light" : ""}`}>
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}
  </div>;
}

function Home() {
  return <>
    <section className="hero" style={{ backgroundImage: `url(${siteExterior})` }}>
      <div className="hero-overlay"/>
      <div className="container hero-content">
        <span className="eyebrow">CONSTRUCTION • INTERIORS</span>
        <h1>Building Your <em>Vision.</em><br/>Crafting Your Future.</h1>
        <p>Quality building construction and interior solutions designed around your needs, lifestyle, and vision.</p>
        <div className="hero-actions"><Link className="btn gold" to="/contact">Start Your Project <ArrowRight size={18}/></Link><Link className="text-btn" to="/projects">Explore Our Work <ArrowRight size={18}/></Link></div>
      </div>
      <div className="hero-scroll">SCROLL TO EXPLORE <span/></div>
    </section>

    <section className="section intro">
      <div className="container two-col">
        <div className="image-frame"><img src={elevationNightRed} alt="RVR Builders residence elevation"/></div>
        <div className="copy">
          <span className="eyebrow">WHO WE ARE</span>
          <h2>Building Spaces That Stand the <em>Test of Time.</em></h2>
          <p>RVR Builders is committed to delivering quality construction and interior solutions with a focus on thoughtful design, skilled execution, and customer satisfaction.</p>
          <p>From building your dream property to creating its interiors, we bring your vision together under one roof.</p>
          <Link className="line-link" to="/about">Discover RVR Builders <ArrowRight size={17}/></Link>
        </div>
      </div>
    </section>

    <section className="section soft">
      <div className="container">
        <SectionHeading eyebrow="WHAT WE DO" title="Complete Solutions for Your Space" text="From the first idea to the final finish, our services are built around quality, functionality, and your vision."/>
        <div className="service-highlight">
          <div className="service-big"><Building2 size={34}/><span>01</span><h3>Building<br/><em>Construction</em></h3><p>From residential homes to commercial spaces, we focus on quality construction, reliable execution, and lasting results.</p><Link to="/services">Explore Construction <ArrowRight size={17}/></Link></div>
          <div className="service-big"><Sofa size={34}/><span>02</span><h3>Interior<br/><em>Design</em></h3><p>Transform your interiors with functional, elegant, and personalized spaces designed to match your lifestyle.</p><Link to="/services">Explore Interiors <ArrowRight size={17}/></Link></div>
        </div>
      </div>
    </section>

    <section className="section dark-section">
      <div className="container">
        <SectionHeading light eyebrow="WHY RVR BUILDERS" title="Built Around What Matters." text="A professional approach to quality, design, execution, and customer experience."/>
        <div className="feature-grid">
          {[["01","Quality First","Attention to quality at every stage of the project.",ShieldCheck],["02","Professional Execution","Experienced professionals working with a structured approach.",Users],["03","Customer Focused","Your requirements and vision remain at the centre.",Sparkles],["04","End-to-End Solutions","Construction and interiors under one roof.",Building2]].map(([n,t,d,I])=><div className="feature" key={n}><span>{n}</span><I size={27}/><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </div>
    </section>

    <section className="section projects-preview">
      <div className="container"><SectionHeading eyebrow="OUR WORK" title="Projects That Speak for Our Work" text="A selection of construction and interior spaces created with care."/>
        <div className="project-grid">{projects.slice(0,4).map(p=><ProjectCard key={p.name} project={p}/>)}</div>
        <div className="center"><Link className="btn outline" to="/projects">View All Projects <ArrowRight size={17}/></Link></div>
      </div>
    </section>

    <CTA/>
  </>;
}

function ProjectCard({project}) {
  return <article className="project-card"><img src={project.image} alt={project.name}/><div className="project-info"><span>{project.category} • {project.location}</span><h3>{project.name}</h3><ArrowRight size={20}/></div></article>;
}

function CTA() {
  return <section className="cta"><div className="container cta-inner"><div><span className="eyebrow">LET'S BUILD TOGETHER</span><h2>Ready to Build Your <em>Dream Space?</em></h2></div><Link className="btn gold" to="/contact">Get a Quote <ArrowRight size={18}/></Link></div></section>;
}

function PageHero({eyebrow,title,text}) {
  return <section className="page-hero"><div className="container"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{text && <p>{text}</p>}</div></section>;
}

function About() {
  return <>
    <PageHero
      eyebrow="ABOUT RVR BUILDERS"
      title={<>Built on Quality. <em>Driven by Vision.</em></>}
      text="Creating thoughtfully designed and quality-built spaces that add lasting value."
    />

    <section className="section">
      <div className="container two-col">
        <div className="copy">
          <span className="eyebrow">WHO WE ARE</span>
          <h2>Creating Better Spaces Through <em>Construction & Design.</em></h2>
          <p>At RVR Builders, we believe every space begins with an idea. Our approach is to understand that idea, plan it carefully, and transform it into a space that is practical, beautiful, and built to last.</p>
          <p>We provide building construction and interior solutions with a commitment to quality, design, and customer satisfaction.</p>
          <Link className="line-link" to="/contact">Start Your Project <ArrowRight size={17}/></Link>
        </div>

        <div className="image-frame">
          <img src={designBedroomTv} alt="RVR Builders interior design"/>
        </div>
      </div>
    </section>

    <section className="section soft">
      <div className="container">
        <SectionHeading
          eyebrow="OUR APPROACH"
          title="A Complete Approach to Every Space"
          text="From understanding your requirements to delivering the final space, we focus on quality, functionality, thoughtful design, and customer satisfaction."
        />

        <div className="service-list">
          {[
            ["01", "Building Construction", "Quality-focused construction solutions for residential and commercial spaces."],
            ["02", "Residential Construction", "Homes designed around your lifestyle, requirements, and long-term comfort."],
            ["03", "Renovation & Remodeling", "Transform existing spaces with carefully planned renovation and remodeling."],
            ["04", "Interior Solutions", "Personalized interiors balancing comfort, functionality, and style."]
          ].map(([n, t, d]) => (
            <div className="service-card" key={t}>
              <div className="service-icon"><Building2 size={25}/></div>
              <span>{n}</span>
              <div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
              <ArrowRight className="service-arrow" size={21}/>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="PURPOSE & DIRECTION"
          title="Our Vision & Mission"
          text="The principles that guide the way we design, build, and serve our customers."
        />

        <div className="vision-grid">
          <div>
            <span className="eyebrow">VISION</span>
            <h2>Create spaces with <em>lasting value.</em></h2>
            <p>To create thoughtfully designed and quality-built spaces that add lasting value to our customers.</p>
          </div>

          <div>
            <span className="eyebrow">MISSION</span>
            <h2>Deliver with <em>commitment.</em></h2>
            <p>To deliver reliable construction and interior solutions through quality workmanship, professional execution, and a customer-focused approach.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="section dark-section">
      <div className="container">
        <SectionHeading
          light
          eyebrow="WHY RVR BUILDERS"
          title="Built Around What Matters."
          text="A professional approach to quality, design, execution, and customer experience."
        />

        <div className="feature-grid">
          {[
            ["01","Quality First","Attention to quality at every stage of the project.",ShieldCheck],
            ["02","Professional Execution","Experienced professionals working with a structured approach.",Users],
            ["03","Customer Focused","Your requirements and vision remain at the centre.",Sparkles],
            ["04","End-to-End Solutions","Construction and interiors under one roof.",Building2]
          ].map(([n,t,d,I]) => (
            <div className="feature" key={n}>
              <span>{n}</span>
              <I size={27}/>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="OUR VALUES"
          title="Principles Behind Every Project"
          text="The values that shape our work and our relationship with every customer."
        />

        <div className="values">
          {[
            ["Quality","We believe quality should never be compromised."],
            ["Integrity","We maintain transparency and professionalism."],
            ["Innovation","We embrace modern ideas and practical design solutions."],
            ["Commitment","We stay committed to our clients and their project goals."]
          ].map(([t,d],i) => (
            <div className="value" key={t}>
              <b>0{i+1}</b>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <CTA/>
  </>;
}

function Services() {
  const serviceItems = [
    { title: "Building Construction", text: "Quality-focused construction solutions for residential and commercial spaces.", image: elevationNightRed, number: "01" },
    { title: "Residential Construction", text: "Homes designed around your lifestyle, requirements, and long-term comfort.", image: elevationYellow, number: "02" },
    { title: "Commercial Construction", text: "Professional construction solutions for offices, commercial buildings, and business spaces.", image: elevationNavyFront, number: "03" },
    { title: "Renovation & Remodeling", text: "Transform existing spaces with carefully planned renovation and remodeling.", image: elevationDetail, number: "04" },
    { title: "Residential Interiors", text: "Personalized interiors balancing comfort, functionality, and style.", image: designBedroom, number: "05" },
    { title: "Commercial Interiors", text: "Professional environments designed to support your business and brand.", image: designBedroomTv, number: "06" },
    { title: "Modular Kitchen", text: "Smart, functional, and stylish kitchen solutions for modern living.", image: designBathroom, number: "07" },
    { title: "Complete Interior Solutions", text: "From concept and planning to execution and finishing, we create complete spaces.", image: designFoyer, number: "08" }
  ];

  return <>
    <div className="services-page">
      <style>{`
        .services-page .services-intro{
          padding:90px 0 55px;
          background:var(--paper);
        }
        .services-page .services-intro-grid{
          display:grid;
          grid-template-columns:1.05fr .95fr;
          gap:70px;
          align-items:end;
        }
        .services-page .services-intro h2{
          font-family:Manrope;
          font-size:clamp(38px,5vw,64px);
          line-height:1.02;
          letter-spacing:-2.8px;
          margin:0;
          max-width:760px;
        }
        .services-page .services-intro h2 em{
          font-style:normal;
          color:var(--gold);
        }
        .services-page .services-intro-copy{
          color:var(--muted);
          font-size:16px;
          line-height:1.8;
          max-width:560px;
          margin:0 0 5px;
        }
        .services-page .services-label{
          display:inline-block;
          font-size:11px;
          letter-spacing:3px;
          font-weight:700;
          color:var(--gold);
          margin-bottom:18px;
        }
        .services-page .services-showcase{
          padding:35px 0 105px;
          background:var(--paper);
        }
        .services-page .services-grid{
          display:grid;
          grid-template-columns:repeat(2,1fr);
          gap:24px;
        }
        .services-page .service-showcase-card{
          position:relative;
          min-height:500px;
          overflow:hidden;
          background:#151515;
          color:#fff;
          border-radius:2px;
        }
        .services-page .service-showcase-card img{
          position:absolute;
          inset:0;
          width:100%;
          height:100%;
          object-fit:cover;
          transition:transform .65s ease;
        }
        .services-page .service-showcase-card:hover img{
          transform:scale(1.045);
        }
        .services-page .service-showcase-card:after{
          content:"";
          position:absolute;
          inset:0;
          background:linear-gradient(180deg,rgba(0,0,0,.08) 18%,rgba(0,0,0,.18) 38%,rgba(0,0,0,.88) 100%);
        }
        .services-page .service-showcase-content{
          position:absolute;
          z-index:2;
          left:34px;
          right:34px;
          bottom:30px;
        }
        .services-page .service-showcase-number{
          display:block;
          color:var(--gold);
          font-size:10px;
          font-weight:700;
          letter-spacing:2px;
          margin-bottom:13px;
        }
        .services-page .service-showcase-content h3{
          font-family:Manrope;
          font-size:30px;
          line-height:1.08;
          margin:0 0 10px;
          letter-spacing:-1px;
        }
        .services-page .service-showcase-content p{
          max-width:520px;
          margin:0;
          color:#e4e4e4;
          font-size:14px;
          line-height:1.65;
        }
        .services-page .service-showcase-arrow{
          position:absolute;
          right:30px;
          top:30px;
          z-index:3;
          width:43px;
          height:43px;
          display:grid;
          place-items:center;
          border:1px solid rgba(255,255,255,.45);
          color:#fff;
          background:rgba(0,0,0,.18);
        }
        .services-page .services-bottom{
          padding:80px 0;
          background:var(--soft);
        }
        .services-page .services-bottom-grid{
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:70px;
          align-items:center;
        }
        .services-page .services-bottom h2{
          font-family:Manrope;
          font-size:clamp(34px,4vw,52px);
          line-height:1.06;
          letter-spacing:-2px;
          margin:0 0 18px;
        }
        .services-page .services-bottom h2 em{
          font-style:normal;
          color:var(--gold);
        }
        .services-page .services-bottom p{
          color:var(--muted);
          line-height:1.8;
          max-width:590px;
          margin:0;
        }
        .services-page .services-contact-box{
          padding:38px;
          background:var(--ink);
          color:#fff;
          position:relative;
          overflow:hidden;
        }
        .services-page .services-contact-box:after{
          content:"RVR";
          position:absolute;
          right:-20px;
          bottom:-55px;
          font-family:Manrope;
          font-weight:800;
          font-size:150px;
          line-height:1;
          color:rgba(255,255,255,.035);
        }
        .services-page .services-contact-box span{
          position:relative;
          z-index:1;
          display:block;
          color:var(--gold);
          font-size:10px;
          font-weight:700;
          letter-spacing:2px;
          margin-bottom:14px;
        }
        .services-page .services-contact-box h3{
          position:relative;
          z-index:1;
          font-family:Manrope;
          font-size:29px;
          margin:0 0 22px;
        }
        .services-page .services-contact-box .btn{
          position:relative;
          z-index:1;
        }
        @media(max-width:900px){
          .services-page .services-intro-grid,
          .services-page .services-bottom-grid{grid-template-columns:1fr;gap:35px}
          .services-page .services-grid{grid-template-columns:1fr}
        }
        @media(max-width:560px){
          .services-page .services-intro{padding:70px 0 35px}
          .services-page .services-showcase{padding:25px 0 75px}
          .services-page .service-showcase-card{min-height:420px}
          .services-page .service-showcase-content{left:24px;right:24px;bottom:24px}
          .services-page .service-showcase-content h3{font-size:26px}
          .services-page .services-bottom{padding:65px 0}
          .services-page .services-contact-box{padding:28px}
        }
      `}</style>

      <PageHero
        eyebrow="OUR SERVICES"
        title={<>Complete Construction & <em>Interior Solutions.</em></>}
        text="From planning and construction to interiors and finishing, RVR Builders brings quality, functionality, and thoughtful design together under one roof."
      />

      <section className="services-intro">
        <div className="container services-intro-grid">
          <div>
            <span className="services-label">WHAT WE DO</span>
            <h2>Solutions Built Around Your <em>Vision.</em></h2>
          </div>
          <p className="services-intro-copy">
            Whether you are planning a new home, commercial space, renovation, or complete interiors, our services are designed to take your project from idea to finished space with a clear and professional approach.
          </p>
        </div>
      </section>

      <section className="services-showcase">
        <div className="container">
          <div className="services-grid">
            {serviceItems.map((service) => (
              <article className="service-showcase-card" key={service.title}>
                <img src={service.image} alt={service.title}/>
                <div className="service-showcase-arrow"><ArrowRight size={19}/></div>
                <div className="service-showcase-content">
                  <span className="service-showcase-number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-bottom">
        <div className="container services-bottom-grid">
          <div>
            <span className="services-label">FROM IDEA TO EXECUTION</span>
            <h2>One Team. <em>Complete Solutions.</em></h2>
            <p>
              From concept and planning to construction, interiors, and final finishing, RVR Builders focuses on creating spaces that are practical, elegant, and built to last.
            </p>
          </div>
          <div className="services-contact-box">
            <span>START YOUR PROJECT</span>
            <h3>Let's discuss your construction or interior requirements.</h3>
            <Link className="btn gold" to="/contact">Get a Quote <ArrowRight size={18}/></Link>
          </div>
        </div>
      </section>

      <CTA/>
    </div>
  </>;
}
function ServiceCard({service,index}) {
  const I = service.icon;
  return <div className="service-card"><div className="service-icon"><I size={25}/></div><span>0{index}</span><div><h3>{service.title}</h3><p>{service.text}</p></div><ArrowRight className="service-arrow" size={21}/></div>;
}

function Projects() {
  const [filter,setFilter] = useState("All");
  const filtered = filter === "All" ? projects : projects.filter(p=>p.category===filter);
  return <>
    <PageHero eyebrow="OUR PROJECTS" title={<>Spaces That Tell<br/><em>Our Story.</em></>} text="A showcase of spaces we have built and transformed."/>
    <section className="section"><div className="container"><div className="filters">{["All","Construction","Interiors"].map(f=><button key={f} className={filter===f?"selected":""} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="project-grid large">{filtered.map(p=><ProjectCard key={p.name} project={p}/>)}</div></div></section>
    <section className="section soft"><div className="container"><SectionHeading eyebrow="WALKTHROUGHS" title="Video Tours of Our Work" text="A closer look at our designs and completed homes in motion."/>
      <div className="video-grid">{projectVideos.map(v=>
        <div className="video-card" key={v.name}>
          <video controls preload="none" poster={v.poster}><source src={v.video} type="video/mp4"/></video>
          <h3>{v.name}</h3>
        </div>
      )}</div>
    </div></section>
    <CTA/>
  </>;
}

function Contact() {
  function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    const name = data.get("name");
    const phone = data.get("phone");
    const email = data.get("email");
    const projectType = data.get("projectType");
    const location = data.get("location");
    const message = data.get("message");

    const whatsappMessage = `New Enquiry - RVR Builders\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nProject Type: ${projectType}\nProject Location: ${location}\n\nMessage:\n${message}`;
    const whatsappUrl = `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappUrl, "_blank");
    form.reset();
  }

  return <>
    <PageHero eyebrow="GET IN TOUCH" title={<>Let's Build Something <em>Great Together.</em></>} text="Have a construction or interior project in mind? Get in touch with RVR Builders."/>
    <section className="section"><div className="container contact-grid"><div><span className="eyebrow">CONTACT RVR BUILDERS</span><h2>Tell us about your <em>project.</em></h2><p>Share your requirements and our team can help you take the next step.</p><div className="contact-details"><div><Phone/><span><b>CALL US</b>{CONTACT.phone}</span></div><div><Mail/><span><b>EMAIL</b>{CONTACT.email}</span></div><div><MapPin/><span><b>LOCATION</b>{CONTACT.addressLine}, {CONTACT.city} - {CONTACT.pincode}</span></div></div></div><form className="form" onSubmit={handleSubmit}><h3>Let's Discuss Your Project</h3><label>Full Name<input name="name" required placeholder="Your name"/></label><label>Phone Number<input name="phone" required placeholder="+91 XXXXX XXXXX"/></label><label>Email<input name="email" type="email" placeholder="you@example.com"/></label><label>Project Type<select name="projectType"><option>Building Construction</option><option>Interior Design</option><option>Construction + Interior</option></select></label><label>Project Location<input name="location" placeholder="City / Location"/></label><label>Message<textarea name="message" rows="4" placeholder="Tell us about your project..."/></label><button className="btn gold" type="submit">Send Enquiry <ArrowRight size={18}/></button></form></div></section>
  </>;
}

export default function App() {
  return <Layout><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/projects" element={<Projects/>}/><Route path="/contact" element={<Contact/>}/></Routes></Layout>;
}