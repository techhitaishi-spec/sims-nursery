import type { Metadata } from "next";
import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { Button, Crosses, Heading, Pulse, Seal, vars } from "@/components/ui";
import { programs } from "@/data/programs";
import { recognitions, site } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const shots = [
  { word: "Learn", name: "Lecture halls", photo: "lecture-halls/infection-control-01", focus: "50% 30%" },
  { word: "Heal", name: "Newborn care", photo: "child-health-lab/newborn-measuring", focus: "44% 40%" },
  { word: "Lead", name: "Midwifery", photo: "mch-lab/pelvis-model-08", focus: "50% 40%" },
];
const rooms = [
  { title: "MCH Lab", text: "A ward-style room for maternal and child health, with beds, manikins, a cradle and anatomical models.", href: "/facilities#mch-lab", photo: "mch-lab/circle-01" },
  { title: "Newborn care", text: "Weighing, measuring and handling a newborn, practised on manikins in small groups.", href: "/facilities#newborn-care", photo: "child-health-lab/newborn-handling" },
  { title: "Lecture halls", text: "Large, bright halls with blackboard and projector teaching.", href: "/facilities#lecture-halls", photo: "lecture-halls/class-discussion-01" },
];
const journey = [
  { title: "Learn", text: "Understand the science first: anatomy, infection control, pharmacology and the people behind each condition.", photo: "lecture-halls/taking-notes" },
  { title: "Watch", text: "See the skill carried out slowly and explained, close enough to notice every movement.", photo: "mch-lab/circle-03", focus: "30% 40%" },
  { title: "Practise", text: "Repeat it yourself on manikins with a lecturer beside you, until it feels natural.", photo: "mch-lab/palpation-02", focus: "25% 50%" },
  { title: "Care", text: "Carry the skill into supervised clinical postings at SIMS partner hospitals.", photo: "campus/corridor-02", focus: "38% 50%" },
];

export default function Home() {
  return (
    <>
      <HomeHero
        shots={shots.map((x, i) => ({ word: x.word, name: x.name, photo: <Photo slug={x.photo} focus={x.focus} priority={i === 0} sizes="(max-width: 1000px) 100vw, 58vw" /> }))}
        heading={<><h1><span className="hero-sims" data-enter="top">SIMS</span> <span className="hero-name" data-enter="left">College of Nursing</span></h1><p className="hero-line" data-enter="left">Where care becomes a calling</p></>}
      >
        <p className="hero-text" data-enter="bottom">B.Sc Nursing and GNM in Guntur, taught by hand and by heart.</p>
        <div className="row" data-enter="bottom"><Button href="/admissions#enquiry">Apply for {site.intake}</Button><Button href="/programs" tone="ghost" icon="book">Explore programs</Button></div>
        <ul className="hero-facts" data-enter="bottom">{programs.map((p) => <li key={p.slug}><Link href={`/programs/${p.slug}`}><b>{p.years}</b><span>{p.short}<small>years</small></span></Link></li>)}</ul>
      </HomeHero>

      <section className="founder foil" aria-labelledby="founder-name"><div className="wrap founder-in">
        <figure className="founder-photo" data-reveal="left"><Photo slug="leadership/founder-portrait" focus="48% 30%" sizes="(max-width: 900px) 100vw, 46vw" /></figure>
        <div data-reveal="right">
          <h2 id="founder-name">Dr. B. Siva Sireesha</h2>
          <p className="founder-role">Founder, Secretary &amp; Correspondent</p>
          <blockquote>“Together we nurture every SIMS campus as a home of learning—where ethical values, clinical competence, and personal care empower students to serve society.”</blockquote>
          <p>A guiding pillar of the SIMS Group in Guntur, overseeing academic governance, institutional quality, faculty mentorship and a nurturing campus for future healthcare professionals.</p>
          <Button href="/about#leadership" tone="dark" icon="users">Meet the leadership</Button>
        </div>
      </div></section>
      <div className="motto-run" aria-hidden="true"><div>{[0, 1].map((n) => <span key={n}>Learn <i>+</i> Heal <i>+</i> Lead <i>+</i> Learn <i>+</i> Heal <i>+</i> Lead <i>+</i> </span>)}</div></div>

      <section className="section home-bento"><div className="wrap bento">
        <figure className="tile b-photo" data-reveal="left"><div className="postage"><div><Photo slug="leadership/principal-standing" focus="66% 30%" sizes="(max-width: 900px) 100vw, 50vw" /></div></div><Seal /><figcaption><b>Dr. Meri Pouleena Thirumala Reddy</b>Principal, MSc(N), MBA(HM), PhD(N)</figcaption></figure>
        <div className="tile b-copy" data-reveal="right"><h2>A nursing college with <em>deep SIMS roots</em></h2><p>SIMS entered healthcare education through nursing. Late Ln. B. R. Prasad launched the SIMS Nursing Institute, and the group grew from there into pharmacy, physiotherapy and the life sciences.</p><Button href="/about" tone="green">Read our story</Button></div>
        <div className="tile b-year" data-reveal="top"><b>1978</b><p>The year the SIMS Group began</p></div>
        <div className="tile b-crest" data-reveal="right"><img src="/sims-crest.webp" width={600} height={800} alt="SIMS Group of Institutions crest: Learn, Heal, Lead" loading="lazy" /></div>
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
            <div className="journey-photo"><Photo slug={s.photo} focus={s.focus} sizes="(max-width: 700px) 80vw, 25vw" /></div><b>{i + 1}</b><h3>{s.title}</h3><p>{s.text}</p>
          </li>
        ))}</ol>
      </div></section>

      <section className="section dark home-activities"><Crosses /><div className="wrap">
        <div className="split-head"><Heading title="Models, lessons" em="and practice" /><div data-reveal="right"><Button href="/activities" tone="ghost">All activities and events</Button></div></div>
        <div className="activity-trio">
          {[["mch-lab/fetal-skull-03", "Midwifery models", "Pelvis and fetal skull models make birth mechanics clear."], ["lecture-halls/written-work-04", "Written practice", "Record books and revision turn a skill into lasting knowledge."]].map(([slug, title, text], i) => (
            <Link key={slug} href="/activities" data-reveal={i ? "top" : "left"}><Photo slug={slug} sizes="(max-width: 800px) 100vw, 40vw" /><h3>{title}</h3><p>{text}</p></Link>
          ))}
          <Link href="/gallery" className="trio-door foil" data-reveal="right"><img src="/sims-crest.webp" width={104} height={139} alt="" loading="lazy" /><h3>A look around campus</h3><p>Our labs, lecture halls and people, in photographs.</p><span className="more">Open the gallery<Icon name="arrow" size={18} /></span></Link>
        </div>
      </div></section>

      <section className="home-admit">
        <div className="home-admit-photo" data-reveal="left"><Photo slug="faculty/faculty-desk-03" focus="38% 40%" sizes="(max-width: 900px) 100vw, 50vw" /></div>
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
