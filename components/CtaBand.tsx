import { CalendarCheck, Phone } from "lucide-react";
import { links, site } from "@/lib/site";
import { ButtonLink } from "./ButtonLink";
import { WhatsAppIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function CtaBand({ title = "Your health deserves a doctor who listens.", text = "Request an appointment online, send us a WhatsApp, or give us a call. We'll confirm a time that works for you." }: { title?: string; text?: string }) {
  return (
    <section className="container-page py-20 sm:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-forest-700 px-7 py-14 sm:px-14 sm:py-20">
          <div className="grain pointer-events-none absolute inset-0 opacity-15" aria-hidden="true" />
          <svg className="pointer-events-none absolute -right-20 -top-20 h-[26rem] w-[26rem] text-gold-400/25" viewBox="0 0 200 200" fill="none" aria-hidden="true">
            <circle cx="100" cy="100" r="99" stroke="currentColor" />
            <circle cx="100" cy="100" r="70" stroke="currentColor" />
            <circle cx="100" cy="100" r="41" stroke="currentColor" />
          </svg>
          <div className="relative max-w-2xl">
            <p className="eyebrow !text-gold-300">Here for Shallcross</p>
            <h2 className="mt-4 text-3xl font-medium leading-tight !text-cream-50 sm:text-5xl">{title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-cream-100/80">{text}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/book" variant="gold"><CalendarCheck className="h-4 w-4" aria-hidden="true" />Book an Appointment</ButtonLink>
              <ButtonLink href={links.whatsapp} variant="whatsapp"><WhatsAppIcon className="h-4 w-4" />WhatsApp Us</ButtonLink>
              <ButtonLink href={links.tel} variant="ghost-light"><Phone className="h-4 w-4" aria-hidden="true" />{site.phone.display}</ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
