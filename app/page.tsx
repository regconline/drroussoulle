import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarCheck, Clock, HandHeart, HeartHandshake, MapPin, Phone, ShieldCheck, UserRound } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { WhatsAppIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceIcon } from "@/components/ServiceIcon";
import { HoursList } from "@/components/HoursList";
import { MapEmbed } from "@/components/MapEmbed";
import { CtaBand } from "@/components/CtaBand";
import { services } from "@/content/services";
import { formatDate, posts } from "@/content/posts";
import { links, site } from "@/lib/site";

const values = [
  { icon: HeartHandshake, title: "Compassionate care", text: "We listen with kindness and understanding, and never rush the conversation that matters." },
  { icon: UserRound, title: "Personal attention", text: "You are not just a patient file. We get to know you, your history and your family." },
  { icon: Clock, title: "Time when you need it", text: "We respect your time and aim to be there when you need us, close to home." },
  { icon: ShieldCheck, title: "Health comes first", text: "Honest, evidence-based advice that puts your wellbeing ahead of everything else." },
];

export default function HomePage() {
  const featuredPosts = posts.filter((p) => p.featured).slice(0, 2);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-cream-100 pt-32 sm:pt-40">
        <div className="grain pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-14 pb-20 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pb-28">
          <Reveal>
            <p className="eyebrow">General Practice · Shallcross, Durban</p>
            <h1 className="mt-6 text-[2.7rem] font-medium leading-[1.04] sm:text-6xl lg:text-[4.4rem]">
              Personal care for <em className="font-normal italic text-gold-600">Shallcross</em> families, close to home.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
              Welcome to Dr M.S. Roussoulle Medical Practice — a friendly, thorough and respectful GP practice on Himalaya Drive, caring for patients across Shallcross, Chatsworth and Durban.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/book"><CalendarCheck className="h-4 w-4" aria-hidden="true" />Book an Appointment</ButtonLink>
              <ButtonLink href={links.whatsapp} variant="whatsapp"><WhatsAppIcon className="h-4 w-4" />WhatsApp Us</ButtonLink>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-forest-600/10 pt-6 text-sm">
              <div><dt className="sr-only">Qualification</dt><dd className="font-semibold text-forest-800">{site.qualification}</dd></div>
              <div className="flex items-center gap-2 text-ink-soft"><dt className="sr-only">Phone</dt><Phone className="h-4 w-4 text-gold-500" aria-hidden="true" /><dd><a href={links.tel} className="hover:text-forest-700">{site.phone.display}</a></dd></div>
              <div className="flex items-center gap-2 text-ink-soft"><dt className="sr-only">Address</dt><MapPin className="h-4 w-4 text-gold-500" aria-hidden="true" /><dd>{site.address.street}</dd></div>
            </dl>
          </Reveal>

          <Reveal delay={0.15} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[26rem]">
              {/* Arch */}
              <div className="absolute inset-0 overflow-hidden bg-forest-700" style={{ borderRadius: "50% 50% 2.5rem 2.5rem / 40% 40% 2.5rem 2.5rem" }}>
                <div className="grain absolute inset-0 opacity-20" aria-hidden="true" />
                <svg className="absolute inset-0 h-full w-full text-gold-400/25" viewBox="0 0 400 500" fill="none" aria-hidden="true">
                  <circle cx="200" cy="200" r="190" stroke="currentColor" />
                  <circle cx="200" cy="200" r="150" stroke="currentColor" />
                  <path d="M0 360 C 120 320, 280 400, 400 340" stroke="currentColor" />
                </svg>
                <div className="absolute left-1/2 top-[38%] h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] sm:h-60 sm:w-60">
                  <div className="relative h-full w-full">
                    <Image src="/images/logo.png" alt="Dr M.S. Roussoulle Medical Practice logo" fill sizes="240px" className="object-contain" priority />
                  </div>
                </div>
                <p className="absolute inset-x-0 bottom-10 px-8 text-center font-serif text-2xl italic leading-snug text-cream-50">
                  “More than medicine. <br />It’s about people.”
                </p>
              </div>
              {/* Floating cards */}
              <div className="absolute -left-4 top-[63%] hidden rounded-2xl sm:block bg-cream-50 px-5 py-4 shadow-[0_20px_50px_-20px_rgba(19,38,13,0.5)] sm:-left-12">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold-600">Open</p>
                <p className="mt-1 font-serif text-lg text-forest-800">Mon – Sat</p>
                <p className="text-xs text-ink-soft">Weekdays 9–5 · Sat 9–1</p>
              </div>
              <div className="absolute -right-3 top-[3%] hidden sm:flex items-center gap-3 rounded-2xl bg-cream-50 px-5 py-4 shadow-[0_20px_50px_-20px_rgba(19,38,13,0.5)] sm:-right-10">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-50 text-forest-600"><HandHeart className="h-5 w-5" aria-hidden="true" /></span>
                <span>
                  <span className="block font-serif text-base text-forest-800">Your local GP</span>
                  <span className="block text-xs text-ink-soft">Shallcross · Chatsworth</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* INTRO + VALUES */}
      <section className="container-page py-20 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              eyebrow="Welcome"
              title={<>A practice built on trust, <span className="italic text-gold-600">not hurry.</span></>}
              intro="Dr Roussoulle is a UCT-trained general practitioner who believes good medicine starts with listening. We look forward to building trust, supporting your health and being here for you and your family."
            />
            <Link href="/about" className="group mt-8 inline-flex items-center gap-2 font-semibold text-forest-700">
              Meet Dr Roussoulle <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
          <div className="grid gap-px overflow-hidden rounded-4xl bg-forest-600/10 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08} className="bg-cream-50 p-7 sm:p-8">
                <v.icon className="h-7 w-7 text-gold-500" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-5 text-xl">{v.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative bg-white py-20 sm:py-28">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal><SectionHeading eyebrow="Our services" title="Care for everyday health and the long term" /></Reveal>
            <Reveal delay={0.1}><ButtonLink href="/services" variant="outline">All services <ArrowRight className="h-4 w-4" aria-hidden="true" /></ButtonLink></Reveal>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <Link
                  href={`/services#${s.slug}`}
                  className="group flex h-full flex-col rounded-4xl border border-forest-600/10 bg-cream-50 p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-forest-600/25 hover:bg-forest-700 hover:shadow-[0_30px_60px_-30px_rgba(19,38,13,0.6)]"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-600/[0.07] text-forest-600 transition-colors duration-500 group-hover:bg-cream-50/10 group-hover:text-gold-300">
                    <ServiceIcon name={s.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 text-xl leading-snug transition-colors duration-500 group-hover:text-cream-50">{s.title}</h3>
                  <p className="mt-3 flex-1 text-[0.93rem] leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-cream-100/75">{s.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 transition-colors duration-500 group-hover:text-gold-300">
                    Learn more <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="relative overflow-hidden bg-forest-800 py-20 text-cream-50 sm:py-28">
        <div className="grain pointer-events-none absolute inset-0 opacity-10" aria-hidden="true" />
        <div className="container-page relative grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Why choose our practice"
              title={<>Thorough, respectful care — <span className="italic text-gold-300">right here in Shallcross.</span></>}
              intro="Choosing a GP is a personal decision. Here is what you can expect every time you visit."
            />
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/book" variant="gold"><CalendarCheck className="h-4 w-4" aria-hidden="true" />Request an appointment</ButtonLink>
              <ButtonLink href="/about" variant="ghost-light">About the doctor</ButtonLink>
            </div>
          </Reveal>
          <ol className="space-y-0">
            {[
              ["A doctor who takes time", "Consultations focused on understanding you — your symptoms, your concerns and your goals."],
              ["Clear, honest explanations", "We explain what we find and what the options are, in plain language, so you can make informed decisions."],
              ["Continuity of care", "For long-term conditions, you see a doctor who knows your history and follows your progress over time."],
              ["Convenient and local", "On Himalaya Drive in Shallcross, open weekdays and Saturday mornings, with easy WhatsApp contact."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08}>
                <li className="flex gap-6 border-b border-cream-50/10 py-7 first:pt-0">
                  <span className="font-serif text-3xl italic text-gold-300/80">0{i + 1}</span>
                  <div>
                    <h3 className="text-xl !text-cream-50">{t}</h3>
                    <p className="mt-2 leading-relaxed text-cream-100/70">{d}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* LOCATION & HOURS */}
      <section className="container-page py-20 sm:py-28">
        <Reveal><SectionHeading eyebrow="Visit us" title="Find the practice" intro={`We're at ${site.address.full}.`} /></Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal><MapEmbed className="h-[22rem] sm:h-[28rem]" /></Reveal>
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col rounded-4xl border border-forest-600/10 bg-white p-8">
              <h3 className="flex items-center gap-2 text-xl"><Clock className="h-5 w-5 text-gold-500" aria-hidden="true" />Operating hours</h3>
              <div className="mt-4"><HoursList /></div>
              <div className="mt-auto space-y-3 pt-8">
                <a href={links.tel} className="flex items-center gap-3 rounded-2xl bg-cream-100 px-5 py-4 font-semibold text-forest-800 transition hover:bg-cream-200">
                  <Phone className="h-5 w-5 text-forest-600" aria-hidden="true" /> {site.phone.display}
                </a>
                <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl bg-cream-100 px-5 py-4 font-semibold text-forest-800 transition hover:bg-cream-200">
                  <WhatsAppIcon className="h-5 w-5 text-[#1f8f4e]" /> WhatsApp {site.whatsapp.display}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BLOG TEASER */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal><SectionHeading eyebrow="Health blog" title="Helpful reading for you and your family" /></Reveal>
            <Reveal delay={0.1}><ButtonLink href="/blog" variant="outline">Visit the blog <ArrowRight className="h-4 w-4" aria-hidden="true" /></ButtonLink></Reveal>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {featuredPosts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.1}>
                <Link href={`/blog/${p.slug}`} className="group block h-full rounded-4xl border border-forest-600/10 bg-cream-50 p-8 transition hover:-translate-y-1 hover:border-forest-600/25 sm:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">{p.category}</p>
                  <h3 className="mt-4 text-2xl leading-snug transition group-hover:text-forest-600 sm:text-[1.75rem]">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{p.excerpt}</p>
                  <p className="mt-6 flex items-center justify-between text-sm text-ink-soft/80">
                    <span>{formatDate(p.date)} · {p.readingMinutes} min read</span>
                    <ArrowUpRight className="h-5 w-5 text-forest-600 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
