# MMC Academy Website (Vercel)

Static site + one serverless function (`/api/contact`).

## Deploy
1. Push this folder to a GitHub repo (or run `npx vercel` inside it).
2. In Vercel: Add New > Project > import the repo. Framework Preset: **Other**. Leave build/output settings empty.
3. Deploy.

## Make the contact form email you (optional)
Add these in Vercel > Settings > Environment Variables, then redeploy:
- `RESEND_API_KEY` (from resend.com)
- `CONTACT_TO_EMAIL` (where inquiries go)
- `CONTACT_FROM_EMAIL` (a sender on a domain verified in Resend; optional for testing)
Without them, inquiries are only written to the function logs.

## After deploying
Replace `YOUR-DOMAIN.com` in every page, `robots.txt`, and `sitemap.xml` with your real domain.
Local preview: `npx vercel dev` (links use clean URLs like `/about`, so opening files directly will not work).
