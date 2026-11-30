import { useState } from "react";
import { ArrowRight, Phone, Mail, MapPin, MessageCircle, CheckCircle2 } from "lucide-react";
import Reveal from "../components/Reveal";
import PageHero from "../components/PageHero";
import { BRAND, CONTACT, SOCIAL_LINKS } from "../data";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const d = new FormData(form);
    const msg = `New Enquiry - RVR Builders\n\nName: ${d.get("name")}\nPhone: ${d.get("phone")}\nEmail: ${d.get("email")}\nProject Type: ${d.get("projectType")}\nProject Location: ${d.get("location")}\n\nMessage:\n${d.get("message")}`;
    window.open(`https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(msg)}`, "_blank");
    form.reset();
    setSent(true);
    setTimeout(() => setSent(false), 6000);
  }

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${BRAND.name}, ${CONTACT.addressLine}, ${CONTACT.city} ${CONTACT.pincode}`)}`;

  return (
    <>
      <PageHero
        eyebrow="GET IN TOUCH"
        title="Let's Build Something Great Together."
        crumb="Contact"
        accent={3}
        start={3}
        text="Have a construction or interior project in mind? Get in touch with RVR Builders."
        chips={[[Phone, CONTACT.phone], [MapPin, CONTACT.city]]}
      />

      <section className="block wrap">
        <div className="contact-grid">
          <div>
            <Reveal dir="blur">
              <span className="eyebrow">Contact RVR Builders</span>
              <h2 className="sec-title">Tell us about your <span className="text-gradient">project</span></h2>
              <p className="lead">Share your requirements and our team can help you take the next step.</p>
            </Reveal>
            <div className="contact-list">
              {[
                [Phone, "Call us", CONTACT.phone, `tel:+${CONTACT.phoneRaw}`],
                [Mail, "Email", CONTACT.email, `mailto:${CONTACT.email}`],
                [MapPin, "Location", `${CONTACT.addressLine}, ${CONTACT.city} - ${CONTACT.pincode}`, mapsLink]
              ].map(([Icon, label, value, href], n) => (
                <Reveal key={label} delay={n * 100}>
                  <a className="spot lift contact-item" href={href} target={label === "Location" ? "_blank" : undefined} rel="noopener noreferrer">
                    <span className="contact-ico"><Icon size={20} /></span>
                    <span><small>{label}</small><b>{value}</b></span>
                  </a>
                </Reveal>
              ))}
            </div>
            <Reveal delay={300}>
              <div className="contact-actions">
                <a className="btn btn-whatsapp" href={`https://wa.me/${CONTACT.phoneRaw}`} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Chat on WhatsApp</a>
                {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => <a key={label} className="social-pill" href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon size={17} /></a>)}
              </div>
            </Reveal>
          </div>

          <Reveal dir="right">
            <form className="form-card" onSubmit={handleSubmit}>
              <div className="modal-bar" />
              <div className="form-body">
                <h3>Let’s discuss your project</h3>
                <p className="form-sub">Fill in your details and we will continue the conversation on WhatsApp.</p>
                <div className="form-row">
                  <label>Full name<input className="input" name="name" required placeholder="Your name" /></label>
                  <label>Phone number<input className="input" name="phone" required type="tel" placeholder="+91 XXXXX XXXXX" /></label>
                </div>
                <label>Email<input className="input" name="email" type="email" placeholder="you@example.com" /></label>
                <div className="form-row">
                  <label>Project type
                    <select className="input" name="projectType"><option>Building Construction</option><option>Interior Design</option><option>Construction + Interior</option></select>
                  </label>
                  <label>Project location<input className="input" name="location" placeholder="City / Location" /></label>
                </div>
                <label>Message<textarea className="input" name="message" rows="4" placeholder="Tell us about your project..." /></label>
                <button className="btn btn-primary btn-shine lg" type="submit" style={{ width: "100%" }}>Send enquiry <ArrowRight size={17} /></button>
                {sent && <p className="form-ok" role="status"><CheckCircle2 size={18} /> Opening WhatsApp with your enquiry…</p>}
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
