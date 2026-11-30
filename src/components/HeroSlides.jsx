import { useEffect, useState } from "react";
import { heroSlides } from "../data";

export const SLIDE_MS = 5000; // time each photo stays on screen
const FADE_MS = 900;          // cross-fade speed between photos

// Shared auto-advancing slideshow state.
export function useSlides(start = 0) {
  const [i, setI] = useState(start % heroSlides.length);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % heroSlides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i]);
  return [i, setI];
}

// Full-bleed cross-fading photos with a gentle zoom.
export function SlideLayers({ i, zoom = 1.08 }) {
  return heroSlides.map((s, n) => (
    <div key={s.src} className="slide-layer" style={{ opacity: n === i ? 1 : 0, transition: `opacity ${FADE_MS}ms ease-out` }} aria-hidden={n !== i}>
      <img
        src={s.src}
        alt={n === i ? s.alt : ""}
        style={{
          transform: n === i ? `scale(${zoom})` : "scale(1)",
          transition: n === i ? `transform ${SLIDE_MS + FADE_MS}ms linear` : "none"
        }}
      />
    </div>
  ));
}

// Dots with a fill bar that shows time left on the current photo.
export function SlideDots({ i, setI }) {
  return (
    <div className="slide-dots" role="group" aria-label="Choose slide">
      {heroSlides.map((s, n) => (
        <button key={s.alt} type="button" aria-label={`Show slide ${n + 1}`} aria-current={n === i} onClick={() => setI(n)} className={n === i ? "on" : ""}>
          {n === i && <span key={i} style={{ animation: `load ${SLIDE_MS}ms linear both` }} />}
        </button>
      ))}
    </div>
  );
}
