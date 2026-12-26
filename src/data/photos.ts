import catalog from "./photo-catalog.json";
import manifest from "./photo-manifest.json";

export type PhotoInfo = { slug: string; cat: string; alt: string; w: number; h: number; widths: number[]; blur: string; inGallery: boolean };
const sizes = manifest as Record<string, { w: number; h: number; widths: number[]; blur: string }>;

export const photos: PhotoInfo[] = catalog.map((item) => ({ slug: item.slug, cat: item.cat, alt: item.alt, ...sizes[item.slug], inGallery: !("gallery" in item) }));
const bySlug = new Map(photos.map((photo) => [photo.slug, photo]));

export function getPhoto(slug: string): PhotoInfo {
  const photo = bySlug.get(slug);
  if (!photo) throw new Error(`Unknown photo: ${slug}`);
  return photo;
}

export const categories = [
  { id: "mch-lab", label: "MCH Lab" },
  { id: "child-health-lab", label: "Newborn & Child Care" },
  { id: "lecture-halls", label: "Lecture Halls" },
  { id: "leadership", label: "Faculty & Leadership" },
  { id: "campus", label: "Campus" },
];
