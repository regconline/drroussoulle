"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { validateEnquiry, type EnquiryType } from "@/lib/validation";
import { links, site } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

type Status = { kind: "idle" | "sending" | "success" | "error"; message?: string };

function Field({ id, label, error, optional, children }: { id: string; label: string; error?: string; optional?: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-forest-800">
        {label} {optional ? <span className="font-normal text-ink-soft/70">(optional)</span> : <span className="text-gold-600" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-red-700">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

export function EnquiryForm({ type }: { type: EnquiryType }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const startedAt = useRef<number>(Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const isBooking = type === "booking";
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  const a = (name: string) => ({
    id: `${type}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${type}-${name}-error` : undefined,
    className: "field",
  });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      type,
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
      preferredDate: String(fd.get("preferredDate") ?? ""),
      preferredTime: String(fd.get("preferredTime") ?? ""),
      patientStatus: String(fd.get("patientStatus") ?? ""),
      consent: fd.get("consent") === "on",
      company: String(fd.get("company") ?? ""),
      startedAt: startedAt.current,
    };
    const v = validateEnquiry(data);
    setErrors(v);
    if (Object.keys(v).length) {
      setStatus({ kind: "error", message: "Please check the highlighted fields." });
      const first = Object.keys(v)[0];
      (formRef.current?.querySelector(`[name="${first}"]`) as HTMLElement | null)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus({ kind: "success" });
        formRef.current?.reset();
      } else {
        if (json.errors) setErrors(json.errors);
        setStatus({ kind: "error", message: json.message || `Something went wrong. Please WhatsApp or call us on ${site.phone.display}.` });
      }
    } catch {
      setStatus({ kind: "error", message: `We couldn't send your message. Please check your connection, or WhatsApp/call us on ${site.phone.display}.` });
    }
  }

  if (status.kind === "success") {
    return (
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-forest-200 bg-forest-50 p-8 text-center sm:p-10" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-forest-600" strokeWidth={1.5} aria-hidden="true" />
        <h3 className="mt-4 text-2xl">{isBooking ? "Request received" : "Message sent"}</h3>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">
          {isBooking
            ? "Thank you. Your appointment request has been sent to the practice. It is not yet confirmed — we will contact you to confirm a time."
            : "Thank you for getting in touch. The practice will respond as soon as possible."}
        </p>
        <button type="button" onClick={() => { startedAt.current = Date.now(); setStatus({ kind: "idle" }); }} className="mt-6 text-sm font-semibold text-forest-700 underline underline-offset-4">
          Send another {isBooking ? "request" : "message"}
        </button>
      </motion.div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative space-y-5">
      {/* Honeypot — hidden from people, tempting to bots */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${type}-company`}>Company</label>
        <input id={`${type}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${type}-name`} label="Full name" error={errors.name}>
          <input {...a("name")} type="text" autoComplete="name" required maxLength={100} />
        </Field>
        <Field id={`${type}-phone`} label="Telephone" error={errors.phone}>
          <input {...a("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder="072 123 4567" required />
        </Field>
      </div>

      <Field id={`${type}-email`} label="Email address" error={errors.email} optional={isBooking}>
        <input {...a("email")} type="email" autoComplete="email" required={!isBooking} />
      </Field>

      {isBooking ? (
        <>
          <Field id={`${type}-patientStatus`} label="Are you a new or existing patient?" optional>
            <select {...a("patientStatus")} defaultValue="">
              <option value="">Select…</option>
              <option>New patient</option>
              <option>Existing patient</option>
            </select>
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id={`${type}-preferredDate`} label="Preferred date" error={errors.preferredDate}>
              <input {...a("preferredDate")} type="date" min={today} required />
            </Field>
            <Field id={`${type}-preferredTime`} label="Preferred time" error={errors.preferredTime}>
              <select {...a("preferredTime")} defaultValue="" required>
                <option value="" disabled>Select…</option>
                <option>Morning (09:00 – 12:00)</option>
                <option>Afternoon (12:00 – 17:00, weekdays)</option>
                <option>Any time</option>
              </select>
            </Field>
          </div>
          <Field id={`${type}-message`} label="Anything we should know?" error={errors.message} optional>
            <textarea {...a("message")} rows={4} maxLength={1000} placeholder="e.g. general consultation, chronic medication review, blood pressure check" />
          </Field>
        </>
      ) : (
        <>
          <Field id={`${type}-subject`} label="Subject" error={errors.subject}>
            <input {...a("subject")} type="text" maxLength={140} required />
          </Field>
          <Field id={`${type}-message`} label="Message" error={errors.message}>
            <textarea {...a("message")} rows={5} maxLength={2000} required />
          </Field>
        </>
      )}

      <p className="rounded-2xl bg-cream-100 px-4 py-3 text-[0.82rem] leading-relaxed text-ink-soft">
        For your privacy, please don&apos;t include detailed medical information in this form — the doctor will discuss your health with you in person.
      </p>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
          <input
            type="checkbox"
            name="consent"
            id={`${type}-consent`}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${type}-consent-error` : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-forest-200 accent-forest-600"
          />
          <span>
            I agree that the practice may use these details to respond to my {isBooking ? "request" : "enquiry"}, as described in the{" "}
            <Link href="/privacy" className="font-semibold text-forest-700 underline underline-offset-2">privacy notice</Link>.
          </span>
        </label>
        {errors.consent && <p id={`${type}-consent-error`} className="mt-1.5 text-sm text-red-700">{errors.consent}</p>}
      </div>

      <AnimatePresence>
        {status.kind === "error" && status.message && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} role="alert" className="overflow-hidden">
            <div className="flex gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <p>{status.message}</p>
                <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1.5 font-semibold underline underline-offset-2">
                  <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp the practice
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-forest-600 px-7 py-4 font-semibold text-cream-50 transition hover:-translate-y-0.5 hover:bg-forest-700 disabled:translate-y-0 disabled:opacity-70 sm:w-auto"
      >
        {status.kind === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
        {status.kind === "sending" ? "Sending…" : isBooking ? "Send Appointment Request" : "Send Message"}
      </button>
    </form>
  );
}
