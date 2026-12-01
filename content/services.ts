/**
 * Confirmed services only. To add a service once the practice confirms it,
 * append an entry to this array — the Home and Services pages update automatically.
 */
export type IconName = "stethoscope" | "heart-pulse" | "clipboard" | "gauge";

export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  summary: string;
  description: string;
  includes: string[];
};

export const services: Service[] = [
  {
    slug: "general-consultations",
    title: "General Medical Consultations",
    icon: "stethoscope",
    summary: "Unhurried consultations for everyday illness, new symptoms and health concerns for the whole family.",
    description:
      "Whether it is a persistent cough, a fever, a new symptom or a question you have been meaning to ask, a general consultation is your starting point. Dr Roussoulle takes the time to listen, examine you properly and explain the options in plain language, so you leave knowing what comes next.",
    includes: [
      "A careful history and clinical examination",
      "Clear explanation of findings and next steps",
      "Prescriptions or referrals where clinically appropriate",
      "Follow-up advice tailored to you",
    ],
  },
  {
    slug: "chronic-disease-management",
    title: "Chronic Disease Management",
    icon: "heart-pulse",
    summary: "Ongoing, consistent care for long-term conditions such as high blood pressure and diabetes.",
    description:
      "Living with a long-term condition is easier with a doctor who knows your history. We work with you on a steady plan of regular reviews, medication checks and practical guidance, so that your condition is monitored and your treatment stays right for you over time.",
    includes: [
      "Regular review visits and monitoring",
      "Medication reviews and repeat prescriptions where appropriate",
      "Practical lifestyle guidance",
      "Coordinated referrals when specialist input is needed",
    ],
  },
  {
    slug: "routine-health-assessments",
    title: "Routine Health Assessments",
    icon: "clipboard",
    summary: "Check-ups that help you understand your health and pick up concerns early.",
    description:
      "Feeling well is a good time to check in. A routine health assessment gives you a clear picture of where your health stands and an opportunity to talk about prevention, family history and any concerns, before small issues become bigger ones.",
    includes: [
      "Review of your general health and family history",
      "Physical examination and basic measurements",
      "Discussion of appropriate screening for your age and risk",
      "Personal advice on staying well",
    ],
  },
  {
    slug: "blood-pressure-screening",
    title: "Blood Pressure Screening",
    icon: "gauge",
    summary: "A quick, simple check — high blood pressure often has no symptoms, so measuring is the only way to know.",
    description:
      "High blood pressure is common and frequently goes unnoticed because it usually causes no symptoms. A quick reading at the practice, interpreted by a doctor, tells you where you stand and whether any follow-up is needed.",
    includes: [
      "Accurate blood pressure measurement",
      "Interpretation of your reading by the doctor",
      "Advice on follow-up and repeat checks if needed",
      "Referral to ongoing care if your reading is raised",
    ],
  },
];
