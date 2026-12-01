import type { Metadata } from "next";
import { site } from "./site";

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url: path, type: "website" },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description },
  };
}

export function practiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "Physician"],
    "@id": `${site.url}/#practice`,
    name: site.name,
    description: site.description,
    url: site.url,
    logo: `${site.url}/images/logo-512.png`,
    image: `${site.url}/og.jpg`,
    telephone: site.phone.tel,
    medicalSpecialty: "PrimaryCare",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: `${site.address.suburb}, ${site.address.city}`,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: ["Shallcross", "Chatsworth", "Durban"].map((name) => ({ "@type": "Place", name })),
    openingHoursSpecification: site.hours
      .filter((h) => h.schema)
      .map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.schema!.days, opens: h.schema!.opens, closes: h.schema!.closes })),
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.full)}`,
    sameAs: site.social.map((s) => s.href),
    employee: { "@type": "Person", name: site.doctor, jobTitle: "General Practitioner", hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "MBChB", recognizedBy: { "@type": "CollegeOrUniversity", name: "University of Cape Town" } } },
  };
}
