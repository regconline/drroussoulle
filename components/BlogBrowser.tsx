"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { categories, formatDate, type Post } from "@/content/posts";

export function BlogBrowser({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string>("All");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const inCat = cat === "All" || p.category === cat;
      if (!q) return inCat;
      const hay = [p.title, p.excerpt, p.category, ...p.body.map((b) => ("text" in b ? b.text : b.items.join(" ")))].join(" ").toLowerCase();
      return inCat && hay.includes(q);
    });
  }, [posts, query, cat]);

  return (
    <div>
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div role="tablist" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${cat === c ? "text-cream-50" : "text-forest-700 hover:bg-forest-600/5"}`}
            >
              {cat === c && <motion.span layoutId="cat-pill" className="absolute inset-0 -z-10 rounded-full bg-forest-600" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              {c}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-80">
          <label htmlFor="blog-search" className="sr-only">Search articles</label>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft/60" aria-hidden="true" />
          <input id="blog-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles…" className="field !rounded-full !pl-11 !pr-10" />
          {query && (
            <button onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-soft hover:text-forest-700">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <p className="mt-6 text-sm text-ink-soft" aria-live="polite">{results.length} {results.length === 1 ? "article" : "articles"}</p>

      <motion.div layout className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {results.map((p) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.3 }}>
              <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col rounded-4xl border border-forest-600/10 bg-white p-7 transition hover:-translate-y-1 hover:border-forest-600/25 hover:shadow-[0_24px_50px_-30px_rgba(19,38,13,0.5)]">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">{p.category}</p>
                <h3 className="mt-4 text-xl leading-snug transition group-hover:text-forest-600">{p.title}</h3>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">{p.excerpt}</p>
                <p className="mt-6 flex items-center justify-between text-sm text-ink-soft/80">
                  <span>{formatDate(p.date)} · {p.readingMinutes} min</span>
                  <ArrowUpRight className="h-5 w-5 text-forest-600 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </p>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {results.length === 0 && (
        <div className="mt-6 rounded-4xl border border-dashed border-forest-600/20 p-12 text-center">
          <p className="font-serif text-xl text-forest-800">No articles found</p>
          <p className="mt-2 text-ink-soft">Try a different search or category.</p>
          <button onClick={() => { setQuery(""); setCat("All"); }} className="mt-5 text-sm font-semibold text-forest-700 underline underline-offset-4">Reset filters</button>
        </div>
      )}
    </div>
  );
}
