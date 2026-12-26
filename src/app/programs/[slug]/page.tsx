import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { ApplyBand, Button, Crosses, Frame, Heading, PageHero, vars } from "@/components/ui";
import { programs } from "@/data/programs";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => programs.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const program = programs.find((x) => x.slug === slug);
  return program ? { title: program.name, description: `${program.name} at SIMS College of Nursing, Guntur. ${program.duration}. Eligibility: ${program.eligibility}.`, alternates: { canonical: `/programs/${slug}` } } : {};
}

export default async function ProgramPage({ params }: Props) {
  const { slug } = await params;
  const p = programs.find((x) => x.slug === slug);
  if (!p) notFound();
  const other = programs.find((x) => x.slug !== slug)!;
  return (
    <>
      <PageHero layout={slug === "gnm" ? "mirror" : "split"} crumb={[{ label: "Programs", href: "/programs" }, { label: p.short }]} title={p.name} em={`in ${p.duration}`} text={p.lead} photo={p.heroPhoto} />
      <section className="section"><div className="wrap course-intro">
        <div>{p.about.map((t, i) => <p key={t} className={i ? "" : "lead"} data-reveal="left" style={vars({ "--d": `${i * 100}ms` })}>{t}</p>)}</div>
        <dl data-reveal="right">{[["Duration", p.duration], ["Award", p.award], ["Eligibility", p.eligibility], ["Recognition", "INC and APNMC"]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div></section>
      <section className="section dark"><Crosses /><div className="wrap">
        <Heading title="What you will" em="study" text="Core subject areas, following the Indian Nursing Council syllabus. The admissions office can share the current detailed syllabus." />
        <ol className="years" style={vars({ "--n": p.stages.length })}>{p.stages.map((s, i) => <li key={s.title} data-reveal={i % 2 ? "bottom" : "top"} style={vars({ "--d": `${i * 110}ms` })}><h3>{s.title}</h3><ul>{s.subjects.map((x) => <li key={x}>{x}</li>)}</ul></li>)}</ol>
      </div></section>
      <section className="section"><div className="wrap course-paths">
        <Frame slug={slug === "gnm" ? "child-health-lab/newborn-assessment-04" : "mch-lab/pelvis-model-04"} sizes="(max-width: 900px) 100vw, 50vw" from="left" />
        <div><Heading title="Where it can" em="take you" from="right" /><ul className="ticks">{p.paths.map((x, i) => <li key={x} data-reveal="right" style={vars({ "--d": `${i * 80}ms` })}><Icon name="check" />{x}</li>)}</ul><div className="row"><Button href="/admissions#enquiry" tone="green">Ask about {p.short}</Button><Link className="text-link" href={`/programs/${other.slug}`}>Compare with {other.short}</Link></div></div>
      </div></section>
      <ApplyBand />
    </>
  );
}
