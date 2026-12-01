import Image from "next/image";
import { site } from "@/lib/site";

/**
 * Doctor photograph slot. When the photo is supplied, save it as
 * /public/images/doctor.jpg (portrait, ~1200×1500) and set HAS_PHOTO to true.
 */
const HAS_PHOTO = false;

export function DoctorPortrait({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute -inset-3 rounded-[2.6rem] border border-gold-400/40 sm:-inset-4" aria-hidden="true" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2.2rem] bg-forest-700">
        {HAS_PHOTO ? (
          <Image src="/images/doctor.jpg" alt={`${site.doctor}, general practitioner in Shallcross`} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <div className="grain absolute inset-0 opacity-20" aria-hidden="true" />
            <svg className="absolute inset-0 h-full w-full text-gold-400/20" viewBox="0 0 400 500" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <circle cx="200" cy="230" r="170" stroke="currentColor" />
              <circle cx="200" cy="230" r="120" stroke="currentColor" />
            </svg>
            <span className="relative font-serif text-[5.5rem] font-light leading-none text-cream-50">MR</span>
            <span className="relative mt-4 h-px w-12 bg-gold-400" />
            <span className="relative mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">Portrait coming soon</span>
          </div>
        )}
      </div>
      <div className="absolute -bottom-6 left-6 right-6 rounded-2xl bg-cream-50 px-6 py-4 shadow-[0_20px_50px_-20px_rgba(19,38,13,0.45)] sm:left-auto sm:right-[-1.5rem] sm:w-auto">
        <p className="font-serif text-lg text-forest-800">{site.doctor}</p>
        <p className="text-sm text-gold-600">{site.qualification} · General Practitioner</p>
      </div>
    </div>
  );
}
