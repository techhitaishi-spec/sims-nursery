import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { ApplyBand, Button, Heading, PageHero, Pulse, vars } from "@/components/ui";

export const metadata: Metadata = { title: "Learning Environment", description: "How nursing students learn at SIMS: clear lectures, close demonstrations, small-group practice and supervised care.", alternates: { canonical: "/learning-environment" } };

const scenes = [
  { title: "The lecture", text: "The day starts with the why. Lecturers work through a topic on the board and with the projector, and students build notes they will use for years.", photo: "lecture-halls/infection-control-03" },
  { title: "The demonstration", text: "The class moves to the lab. The lecturer holds the model, points out each landmark and explains what a nurse must feel for.", photo: "mch-lab/pelvis-model-05" },
  { title: "The small group", text: "Students gather around one table. Questions are easier here, and everyone can see.", photo: "child-health-lab/newborn-assessment-02" },
  { title: "Your turn", text: "A student takes over with the lecturer's hands close by. Mistakes happen on a manikin, where they are safe to make.", photo: "child-health-lab/newborn-assessment-01" },
  { title: "The quiet work", text: "Record books, revision and written practice turn the day's skill into lasting knowledge.", photo: "lecture-halls/written-work-05" },
];

export default function LearningEnvironment() {
  return (
    <>
      <PageHero layout="stage" crumb={[{ label: "Learning Environment" }]} title="A day spent" em="learning to care" text="Follow one skill from the blackboard to your own hands." photo="mch-lab/circle-02" focus="50% 30%" />
      <section className="section scenes"><div className="wrap">
        {scenes.map((s, i) => (
          <article key={s.title} style={vars({ "--i": i })}>
            <div className="scene-photo" data-reveal={i % 2 ? "right" : "left"}><Photo slug={s.photo} sizes="(max-width: 900px) 100vw, 60vw" /></div>
            <div className="scene-copy" data-reveal={i % 2 ? "left" : "right"}><b>{i + 1}</b><h2>{s.title}</h2><p>{s.text}</p></div>
          </article>
        ))}
      </div></section>
      <section className="section dark values"><div className="wrap">
        <Heading title="What the room" em="feels like" center from="top" />
        <Pulse />
        <ul>{[["Close attention", "Practicals run in small groups gathered around the lecturer."], ["Calm discipline", "Uniforms, ID cards and tidy hair are part of learning to be trusted by patients."], ["Shared purpose", "Students learn side by side, check each other and grow into one profession."]].map(([t, x], i) => <li key={t} data-reveal={(["left", "bottom", "right"] as const)[i]}><h3>{t}</h3><p>{x}</p></li>)}</ul>
        <div className="center"><Button href="/facilities">Tour the facilities</Button></div>
      </div></section>
      <ApplyBand title="Picture yourself" em="in this class" />
    </>
  );
}
