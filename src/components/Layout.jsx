import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, MapPin, Phone, Mail, ArrowUp, MessageCircle, ArrowRight } from "lucide-react";
import Preloader from "./Preloader";
import MotionFX from "./MotionFX";
import { QuoteContext, QuotePopup } from "./Quote";
import { BRAND, CONTACT, NAV, SOCIAL_LINKS, rvrLogo, services, projects } from "../data";

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [hide, setHide] = useState(false);
  const [ready, setReady] = useState(false);

  // page-change wipe + scroll to top
  const prevPath = useRef(pathname);
  const [wipe, setWipe] = useState(0);
  useEffect(() => {
    setOpen(false);
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" }), 350);
      if (prevPath.current !== pathname) { prevPath.current = pathname; setWipe((n) => n + 1); }
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    setWipe((n) => n + 1);
  }, [pathname, hash]);

  // header hides while reading down, returns when scrolling up
  useEffect(() => {
    let last = 0;
    const on = () => {
      const y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
      if (y < 420 || y < last - 4) setHide(false); else if (y > last + 4) setHide(true);
      last = y;
      setScrolled(y > 24);
      setShowTop(y > 700);
      setProgress(h > 0 ? y / h : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // free-quote popup: once per browser session, after the splash screen
  useEffect(() => {
    if (!ready) return;
    let shown = false;
    try { shown = !!sessionStorage.getItem("rvr_quote_seen"); } catch { /* ignore */ }
    if (shown) return;
    const t = setTimeout(() => {
      setQuoteOpen(true);
      try { sessionStorage.setItem("rvr_quote_seen", "1"); } catch { /* ignore */ }
    }, 900);
    return () => clearTimeout(t);
  }, [ready]);

  useEffect(() => {
    document.body.style.overflow = quoteOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [quoteOpen]);

  const spot = (e) => {
    const el = e.target.closest?.(".spot");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${BRAND.name}, ${CONTACT.addressLine}, ${CONTACT.city} ${CONTACT.pincode}`)}`;
  const openQuote = () => setQuoteOpen(true);

  return (
    <QuoteContext.Provider value={openQuote}>
      <div className="public" onPointerMove={spot}>
        <Preloader onDone={() => setReady(true)} />
        <MotionFX />
        <div className="orb orb-a" aria-hidden="true" /><div className="orb orb-b" aria-hidden="true" />
        {wipe > 0 && (
          <div key={wipe} className="wipe" aria-hidden="true">
            <div className="wipe-a" /><div className="wipe-b" />
          </div>
        )}
        <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

        <header className={`site-header ${hide && !open ? "hide" : ""} ${scrolled ? "scrolled" : ""}`}>
          <div className="wrap hdr-in">
            <Link to="/" className="brand" aria-label="RVR Builders home">
              <img src={rvrLogo} alt="" />
              <span><b>{BRAND.name}</b><small>{BRAND.short}</small></span>
            </Link>
            <nav className="nav-desktop" aria-label="Main">
              {NAV.map(([to, label]) => <NavLink key={to} to={to} end className={({ isActive }) => `nav-link underline-grow ${isActive ? "active" : ""}`}>{label}</NavLink>)}
              <button type="button" className="btn btn-primary btn-shine nav-cta" onClick={openQuote}>Get a Quote <ArrowRight size={16} /></button>
            </nav>
            <button type="button" className="menu-btn" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
          </div>
          <div className={`nav-mobile ${open ? "open" : ""}`}>
            <nav aria-label="Mobile" aria-hidden={!open}>
              <div className="nav-mobile-in">
                {NAV.map(([to, label]) => <NavLink key={to} to={to} end tabIndex={open ? 0 : -1} className={({ isActive }) => `m-link ${isActive ? "active" : ""}`}>{label}</NavLink>)}
                <button type="button" tabIndex={open ? 0 : -1} className="btn btn-primary btn-shine" style={{ width: "100%", marginTop: ".5rem" }} onClick={() => { setOpen(false); openQuote(); }}>Get a Quote <ArrowRight size={16} /></button>
              </div>
            </nav>
          </div>
        </header>

        <main key={pathname} className="page-in">{children}</main>

        <footer className="site-footer">
          <div className="wrap">
            <div className="foot-cta">
              <div className="dots" aria-hidden="true" />
              <div className="foot-cta-blob" aria-hidden="true" />
              <div className="foot-cta-in">
                <div>
                  <h2>Have a project in mind?</h2>
                  <p>Tell us about your construction or interior requirement and our team will get back to you with the next step.</p>
                </div>
                <button type="button" className="btn btn-light btn-shine" onClick={openQuote}>Get a free quote <ArrowRight size={16} /></button>
              </div>
            </div>
          </div>

          <div className="wrap foot-grid">
            <div className="foot-brand">
              <div className="foot-logo"><img src={rvrLogo} alt="" /><div><p>{BRAND.name}</p><small>{BRAND.tagline}</small></div></div>
              <p className="foot-about">Building your vision with quality construction and thoughtful interior solutions, from the first idea to the final finish.</p>
              <div className="foot-social">
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon size={16} /></a>)}
              </div>
            </div>
            <div>
              <h2 className="foot-h">Explore</h2>
              <ul className="foot-list">{NAV.map(([to, label]) => <li key={to}><Link className="foot-link" to={to}>{label}</Link></li>)}</ul>
            </div>
            <div>
              <h2 className="foot-h">Services</h2>
              <ul className="foot-list">{services.slice(0, 6).map((s) => <li key={s.id}><Link className="foot-link" to={`/services#${s.id}`}>{s.title}</Link></li>)}</ul>
            </div>
            <div>
              <h2 className="foot-h">Visit and contact</h2>
              <ul className="foot-list contact">
                <li><MapPin size={16} /><a className="foot-link" href={mapsLink} target="_blank" rel="noopener noreferrer" title="Open in Google Maps">{CONTACT.addressLine}, {CONTACT.city} - {CONTACT.pincode}</a></li>
                <li><Phone size={16} /><a className="foot-link" href={`tel:+${CONTACT.phoneRaw}`}>{CONTACT.phone}</a></li>
                <li><Mail size={16} /><a className="foot-link" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              </ul>
              <div className="foot-photos" aria-label="Recent work">
                {projects.slice(0, 6).map((p) => <Link key={p.name} to="/projects" tabIndex={-1} aria-hidden="true"><img src={p.image} alt="" loading="lazy" /></Link>)}
              </div>
            </div>
          </div>

          <div className="foot-bottom">
            <div className="wrap foot-bottom-in">
              <p>© {new Date().getFullYear()} RVR Builders. All rights reserved.</p>
              <button type="button" className="to-top-pill" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top <ArrowUp size={14} /></button>
            </div>
          </div>
        </footer>

        <button type="button" aria-label="Get a free quote" onClick={openQuote} className={`fab-quote ${showTop ? "show" : ""}`}>
          <MessageCircle size={20} /><span>Get a quote</span>
        </button>
        <a className="whatsapp" href={`https://wa.me/${CONTACT.phoneRaw}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={23} /></a>
        <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={`to-top ${showTop ? "show" : ""}`}><ArrowUp size={20} /></button>

        {quoteOpen && <QuotePopup onClose={() => setQuoteOpen(false)} />}
      </div>
    </QuoteContext.Provider>
  );
}
