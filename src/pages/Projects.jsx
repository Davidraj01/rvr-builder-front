import { useState } from "react";
import { ArrowRight, Building2, Sofa, Video } from "lucide-react";
import Reveal from "../components/Reveal";
import Lightbox from "../components/Lightbox";
import PageHero from "../components/PageHero";
import { Cta } from "./Home";
import VideoShowcase from "../components/VideoShowcase";
import { projects } from "../data";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [idx, setIdx] = useState(null);
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  return (
    <>
      <PageHero
        eyebrow="OUR PROJECTS"
        title="Spaces That Tell Our Story."
        crumb="Projects"
        accent={2}
        start={1}
        text="A showcase of spaces we have built and transformed."
        chips={[[Building2, "Construction"], [Sofa, "Interiors"], [Video, "Walkthroughs"]]}
      />

      <section className="block wrap">
        <div className="filters" role="tablist" aria-label="Filter projects">
          {["All", "Construction", "Interiors"].map((f) => (
            <button key={f} type="button" role="tab" aria-selected={filter === f} className={filter === f ? "selected" : ""} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <div className="grid g3" key={filter}>
          {filtered.map((p, n) => (
            <Reveal key={p.name} dir="zoom" delay={(n % 3) * 90}>
              <button type="button" className="proj-card lift" onClick={() => setIdx(n)} aria-label={`Open ${p.name}`}>
                <img src={p.image} alt={p.name} loading="lazy" />
                <div className="proj-shade" />
                <span className="proj-info">
                  <span><small>{p.category} • {p.location}</small><b>{p.name}</b></span>
                  <ArrowRight size={20} />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <VideoShowcase />

      <Cta />
      {idx !== null && <Lightbox items={filtered} index={idx} onChange={setIdx} onClose={() => setIdx(null)} />}
    </>
  );
}
