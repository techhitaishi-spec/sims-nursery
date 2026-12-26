"use client";
import { site } from "@/data/site";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="lost"><div className="wrap"><h1>This page <em>didn’t load</em></h1><p>Try again. If it keeps happening, call {site.phone.label}.</p><div className="row"><button type="button" className="btn btn-gold" onClick={reset}><span>Try again</span></button></div></div></section>
  );
}
