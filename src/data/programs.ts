export type Program = {
  slug: string; name: string; short: string; award: string; years: number; duration: string; eligibility: string;
  photo: string; rowPhoto: string; heroPhoto: string; lead: string; about: string[]; stages: { title: string; subjects: string[] }[]; paths: string[];
};

export const programs: Program[] = [
  {
    slug: "bsc-nursing", name: "B.Sc Nursing", short: "B.Sc Nursing", award: "Bachelor's degree", years: 4, duration: "4 years",
    eligibility: "10+2 with Science (PCB) and English",
    photo: "mch-lab/pelvis-model-04", rowPhoto: "mch-lab/pelvis-model-06", heroPhoto: "mch-lab/pelvis-model-03",
    lead: "A four-year degree that takes you from the science of the body to confident bedside care.",
    about: [
      "The B.Sc Nursing degree builds a complete professional nurse: someone who understands why a treatment works, can carry it out safely, and can explain it to a worried family.",
      "Lecture-hall teaching and lab practice run side by side. You see a skill demonstrated, repeat it on a manikin, and then take it into supervised clinical postings.",
    ],
    stages: [
      { title: "Year 1", subjects: ["Applied Anatomy & Physiology", "Nursing Foundations", "Applied Psychology & Sociology", "Biochemistry, Nutrition & Dietetics"] },
      { title: "Year 2", subjects: ["Adult Health Nursing", "Microbiology & Infection Control", "Pharmacology", "Pathology & Genetics"] },
      { title: "Year 3", subjects: ["Child Health Nursing", "Mental Health Nursing", "Community Health Nursing", "Midwifery & Obstetric Nursing"] },
      { title: "Year 4", subjects: ["Community Health Nursing", "Nursing Research & Statistics", "Midwifery & Obstetric Nursing", "Clinical internship"] },
    ],
    paths: ["Staff nurse in hospitals", "Community health nursing", "Higher study such as M.Sc Nursing", "Nursing education and administration, with further study or experience"],
  },
  {
    slug: "gnm", name: "General Nursing & Midwifery", short: "GNM", award: "Diploma", years: 3, duration: "3 years",
    eligibility: "10+2 in any stream (Science preferred)",
    photo: "mch-lab/fetal-skull-02", rowPhoto: "child-health-lab/newborn-assessment-03", heroPhoto: "child-health-lab/newborn-assessment-04",
    lead: "A three-year diploma centred on practical nursing and midwifery skills.",
    about: [
      "GNM is a direct route into nursing. It is open to students from any 10+2 stream and concentrates on the skills a ward uses every day.",
      "Mother and child care sits at the centre of the course, supported by our MCH Lab and newborn care practice room.",
    ],
    stages: [
      { title: "Year 1", subjects: ["Anatomy, Physiology & Microbiology", "Psychology & Sociology", "Fundamentals of Nursing & First Aid", "Community Health Nursing"] },
      { title: "Year 2", subjects: ["Medical Surgical Nursing", "Mental Health Nursing", "Child Health Nursing"] },
      { title: "Year 3", subjects: ["Midwifery & Gynaecological Nursing", "Community Health Nursing", "Ward management & professional trends", "Clinical internship"] },
    ],
    paths: ["Staff nurse in hospitals and nursing homes", "Maternal and child health services", "Community and home nursing", "Further study such as Post Basic B.Sc Nursing"],
  },
];
