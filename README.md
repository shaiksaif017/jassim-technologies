# Jassim Al Hajri Technologies — website

Next.js 15 site (same design system, animations and sound as the Al Noor site, without its admin portal).

## Run locally
    npm install
    npm run dev        # http://localhost:3500

## Where to change things
- Business details, services, FAQs, navigation: `src/content/site.ts` (search for `TODO`)
- Service carousel entries: `src/content/departments.ts`
- Packages per service: `src/content/doctors.ts`
- Colours and type: top of `src/app/(site)/globals.css`
- Logo: `public/brand/jt-mark.svg` (placeholder)
- Images: `public/images/`

## Contact form email (Netlify → Site configuration → Environment variables)
    SMTP_HOST, SMTP_PORT (465), SMTP_USER, SMTP_PASS, ENQUIRY_TO
Without these, the form reports "temporarily unavailable" in production.

## Deploy
Netlify builds with `npm run build` (see `netlify.toml`).
