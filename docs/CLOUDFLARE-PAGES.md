# Move the website to Cloudflare Pages

Why: Vercel's free plan is for non-commercial use only. Cloudflare Pages is free and allows business sites. The Vercel project stays as a backup (only its custom domains are removed at the end).

You do every step yourself in your own dashboards. Never paste keys or passwords into a chat.

There are two ways to connect the domain. **Way A is recommended.**

- **Way A: move the nameservers to Cloudflare (free).** Cloudflare then runs all of deeptek.ae's DNS. Both `deeptek.ae` and `www.deeptek.ae` work on Cloudflare, with free analytics, spam limits and the www redirect in one place. You must copy the email records exactly (step 5A), or email stops.
- **Way B: keep the nameservers at Hostinger.** Only `www` moves to Cloudflare. Cloudflare Pages can't host the bare `deeptek.ae` without its nameservers, so `deeptek.ae` stays pointed at the Vercel backup, which only redirects to `www`. Email is not touched at all.

## 1. Create the Pages project

1. dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** tab → **Connect to Git** (not "Create Worker").
2. Pick GitHub → allow the `rroverab-debug/deeptek` repository → **Begin setup**.
3. Settings:
   - Project name: `deeptek-site` (the test address becomes `deeptek-site.pages.dev`)
   - Production branch: `main`
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Open **Environment variables (advanced)** and add:

| Name | Type | Value |
| --- | --- | --- |
| `NODE_VERSION` | Plaintext | `22` |
| `PUBLIC_TURNSTILE_SITE_KEY` | Plaintext | your Turnstile **site** key |
| `TURNSTILE_SECRET_KEY` | **Secret** (Encrypt) | your Turnstile **secret** key |
| `EMAIL_API_KEY` | **Secret** (Encrypt) | your Resend API key (`re_…`) |

   The email addresses default to `info@deeptek.ae` (to) and `website@deeptek.ae` (from), so no other variables are needed.
5. **Save and Deploy**. Wait for "Success" (about 1–2 minutes).

If you added the variables after the first deploy: **Deployments** → latest → **⋯** → **Retry deployment**. The site key is built into the page, so a new build is needed.

## 2. Turnstile hostnames

Cloudflare → **Turnstile** → your DeepTek widget → **Settings** → Hostnames. Make sure it has `deeptek.ae`, `www.deeptek.ae` and `deeptek-site.pages.dev`. Keep `deeptek.vercel.app` for the backup.

## 3. Test on the free address

Open `https://deeptek-site.pages.dev`:

- Home, Solutions, Projects, About, Contact and `/ar/` open and look right.
- Send one enquiry from `/contact/`. It should show the thank-you page and arrive in info@deeptek.ae.

The `.pages.dev` address is always hidden from Google, so testing there is safe.

## 4. Add the custom domains

Pages project → **Custom domains** → **Set up a custom domain**.

- **Way A:** do step 5A first (Cloudflare needs the domain), then add `www.deeptek.ae` and `deeptek.ae` here. Cloudflare creates the DNS records itself.
- **Way B:** add `www.deeptek.ae` only. Cloudflare will show a CNAME to `deeptek-site.pages.dev`. Do step 5B.

## 5A. Way A: move the nameservers (recommended)

1. Cloudflare → **Add a domain** → `deeptek.ae` → **Free** plan.
2. Cloudflare scans your DNS. Now open Hostinger → Domains → deeptek.ae → **DNS / Nameservers** side by side and check that **every** Hostinger record is in Cloudflare's list, copied exactly. Add any that are missing. These matter most:
   - **MX** records (Hostinger mail servers)
   - **TXT** on `@` starting `v=spf1` (one only)
   - **CNAME** records with `_domainkey` in the name (Hostinger DKIM), and Resend's `resend._domainkey`
   - **TXT** on `_dmarc`
   - Resend's **MX** and **TXT** on `send`
   - any `autodiscover` / `autoconfig` CNAMEs
   Set all mail records (MX, TXT, `_domainkey`, `autodiscover`, `autoconfig`) to **DNS only** (grey cloud).
   Delete Cloudflare's copies of the old website records: the **A** record on `@` (216.198.79.1) and the **CNAME** on `www` (vercel-dns). Step 4 adds the new ones.
3. Cloudflare shows two nameservers. In Hostinger → deeptek.ae → **DNS / Nameservers** → **Change nameservers** → enter Cloudflare's two → Save.
4. Wait for Cloudflare to say the domain is **Active** (minutes to a few hours). Then do step 4 (add both domains).
5. Redirect `deeptek.ae` to `www`: Cloudflare → deeptek.ae → **Rules** → **Redirect Rules** → **Create rule** → template **Redirect from root to WWW** (or: when Hostname equals `deeptek.ae`, redirect to `concat("https://www.deeptek.ae", http.request.uri.path)`, status **301**, keep query string) → Deploy.
6. deeptek.ae → **SSL/TLS** → mode **Full (strict)**. **SSL/TLS → Edge Certificates** → **Always Use HTTPS** on.
7. **Scrape Shield** (or Security → Settings) → **Email Address Obfuscation** **off** (it adds a script the site's security policy blocks).
8. Send a test email to info@deeptek.ae from Gmail and reply from it. Both must work.

## 5B. Way B: keep the nameservers at Hostinger

In Hostinger → deeptek.ae → **DNS / Nameservers**, change **only** this one record:

| Type | Name | Old value | New value |
| --- | --- | --- | --- |
| CNAME | `www` | `…vercel-dns-017.com` | `deeptek-site.pages.dev` |

Leave the **A** record on `@` (216.198.79.1) as it is: the Vercel backup keeps redirecting `deeptek.ae` to `www.deeptek.ae` (set in `vercel.json`). Do not touch MX, TXT, `_domainkey` or `_dmarc` records.

Back in Cloudflare Pages → Custom domains, wait until `www.deeptek.ae` shows **Active** (minutes to a few hours).

## 6. Check the live site

- `https://www.deeptek.ae` opens. In the browser, the padlock shows a valid certificate.
- `https://deeptek.ae/about/` goes to `https://www.deeptek.ae/about/`.
- One test enquiry from `https://www.deeptek.ae/contact/` and one from `/ar/contact/` both arrive in info@deeptek.ae.
- Email still works both ways.

## 7. Turn on free analytics

Pages project → **Metrics** → **Web Analytics** → **Enable**. Visits show after the next deploy. It uses no cookies, so no cookie banner is needed. (With Way A you can also use deeptek.ae → **Analytics & Logs**.)

## 8. Spam limit on the form (optional, Way A only)

deeptek.ae → **Security** → **WAF** → **Rate limiting rules** → **Create rule**: when URI Path equals `/api/contact`, 5 requests per 1 minute per IP → **Block** for 10 minutes. Free plan allows one rule.

## 9. Tidy up Vercel (keep it as a backup)

Only after step 6 passes:

- **Way A:** Vercel → deeptek project → **Settings** → **Domains** → remove `www.deeptek.ae` and `deeptek.ae`. Keep the project and `deeptek.vercel.app`.
- **Way B:** remove `www.deeptek.ae` only. Keep `deeptek.ae` there, because it does the redirect to www.

`deeptek.vercel.app` stays hidden from Google (`vercel.json` sends noindex on every page), so it never competes with www.deeptek.ae.

## Launch (when you say so)

The site is still hidden from Google on purpose. At launch, `public/_headers` gets one line changed (`noindex, nofollow` → `index, follow`). `/connect`, the thank-you pages and `.pages.dev` stay hidden. Then submit `https://www.deeptek.ae/sitemap-index.xml` in Google Search Console.
