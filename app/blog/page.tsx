import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BlogBrowser } from "@/components/BlogBrowser";
import { Reveal } from "@/components/Reveal";
import { formatDate, posts } from "@/content/posts";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Health Blog — Practical Health Information",
  description: "Medically responsible health education from Dr M.S. Roussoulle Medical Practice in Shallcross, Durban: blood pressure, diabetes, prevention and practical guides.",
  path: "/blog",
});

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const [lead, second] = sorted.filter((p) => p.featured);

  return (
    <>
      <PageHero eyebrow="Health blog" title={<>Clear, trustworthy <span className="italic text-gold-600">health information.</span></>} intro="Practical articles to help you understand your health and know when to seek care. General information only — always speak to your doctor about your own health." />

      <section className="container-page py-16 sm:py-20">
        <Reveal>
          <p className="eyebrow">Featured</p>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            {lead && (
              <Link href={`/blog/${lead.slug}`} className="group relative flex min-h-80 flex-col justify-end overflow-hidden rounded-[2.25rem] bg-forest-700 p-8 sm:p-12">
                <div className="grain absolute inset-0 opacity-15" aria-hidden="true" />
                <svg className="absolute -right-20 -top-20 h-96 w-96 text-gold-400/20 transition duration-700 group-hover:rotate-12" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                  <circle cx="100" cy="100" r="99" stroke="currentColor" /><circle cx="100" cy="100" r="70" stroke="currentColor" /><circle cx="100" cy="100" r="41" stroke="currentColor" />
                </svg>
                <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">{lead.category} · {lead.readingMinutes} min read</p>
                <h2 className="relative mt-4 max-w-xl text-3xl leading-tight !text-cream-50 sm:text-4xl">{lead.title}</h2>
                <p className="relative mt-4 max-w-lg text-cream-100/75">{lead.excerpt}</p>
                <span className="relative mt-7 inline-flex items-center gap-2 font-semibold text-gold-300">Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" /></span>
              </Link>
            )}
            {second && (
              <Link href={`/blog/${second.slug}`} className="group flex flex-col justify-between rounded-[2.25rem] border border-forest-600/10 bg-cream-100 p-8 sm:p-10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">{second.category}</p>
                  <h2 className="mt-4 text-2xl leading-snug transition group-hover:text-forest-600 sm:text-3xl">{second.title}</h2>
                  <p className="mt-4 text-ink-soft">{second.excerpt}</p>
                </div>
                <p className="mt-8 text-sm text-ink-soft">{formatDate(second.date)}</p>
              </Link>
            )}
          </div>
        </Reveal>

        <div className="mt-20">
          <h2 className="text-3xl">All articles</h2>
          <div className="mt-8"><BlogBrowser posts={sorted} /></div>
        </div>
      </section>
    </>
  );
}
