import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Icon } from "@/components/Icon";
import { Button, Crosses, Heading, PageHero, Pulse, vars } from "@/components/ui";
import { programs } from "@/data/programs";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Admissions", description: `Admissions ${site.intake} at SIMS College of Nursing, Guntur: eligibility, steps, documents and online enquiry for B.Sc Nursing and GNM.`, alternates: { canonical: "/admissions" } };

const steps = [["Enquire", "Use the form on this page, call us, or visit the office in Mangaldas Nagar."], ["Choose", "Decide between B.Sc Nursing and GNM with help from the admissions team."], ["Counselling", "Talk through eligibility, entrance ranks and career plans."], ["Apply", "Submit your documents for verification and ask about scholarships."], ["Join", "Receive confirmation, then hostel, transport and campus orientation."]];
const faqs = [
  ["Who can apply for B.Sc Nursing?", "Students who have completed 10+2 with Science (PCB) and English."],
  ["Can I join GNM without a science background?", "Yes. GNM is open to 10+2 students from any stream, although science is preferred."],
  ["Are the programs recognised?", "Yes. Our B.Sc Nursing and GNM programs are recognised by the Indian Nursing Council (INC) and APNMC."],
  ["Is there a hostel and college transport?", "Yes. Separate hostels for boys and girls and college buses across Guntur and surrounding towns are available."],
  ["What does it cost?", `Fees are shared directly by the admissions office so that you get the current figure. Call ${site.phone.label} or send an enquiry.`],
];

export default function Admissions() {
  return (
    <>
      <PageHero layout="wide" crumb={[{ label: "Admissions" }]} title={`Admissions ${site.intake}`} em="are open for enquiry" text="Five clear steps, with someone to guide you through each one." photo="lecture-halls/class-discussion-02" />
      <section className="section steps"><div className="wrap">
        <Heading title="How admission" em="works" center from="top" />
        <Pulse className="steps-pulse" />
        <ol>{steps.map(([t, x], i) => <li key={t} data-reveal={i < 2 ? "left" : i === 2 ? "top" : "right"} style={vars({ "--d": `${Math.abs(i - 2) * 120}ms` })}><b>{i + 1}</b><h3>{t}</h3><p>{x}</p></li>)}</ol>
      </div></section>
      <section className="section cream"><div className="wrap eligibility">
        <div><Heading title="Who can" em="apply" /><ul>{programs.map((p, i) => <li key={p.slug} data-reveal="left" style={vars({ "--d": `${i * 100}ms` })}><h3>{p.name}</h3><p>{p.eligibility}</p><Button href={`/programs/${p.slug}`} tone="line">Course details</Button></li>)}</ul></div>
        <div className="documents" data-reveal="right"><h2>Documents to keep ready</h2><ul className="ticks">{["10th class marks memo", "10+2 / Intermediate marks memo", "Transfer and study certificates", "Aadhaar or another photo ID", "Passport-size photographs"].map((d) => <li key={d}><Icon name="check" />{d}</li>)}</ul><p className="note">The admissions office will confirm the exact list for your category.</p></div>
      </div></section>
      <section className="section dark enquiry" id="enquiry"><Crosses /><div className="wrap">
        <div><Heading title="Send your" em="enquiry" text="Share a few details and tell us which program interests you." /><ul className="contact-lines" data-reveal="left"><li><a href={site.phone.href}><Icon name="phone" />{site.phone.label}</a></li><li><a href={`mailto:${site.email}`}><Icon name="mail" />{site.email}</a></li><li><a href={site.map} target="_blank" rel="noreferrer"><Icon name="pin" />{site.address}</a></li></ul></div>
        <div data-reveal="right"><EnquiryForm kind="admission" /></div>
      </div></section>
      <section className="section"><div className="wrap faqs"><Heading title="Common" em="questions" /><div data-reveal="right">{faqs.map(([q, a]) => <details key={q} name="faq"><summary>{q}<Icon name="plus" /></summary><p>{a}</p></details>)}</div></div></section>
    </>
  );
}
