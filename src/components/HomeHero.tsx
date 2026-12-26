"use client";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Icon } from "./Icon";

export type Shot = { word: string; name: string; photo: ReactNode };

/** Full-screen photographs that fade into each other behind the college name. The three words of the motto choose the photo. */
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
      <div className="hero-view">{shots.map((s, i) => <div key={s.word} data-now={i === now || undefined} aria-hidden={i !== now}>{s.photo}</div>)}</div>
      <div className="dust" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}</div>
      <div className="wrap hero-in">{heading}<div className="hero-copy">{children}</div></div>
      <div className="hero-motto" data-playing={playing || undefined}>
        <div className="wrap">
          {shots.map((s, i) => <button key={s.word} type="button" aria-pressed={i === now} onClick={() => setNow(i)}><b>{s.word}</b><small>{s.name}</small></button>)}
          <button type="button" className="hero-pause" aria-label={playing ? "Pause photos" : "Play photos"} onClick={() => setPlaying((p) => !p)}><Icon name={playing ? "pause" : "play"} size={16} /></button>
        </div>
      </div>
    </section>
  );
}
