import { Check, CalendarCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ButtonLink } from "@/components/ButtonLink";
import { WhatsAppIcon } from "@/components/Icons";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/content/services";
import { pageMeta } from "@/lib/seo";
import { links, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "GP Services in Shallcross & Chatsworth",
  description: "General medical consultations, chronic disease management, routine health assessments and blood pressure screening at Dr M.S. Roussoulle Medical Practice, Shallcross, Durban.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Care for every stage of <span className="italic text-gold-600">your health.</span></>}
        intro="Our general practice services focus on what matters most: understanding your health, treating illness well and supporting you over the long term."
      >
        <nav aria-label="Services on this page" className="mt-10 flex flex-wrap gap-2">
          {services.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="rounded-full border border-forest-600/15 bg-cream-50 px-4 py-2 text-sm font-medium text-forest-700 transition hover:border-forest-600 hover:bg-forest-600 hover:text-cream-50">
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="container-page py-16 sm:py-24">
        <div className="space-y-8">
          {services.map((s, i) => (
            <Reveal key={s.slug}>
              <article id={s.slug} className="scroll-mt-28 overflow-hidden rounded-[2.25rem] border border-forest-600/10 bg-white">
                <div className={`grid ${i % 2 ? "lg:grid-cols-[1.2fr_0.8fr] lg:[&>*:first-child]:order-2" : "lg:grid-cols-[0.8fr_1.2fr]"}`}>
                  <div className="relative flex min-h-56 flex-col justify-between overflow-hidden bg-forest-700 p-8 sm:p-10">
                    <div className="grain absolute inset-0 opacity-15" aria-hidden="true" />
                    <svg className="absolute -bottom-16 -right-16 h-64 w-64 text-gold-400/20" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                      <circle cx="100" cy="100" r="99" stroke="currentColor" /><circle cx="100" cy="100" r="66" stroke="currentColor" />
                    </svg>
                    <span className="relative font-serif text-sm italic text-gold-300">0{i + 1}</span>
                    <span className="relative mt-10 flex h-20 w-20 items-center justify-center rounded-3xl bg-cream-50/10 text-gold-300 ring-1 ring-cream-50/15">
                      <ServiceIcon name={s.icon} className="h-10 w-10" />
                    </span>
                  </div>
                  <div className="p-8 sm:p-12">
                    <h2 className="text-3xl font-medium leading-tight">{s.title}</h2>
                    <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-soft">{s.description}</p>
                    <h3 className="mt-8 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">What to expect</h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {s.includes.map((item) => (
                        <li key={item} className="flex gap-3 text-[0.95rem] text-ink">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest-50 text-forest-600"><Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" /></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                      <ButtonLink href="/book"><CalendarCheck className="h-4 w-4" aria-hidden="true" />Book this service</ButtonLink>
                      <ButtonLink href={links.whatsapp} variant="outline"><WhatsAppIcon className="h-4 w-4" />Ask on WhatsApp</ButtonLink>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-center text-sm text-ink-soft">
          Not sure which service you need? Call us on <a href={links.tel} className="font-semibold text-forest-700 underline underline-offset-2">{site.phone.display}</a> and we&apos;ll help.
        </p>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "MedicalProcedure", name: s.title, description: s.summary, url: `${site.url}/services#${s.slug}` },
          })),
        }}
      />
      <CtaBand />
    </>
  );
}
