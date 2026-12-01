export type EnquiryType = "contact" | "booking";

export type EnquiryInput = {
  type: EnquiryType;
  name: string;
  phone: string;
  email: string;
  subject?: string;
  message?: string;
  preferredDate?: string;
  preferredTime?: string;
  patientStatus?: string;
  consent: boolean;
};

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** South African numbers: 0XX XXX XXXX or +27 XX XXX XXXX (spaces, dashes allowed). */
export function isValidSAPhone(v: string) {
  const digits = v.replace(/[\s\-()]/g, "");
  return /^(\+27|0027|0)[1-8]\d{8}$/.test(digits);
}

export function validateEnquiry(d: Partial<EnquiryInput>): Record<string, string> {
  const e: Record<string, string> = {};
  const name = (d.name ?? "").trim();
  const phone = (d.phone ?? "").trim();
  const email = (d.email ?? "").trim();

  if (name.length < 2) e.name = "Please enter your full name.";
  else if (name.length > 100) e.name = "Name is too long.";

  if (!phone) e.phone = "Please enter a telephone number.";
  else if (!isValidSAPhone(phone)) e.phone = "Please enter a valid South African number, e.g. 072 123 4567.";

  if (d.type === "contact" && !email) e.email = "Please enter your email address.";
  if (email && !EMAIL_RE.test(email)) e.email = "Please enter a valid email address.";

  if (d.type === "contact") {
    if (!(d.subject ?? "").trim()) e.subject = "Please add a subject.";
    const m = (d.message ?? "").trim();
    if (m.length < 10) e.message = "Please write a short message (at least 10 characters).";
    else if (m.length > 2000) e.message = "Please keep your message under 2000 characters.";
  }

  if (d.type === "booking") {
    if (!d.preferredDate) e.preferredDate = "Please choose a preferred date.";
    else {
      const chosen = new Date(d.preferredDate + "T00:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (Number.isNaN(chosen.getTime()) || chosen < today) e.preferredDate = "Please choose today or a future date.";
      else if (chosen.getDay() === 0) e.preferredDate = "The practice is closed on Sundays. Please choose another day.";
    }
    if (!d.preferredTime) e.preferredTime = "Please choose a preferred time.";
    if ((d.message ?? "").length > 1000) e.message = "Please keep this under 1000 characters.";
  }

  if (!d.consent) e.consent = "Please confirm you agree to be contacted.";
  return e;
}
