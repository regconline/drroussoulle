# Dr M.S. Roussoulle Medical Practice — Website (v1)

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide.

## Develop
```
npm install
npm run dev
```

## Editing content
- Practice details (address, phone, hours, socials): `lib/site.ts`
- Services (add confirmed services only): `content/services.ts`
- Blog articles: `content/posts.ts`
- Doctor photo: save as `public/images/doctor.jpg` and set `HAS_PHOTO = true` in `components/DoctorPortrait.tsx`

## Environment variables (Vercel → Settings → Environment Variables)
See `.env.example`. Forms send email via Resend; nothing is stored in a database.
Until `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` are set, the forms show a message directing patients to WhatsApp/phone.
