# Contact form setup (Vercel)

> Moving to Cloudflare Pages? The same Turnstile and Resend steps apply; the variables go in Cloudflare instead of Vercel. See [CLOUDFLARE-PAGES.md](CLOUDFLARE-PAGES.md).

The form posts to `/api/contact`. On Vercel this is the function in `api/contact.ts`; the logic is shared with the Cloudflare version in `lib/contact-handler.ts`. Enquiries go to `info@deeptek.ae` as a plain-text email, with Reply-To set to the visitor.

Protections (unchanged): Turnstile spam check verified on the server, honeypot field, origin check (only the site's own addresses), form encodings only, 32 KB limit, server-side validation, no HTML in the email. The site's Content-Security-Policy needs no change.

Until the steps below are done the form shows "not available" and offers WhatsApp or email instead, so nothing is lost.

## 1. Turnstile (spam check, free)

1. dash.cloudflare.com → sign up or log in (free, no domain move needed) → **Turnstile** → **Add widget**.
2. Name: `DeepTek website`. Hostnames: `deeptek.ae`, `www.deeptek.ae`, `deeptek.vercel.app`. Mode: **Managed**.
3. Keep the **Site key** and **Secret key** page open for step 3.

## 2. Resend (sends the email, free: 3,000 a month, 100 a day)

1. resend.com → sign up → **Domains** → **Add domain** → `deeptek.ae`.
2. Resend shows about three records. Add each one in Hostinger → Domains → deeptek.ae → **DNS / Nameservers**, copying the type, name and value exactly:
   - `TXT` named `resend._domainkey` (DKIM)
   - `MX` named `send` and `TXT` named `send` (bounces and SPF for the `send` subdomain)
   These sit on their own names, so they do **not** touch Hostinger's email records (the main MX, the root SPF, DKIM or DMARC). Do not edit or add a second root SPF record. Skip Resend's optional DMARC record: Hostinger's DMARC already covers the domain.
3. Back in Resend, click **Verify**. It can take from a few minutes to a few hours.
4. **API Keys** → **Create API key** → name `deeptek-website`, permission **Sending access**, domain `deeptek.ae`. Copy it once.

## 3. Vercel environment variables

Vercel → the deeptek project → **Settings** → **Environment Variables**. Add these for **Production** (and Preview if you want to test there):

| Name | Value | Sensitive |
| --- | --- | --- |
| `PUBLIC_TURNSTILE_SITE_KEY` | Turnstile site key | no |
| `TURNSTILE_SECRET_KEY` | Turnstile secret key | yes |
| `EMAIL_API_KEY` | Resend API key (`re_…`) | yes |

Optional: `CONTACT_TO_EMAIL` (default `info@deeptek.ae`) and `CONTACT_FROM_EMAIL` (default `DeepTek Website <website@deeptek.ae>`).

Then **Deployments** → latest → **⋯** → **Redeploy**. A redeploy is needed because the site key is built into the page.

## 4. Test

Send one enquiry from `https://www.deeptek.ae/contact/` and one from `/ar/contact/`. Each should land on the thank-you page and arrive in `info@deeptek.ae`. If something fails, Vercel → **Logs** shows lines starting with `contact:` that say why (never the secrets).

`info@deeptek.ae` must be able to receive mail first. Resend's dashboard (**Emails**) shows whether each message was delivered or bounced.

## Lead Desk (optional)

Set `LEAD_DESK_URL` (secret) to the Lead Desk's Apps Script web app URL, then redeploy. Each enquiry is then saved in the Lead Desk sheet as well as emailed. If one of the two fails, the visitor still sees the thank-you page, and the log shows a line starting with `contact:`. Without the variable, the form only sends the email.

## Notes

- On production the always-pass Turnstile test key is refused, so the live form can never run without the real spam check.
- Preview deployments without keys log the enquiry instead of sending it.
- Optional extra: Vercel → Firewall → a rate limit rule on `/api/contact` (for example 5 requests per minute per IP).
