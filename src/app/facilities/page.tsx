import type { Metadata } from "next";
import { Hotspots } from "@/components/Hotspots";
import { Icon, type IconName } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { ApplyBand, Crosses, Frame, Heading, PageHero, vars } from "@/components/ui";

export const metadata: Metadata = { title: "Facilities & Infrastructure", description: "The MCH Lab, newborn care practice, child health room and lecture halls at SIMS College of Nursing, with hostel, library and transport.", alternates: { canonical: "/facilities" } };

const support: { icon: IconName; title: string; text: string }[] = [
  { icon: "book", title: "Health sciences library", text: "A reading hall with nursing, medical and allied health collections." },
  { icon: "home", title: "Separate hostels", text: "Hostel accommodation for boys and girls." },
  { icon: "bus", title: "College buses", text: "Transport across Guntur and surrounding towns." },
  { icon: "cross", title: "Partner hospitals", text: "Clinical postings across 10+ multi-specialty hospitals." },
];

export default function Facilities() {
  return (
    <>
      <PageHero crumb={[{ label: "Facilities & Infrastructure" }]} title="Rooms that feel" em="like the ward" text="Beds made, manikins ready, charts on the wall. Practice starts the moment you walk in." photo="mch-lab/ward-01" />
      <section className="section" id="mch-lab"><div className="wrap">
        <Heading title="Inside the" em="MCH Lab" text="Maternal and Child Health is the heart of nursing practice here. Select a point to see what it is for." />
        <Hotspots spots={[
          { x: 57, y: 84, title: "Adult training bed", text: "A full-size manikin on an adjustable hospital bed for bed making, positioning and bedside procedures." },
          { x: 53, y: 66, title: "Cradle", text: "A cradle beside the bed, for practising mother and newborn care together." },
          { x: 78, y: 51, title: "Model table", text: "Anatomical models used to teach pregnancy, birth and newborn development." },
          { x: 67, y: 34, title: "Teaching board", text: "Lecturers explain at the board, then walk straight to the bed to demonstrate." },
          { x: 88, y: 33, title: "Resuscitation chart", text: "The newborn resuscitation steps stay in view while students practise." },
        ]}><Photo slug="mch-lab/ward-02" sizes="(max-width: 900px) 100vw, 64vw" /></Hotspots>
      </div></section>
      <section className="section dark facility-pair"><Crosses /><div className="wrap">
        <article id="newborn-care"><Frame slug="child-health-lab/newborn-handling" sizes="(max-width: 900px) 100vw, 55vw" from="left" /><div data-reveal="right"><h2>Newborn care <em>practice</em></h2><p>A demonstration table with a newborn manikin, weighing scale and instruments. Small groups learn to lift, weigh, measure and wrap.</p></div></article>
        <article id="child-health" className="is-flipped"><Frame slug="child-health-lab/ward" sizes="(max-width: 900px) 100vw, 55vw" from="right" /><div data-reveal="left"><h2>Child health <em>room</em></h2><p>Cots and paediatric manikins, with growth milestones, newborn reflexes and the national immunisation schedule displayed for reference.</p></div></article>
      </div></section>
      <section className="section halls" id="lecture-halls"><div className="wrap">
        <Heading title="Lecture halls with" em="room to think" center from="top" />
        <div className="halls-grid">
          {["lecture-halls/projector-session", "lecture-halls/infection-control-02", "lecture-halls/written-work-06"].map((slug, i) => <Frame key={slug} slug={slug} sizes="(max-width: 800px) 100vw, 40vw" from={(["left", "top", "right"] as const)[i]} delay={i * 100} caption={["Projector teaching", "Blackboard lectures", "Supervised written work"][i]} />)}
        </div>
      </div></section>
      <section className="section cream"><div className="wrap">
        <Heading title="Support beyond" em="the classroom" text="Shared across the SIMS Group campus." />
        <ul className="support">{support.map((s, i) => <li key={s.title} data-reveal={i < 2 ? "left" : "right"} style={vars({ "--d": `${(i % 2) * 90}ms` })}><Icon name={s.icon} size={30} /><h3>{s.title}</h3><p>{s.text}</p></li>)}</ul>
      </div></section>
      <ApplyBand title="Walk through" em="the labs yourself" />
    </>
  );
}
