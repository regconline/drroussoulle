import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-cream-100 pb-16 pt-36 sm:pb-20 sm:pt-44">
      <div className="grain pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-gold-400/30" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-8 top-10 h-48 w-48 rounded-full border border-forest-600/10" aria-hidden="true" />
      <div className="container-page relative">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-medium leading-[1.08] sm:text-5xl lg:text-[3.6rem]">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
