import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { ApplyBand, Button, Heading, PageHero, vars } from "@/components/ui";
import { programs } from "@/data/programs";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Nursing Programs", description: "Compare B.Sc Nursing (4 years) and GNM (3 years) at SIMS College of Nursing, Guntur: duration, eligibility and what you study.", alternates: { canonical: "/programs" } };

export default function Programs() {
  return (
    <>
      <PageHero layout="wide" crumb={[{ label: "Programs" }]} title="Choose the course" em="that fits you" text="Two recognised nursing programs, one shared standard of care." photo="lecture-halls/written-work-01" />
      <section className="section"><div className="wrap program-rows">
        {programs.map((p, i) => (
          <article key={p.slug} className={i % 2 ? "is-flipped" : ""}>
            <div className="program-row-photo" data-reveal={i % 2 ? "right" : "left"} data-tilt><Photo slug={p.rowPhoto} sizes="(max-width: 900px) 100vw, 55vw" /><b className="program-years">{p.years}<small>years</small></b></div>
            <div className="program-row-copy" data-reveal={i % 2 ? "left" : "right"}><h2>{p.name}</h2><p>{p.about[0]}</p><dl><div><dt>Award</dt><dd>{p.award}</dd></div><div><dt>Eligibility</dt><dd>{p.eligibility}</dd></div></dl><Button href={`/programs/${p.slug}`} tone="green">Course details</Button></div>
          </article>
        ))}
      </div></section>
      <section className="section cream"><div className="wrap">
        <Heading title="Side by" em="side" center from="top" />
        <div className="table-wrap" data-reveal="bottom"><table className="compare">
          <thead><tr><td />{programs.map((p) => <th key={p.slug} scope="col">{p.short}</th>)}</tr></thead>
          <tbody>
            {([["Length", (p) => p.duration], ["Award", (p) => p.award], ["Who can apply", (p) => p.eligibility], ["Recognition", () => "INC and APNMC"], ["Good for students who", (p) => (p.slug === "gnm" ? "Want to start practical nursing sooner, from any 10+2 stream" : "Want a full degree and the option of higher study")]] as [string, (p: (typeof programs)[number]) => string][]).map(([label, get]) => <tr key={label}><th scope="row">{label}</th>{programs.map((p) => <td key={p.slug}>{get(p)}</td>)}</tr>)}
          </tbody>
        </table></div>
        <p className="center note" data-reveal="bottom" style={vars({ "--d": "120ms" })}>Not sure which one suits you? <a href={site.phone.href}>Call {site.phone.label}</a> and ask.</p>
      </div></section>
      <ApplyBand title="Found your course?" em="Let’s talk" />
    </>
  );
}
