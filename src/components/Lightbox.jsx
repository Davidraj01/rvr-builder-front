import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Full-screen photo viewer. items: [{ image, name, category }]
export default function Lightbox({ items, index, onChange, onClose }) {
  const go = (d) => onChange((index + d + items.length) % items.length);
  useEffect(() => {
    const key = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", key); document.body.style.overflow = prev; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);
  const it = items[index];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={it.name} onClick={onClose}>
      <button type="button" className="lb-btn lb-close" onClick={onClose} aria-label="Close"><X size={22} /></button>
      <button type="button" className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous"><ChevronLeft size={26} /></button>
      <figure onClick={(e) => e.stopPropagation()} key={index}>
        <img src={it.image} alt={it.name} />
        <figcaption><b>{it.name}</b>{it.category && <span>{it.category}</span>}<em>{index + 1} / {items.length}</em></figcaption>
      </figure>
      <button type="button" className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next"><ChevronRight size={26} /></button>
    </div>
  );
}
