"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PhotoInfo } from "@/data/photos";
import { Icon } from "./Icon";

const PAGE = 17; // fills the three-column mosaic without gaps

export function Gallery({ photos, categories }: { photos: PhotoInfo[]; categories: { id: string; label: string }[] }) {
  const [cat, setCat] = useState("all");
  const [limit, setLimit] = useState(PAGE);
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = cat === "all" ? photos : photos.filter((p) => p.cat === cat);
  const move = useCallback((step: number) => setIndex((i) => (i === null ? i : (i + step + list.length) % list.length)), [list.length]);

  useEffect(() => {
    const box = dialog.current;
    if (!box) return;
    if (index !== null && !box.open) box.showModal();
    if (index === null && box.open) box.close();
  }, [index]);
  useEffect(() => {
    if (index === null) return;
    const key = (e: KeyboardEvent) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [index, move]);

  const current = index === null ? null : list[index];
  return (
    <>
      <div className="tabs" role="group" aria-label="Filter photos">
        {[{ id: "all", label: "All photos" }, ...categories].map((c) => (
          <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => { setCat(c.id); setLimit(PAGE); }}>{c.label}<small>{c.id === "all" ? photos.length : photos.filter((p) => p.cat === c.id).length}</small></button>
        ))}
      </div>
      <div className="mosaic" key={cat}>
        {list.slice(0, limit).map((p, i) => (
          <button key={p.slug} type="button" className={p.h > p.w ? "is-tall" : i % 9 === 0 ? "is-wide" : ""} data-reveal={(["left", "bottom", "right"] as const)[i % 3]} style={{ "--d": `${(i % 3) * 80}ms` } as React.CSSProperties} aria-label={`Open photo: ${p.alt}`} onClick={() => setIndex(i)}>
            <img src={`/images/${p.slug}-640.webp`} srcSet={`/images/${p.slug}-640.webp 640w, /images/${p.slug}-1080.webp 1080w`} sizes={i % 9 === 0 ? "(max-width: 700px) 100vw, 66vw" : "(max-width: 700px) 50vw, 33vw"} width={p.w} height={p.h} alt={p.alt} loading="lazy" decoding="async" style={{ backgroundImage: `url(${p.blur})` }} />
          </button>
        ))}
      </div>
      {limit < list.length && <div className="center"><button type="button" className="btn btn-green" onClick={() => setLimit((n) => n + PAGE)}><span>Show more photos</span><Icon name="plus" size={18} /></button></div>}
      <dialog className="lightbox" ref={dialog} aria-label="Photo viewer" onClose={() => setIndex(null)} onClick={(e) => e.target === e.currentTarget && setIndex(null)}>
        {current && (
          <figure>
            <img key={current.slug} src={`/images/${current.slug}-1600.webp`} width={current.w} height={current.h} alt={current.alt} style={{ backgroundImage: `url(${current.blur})` }} />
            <figcaption><span>{current.alt}</span><small>{index! + 1} of {list.length}</small></figcaption>
          </figure>
        )}
        <button type="button" className="lb lb-close" aria-label="Close photo" onClick={() => setIndex(null)}><Icon name="close" size={24} /></button>
        <button type="button" className="lb lb-prev" aria-label="Previous photo" onClick={() => move(-1)}><Icon name="left" size={26} /></button>
        <button type="button" className="lb lb-next" aria-label="Next photo" onClick={() => move(1)}><Icon name="right" size={26} /></button>
      </dialog>
    </>
  );
}
