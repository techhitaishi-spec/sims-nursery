import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon, type IconName } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { Button, Crosses, Heading, PageHero } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact Us", description: `Call, email or visit SIMS College of Nursing at ${site.address}.`, alternates: { canonical: "/contact" } };

const ways: { icon: IconName; title: string; lines: { label: string; href: string }[] }[] = [
  { icon: "phone", title: "Call us", lines: [{ label: site.phone.label, href: site.phone.href }] },
  { icon: "mail", title: "Write to us", lines: [{ label: site.email, href: `mailto:${site.email}` }, { label: site.generalEmail, href: `mailto:${site.generalEmail}` }] },
  { icon: "pin", title: "Visit us", lines: [{ label: site.address, href: site.map }] },
];

export default function Contact() {
  return (
    <>
      <PageHero layout="mirror" crumb={[{ label: "Contact" }]} title="Come and" em="say hello" text="Parents and students are welcome to call, write or visit." photo="campus/corridor-01" focus="40% 50%" />
      <section className="section"><div className="wrap ways">{ways.map((w, i) => <div key={w.title} data-reveal={(["left", "top", "right"] as const)[i]}><Icon name={w.icon} size={30} /><h2>{w.title}</h2>{w.lines.map((l) => <a key={l.href} href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{l.label}</a>)}</div>)}</div></section>
      <section className="section dark contact-main"><Crosses /><div className="wrap">
        <div className="contact-place" data-reveal="left"><Photo slug="campus/sims-sign" sizes="(max-width: 900px) 100vw, 45vw" /><div><h2>Find the SIMS sign</h2><p>{site.address}</p><Button href={site.map} icon="pin">Open in Google Maps</Button></div></div>
        <div><Heading title="Send a" em="message" from="right" /><div data-reveal="right"><EnquiryForm kind="contact" /></div></div>
      </div></section>
    </>
  );
}
