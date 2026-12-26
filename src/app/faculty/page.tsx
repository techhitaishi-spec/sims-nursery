import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { ApplyBand, Crosses, Frame, Heading, PageHero, vars } from "@/components/ui";

export const metadata: Metadata = { title: "Faculty & Teachers", description: "Meet the principal, vice principal and teaching faculty of SIMS College of Nursing, Guntur.", alternates: { canonical: "/faculty" } };

const team = [
  { photo: "faculty/faculty-desk-01", focus: "42% 40%", title: "Academic guidance", text: "Teachers keep their doors open for doubts, records and exam preparation." },
  { photo: "faculty/faculty-balcony", focus: "55% 40%", title: "Mentoring", text: "Students are known by name and supported through their first years." },
  { photo: "mch-lab/pelvis-model-07", focus: "48% 40%", title: "Maternal health", text: "Midwifery is taught with models in hand, one landmark at a time." },
  { photo: "child-health-lab/newborn-assessment-04", focus: "62% 40%", title: "Newborn care", text: "Demonstrations are slow, close and repeated." },
  { photo: "lecture-halls/infection-control-01", focus: "45% 30%", title: "Infection control", text: "Safety habits are taught early and revisited often." },
];

export default function Faculty() {
  return (
    <>
      <PageHero layout="split" crumb={[{ label: "Faculty & Teachers" }]} title="Teachers who still" em="think like nurses" text="They demonstrate, correct, encourage, and demonstrate again." photo="leadership/principal-campus-03" focus="75% 35%" />
      <section className="section leaders"><div className="wrap">
        <article><Frame slug="leadership/principal-desk" sizes="(max-width: 900px) 100vw, 58vw" from="left" focus="55% 50%" /><div data-reveal="right"><h2>Dr. Meri Pouleena Thirumala Reddy</h2><p className="role">Principal</p><p>MSc(N), MBA(HM), PhD(N)</p><p>Heads the college and its academic life, from the lecture hall to the skills labs.</p></div></article>
        <article className="is-flipped"><Frame slug="leadership/vice-principal-03" sizes="(max-width: 900px) 100vw, 58vw" from="right" focus="50% 40%" /><div data-reveal="left"><h2>V. S. Srinivasan</h2><p className="role">Professor cum Vice Principal</p><p>Works with the Principal on teaching, discipline and the daily running of the college.</p></div></article>
      </div></section>
      <section className="section dark"><Crosses /><div className="wrap">
        <Heading title="The teaching" em="team at work" text="Our faculty in the offices, labs and lecture halls where students meet them." />
        <ul className="team">{team.map((t, i) => <li key={t.title} data-reveal={(["left", "top", "bottom", "top", "right"] as const)[i]} style={vars({ "--d": `${i * 80}ms` })}><figure><Photo slug={t.photo} focus={t.focus} sizes="(max-width: 1000px) 300px, 24vw" /></figure><div><h3>{t.title}</h3><p>{t.text}</p></div></li>)}</ul>
      </div></section>
      <ApplyBand title="Learn from" em="people who care" />
    </>
  );
}
