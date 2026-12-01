import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";
import { HoursList } from "@/components/HoursList";
import { MapEmbed } from "@/components/MapEmbed";
import { Reveal } from "@/components/Reveal";
import { InstagramIcon, WhatsAppIcon } from "@/components/Icons";
import { pageMeta } from "@/lib/seo";
import { links, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact & Directions — 349 Himalaya Drive, Shallcross",
  description: "Contact Dr M.S. Roussoulle Medical Practice at 349 Himalaya Drive, Shallcross, Chatsworth, Durban. Call or WhatsApp 072 986 1104, view hours and get directions.",
  path: "/contact",
});

export default function ContactPage() {
  const cards = [
    { icon: Phone, label: "Telephone", value: site.phone.display, href: links.tel },
    { icon: WhatsAppIcon, label: "WhatsApp", value: site.whatsapp.display, href: links.whatsapp },
    { icon: MapPin, label: "Address", value: `${site.address.street}, ${site.address.suburb}, ${site.address.city}, ${site.address.postalCode}`, href: links.directions },
    { icon: InstagramIcon, label: "Instagram", value: site.social[0].handle, href: site.social[0].href },
  ];

  return (
    <>
      <PageHero eyebrow="Contact" title={<>We&apos;re here <span className="italic text-gold-600">for you.</span></>} intro="Get in touch with a question, request an appointment, or find your way to the practice." />

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.06}>
              <a
                href={c.href}
                {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full flex-col rounded-3xl border border-forest-600/10 bg-white p-6 transition hover:-translate-y-1 hover:border-forest-600/30"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-50 text-forest-600 transition group-hover:bg-forest-600 group-hover:text-cream-50">
                  <c.icon className="h-5 w-5" />
                </span>
                <span className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">{c.label}</span>
                <span className="mt-1 font-semibold leading-snug text-forest-800">{c.value}</span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal><MapEmbed className="h-[24rem] sm:h-[30rem]" /></Reveal>
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col rounded-4xl border border-forest-600/10 bg-white p-8">
              <h2 className="flex items-center gap-2 text-2xl"><Clock className="h-5 w-5 text-gold-500" aria-hidden="true" />Operating hours</h2>
              <div className="mt-3"><HoursList /></div>
              <p className="mt-4 text-sm text-ink-soft">Hours may change over public holidays — please call or WhatsApp to check.</p>
              <a href={links.directions} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center justify-center gap-2 rounded-full border border-forest-600/20 px-5 py-3.5 pt-3.5 font-semibold text-forest-700 transition hover:bg-forest-600 hover:text-cream-50">
                <Navigation className="h-4 w-4" aria-hidden="true" /> Open in Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Send a message</p>
            <h2 className="mt-4 text-3xl font-medium leading-tight sm:text-[2.6rem]">Have a question? <span className="italic text-gold-600">Write to us.</span></h2>
            <p className="mt-5 leading-relaxed text-ink-soft">Use this form for general enquiries. To request an appointment, please use the <a href="/book" className="font-semibold text-forest-700 underline underline-offset-2">booking page</a> or WhatsApp us for the fastest response.</p>
            <p className="mt-5 leading-relaxed text-ink-soft">Please don&apos;t use this form for urgent medical matters. In an emergency call <a href="tel:10177" className="font-semibold text-forest-700 underline">10177</a> or <a href="tel:112" className="font-semibold text-forest-700 underline">112</a>.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[2.25rem] border border-forest-600/10 bg-cream-50 p-7 sm:p-10"><EnquiryForm type="contact" /></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
