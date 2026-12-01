import { GraduationCap, HeartHandshake, Home, MessagesSquare, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { DoctorPortrait } from "@/components/DoctorPortrait";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBand } from "@/components/CtaBand";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Dr M.S. Roussoulle — GP in Shallcross",
  description: "Meet Dr M.S. Roussoulle, MBChB (UCT), a general practitioner in Shallcross, Chatsworth, offering patient-centred, community-focused healthcare in Durban.",
  path: "/about",
});

const pillars = [
  { icon: MessagesSquare, title: "Listening first", text: "Every consultation begins with understanding your concerns, in your own words. Good decisions come from good conversations." },
  { icon: HeartHandshake, title: "Patient-centred care", text: "Your values, circumstances and preferences shape your care. We explain options clearly and decide together." },
  { icon: Users, title: "Care for the whole family", text: "We aim to be the familiar, trusted doctor your household can turn to — from everyday illness to long-term conditions." },
  { icon: Home, title: "Committed to community", text: "Being part of Shallcross matters to us. Accessible, local primary care helps keep our community healthy." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the practice"
        title={<>Meet <span className="italic text-gold-600">Dr M.S. Roussoulle</span></>}
        intro="A general practitioner committed to friendly, thorough and respectful care for the people of Shallcross and surrounding communities."
      />

      <section className="container-page py-20 sm:py-28">
        <div className="grid items-start gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <Reveal className="mx-auto w-full max-w-md lg:sticky lg:top-32">
            <DoctorPortrait />
          </Reveal>
          <div className="pt-6 lg:pt-0">
            <Reveal>
              <p className="eyebrow">Your doctor</p>
              <h2 className="mt-4 text-3xl font-medium leading-tight sm:text-[2.6rem]">Good medicine starts with getting to know you.</h2>
              <div className="mt-7 space-y-5 text-[1.05rem] leading-relaxed text-ink-soft">
                <p>
                  Dr M.S. Roussoulle is a general practitioner who qualified with a Bachelor of Medicine and Bachelor of Surgery (MBChB) from the University of Cape Town. The practice on Himalaya Drive gives Shallcross a local GP who takes the time to listen.
                </p>
                <p>
                  Whether you need help with a new health concern, ongoing support for a chronic condition, or simply want a check-up, you can expect an unhurried consultation, a careful examination and a clear explanation of the way forward.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-forest-600/10 bg-white p-6">
                  <GraduationCap className="h-7 w-7 text-gold-500" strokeWidth={1.5} aria-hidden="true" />
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft/80">Qualification</p>
                  <p className="mt-1 font-serif text-xl text-forest-800">{site.qualification}</p>
                  <p className="text-sm text-ink-soft">University of Cape Town</p>
                </div>
                <div className="rounded-3xl border border-forest-600/10 bg-white p-6">
                  <svg viewBox="0 0 24 24" className="h-7 w-7 text-gold-500" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden="true"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" /></svg>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft/80">Practice number</p>
                  <p className="mt-1 font-serif text-xl text-forest-800">{site.practiceNumber}</p>
                  <p className="text-sm text-ink-soft">General Practice</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <figure className="mt-12 border-l-2 border-gold-400 pl-6">
                <blockquote className="font-serif text-2xl italic leading-snug text-forest-800 sm:text-[1.7rem]">
                  “We look forward to building trust, supporting your health and being here for you and your family.”
                </blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-gold-600">— {site.doctor}</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading center eyebrow="Our philosophy" title={<>More than medicine. <span className="italic text-gold-600">It&apos;s about people.</span></>} intro="The principles behind every visit to the practice." />
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="flex h-full gap-6 rounded-4xl bg-cream-50 p-8">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-forest-700 text-gold-300"><p.icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" /></span>
                  <div>
                    <h3 className="text-xl">{p.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink-soft">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="We'd be glad to meet you." />
    </>
  );
}
