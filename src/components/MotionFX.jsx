import { useEffect } from "react";

// Global effects: click ripple, magnetic buttons, 3D tilt on feature cards and scroll parallax.
// All skipped for visitors who prefer reduced motion; pointer effects are skipped on touch screens.
export default function MotionFX() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sel = ".btn, .ripple";
    const down = (e) => {
      const el = e.target.closest?.(sel);
      if (!el) return;
      const r = el.getBoundingClientRect();
      const d = Math.max(r.width, r.height) * 2;
      const s = document.createElement("span");
      s.className = "ripple-dot";
      s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      el.style.overflow = "hidden";
      el.appendChild(s);
      setTimeout(() => s.remove(), 650);
    };
    document.addEventListener("pointerdown", down);

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const move = (e) => {
      const el = e.target.closest?.(".btn-primary");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.12}px, ${(e.clientY - r.top - r.height / 2) * 0.2}px)`;
    };
    const leave = (e) => { const el = e.target.closest?.(".btn-primary"); if (el) el.style.transform = ""; };

    const tiltMove = (e) => {
      const el = e.target.closest?.(".feat");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--ry", `${x * 8}deg`);
      el.style.setProperty("--rx", `${-y * 8}deg`);
    };
    const tiltOut = (e) => {
      const el = e.target.closest?.(".feat");
      if (el) { el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); }
    };

    if (fine) {
      document.addEventListener("pointermove", move);
      document.addEventListener("pointerout", leave);
      document.addEventListener("pointermove", tiltMove);
      document.addEventListener("pointerout", tiltOut);
    }

    let pending = false;
    const par = () => {
      pending = false;
      document.querySelectorAll("[data-parallax]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
        el.style.transform = `translate3d(0, ${(r.top + r.height / 2 - window.innerHeight / 2) * -parseFloat(el.dataset.parallax || "0.1")}px, 0)`;
      });
    };
    const onScroll = () => { if (!pending) { pending = true; requestAnimationFrame(par); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    par();

    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);
      document.removeEventListener("pointermove", tiltMove);
      document.removeEventListener("pointerout", tiltOut);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}
