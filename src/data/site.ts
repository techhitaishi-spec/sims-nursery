export const site = {
  name: "SIMS College of Nursing",
  group: "SIMS Group of Institutions",
  city: "Guntur, Andhra Pradesh",
  address: "Mangaldas Nagar, Guntur, Andhra Pradesh, India",
  phone: { label: "+91 863 229 1234", href: "tel:+918632291234" },
  email: "admissions@simscollege.ac.in",
  generalEmail: "info@simscollege.ac.in",
  intake: "2026–27",
  groupUrl: "https://sims-sooty.vercel.app/",
  map: "https://www.google.com/maps/search/?api=1&query=SIMS+College+of+Nursing+Mangaldas+Nagar+Guntur+Andhra+Pradesh",
  // Add the college's real profile addresses here and the icons appear in the footer.
  social: [] as { label: string; href: string }[],
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export type NavItem = { label: string; href: string; children?: { label: string; href: string; note: string }[] };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About", href: "/about",
    children: [
      { label: "About the College", href: "/about", note: "Our story, vision and recognition" },
      { label: "Faculty & Teachers", href: "/faculty", note: "The people who teach and lead" },
    ],
  },
  {
    label: "Programs", href: "/programs",
    children: [
      { label: "All Programs", href: "/programs", note: "Compare both nursing courses" },
      { label: "B.Sc Nursing", href: "/programs/bsc-nursing", note: "4-year degree" },
      { label: "GNM", href: "/programs/gnm", note: "3-year diploma" },
    ],
  },
  {
    label: "Campus", href: "/learning-environment",
    children: [
      { label: "Learning Environment", href: "/learning-environment", note: "How a day of learning works" },
      { label: "Facilities & Infrastructure", href: "/facilities", note: "Labs, lecture halls and support" },
      { label: "Activities & Events", href: "/activities", note: "Practicals, camps and milestones" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Admissions", href: "/admissions" },
  { label: "Contact", href: "/contact" },
];

export const recognitions = [
  { short: "INC", name: "Indian Nursing Council", note: "National recognition for nursing education" },
  { short: "APNMC", name: "Andhra Pradesh Nursing Council", note: "State nursing recognition" },
  { short: "NTRUHS", name: "Dr. NTR University of Health Sciences", note: "Affiliated health sciences university" },
];
