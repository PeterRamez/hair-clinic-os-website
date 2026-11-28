# Hair Clinic OS — Marketing Website

A bilingual (English / Arabic) SaaS marketing website for selling and demonstrating Hair Clinic OS.

## Included

- Responsive marketing website with English and Arabic language toggle.
- RTL layout for Arabic.
- Product overview, platform modules, workflow, pricing, FAQ and demo request form.
- Demo request form works in local preview using browser storage.
- Optional Supabase lead capture with row-level security.
- Modern Next.js 14 + TypeScript + CSS design.

## Requirements

- Node.js 18.17+ (Node.js 20 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Optional Supabase setup

1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Copy `.env.example` to `.env.local`.
4. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. Restart the development server.

Without Supabase environment variables, demo requests are saved in the browser's local storage for preview only. They are not sent to you. Configure Supabase before publishing to collect real leads.

## Deploy to Vercel

1. Push this project to a new GitHub repository.
2. Import the repository in Vercel.
3. Add the two Supabase environment variables if using Supabase.
4. Deploy.

Build command: `npm run build`  
Install command: `npm install`

## Before going live

- Replace `hello@hairclinicos.com` with your official sales email.
- Add your official WhatsApp number and business details.
- Confirm actual product capabilities, support commitments and package inclusions.
- Add real screenshots/video from your production ERP. The dashboard visual on the hero is a designed preview, not live application data.
- Add your privacy policy and terms of service.
- Configure a custom domain and verify its DNS.

## Important product note

Pricing is shown as "Custom quote" rather than invented prices. Confirm your commercial plans and contract terms before publishing.
