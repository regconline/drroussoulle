import { ClipboardList, Gauge, HeartPulse, Stethoscope } from "lucide-react";
import type { IconName } from "@/content/services";

const map = { stethoscope: Stethoscope, "heart-pulse": HeartPulse, clipboard: ClipboardList, gauge: Gauge };

export function ServiceIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = map[name];
  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />;
}
