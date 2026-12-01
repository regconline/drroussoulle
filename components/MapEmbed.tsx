import { Navigation } from "lucide-react";
import { links, site } from "@/lib/site";

export function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-4xl border border-forest-600/10 bg-forest-50 ${className}`}>
      <iframe
        title={`Map showing ${site.name} at ${site.address.full}`}
        src={links.mapEmbed}
        className="absolute inset-0 h-full w-full grayscale-[35%] contrast-[1.05]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <a
        href={links.directions}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-forest-700 px-5 py-3 text-sm font-semibold text-cream-50 shadow-xl transition hover:-translate-y-0.5 hover:bg-forest-800"
      >
        <Navigation className="h-4 w-4" aria-hidden="true" /> Get Directions
      </a>
    </div>
  );
}
