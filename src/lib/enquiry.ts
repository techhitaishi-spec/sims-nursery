export type EnquiryKind = "admission" | "contact";
export type Enquiry = { kind: EnquiryKind; name: string; phone: string; email: string; topic: string; message: string };
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const topics: Record<EnquiryKind, string[]> = {
  admission: ["B.Sc Nursing", "GNM (General Nursing & Midwifery)", "Not sure yet, please advise"],
  contact: ["Admissions", "Campus visit", "Student or parent support", "Something else"],
};

/** The same rules run in the browser and on the server. */
export function validate(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (e.name.trim().length < 2) errors.name = "Enter your full name";
  else if (e.name.length > 100) errors.name = "Use 100 characters or fewer";
  const digits = e.phone.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  if (!/^[6-9]\d{9}$/.test(digits)) errors.phone = "Enter a 10-digit mobile number";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email.trim()) || e.email.length > 200) errors.email = "Enter a valid email address, such as name@example.com";
  if (!topics[e.kind].includes(e.topic)) errors.topic = e.kind === "admission" ? "Choose a program" : "Choose a subject";
  if (e.kind === "contact" && e.message.trim().length < 10) errors.message = "Write at least 10 characters so we can help";
  if (e.message.length > 2000) errors.message = "Use 2,000 characters or fewer";
  return errors;
}

export const asText = (e: Enquiry) =>
  `Name: ${e.name.trim()}\nPhone: ${e.phone.trim()}\nEmail: ${e.email.trim()}\n${e.kind === "admission" ? "Program" : "Subject"}: ${e.topic}\n\n${e.message.trim() || "(no message)"}`;
