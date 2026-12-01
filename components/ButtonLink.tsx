import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "gold" | "outline" | "ghost-light" | "whatsapp";

const styles: Record<Variant, string> = {
  primary: "bg-forest-600 text-cream-50 hover:bg-forest-700 shadow-[0_10px_30px_-12px_rgba(27,53,19,0.6)]",
  gold: "bg-gold-400 text-forest-900 hover:bg-gold-300",
  outline: "border border-forest-600/25 text-forest-700 hover:border-forest-600 hover:bg-forest-600/5",
  "ghost-light": "border border-cream-50/30 text-cream-50 hover:bg-cream-50/10 hover:border-cream-50/60",
  whatsapp: "bg-[#1f8f4e] text-white hover:bg-[#187a41] shadow-[0_10px_30px_-12px_rgba(31,143,78,0.7)]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
  className = "",
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
}) {
  const cls = `group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[0.92rem] font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 ${styles[variant]} ${className}`;
  const isExternal = external ?? /^(https?:|tel:|mailto:)/.test(href);
  if (isExternal) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={cls} aria-label={ariaLabel} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
