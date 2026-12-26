"use client";
import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "./Icon";

export type Strip = { name: string; photo: ReactNode };

/** Angled photo strips that drop in from above and below. One is always wide; the rest wait their turn. */
export function HomeHero({ strips, children }: { strips: Strip[]; children: ReactNode }) {
  const [now, setNow] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false); }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setNow((n) => (n + 1) % strips.length), 4500);
    return () => clearTimeout(timer);
  }, [playing, now, strips.length]);

  return (
    <section className="hero" aria-label="Welcome">
      <div className="hero-strips">
        {strips.map((s, i) => (
          <button key={s.name} type="button" className="strip" data-now={i === now || undefined} data-from={i % 2 ? "bottom" : "top"} style={{ "--i": i } as React.CSSProperties} aria-pressed={i === now} onClick={() => setNow(i)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setNow(i); }}>
            <span className="strip-photo">{s.photo}</span><span className="strip-name">{s.name}</span>
          </button>
        ))}
      </div>
      <svg className="hero-orbit" viewBox="0 0 600 600" aria-hidden="true"><circle cx="300" cy="300" r="290" pathLength="120" /><circle cx="300" cy="300" r="225" pathLength="60" /><circle cx="300" cy="300" r="160" pathLength="8" /></svg>
      <div className="wrap hero-in"><div className="hero-copy">{children}</div></div>
      <button type="button" className="hero-pause" aria-label={playing ? "Pause photos" : "Play photos"} onClick={() => setPlaying((p) => !p)}><Icon name={playing ? "pause" : "play"} size={15} /></button>
    </section>
  );
}
