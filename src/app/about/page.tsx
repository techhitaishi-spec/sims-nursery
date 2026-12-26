import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { ApplyBand, Button, Crosses, Frame, Heading, PageHero, Pulse, vars } from "@/components/ui";
import { recognitions, site } from "@/data/site";

export const metadata: Metadata = { title: "About the College", description: "The story, vision and recognition of SIMS College of Nursing, part of the SIMS Group of Institutions in Guntur.", alternates: { canonical: "/about" } };

const story = [
  { mark: "1978", title: "A founder who believed in learning", text: "Late Ln. B. R. Prasad began as an ITI diesel mechanic, then founded Indian ITI and Asian ITI. It was the start of the SIMS Group." },
  { mark: "Nursing", title: "The first step into healthcare", text: "He launched the SIMS Nursing Institute. Nursing was the group's entry into healthcare education." },
  { mark: "1996", title: "Physiotherapy follows", text: "SIMS College of Physiotherapy opened, the first physiotherapy college in Andhra Pradesh." },
  { mark: "Today", title: "One group, many healthcare paths", text: "Nursing students learn within a wider family of pharmacy, physiotherapy, allied health and management colleges." },
];

export default function About() {
  return (
    <>
      <PageHero crumb={[{ label: "About the College" }]} title="Nursing is where" em="SIMS healthcare began" text="A college with a founder's belief at its centre: educating people is how you build a nation." photo="mch-lab/pelvis-model-01" />
      <section className="section"><div className="wrap about-intro">
        <blockquote data-reveal="left">“A man who thinks of a week raises grass. A man who thinks of a year plants trees. A man who thinks of generations establishes educational institutions.”<footer>Late Ln. B. R. Prasad, Founder, {site.group}</footer></blockquote>
        <div data-reveal="right"><p>SIMS College of Nursing is part of the SIMS Group of Institutions in Mangaldas Nagar, Guntur. We offer B.Sc Nursing and General Nursing & Midwifery (GNM).</p><p>Our approach is simple. Teach the science clearly, show each skill properly, and give students enough practice to be calm when a patient needs them.</p><Button href="/learning-environment" tone="green">See how we teach</Button></div>
      </div></section>
      <section className="section dark story"><Crosses /><div className="wrap">
        <Heading title="The road" em="so far" />
        <ol>{story.map((s, i) => <li key={s.mark} data-reveal={i % 2 ? "right" : "left"}><b>{s.mark}</b><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}</ol>
      </div></section>
      <section className="section about-aims"><div className="wrap">
        <div className="aim aim-vision" data-reveal="left"><h2>Our vision</h2><p>To emerge as a premier group of institutions of excellence in allied health, pharmaceutical, nursing, and management education, producing competent and compassionate professionals for global healthcare.</p></div>
        <div className="aim-photo" data-reveal="top"><Photo slug="mch-lab/pelvis-model-09" focus="50% 30%" sizes="(max-width: 900px) 100vw, 34vw" /></div>
        <div className="aim aim-mission" data-reveal="right"><h2>Our mission</h2><p>To deliver outcome-based education supported by modern laboratories, clinical partnerships, dedicated faculty mentorship, and ethical values that empower every learner.</p></div>
      </div></section>
      <Pulse className="divider-pulse" />
      <section className="section about-lead" id="leadership"><div className="wrap">
        <div>
          <Heading title="Guiding the" em="institution" />
          <ul className="people-list">
            {[["Dr. B. Siva Sireesha", "Founder, Secretary & Correspondent"], ["Bheemanadham Bharath Reddy", "Director & Managing Director"], ["Dr. Meri Pouleena Thirumala Reddy", "Principal, SIMS College of Nursing"], ["V. S. Srinivasan", "Professor cum Vice Principal"]].map(([n, r], i) => <li key={n} data-reveal="left" style={vars({ "--d": `${i * 80}ms` })}><b>{n}</b><span>{r}</span></li>)}
          </ul>
          <Button href="/faculty" tone="green" icon="users">Meet the faculty</Button>
        </div>
        <Frame slug="leadership/principal-at-sign" sizes="(max-width: 900px) 100vw, 50vw" from="right" focus="50% 40%" />
      </div></section>
      <section className="section cream recognitions"><div className="wrap">
        <Heading title="Recognition and" em="affiliation" center from="top" text="Our nursing programs are recognised by INC and APNMC. The SIMS Group is affiliated to Dr. NTR University of Health Sciences." />
        <ul>{recognitions.map((r, i) => <li key={r.short} data-reveal={(["left", "bottom", "right"] as const)[i]}><b>{r.short}</b><span>{r.name}</span><small>{r.note}</small></li>)}</ul>
      </div></section>
      <ApplyBand />
    </>
  );
}
