import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";
import { links, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy Notice (POPIA)",
  description: "How Dr M.S. Roussoulle Medical Practice handles personal information submitted through this website, in line with the Protection of Personal Information Act (POPIA).",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy notice" intro="How we handle personal information you share through this website, in line with the Protection of Personal Information Act, 2013 (POPIA)." />
      <section className="container-page max-w-3xl py-16 sm:py-20">
        <div className="space-y-8 text-[1.02rem] leading-relaxed text-ink-soft [&_h2]:mb-3 [&_h2]:text-2xl [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
          <div>
            <h2>Who we are</h2>
            <p>{site.name}, {site.address.full}. Telephone {site.phone.display}. The practice is the responsible party for personal information submitted through this website.</p>
          </div>
          <div>
            <h2>What we collect</h2>
            <p>Only what you choose to submit through our contact or appointment request forms: your name, telephone number, email address (where provided), preferred appointment date and time, and your message.</p>
            <p className="mt-3">We ask that you do not include detailed medical information in website forms. Your health will be discussed with you in person.</p>
          </div>
          <div>
            <h2>How we use it</h2>
            <ul>
              <li>To respond to your enquiry or appointment request</li>
              <li>To contact you to confirm, change or follow up on an appointment</li>
            </ul>
            <p className="mt-3">We do not sell your information or use it for marketing without your consent.</p>
          </div>
          <div>
            <h2>How it is processed</h2>
            <p>Form submissions are sent by email to the practice through a third-party email delivery service. This website does not store your submissions in a database. Emails received by the practice are handled confidentially and kept only as long as needed.</p>
          </div>
          <div>
            <h2>Third-party services</h2>
            <p>This website embeds Google Maps and links to WhatsApp and Instagram. When you use these, the respective providers may process information according to their own privacy policies.</p>
          </div>
          <div>
            <h2>Your rights</h2>
            <p>Under POPIA you may ask to access, correct or delete personal information we hold about you, and object to its processing. To do so, contact the practice on <a href={links.tel} className="font-semibold text-forest-700 underline">{site.phone.display}</a>. You also have the right to lodge a complaint with the Information Regulator of South Africa.</p>
          </div>
          <div>
            <h2>Medical information disclaimer</h2>
            <p>Content on this website, including the health blog, is general information and is not a substitute for professional medical advice, diagnosis or treatment. Always consult a qualified healthcare professional about your own health.</p>
          </div>
        </div>
      </section>
    </>
  );
}
