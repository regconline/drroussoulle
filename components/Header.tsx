"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import { links, nav, site } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-forest-700 focus:px-4 focus:py-2 focus:text-cream-50">
        Skip to content
      </a>

      <div className={`transition-all duration-500 ${open ? "bg-cream-50" : scrolled ? "bg-cream-50/85 shadow-[0_8px_30px_-18px_rgba(19,38,13,0.35)] backdrop-blur-xl" : "bg-transparent"}`}>
        <div className={`container-page flex items-center justify-between transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}>
          <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} — home`}>
            <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-forest-600/10 sm:h-14 sm:w-14">
              <Image src="/images/logo.png" alt="" fill sizes="56px" className="object-contain" priority />
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-[1.08rem] font-medium text-forest-800 sm:text-lg">Dr M.S. Roussoulle</span>
              <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold-600">Medical Practice</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors ${isActive(item.href) ? "text-forest-800" : "text-ink-soft hover:text-forest-700"}`}
              >
                {isActive(item.href) && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-forest-600/[0.08]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={links.tel} className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-forest-700 transition hover:text-forest-900 xl:inline-flex">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {site.phone.display}
            </a>
            <Link
              href="/book"
              className="hidden items-center gap-2 rounded-full bg-forest-600 px-5 py-2.5 text-sm font-semibold text-cream-50 transition hover:-translate-y-0.5 hover:bg-forest-700 sm:inline-flex"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Book Now
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest-600/15 bg-cream-50/70 text-forest-800 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-0 -z-10 bg-forest-800 lg:hidden"
          >
            <div className="grain absolute inset-0 opacity-20" aria-hidden="true" />
            <nav aria-label="Mobile" className="container-page relative flex h-full flex-col pb-10 pt-28">
              <ul className="space-y-1">
                {[...nav, { href: "/book", label: "Book an Appointment" }].map((item, i) => (
                  <motion.li key={item.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.05, duration: 0.4 }}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`block border-b border-cream-50/10 py-4 font-serif text-3xl ${isActive(item.href) ? "text-gold-300" : "text-cream-50"}`}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-auto grid gap-3">
                <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full bg-[#1f8f4e] py-4 font-semibold text-white">
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
                </a>
                <a href={links.tel} className="flex items-center justify-center gap-2 rounded-full border border-cream-50/30 py-4 font-semibold text-cream-50">
                  <Phone className="h-5 w-5" /> Call {site.phone.display}
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
