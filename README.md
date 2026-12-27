# DeepTek website

Marketing website for **DeepTek**, a UAE company offering IT solutions, digital marketing and AI automation.

- **Stack:** Astro (static output), TypeScript, GSAP + ScrollTrigger + SplitText
- **Hosting:** Cloudflare Pages (free tier) with one Pages Function for the contact form
- **Data:** no database. Enquiries are emailed directly to the team.
- **Domain:** `deeptek.ae`, bought December 2026. The main address is `https://www.deeptek.ae`; `deeptek.ae` redirects to it (see [Domains](#domains)).

> Nothing has been purchased or deployed. Deployment and any paid services need the owner's approval first.

---

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero, progressive text reveal, horizontal service rail with progress indicator, sticky process story, selected work, principles, call to action |
| `/solutions/` | The three pillars (IT, Marketing, AI) with sticky headings, process, engagement models, FAQ (with FAQ schema) |
| `/work/` | Animated project showcases and sectors. **Projects are illustrative samples**; replace with real case studies |
| `/about/` | Mission (scroll-revealed), sticky story, values, facts |
| `/contact/` | Secure enquiry form with Turnstile spam protection |
| `/contact/thanks/` | Confirmation page (noindex) |
| `/privacy/` | Draft privacy notice (have it reviewed before launch) |
| `/404` | Not found page |

## Project structure

```
deeptek-site/
├── astro.config.mjs        Site URL, sitemap, strict CSS/JS output for the CSP
├── wrangler.toml           Cloudflare Pages local config (project name, compatibility date)
├── api/contact.ts            Vercel Function: POST /api/contact
├── functions/api/contact.ts  Pages Function: POST /api/contact (Cloudflare)
├── lib/contact-handler.ts    Shared contact form logic
├── public/
│   ├── _headers            Security headers (CSP, HSTS…) and caching
│   ├── _redirects          Friendly redirects
│   ├── js/flags.js         Tiny pre-paint script for motion preferences
│   ├── og.png, favicon.svg/.ico/-96.png, apple-touch-icon.png, icon-192/512.png, robots.txt, site.webmanifest
└── src/
    ├── data/site.ts        ALL copy, services, projects, contact email — edit here first
    ├── styles/global.css   Design tokens and base styles
    ├── layouts/Base.astro  <head> SEO, Open Graph, JSON-LD, header/footer
    ├── components/         Header, Footer, Hero, ServiceRail, StickyStory, ProjectShowcase…
    ├── scripts/motion.ts   GSAP animations (respect reduced motion)
    └── pages/              Routes
```

## Getting started

Requires **Node 22** (see `.nvmrc`).

```bash
npm install
npm run dev          # http://localhost:4321 (pages only; the form API is not available here)
npm run build        # type-checks, then builds to ./dist
```

To test the full site **including the contact form** locally with the Cloudflare runtime:

```bash
cp .dev.vars.example .dev.vars   # uses Cloudflare's always-pass Turnstile test keys
npm run build
npm run preview                  # http://localhost:8788
```

With the email settings left empty in `.dev.vars`, submissions are printed to the terminal instead of being sent.

## Editing content

Most text lives in `src/data/site.ts`: company details, navigation, services, solution pillars, process steps, projects, values and FAQs. Contact email (`info@deeptek.ae`), phone number and the registered company name (`legalName`) are set there too. Add social links once they exist.

## Arabic version

English lives at `/`, Arabic at `/ar/` (right-to-left, Noto Kufi Arabic font, language switch in the header, `hreflang` links and an i18n sitemap).

- Arabic copy for shared content is in `src/data/site.ar.ts`, which mirrors `site.ts` (same ids and slugs).
- Page-specific text sits at the top of each page or component in a `t = { en: {...}, ar: {...} }` block. When you change English text, change the Arabic next to it.
- Files in `src/pages/ar/` only re-use the English templates; the language comes from the URL (`src/i18n.ts`).
- The contact form posts to `/api/contact?lang=ar` so error messages and the thank-you page are in Arabic.
- Project illustrations are English product sketches and stay left-to-right.
- Have a native Arabic speaker review the copy before launch.

Project artwork is generated, original SVG (`ProjectScene.astro`). Replace it with real screenshots or photography when case studies are ready (place images in `src/assets/` and use Astro's `<Image />` for automatic optimisation).

## Design system

- **Colour:** monochrome only. Paper `#f3f3f1`, ink `#0c0c0c`, greys for secondary text, all meeting WCAG AA contrast.
- **Type:** Inter Tight (headlines and body) and JetBrains Mono (labels), self-hosted, so no third-party font requests.
- **Layout:** generous white space, thin rules, numbered sections, a 90rem max width with fluid gutters.
- **Motion:** short fades, line-by-line headline reveals, words that brighten as you scroll, a pinned horizontal service rail with a progress bar, sticky storytelling, and project images that open from an inset frame. All motion is off when the visitor prefers reduced motion, and every page works without JavaScript.

## Accessibility

- Semantic landmarks, one `h1` per page, skip link, visible focus styles
- Mobile menu with `aria-expanded`, focus trap and Escape to close
- `prefers-reduced-motion` disables all GSAP animation and CSS transitions; content is never hidden without JS
- Split-text animations keep an accessible label (`aria: auto`)
- Form labels, error messages announced via `role="status"`, and native validation without JS
- The horizontal rail is keyboard scrollable on small screens

## SEO

- Per-page titles, descriptions and canonical URLs
- Open Graph and Twitter cards (`public/og.png`)
- `ProfessionalService` and `FAQPage` JSON-LD
- `sitemap-index.xml` (generated) and `robots.txt`
- Preview deployments on `*.pages.dev` are sent `noindex`

## Security

- **Static site:** no server, no database, no admin panel to attack.
- **Strict Content-Security-Policy** in `public/_headers`: scripts only from the site itself and Cloudflare Turnstile, no inline scripts or styles, no framing (`frame-ancestors 'none'`), forms can only post to the site.
- HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, `COOP`.
- **Contact form** (`lib/contact-handler.ts`, run by `api/contact.ts` on Vercel and `functions/api/contact.ts` on Cloudflare):
  - POST only, form encodings only, 32 KB body limit
  - Origin check rejects cross-site submissions
  - Cloudflare Turnstile verified server-side on every request
  - Honeypot field silently drops basic bots
  - Server-side validation and length limits; control characters stripped (no email header injection)
  - Sent as plain text email (no HTML injection), with `Reply-To` set to the visitor
  - Secrets only in encrypted environment variables, never in the code
- **Recommended in the Cloudflare dashboard (free):** a WAF rate limiting rule on `/api/contact` (for example 5 requests per minute per IP), "Always Use HTTPS", and turn off "Email Address Obfuscation" (it injects an inline script the CSP would block).

## Contact form setup

1. **Turnstile** (free): Cloudflare dashboard → Turnstile → Add site. Add `deeptek.ae` (and `deeptek.com` if used). You get a site key and a secret key.
2. **Email provider:** the form sends through [Resend](https://resend.com) (free tier). Verify the sending domain with the DNS records they provide. To use another provider (Postmark, Brevo, SendGrid, Zoho ZeptoMail), replace the `fetch` call in `sendEmail()` in `lib/contact-handler.ts`.
3. **Environment variables** in Cloudflare Pages → Settings → Variables and Secrets:

| Name | Type | Example |
| --- | --- | --- |
| `PUBLIC_TURNSTILE_SITE_KEY` | Build variable | `0x4AAAA…` |
| `TURNSTILE_SECRET_KEY` | **Secret** | `0x4AAAA…` |
| `EMAIL_API_KEY` | **Secret** | `re_…` |
| `CONTACT_TO_EMAIL` | Variable | `info@deeptek.ae` |
| `CONTACT_FROM_EMAIL` | Variable | `DeepTek Website <web@deeptek.ae>` |
| `LEAD_DESK_URL` | **Secret** | Lead Desk web app URL (optional, see [docs/CONTACT-FORM.md](docs/CONTACT-FORM.md)) |
| `ENVIRONMENT` | Variable | `production` (already set in `wrangler.toml`) |
| `SITE_URL` | Build variable | `https://www.deeptek.ae` (also the default) |

If the email settings are missing in production, the form tells visitors to email directly instead of silently losing messages.

## Deploying to Cloudflare Pages

Step-by-step owner guide for the move from Vercel (Pages project, variables, domains, DNS, analytics): [docs/CLOUDFLARE-PAGES.md](docs/CLOUDFLARE-PAGES.md). Launched for search on 2026-12-11: `public/_headers` sends `index, follow`, except `/connect`, the thank-you pages, `/deeptek.vcf` and `*.pages.dev` previews.

**Do not deploy until the owner approves.** When ready:

**Option A: Git integration (recommended)**

1. Push this folder to a GitHub repository.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Build command `npm run build`, output directory `dist`, environment variable `NODE_VERSION=22`.
4. Add the variables above, then deploy. Every push to `main` redeploys; pull requests get preview URLs.

**Option B: Direct upload from your machine**

```bash
npx wrangler login
npm run build
npm run deploy        # wrangler pages deploy ./dist --project-name deeptek-site
```

Cost: Cloudflare Pages, Pages Functions (100,000 requests/day), Turnstile and the WAF rate limit rule are all on the free plan. The only expected cost is the domain itself.

## Temporary hosting on Vercel

While the site is still being finished it can be previewed on Vercel's free Hobby plan. `vercel.json` sets the build and the same security headers as Cloudflare, and adds `noindex` so the temporary address stays out of search results.

1. vercel.com → Add New → Project → import the `deeptek` GitHub repository.
2. Leave the detected settings (Astro, `npm run build`, output `dist`) and deploy. Every push to `main` redeploys.

Contact form on Vercel: `/api/contact` runs as a Vercel Function (`api/contact.ts`), sharing its logic with the Cloudflare version in `lib/contact-handler.ts`. Setup steps (Turnstile, Resend, environment variables): [docs/CONTACT-FORM.md](docs/CONTACT-FORM.md). If sending fails (here or anywhere), the form offers to send the same message on WhatsApp or by email, already filled in, so no enquiry is lost. After the move to Cloudflare Pages the Vercel project is kept as a backup: `vercel.json` keeps `noindex` on every page and redirects `deeptek.ae` to `www.deeptek.ae` if the bare domain still points there.

## Visitor analytics

Use Cloudflare Web Analytics. It is free, sets no cookies and stores no personal data, so no cookie banner is needed.

1. Cloudflare dashboard → Workers & Pages → your Pages project → Metrics → Web Analytics → Enable.
2. Cloudflare injects its small beacon script automatically on the next deploy. No code or token is needed in this repository.
3. The CSP in `public/_headers` already allows `static.cloudflareinsights.com` (script) and `cloudflareinsights.com` (beacon). If you turn analytics off, you can remove both.

### Google Analytics 4 (lead tracking, after consent)

GA4 is used to measure leads. It is off until a Measurement ID is set in `src/data/site.ts` (`ga4: 'G-XXXXXXXXXX'`).

- With an ID, a small cookie notice (`src/components/ConsentBanner.astro`, English and Arabic) appears at the bottom corner opposite the WhatsApp button. Nothing from Google loads until the visitor taps **Accept**. **Decline** (or no choice) loads nothing. The choice is kept in `localStorage` (`dt-consent`). **Cookie settings** in the footer reopens the notice; declining after accepting turns GA off and clears its `_ga` cookies.
- `src/scripts/analytics.ts` loads `gtag.js` with ads features and Google signals off and sends these events, each with `link_location` and `page_lang`:
  - `whatsapp_click` (links to our WhatsApp number, including the floating button)
  - `phone_click` (`tel:` links)
  - `email_click` (`mailto:` links to our address)
  - `generate_lead` (contact form sent; sent on the thank-you page, with `lead_service` when the visitor came from a service page)
- In GA4 → Admin → Events, mark `generate_lead`, `whatsapp_click`, `phone_click` and `email_click` as key events.
- The CSP allows `*.googletagmanager.com` (script, img), `*.google-analytics.com` (img, connect) and `*.analytics.google.com` (connect). If GA4 is removed, take them out again.
- The privacy notice (`src/pages/privacy.astro`) describes GA4 in both languages.

## Domains

The site lives at `https://www.deeptek.ae` (the main address). `deeptek.ae` redirects to `www`. This is set as the default in `astro.config.mjs` and `src/data/site.ts`, so no `SITE_URL` variable is needed on the host. Canonical links, hreflang, schema, the sitemap, `robots.txt`, `llms.txt` and RSS all follow it. To use another domain later, set the `SITE_URL` build variable on the host.

## Before launch checklist

**Needs the owner**

- [x] Buy the domain (`deeptek.ae`, main address `www.deeptek.ae`)
- [x] Set up `info@deeptek.ae` and switch `site.email` (set `CONTACT_TO_EMAIL` to it on the host once the form sends)
- [ ] Trade licence number, issuing authority and office address in `src/data/site.ts` (empty values stay hidden)
- [ ] YouTube and TikTok profile links in `site.social` / `site.socialDev` (empty values stay hidden; icons are ready)
- [ ] Confirm the LinkedIn company page address
- [ ] Cloudflare account: create the Pages project, Turnstile keys, email provider (Resend) with the domain verified, then the variables above
- [ ] Real projects and photos for `/work/` (the current ones are labelled as examples), and a team photo for `/about/`
- [ ] Native Arabic speaker review of the Arabic copy, and a review of the privacy notice (English and Arabic)

**Technical, once the above is in place**

- [ ] Send a real test enquiry through the live form (English and Arabic) and check it arrives
- [ ] WAF rate limit rule on `/api/contact`; "Always Use HTTPS" on; "Email Address Obfuscation" off
- [ ] Move to Cloudflare Pages ([docs/CLOUDFLARE-PAGES.md](docs/CLOUDFLARE-PAGES.md)); keep Vercel as a noindex backup
- [x] At launch: `X-Robots-Tag: index, follow` on `/*` in `public/_headers` (2026-12-11)
- [ ] Enable Cloudflare Web Analytics
- [ ] Make the printed QR code for `/connect/` on the final domain
- [ ] Submit `sitemap-index.xml` in Google Search Console and Bing Webmaster Tools
- [ ] Run Lighthouse on the live URL

## Blog

Articles are Markdown files in `src/content/blog/en/` and `src/content/blog/ar/`.
An article and its Arabic translation use the same file name, which becomes the
URL (`/blog/<name>/` and `/ar/blog/<name>/`). Front matter fields are defined in
`src/content.config.ts`: `title`, `description` (140 to 160 characters, shown in
Google), `date`, `category` (`websites`, `marketing`, `ai` or `it`), `tags` and
optional `faqs`. Set `draft: true` to hide an article. Each article gets its own
search markup, a contents list, share links, related articles, and appears in the
sitemap and the RSS feeds (`/blog/rss.xml`, `/ar/blog/rss.xml`). Write facts you
can stand behind: no invented statistics, prices or client stories.
