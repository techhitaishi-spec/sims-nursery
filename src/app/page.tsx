import type { Metadata } from "next";
import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { Button, Crosses, Heading, Pulse, vars } from "@/components/ui";
import { programs } from "@/data/programs";
import { recognitions, site } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const strips = [
  { name: "MCH Lab", photo: "mch-lab/circle-02", focus: "62% 40%" },
  { name: "Newborn care", photo: "child-health-lab/newborn-measuring", focus: "42% 40%" },
  { name: "Lecture halls", photo: "lecture-halls/infection-control-01", focus: "48% 30%" },
  { name: "Midwifery", photo: "mch-lab/pelvis-model-08", focus: "46% 40%" },
  { name: "Campus life", photo: "campus/corridor-01", focus: "62% 50%" },
];
const rooms = [
  { title: "MCH Lab", text: "A ward-style room for maternal and child health, with beds, manikins, a cradle and anatomical models.", href: "/facilities#mch-lab", photo: "mch-lab/ward-02" },
  { title: "Newborn care", text: "Weighing, measuring and handling a newborn, practised on manikins in small groups.", href: "/facilities#newborn-care", photo: "child-health-lab/newborn-handling" },
  { title: "Lecture halls", text: "Large, bright halls with blackboard and projector teaching.", href: "/facilities#lecture-halls", photo: "lecture-halls/class-discussion-01" },
  { title: "Child health room", text: "Cots, manikins, growth milestones and the national immunisation schedule on the wall.", href: "/facilities#child-health", photo: "child-health-lab/ward" },
];
const journey = [
  { title: "Learn", text: "Understand the science first: anatomy, infection control, pharmacology and the people behind each condition.", photo: "lecture-halls/infection-control-03" },
  { title: "Watch", text: "See the skill carried out slowly and explained, close enough to notice every movement.", photo: "mch-lab/pelvis-model-08" },
  { title: "Practise", text: "Repeat it yourself on manikins with a lecturer beside you, until it feels natural.", photo: "child-health-lab/newborn-measuring" },
  { title: "Care", text: "Carry the skill into supervised clinical postings at SIMS partner hospitals.", photo: "mch-lab/palpation-02" },
];
const rowA = ["mch-lab/circle-01", "lecture-halls/class-discussion-02", "child-health-lab/newborn-handling", "campus/corridor-02", "mch-lab/pelvis-model-05", "lecture-halls/taking-notes"];
const rowB = ["child-health-lab/ward", "mch-lab/fetal-skull-03", "lecture-halls/projector-session", "mch-lab/palpation-01", "campus/corridor-01", "child-health-lab/newborn-assessment-01"];

export default function Home() {
  return (
    <>
      <HomeHero strips={strips.map((x, i) => ({ name: x.name, photo: <Photo slug={x.photo} focus={x.focus} priority={i === 0} sizes="(max-width: 1000px) 150vw, 94vw" /> }))}>
        <h1><span data-enter="left">Where care</span><span data-enter="top">becomes</span><em data-enter="left">a calling</em></h1>
        <p className="hero-text" data-enter="bottom">SIMS College of Nursing, Guntur. B.Sc Nursing and GNM, taught by hand and by heart.</p>
        <div className="row" data-enter="bottom"><Button href="/admissions#enquiry">Apply for {site.intake}</Button><Button href="/programs" tone="ghost" icon="book">Explore programs</Button></div>
        <ul className="hero-facts" data-enter="bottom">{programs.map((p) => <li key={p.slug}><Link href={`/programs/${p.slug}`}><b>{p.years}</b><span>{p.short}<small>years</small></span></Link></li>)}</ul>
      </HomeHero>
      <div className="motto-run" aria-hidden="true"><div>{[0, 1].map((n) => <span key={n}>Learn <i>+</i> Heal <i>+</i> Lead <i>+</i> Learn <i>+</i> Heal <i>+</i> Lead <i>+</i> </span>)}</div></div>

      <section className="section home-bento"><div className="wrap bento">
        <figure className="tile b-photo" data-reveal="left"><Photo slug="leadership/principal-campus-01" focus="78% 40%" sizes="(max-width: 900px) 100vw, 50vw" /><figcaption><b>Dr. Meri Pouleena Thirumala Reddy</b>Principal, MSc(N), MBA(HM), PhD(N)</figcaption></figure>
        <div className="tile b-copy" data-reveal="right"><h2>A nursing college with <em>deep SIMS roots</em></h2><p>SIMS entered healthcare education through nursing. Late Ln. B. R. Prasad launched the SIMS Nursing Institute, and the group grew from there into pharmacy, physiotherapy and the life sciences.</p><Button href="/about" tone="green">Read our story</Button></div>
        <div className="tile b-year" data-reveal="top"><b>1978</b><p>The year the SIMS Group began</p></div>
        <figure className="tile b-sign" data-reveal="right"><Photo slug="campus/sims-sign" sizes="(max-width: 900px) 50vw, 25vw" /></figure>
        <div className="tile b-lead" data-reveal="bottom"><h2>Led by <em>nurses who teach</em></h2><p>The Principal and V. S. Srinivasan, Professor cum Vice Principal, guide a team that demonstrates, corrects and demonstrates again.</p><Button href="/faculty" icon="users">Meet the faculty</Button></div>
        <figure className="tile b-vice" data-reveal="top"><Photo slug="leadership/vice-principal-04" focus="50% 40%" sizes="(max-width: 900px) 50vw, 25vw" /></figure>
        <ul className="tile b-recog" data-reveal="right">{recognitions.map((r) => <li key={r.short}><b>{r.short}</b><small>{r.name}</small></li>)}</ul>
      </div></section>

      <section className="section dark home-programs"><Crosses /><div className="wrap">
        <Heading title="Two ways into" em="nursing" text="One is a university degree, the other a practical diploma. Both lead to a respected profession." />
        <div className="program-cards">
          {programs.map((p, i) => (
            <div key={p.slug} data-reveal={i ? "right" : "left"}><Link href={`/programs/${p.slug}`} className="program-card" data-tilt>
              <Photo slug={p.photo} sizes="(max-width: 800px) 100vw, 50vw" />
              <div><b className="program-years">{p.years}<small>years</small></b><h3>{p.name}</h3><p>{p.lead}</p><span className="more">See the course<Icon name="arrow" size={18} /></span></div>
            </Link></div>
          ))}
        </div>
      </div></section>

      <section className="section home-rooms"><div className="wrap">
        <Heading title="Rooms built for" em="practice" text="Scroll through the places where our students spend their days." />
        <ol className="deck">{rooms.map((r, i) => (
          <li key={r.title} style={vars({ "--i": i })}><article>
            <Photo slug={r.photo} sizes="(max-width: 900px) 100vw, 1240px" />
            <div data-reveal={i % 2 ? "right" : "left"}><b>{i + 1}</b><h3>{r.title}</h3><p>{r.text}</p><Link href={r.href}>See this space<Icon name="arrow" size={18} /></Link></div>
          </article></li>
        ))}</ol>
      </div></section>

      <section className="section brown journey"><div className="wrap">
        <Heading title="From first lecture to" em="first patient" center from="top" />
        <Pulse className="journey-pulse" />
        <ol>{journey.map((s, i) => (
          <li key={s.title} data-reveal={(["left", "top", "bottom", "right"] as const)[i]} style={vars({ "--d": `${i * 120}ms` })}>
            <div className="journey-photo"><Photo slug={s.photo} sizes="(max-width: 700px) 80vw, 25vw" /></div><b>{i + 1}</b><h3>{s.title}</h3><p>{s.text}</p>
          </li>
        ))}</ol>
      </div></section>

      <section className="section dark home-activities"><Crosses /><div className="wrap">
        <div className="split-head"><Heading title="Learning you can" em="see and touch" /><div data-reveal="right"><Button href="/activities" tone="ghost">All activities and events</Button></div></div>
        <div className="activity-trio">
          {[["mch-lab/palpation-01", "Antenatal examination", "Students learn abdominal palpation on a training manikin."], ["mch-lab/fetal-skull-03", "Midwifery models", "Pelvis and fetal skull models make birth mechanics clear."], ["lecture-halls/infection-control-02", "Infection control", "The habits that keep patients and nurses safe."]].map(([slug, title, text], i) => (
            <Link key={slug} href="/activities" data-reveal={(["left", "top", "right"] as const)[i]}><Photo slug={slug} sizes="(max-width: 800px) 100vw, 33vw" /><h3>{title}</h3><p>{text}</p></Link>
          ))}
        </div>
      </div></section>

      <section className="section home-gallery">
        <div className="wrap split-head"><Heading title="A look around" em="campus" /><div data-reveal="right"><Button href="/gallery" tone="green">Open the gallery</Button></div></div>
        {[rowA, rowB].map((row, n) => <div key={n} className={`reel ${n ? "reel-back" : ""}`} aria-hidden="true"><div>{[...row, ...row].map((slug, i) => <Photo key={i} slug={slug} alt="" sizes="(max-width: 700px) 60vw, 360px" />)}</div></div>)}
      </section>

      <section className="home-admit">
        <div className="home-admit-photo" data-reveal="left"><Photo slug="lecture-halls/class-discussion-02" sizes="(max-width: 900px) 100vw, 50vw" /></div>
        <div className="home-admit-copy">
          <Heading title={`Admissions for ${site.intake}`} em="start with a conversation" from="right" text="Tell us which program interests you. The admissions office will guide you on eligibility, documents, hostel and transport." />
          <div className="row" data-reveal="right"><Button href="/admissions#enquiry">Start an enquiry</Button><Button href="/admissions" tone="ghost">How admission works</Button></div>
          <ul className="contact-lines" data-reveal="bottom">
            <li><a href={site.phone.href}><Icon name="phone" />{site.phone.label}</a></li><li><a href={`mailto:${site.email}`}><Icon name="mail" />{site.email}</a></li><li><a href={site.map} target="_blank" rel="noreferrer"><Icon name="pin" />{site.address}</a></li>
          </ul>
        </div>
      </section>
    </>
  );
}
