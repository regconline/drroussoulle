import { site } from "@/lib/site";

export function HoursList({ light }: { light?: boolean }) {
  return (
    <dl className="divide-y divide-current/10">
      {site.hours.map((h) => (
        <div key={h.days} className={`flex items-baseline justify-between gap-4 py-3.5 ${light ? "border-cream-50/10" : "border-forest-600/10"}`}>
          <dt className={light ? "text-cream-100/80" : "text-ink-soft"}>{h.days}</dt>
          <dd className={`font-semibold tabular-nums ${h.time === "Closed" ? (light ? "text-cream-100/50" : "text-ink-soft/60") : light ? "text-cream-50" : "text-forest-800"}`}>{h.time}</dd>
        </div>
      ))}
    </dl>
  );
}
