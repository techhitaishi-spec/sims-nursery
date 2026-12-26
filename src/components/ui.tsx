import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { Photo } from "./Photo";

/** CSS custom properties without fighting the type checker. */
export const vars = (values: Record<string, string | number>) => values as CSSProperties;

/** The college's signature: a heartbeat line that draws itself as it enters the screen. */
export function Pulse({ className = "", loop = false }: { className?: string; loop?: boolean }) {
  const d = "M0 60H410l16-12 16 12h34l12 9 20-61 24 98 18-46h40l20-17 20 17H1200";
  return (
    <svg className={`pulse ${loop ? "pulse-loop" : ""} ${className}`} data-reveal={loop ? undefined : "draw"} viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
      <path className="pulse-base" d={d} pathLength={1} /><path className="pulse-live" d={d} pathLength={1} />
    </svg>
  );
}

export function Heading({ title, em, text, from = "left", as: Tag = "h2", center }: {
  title: string; em?: string; text?: string; from?: "left" | "right" | "top"; as?: "h1" | "h2"; center?: boolean;
}) {
  return (
    <div className={`heading ${center ? "is-center" : ""}`}>
      <Tag data-reveal={from}>{title} {em && <em>{em}</em>}</Tag>
      {text && <p className="lead" data-reveal="bottom" style={vars({ "--d": "120ms" })}>{text}</p>}
    </div>
  );
}

export function Button({ href, children, tone = "gold", icon = "arrow" }: { href: string; children: ReactNode; tone?: "gold" | "green" | "ghost" | "line"; icon?: IconName }) {
  const body = <><span>{children}</span><Icon name={icon} size={18} /></>;
  const external = /^(https?:|tel:|mailto:)/.test(href);
  if (!external) return <Link className={`btn btn-${tone}`} href={href}>{body}</Link>;
  return <a className={`btn btn-${tone}`} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{body}</a>;
}

/** Photo inside a scanning frame with gold corner brackets. */
export function Frame({ slug, sizes, from = "right", caption, focus, className = "", priority, delay = 0 }: {
  slug: string; sizes: string; from?: "left" | "right" | "top" | "bottom"; caption?: string; focus?: string; className?: string; priority?: boolean; delay?: number;
}) {
  return (
    <figure className={`frame ${className}`} data-reveal={from} style={vars({ "--d": `${delay}ms` })}>
      <div className="frame-view"><Photo slug={slug} sizes={sizes} focus={focus} priority={priority} /><span className="frame-scan" /></div>
      <i className="corner tl" /><i className="corner tr" /><i className="corner bl" /><i className="corner br" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function Crosses() {
  return <div className="crosses" aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</div>;
}

export function PageHero({ title, em, text, photo, focus, layout = "split", crumb }: {
  title: string; em: string; text: string; photo: string; focus?: string; layout?: "split" | "wide" | "mirror" | "stage"; crumb: { label: string; href?: string }[];
}) {
  return (
    <section className={`page-hero page-hero-${layout}`}>
      <div className="page-hero-photo" data-enter={layout === "mirror" ? "left" : layout === "split" ? "right" : "zoom"}>
        <Photo slug={photo} focus={focus} priority sizes={layout === "wide" || layout === "stage" ? "100vw" : "(max-width: 900px) 100vw, 60vw"} />
      </div>
      <Crosses />
      <div className="wrap page-hero-copy">
        <nav className="crumbs" aria-label="Breadcrumb" data-enter="top">
          <ol><li><Link href="/">Home</Link></li>{crumb.map((c) => <li key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>)}</ol>
        </nav>
        <h1 data-enter={layout === "mirror" ? "right" : "left"}>{title} <em>{em}</em></h1>
        <p data-enter="bottom">{text}</p>
      </div>
      <Pulse loop className="page-hero-pulse" />
    </section>
  );
}

export function ApplyBand({ title = "Begin your nursing journey", em = "with SIMS" }: { title?: string; em?: string }) {
  return (
    <section className="apply-band">
      <Crosses />
      <div className="wrap apply-band-in">
        <h2 data-reveal="left">{title} <em>{em}</em></h2>
        <div className="row" data-reveal="right"><Button href="/admissions#enquiry">Start an enquiry</Button><Button href="/contact" tone="ghost" icon="pin">Visit or call us</Button></div>
      </div>
    </section>
  );
}
