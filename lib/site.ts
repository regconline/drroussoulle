/**
 * Single source of truth for practice details.
 * Only verified information belongs here — do not add services, credentials,
 * prices, hours or social accounts that the practice has not confirmed.
 */

export const site = {
  name: "Dr M.S. Roussoulle Medical Practice",
  shortName: "Dr Roussoulle",
  doctor: "Dr M.S. Roussoulle",
  qualification: "MBChB (UCT)",
  practiceNumber: "1314548",
  description:
    "Dr M.S. Roussoulle is a general practitioner in Shallcross, Durban, offering general medical consultations, chronic disease management, routine health assessments and blood pressure screening.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://drroussoulle.vercel.app").replace(/\/$/, ""),

  address: {
    street: "349 Himalaya Drive",
    suburb: "Shallcross",
    city: "Chatsworth",
    postalCode: "4093",
    region: "KwaZulu-Natal",
    country: "ZA",
    full: "349 Himalaya Drive, Shallcross, Chatsworth, 4093, KwaZulu-Natal",
  },

  phone: {
    display: "072 986 1104",
    tel: "+27729861104",
  },

  whatsapp: {
    number: "27729861104",
    display: "+27 72 986 1104",
    message: "Hello Dr Roussoulle's Medical Practice. I would like to enquire about an appointment.",
  },

  /** Hours as published on the practice's own Instagram profile (@dr_roussoulle). */
  hours: [
    { days: "Monday – Friday", time: "09:00 – 17:00", schema: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" } },
    { days: "Saturday", time: "09:00 – 13:00", schema: { days: ["Saturday"], opens: "09:00", closes: "13:00" } },
    { days: "Sunday & public holidays", time: "Closed", schema: null },
  ],

  /** Verified social accounts only. */
  social: [{ label: "Instagram", handle: "@dr_roussoulle", href: "https://www.instagram.com/dr_roussoulle/" }],
} as const;

const enc = encodeURIComponent;

export const links = {
  whatsapp: `https://wa.me/${site.whatsapp.number}?text=${enc(site.whatsapp.message).replace(/'/g, "%27")}`,
  tel: `tel:${site.phone.tel}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${enc(site.address.full)}`,
  mapEmbed: `https://www.google.com/maps?q=${enc("349 Himalaya Drive, Shallcross, Chatsworth, 4093, South Africa")}&z=16&output=embed`,
  mapSearch: `https://www.google.com/maps/search/?api=1&query=${enc(site.address.full)}`,
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Health Blog" },
  { href: "/contact", label: "Contact" },
] as const;
