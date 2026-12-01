import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { links, nav, site } from "@/lib/site";
import { services } from "@/content/services";
import { InstagramIcon, WhatsAppIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-900 text-cream-100/80">
      <div className="grain pointer-events-none absolute inset-0 opacity-10" aria-hidden="true" />
      <div className="container-page relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <span className="relative block h-14 w-14 overflow-hidden rounded-full bg-white">
              <Image src="/images/logo.png" alt="" fill sizes="56px" className="object-contain" />
            </span>
            <span>
              <span className="block font-serif text-lg text-cream-50">{site.doctor}</span>
              <span className="block text-xs tracking-wide text-gold-300">{site.qualification}</span>
            </span>
          </Link>
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            Your local general practitioner in Shallcross, caring for individuals and families across Chatsworth and greater Durban.
          </p>
          <p className="mt-4 text-xs text-cream-100/50">Practice number {site.practiceNumber}</p>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {[...nav, { href: "/book", label: "Book an Appointment" }, { href: "/privacy", label: "Privacy & POPIA" }].map((n) => (
              <li key={n.href}><Link href={n.href} className="transition hover:text-cream-50">{n.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">Services</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services#${s.slug}`} className="transition hover:text-cream-50">{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">Visit & Contact</h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={links.directions} target="_blank" rel="noopener noreferrer" className="flex gap-3 transition hover:text-cream-50">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                <span>{site.address.street}, {site.address.suburb},<br />{site.address.city}, {site.address.postalCode}</span>
              </a>
            </li>
            <li>
              <a href={links.tel} className="flex gap-3 transition hover:text-cream-50">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />{site.phone.display}
              </a>
            </li>
            <li>
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="flex gap-3 transition hover:text-cream-50">
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />WhatsApp {site.whatsapp.display}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
              <span>Mon–Fri 09:00–17:00<br />Sat 09:00–13:00</span>
            </li>
          </ul>
          <div className="mt-6 flex gap-3">
            {site.social.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} ${s.handle}`} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream-50/20 transition hover:border-gold-300 hover:text-gold-300">
                <InstagramIcon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative border-t border-cream-50/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-cream-100/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="max-w-xl md:text-right">
            Information on this website is for general education and does not replace a consultation. In an emergency call <a href="tel:10177" className="underline hover:text-cream-50">10177</a> or <a href="tel:112" className="underline hover:text-cream-50">112</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
