import { createContext, useContext, useEffect } from "react";
import { ArrowRight, X, Phone, MapPin } from "lucide-react";
import { CONTACT, rvrLogo } from "../data";

export const QuoteContext = createContext(() => {});
export const useQuote = () => useContext(QuoteContext);

export function QuotePopup({ onClose }) {
  useEffect(() => {
    const key = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [onClose]);

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const message = `New Free Quote Request - RVR Builders\n\nName: ${data.get("popupName")}\nMobile: ${data.get("popupPhone")}\nEmail: ${data.get("popupEmail")}\nProject Requirement: ${data.get("popupProject")}`;
    window.open(`https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(message)}`, "_blank");
    form.reset();
    onClose();
  }

  return (
    <div className="quote-backdrop" role="dialog" aria-modal="true" aria-label="Get a free quote" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="quote-popup modal-in">
        <div className="modal-bar" />
        <button type="button" className="quote-close" onClick={onClose} aria-label="Close quote form"><X size={20} /></button>
        <div className="quote-brand"><img src={rvrLogo} alt="RVR Construction and Builders - We Build Your Dreams" /></div>
        <div className="quote-grid">
          <div className="quote-copy">
            <span className="quote-kicker">RVR BUILDERS</span>
            <h2>Let’s build your <em>vision.</em></h2>
            <p>Tell us a little about your project and our team will get in touch with you.</p>
            <div className="quote-line" />
            <div className="quote-note"><Phone size={17} /><span>{CONTACT.phone}</span></div>
            <div className="quote-note"><MapPin size={17} /><span>{CONTACT.city}</span></div>
          </div>
          <form className="quote-form" onSubmit={handleSubmit}>
            <div className="quote-form-head"><span>GET A FREE QUOTE</span><small>Start your project today</small></div>
            <label>Name *<input className="input" name="popupName" required placeholder="Enter your name" /></label>
            <label>Mobile Number *<input className="input" name="popupPhone" required type="tel" placeholder="+91 XXXXX XXXXX" /></label>
            <label>Email ID<input className="input" name="popupEmail" type="email" placeholder="Enter your email" /></label>
            <label>Project Requirement
              <select className="input" name="popupProject" defaultValue="Building Construction">
                <option>Building Construction</option>
                <option>Residential Construction</option>
                <option>Commercial Construction</option>
                <option>Interior Design</option>
                <option>Renovation & Remodeling</option>
              </select>
            </label>
            <button className="btn btn-primary btn-shine quote-submit" type="submit">GET FREE QUOTE <ArrowRight size={17} /></button>
            <p className="quote-privacy">Your details are used only to contact you regarding your enquiry.</p>
          </form>
        </div>
      </div>
    </div>
  );
}
