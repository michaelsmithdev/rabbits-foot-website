# Rabbit's Foot Handyman Services Website

The production marketing and estimate-request website for
[callrabbitsfoot.com](https://callrabbitsfoot.com), built with Next.js and
TypeScript.

## Local development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and add the required values. Do not commit
`.env.local` or expose server-only keys with a `NEXT_PUBLIC_` prefix.

## Estimate request delivery

`POST /api/estimate` validates contact details and up to five project photos,
rejects the hidden spam field, emails Rabbit's Foot through Resend, sends a
customer confirmation, and stores the lead in the secure Owner Hub database.
Photos are copied into the private `lead-attachments` bucket and are opened from
the authenticated Owner Hub with expiring signed links.

The Owner Hub connection uses these server-only variables:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SUPABASE_ORGANIZATION_ID`

If those variables are temporarily unavailable, the existing email delivery
continues so a customer request is not lost.

## Release checks

```bash
npm run lint
npm run build
npm audit
```
