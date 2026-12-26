"use client";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Icon } from "./Icon";

export type Shot = { word: string; name: string; photo: ReactNode };

/** A gold-framed rectangle of photographs that fade into each other, changed by the three words of the college motto. */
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
      <div className="dust" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}</div>
      <div className="wrap hero-in">
        <div className="hero-head">{heading}</div>
        <div className="hero-stage">
          <div className="hero-frame">
            <div className="hero-view">{shots.map((s, i) => <div key={s.word} data-now={i === now || undefined} aria-hidden={i !== now}>{s.photo}</div>)}<i className="hero-shine" /></div>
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
