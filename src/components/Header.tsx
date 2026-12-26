"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/site";
import { Icon } from "./Icon";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const active = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

  useEffect(() => { setOpen(null); setDrawer(false); }, [path]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setDrawer((was) => { if (was) toggle.current?.focus(); return false; }); } };
    const away = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("keydown", key); document.addEventListener("pointerdown", away);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", away); };
  }, []);
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    if (drawer) panel.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    return () => { document.body.style.overflow = ""; };
  }, [drawer]);

  return (
    <>
      <header className="header" ref={bar}><div className="header-in">
        <Link className="brand" href="/" aria-label={`${site.name}, home`}>
          <img src="/sims-crest.webp" width={43} height={57} alt="" />
          <span><b>SIMS</b><small>College of Nursing</small></span>
        </Link>
        <nav className="nav" aria-label="Main">
          <ul>{nav.map((item) => (
            <li key={item.label} onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(item.children ? item.label : null)} onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}>
              {item.children ? (
                <>
                  <button type="button" className={item.children.some((c) => active(c.href)) ? "is-active" : ""} aria-expanded={open === item.label} aria-controls={`menu-${item.label}`} onClick={(e) => { const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse"; setOpen((now) => (!mouse && now === item.label ? null : item.label)); }}>{item.label}<Icon name="chevron" size={15} /></button>
                  <div className="menu" id={`menu-${item.label}`} data-open={open === item.label || undefined}>
                    {item.children.map((c) => <Link key={c.href} href={c.href} aria-current={path === c.href ? "page" : undefined} onClick={() => setOpen(null)}><b>{c.label}</b><small>{c.note}</small></Link>)}
                  </div>
                </>
              ) : <Link href={item.href} className={active(item.href) ? "is-active" : ""} aria-current={path === item.href ? "page" : undefined}>{item.label}</Link>}
            </li>
          ))}</ul>
        </nav>
        <a className="header-call" href={site.phone.href} aria-label={`Call ${site.phone.label}`}><Icon name="phone" /></a>
        <Link className="btn btn-gold header-cta" href="/admissions#enquiry"><span>Apply Now</span><Icon name="arrow" size={18} /></Link>
        <button ref={toggle} type="button" className="burger" aria-label={drawer ? "Close menu" : "Open menu"} aria-expanded={drawer} aria-controls="drawer" onClick={() => setDrawer((d) => !d)}><Icon name={drawer ? "close" : "menu"} size={24} /></button>
      </div></header>
      <div className="drawer" id="drawer" data-open={drawer || undefined} inert={!drawer} ref={panel}>
        <nav aria-label="Mobile">
          {nav.map((item, i) => (
            <div key={item.label} style={{ "--i": i } as React.CSSProperties}>
              {item.children ? <><p>{item.label}</p>{item.children.map((c) => <Link key={c.href} href={c.href} aria-current={path === c.href ? "page" : undefined} onClick={() => setDrawer(false)}>{c.label}</Link>)}</>
                : <Link className="drawer-main" href={item.href} aria-current={path === item.href ? "page" : undefined} onClick={() => setDrawer(false)}>{item.label}</Link>}
            </div>
          ))}
        </nav>
        <Link className="btn btn-gold" href="/admissions#enquiry" onClick={() => setDrawer(false)}><span>Apply Now</span><Icon name="arrow" size={18} /></Link>
      </div>
    </>
  );
}
