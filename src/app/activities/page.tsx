import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { ApplyBand, Button, Crosses, Heading, PageHero, vars } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Activities & Events", description: "Practical sessions, community health camps and milestones for nursing students at SIMS in Guntur.", alternates: { canonical: "/activities" } };

const practicals = [
  { title: "Antenatal examination", text: "Students watch, then practise, abdominal palpation on a training manikin.", photo: "mch-lab/palpation-02" },
  { title: "Pelvis and fetal skull", text: "Models show how a baby moves through birth, and what a midwife checks at each stage.", photo: "mch-lab/fetal-skull-01" },
  { title: "Newborn weighing", text: "Handling, weighing and wrapping a newborn safely.", photo: "child-health-lab/newborn-weighing" },
  { title: "Newborn measurements", text: "Head, chest and length, measured and recorded with a partner.", photo: "child-health-lab/newborn-assessment-01" },
  { title: "Infection control class", text: "Hand hygiene, safe practice and why each step matters.", photo: "lecture-halls/infection-control-03" },
  { title: "Class discussion", text: "Students stand, answer and defend their thinking.", photo: "lecture-halls/class-discussion-03" },
];

export default function Activities() {
  return (
    <>
      <PageHero layout="mirror" crumb={[{ label: "Activities & Events" }]} title="Hands busy," em="minds open" text="Most of nursing is learned by doing. Here is what that looks like." photo="mch-lab/palpation-01" />
      <section className="section"><div className="wrap">
        <Heading title="In the" em="practical room" text="Regular sessions photographed on our campus." />
        <div className="practicals">{practicals.map((p, i) => <article key={p.title} data-reveal={i % 2 ? "right" : "left"} style={vars({ "--d": `${(i % 3) * 70}ms` })}><Photo slug={p.photo} sizes="(max-width: 700px) 100vw, 50vw" /><div><h3>{p.title}</h3><p>{p.text}</p></div></article>)}</div>
      </div></section>
      <section className="section dark events"><Crosses /><div className="wrap">
        <div><Heading title="Across the" em="SIMS Group" text="Events shared by the SIMS colleges, as published on the group website." /><Button href={site.groupUrl} tone="ghost">SIMS Group news</Button></div>
        <ol>
          {[["20 September 2025", "Graduation Day 2025", "Graduates from Nursing, Pharmacy, Physiotherapy and Management received their degrees."], ["25 August 2025", "Community health and awareness camp", "SIMS Nursing and Physiotherapy students organised free health screenings across Guntur district."]].map(([d, t, x], i) => <li key={t} data-reveal="right" style={vars({ "--d": `${i * 120}ms` })}><time>{d}</time><h3>{t}</h3><p>{x}</p></li>)}
        </ol>
      </div></section>
      <ApplyBand title="Join the next" em="practical batch" />
    </>
  );
}
