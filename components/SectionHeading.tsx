import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, intro, center, light }: { eyebrow: string; title: ReactNode; intro?: ReactNode; center?: boolean; light?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow ${light ? "!text-gold-300" : ""} ${center ? "justify-center" : ""}`}>{eyebrow}</p>
      <h2 className={`mt-4 text-3xl font-medium leading-tight sm:text-[2.6rem] ${light ? "!text-cream-50" : ""}`}>{title}</h2>
      {intro && <p className={`mt-5 text-[1.05rem] leading-relaxed ${light ? "text-cream-100/80" : "text-ink-soft"}`}>{intro}</p>}
    </div>
  );
}
