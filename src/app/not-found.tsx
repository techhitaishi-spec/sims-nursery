import type { Metadata } from "next";
import { Button, Crosses, Pulse } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="lost"><Crosses /><div className="wrap"><p className="lost-code" data-enter="top">404</p><Pulse loop /><h1 data-enter="left">We couldn’t find <em>that page</em></h1><p data-enter="right">The address may have changed. These will get you back on track.</p><div className="row" data-enter="bottom"><Button href="/" icon="home">Go to the home page</Button><Button href="/programs" tone="ghost">See our programs</Button></div></div></section>
  );
}
