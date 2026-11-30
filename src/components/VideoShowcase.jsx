import { useRef, useState } from "react";
import { Play } from "lucide-react";
import Reveal from "./Reveal";
import { projectVideos } from "../data";

// Featured video player with a playlist. Click the cover or a playlist item to play.
export default function VideoShowcase() {
  const [i, setI] = useState(0);
  const [started, setStarted] = useState(false);
  const [auto, setAuto] = useState(false);
  const ref = useRef(null);
  const v = projectVideos[i];
  const start = () => { setStarted(true); ref.current?.play?.(); };
  const pick = (n) => { if (n === i) { start(); return; } setI(n); setAuto(true); setStarted(true); };
  return (
    <section className="band" aria-label="Video walkthroughs">
      <div className="wrap">
        <Reveal dir="blur" className="center narrow">
          <span className="eyebrow center-eyebrow">Walkthroughs</span>
          <h2 className="sec-title">Video tours of <span className="text-gradient">our work</span></h2>
          <p className="sec-sub">A closer look at our designs and completed homes in motion.</p>
        </Reveal>
        <Reveal delay={120}>
          <div className="vs">
            <div className="vs-stage">
              <video
                key={v.video}
                ref={ref}
                controls
                playsInline
                autoPlay={auto}
                preload="metadata"
                poster={v.poster}
                onPlay={() => setStarted(true)}
                onEnded={() => { setStarted(false); setAuto(false); }}
              >
                <source src={v.video} type="video/mp4" />
              </video>
              <button
                type="button"
                className={`vs-cover ${started ? "hide" : ""}`}
                style={{ backgroundImage: `url(${v.poster})` }}
                onClick={start}
                aria-label={`Play ${v.name}`}
                tabIndex={started ? -1 : 0}
              >
                <span className="vs-play"><Play size={30} fill="currentColor" aria-hidden="true" /></span>
                <span className="vs-meta"><b>{v.name}</b><small>{v.kind} &middot; {v.time}</small></span>
              </button>
            </div>
            <div className="vs-list" role="list">
              {projectVideos.map((x, n) => (
                <button key={x.name} type="button" role="listitem" className={`vs-item ${n === i ? "on" : ""}`} onClick={() => pick(n)} aria-current={n === i}>
                  <span className="vs-thumb" style={{ backgroundImage: `url(${x.poster})` }}><Play size={18} fill="currentColor" aria-hidden="true" /></span>
                  <span className="vs-txt"><b>{x.name}</b><small>{x.kind} &middot; {x.time}</small></span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
