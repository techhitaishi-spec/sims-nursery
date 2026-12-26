"use client";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Icon } from "./Icon";

export type Shot = { word: string; name: string; photo: ReactNode };

/** The crest brought to life: photographs inside a gold shield, changed by the three words of the college motto. */
export function HomeHero({ shots, heading, children }: { shots: Shot[]; heading: ReactNode; children: ReactNode }) {
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false); }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setNow((n) => (n + 1) % shots.length), 5500);
    return () => clearTimeout(timer);
  }, [playing, now, shots.length]);

  return (
    <section className="hero" aria-label="Welcome">
      <svg className="shield-shape" width="0" height="0" aria-hidden="true"><clipPath id="shield" clipPathUnits="objectBoundingBox"><path d="M.5 0C.38 .065 .22 .1 .045 .08C.015 .2 0 .33 0 .47C0 .74 .2 .9 .5 1C.8 .9 1 .74 1 .47C1 .33 .985 .2 .955 .08C.78 .1 .62 .065 .5 0Z" /></clipPath></svg>
      <div className="dust" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}</div>
      <div className="wrap hero-in">
        <div className="hero-head">{heading}</div>
        <div className="hero-stage">
          <div className="hero-ring" aria-hidden="true">
            <svg viewBox="0 0 700 700"><circle cx="350" cy="350" r="346" /><circle cx="350" cy="350" r="296" /></svg>
            <svg viewBox="0 0 700 700" className="ring-ticks"><circle cx="350" cy="350" r="284" pathLength="120" /></svg>
            <svg viewBox="0 0 700 700" className="ring-words"><defs><path id="ring-path" d="M350 32a318 318 0 1 1-.1 0" /></defs><text textLength="1960"><textPath href="#ring-path">LEARN ★ HEAL ★ LEAD ★ SIMS COLLEGE OF NURSING ★ LEARN ★ HEAL ★ LEAD ★ SIMS COLLEGE OF NURSING ★ </textPath></text></svg>
          </div>
          <div className="shield">
            <i className="shield-shadow" /><i className="shield-rim" /><i className="shield-gap" /><i className="shield-line" />
            <div className="shield-view">{shots.map((s, i) => <div key={s.word} data-now={i === now || undefined} aria-hidden={i !== now}>{s.photo}</div>)}<i className="shield-shine" /></div>
          </div>
          <div className="hero-motto" data-playing={playing || undefined}>
            {shots.map((s, i) => <button key={s.word} type="button" aria-pressed={i === now} onClick={() => setNow(i)}><b>{s.word}</b><small>{s.name}</small></button>)}
            <button type="button" className="hero-pause" aria-label={playing ? "Pause photos" : "Play photos"} onClick={() => setPlaying((p) => !p)}><Icon name={playing ? "pause" : "play"} size={15} /></button>
          </div>
        </div>
        <div className="hero-copy">{children}</div>
      </div>
    </section>
  );
}
