import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AlertTriangle, ArrowLeft, ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";
import { formatDate, getPost, posts } from "@/content/posts";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, url: `/blog/${post.slug}`, publishedTime: post.date },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== post.slug && p.category === post.category).concat(posts.filter((p) => p.slug !== post.slug && p.category !== post.category)).slice(0, 2);

  return (
    <>
      <article>
        <header className="relative overflow-hidden bg-cream-100 pb-14 pt-36 sm:pt-44">
          <div className="grain pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="container-page relative max-w-3xl">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-forest-700 hover:text-forest-900">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All articles
            </Link>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">{post.category}</p>
            <h1 className="mt-4 text-4xl font-medium leading-[1.1] sm:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{post.excerpt}</p>
            <p className="mt-6 text-sm text-ink-soft/80">
              <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read · {site.name}
            </p>
          </div>
        </header>

        <div className="container-page max-w-3xl py-14 sm:py-16">
          <div className="space-y-6 text-[1.1rem] leading-[1.8] text-ink">
            {post.body.map((b, i) => {
              switch (b.type) {
                case "h2":
                  return <h2 key={i} className="!mt-12 text-2xl sm:text-[1.9rem]">{b.text}</h2>;
                case "ul":
                  return (
                    <ul key={i} className="space-y-2.5 pl-1">
                      {b.items.map((it) => (
                        <li key={it} className="flex gap-3"><span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />{it}</li>
                      ))}
                    </ul>
                  );
                case "note":
                  return (
                    <aside key={i} className="flex gap-3 rounded-2xl border border-gold-300/60 bg-gold-300/15 p-5 text-[1rem] leading-relaxed">
                      <AlertTriangle className="mt-1 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" /><p>{b.text}</p>
                    </aside>
                  );
                default:
                  return <p key={i}>{b.text}</p>;
              }
            })}
          </div>

          <div className="mt-14 rounded-3xl bg-forest-50 p-6 text-sm leading-relaxed text-ink-soft">
            <strong className="text-forest-800">Please note:</strong> This article is general health information and is not a substitute for a consultation. If you have concerns about your health, please{" "}
            <Link href="/book" className="font-semibold text-forest-700 underline underline-offset-2">book an appointment</Link> or speak to your doctor.
          </div>

          {related.length > 0 && (
            <nav aria-label="More articles" className="mt-14 border-t border-forest-600/10 pt-10">
              <h2 className="text-2xl">Keep reading</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {related.map((r) => (
                  <Link key={r.slug} href={`/blog/${r.slug}`} className="group rounded-3xl border border-forest-600/10 bg-white p-6 transition hover:border-forest-600/30">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">{r.category}</p>
                    <p className="mt-3 font-serif text-lg leading-snug text-forest-800">{r.title}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700">Read <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" /></span>
                  </Link>
                ))}
              </div>
            </nav>
          )}
        </div>
      </article>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          url: `${site.url}/blog/${post.slug}`,
          publisher: { "@id": `${site.url}/#practice` },
          audience: { "@type": "PeopleAudience", audienceType: "Patient" },
          inLanguage: "en-ZA",
        }}
      />
      <CtaBand />
    </>
  );
}
