import { ButtonLink } from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-center justify-center pt-32 text-center">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-4 text-4xl sm:text-5xl">We couldn&apos;t find that page.</h1>
      <p className="mt-4 max-w-md text-ink-soft">The page may have moved. Let&apos;s get you back on track.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/contact" variant="outline">Contact us</ButtonLink>
      </div>
    </section>
  );
}
