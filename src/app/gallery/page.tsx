import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { ApplyBand, PageHero } from "@/components/ui";
import { categories, photos } from "@/data/photos";

export const metadata: Metadata = { title: "Photo Gallery", description: "Photographs of the labs, lecture halls, faculty and campus at SIMS College of Nursing, Guntur.", alternates: { canonical: "/gallery" } };

const lead = ["mch-lab/circle-01", "lecture-halls/class-discussion-02", "child-health-lab/newborn-measuring", "mch-lab/palpation-01", "campus/corridor-01", "lecture-halls/infection-control-01", "child-health-lab/newborn-handling", "mch-lab/pelvis-model-08", "leadership/principal-campus-01", "child-health-lab/ward", "mch-lab/ward-02", "lecture-halls/projector-session"];
const ordered = [...lead.map((slug) => photos.find((p) => p.slug === slug)!), ...photos.filter((p) => !lead.includes(p.slug))];

export default function GalleryPage() {
  return (
    <>
      <PageHero layout="wide" crumb={[{ label: "Gallery" }]} title="Real students," em="real classrooms" text="Every photograph here was taken at our college." photo="mch-lab/circle-01" focus="50% 35%" />
      <section className="section gallery-page"><div className="wrap"><Gallery photos={ordered} categories={categories} /></div></section>
      <ApplyBand title="See it for yourself." em="Plan a visit" />
    </>
  );
}
