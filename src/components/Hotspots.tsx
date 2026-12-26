"use client";
import { useState, type ReactNode } from "react";

export type Spot = { x: number; y: number; title: string; text: string };

export function Hotspots({ spots, children }: { spots: Spot[]; children: ReactNode }) {
  const [now, setNow] = useState(0);
  return (
    <div className="spots">
      <div className="spots-photo" data-reveal="left">{children}<span className="frame-scan" />
        {spots.map((s, i) => <button key={s.title} type="button" className="spot" style={{ left: `${s.x}%`, top: `${s.y}%` }} aria-label={s.title} aria-pressed={i === now} onClick={() => setNow(i)} onPointerEnter={() => setNow(i)}><span>{i + 1}</span></button>)}
      </div>
      <ol className="spots-list" data-reveal="right">
        {spots.map((s, i) => <li key={s.title} data-now={i === now || undefined}><button type="button" onClick={() => setNow(i)} aria-expanded={i === now}><b>{i + 1}</b>{s.title}</button><p>{s.text}</p></li>)}
      </ol>
    </div>
  );
}
