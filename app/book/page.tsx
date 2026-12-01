import { AlertTriangle, Info, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";
import { HoursList } from "@/components/HoursList";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/Icons";
import { pageMeta } from "@/lib/seo";
import { links, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Book an Appointment — GP in Shallcross",
  description: "Request an appointment with Dr M.S. Roussoulle in Shallcross, Chatsworth. Book online, on WhatsApp or by phone on 072 986 1104.",
  path: "/book",
});

export default function BookPage() {
  return (
    <>
      <PageHero
        eyebrow="Book now"
        title={<>Request an <span className="italic text-gold-600">appointment.</span></>}
        intro="Choose the way that suits you best. Send a request online, message us on WhatsApp, or call the practice directly."
      />

      <section className="container-page py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <Reveal>
            <div className="rounded-[2.25rem] border border-forest-600/10 bg-white p-7 sm:p-10">
              <h2 className="text-2xl sm:text-3xl">Appointment request form</h2>
              <div className="mt-4 flex gap-3 rounded-2xl border border-gold-300/60 bg-gold-300/15 px-4 py-3.5 text-sm text-ink">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                <p><strong>Requests are subject to confirmation.</strong> Submitting this form does not guarantee an appointment. The practice will contact you to confirm a date and time.</p>
              </div>
              <div className="mt-8"><EnquiryForm type="booking" /></div>
            </div>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={0.1}>
              <div className="rounded-[2.25rem] bg-forest-700 p-8 text-cream-50">
                <h2 className="text-2xl !text-cream-50">Prefer to book directly?</h2>
                <p className="mt-2 text-cream-100/75">The quickest way to secure a time.</p>
                <div className="mt-6 space-y-3">
                  <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl bg-[#1f8f4e] px-5 py-4 transition hover:bg-[#187a41]">
                    <WhatsAppIcon className="h-6 w-6" />
                    <span><span className="block font-semibold">Book on WhatsApp</span><span className="block text-sm text-white/80">{site.whatsapp.display}</span></span>
                  </a>
                  <a href={links.tel} className="flex items-center gap-4 rounded-2xl border border-cream-50/20 px-5 py-4 transition hover:bg-cream-50/10">
                    <Phone className="h-6 w-6 text-gold-300" aria-hidden="true" />
                    <span><span className="block font-semibold">Call the practice</span><span className="block text-sm text-cream-100/75">{site.phone.display}</span></span>
                  </a>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="rounded-[2.25rem] border border-forest-600/10 bg-white p-8">
                <h2 className="text-xl">Operating hours</h2>
                <div className="mt-3"><HoursList /></div>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="flex gap-3 rounded-[2rem] border border-red-200 bg-red-50 p-6 text-sm text-red-900">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <p><strong>Medical emergency?</strong> Do not use this form. Call <a href="tel:10177" className="font-semibold underline">10177</a> or <a href="tel:112" className="font-semibold underline">112</a> from a mobile phone, or go to your nearest emergency unit.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
