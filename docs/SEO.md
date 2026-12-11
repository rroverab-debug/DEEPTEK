# SEO and GEO notes

How search (Google, Bing) and AI answer engines (Google AI Overviews, ChatGPT,
Perplexity, Copilot) are handled on this site, and what to keep doing.

## Domain

One setting controls every absolute URL: the `SITE_URL` build variable
(see `astro.config.mjs`, default `https://www.deeptek.ae`). Canonicals, hreflang,
Open Graph, JSON-LD, the sitemap, `robots.txt` and `llms.txt` all follow it.
The default is the live main address, so the host needs no setting. To move
to another domain, set `SITE_URL` in the host's build settings.

Indexing: launched 2026-12-11 on Cloudflare Pages. `public/_headers` sends
`X-Robots-Tag: index, follow`, with `noindex` kept on `/connect`, the thank-you
pages, `/deeptek.vcf` and `*.pages.dev` previews. The Vercel backup keeps
`noindex` on every page in `vercel.json`, so only www.deeptek.ae is indexed.

## What is in place

| Item | Where |
| --- | --- |
| Organization / ProfessionalService (a LocalBusiness type) with legal name, phone, email, areas served, social profiles | `src/layouts/Base.astro` |
| WebSite, WebPage and BreadcrumbList on every indexable page | `src/layouts/Base.astro` |
| Service schema + FAQPage on each service page | `src/components/ServicePage.astro`, `src/components/Faq.astro` |
| ItemList of service pages | `src/pages/solutions.astro` |
| BlogPosting + FAQPage on articles | `src/components/BlogPost.astro` |
| hreflang en / ar / x-default (pages and sitemap) | `Base.astro`, `astro.config.mjs` |
| robots.txt (generated) | `src/pages/robots.txt.ts` |
| llms.txt (generated) | `src/pages/llms.txt.ts` |
| Service pages, English and Arabic | `src/data/service-pages.ts` -> `/solutions/<slug>/`, `/ar/solutions/<slug>/` |

The street address and trade licence are left out of the schema until they
exist. Fill `site.address` and `site.licence` in `src/data/site.ts` and they
appear automatically. Never add review or rating markup until there are real
reviews on the site itself.

`/connect` is private: noindex header and meta tag, not in the sitemap, not in
`llms.txt`, not linked from any page. Keep it that way.

## Writing rules (for pages and articles)

- Answer first: the first two sentences under a heading should answer the
  question on their own, naming DeepTek, the service and the place.
- No invented numbers, prices, clients, reviews or addresses. Projects are examples.
- One honest "Where we work" paragraph per service. No separate city or
  country pages that repeat the same text (doorway pages hurt rankings).
- Every article links to its service page and to `/contact/`; every service
  page links to its articles. Make each change in English and Arabic.

## Keyword map (one page per intent)

| Page | Main searches |
| --- | --- |
| `/solutions/ai-automation/` | AI automation Dubai, AI automation UAE, business automation UAE |
| `/solutions/ai-agents/` | AI chatbot for business UAE, AI agents Dubai, AI receptionist Dubai, website chatbot UAE |
| `/solutions/whatsapp-automation/` | WhatsApp Business API UAE, WhatsApp chatbot UAE, WhatsApp automation Dubai |
| `/solutions/websites/` | website for restaurants UAE, website design Dubai small business, bilingual website UAE |
| `/solutions/digital-marketing/` | digital marketing agency UAE small business, local SEO Dubai, Google Ads management UAE |
| `/solutions/social-media/` | social media management Dubai, social media agency Ajman, Instagram management UAE |
| `/solutions/paid-ads/` | Google Ads agency Dubai, Meta ads agency UAE, TikTok ads UAE |
| `/solutions/seo/` | SEO company UAE, local SEO Dubai, Google Business Profile management, AI search visibility |
| `/solutions/creative-media/` | creative media agency UAE, branding and design agency Ajman |
| `/solutions/branding/` | branding agency UAE, logo design company UAE, branding company Ajman, تصميم شعار |
| `/solutions/graphic-design/` | graphic design company UAE, company profile design UAE, menu design, brochure design Dubai |
| `/solutions/ai-video/` | AI video production Dubai, AI product photography UAE, AI video ads, Arabic voice-over and dubbing |
| `/solutions/photography/` | product photography Dubai, food photography UAE, corporate headshots Ajman |
| `/solutions/video-production/` | video production company Dubai, Reels production UAE, corporate video Sharjah |
| `/solutions/restaurant-ordering/` | online ordering system for restaurants UAE, QR menu UAE, restaurant app Dubai |
| `/solutions/mobile-apps/` | mobile app development UAE, app development company Dubai, Arabic app development |
| `/solutions/it-support/` | IT support Dubai small business, Microsoft 365 setup UAE, IT company Sharjah |
| `/solutions/` | IT solutions UAE, IT and digital marketing company GCC |
| Blog articles | the longer questions: costs, checklists, how-to, country guides |

Arabic pages target the same intents in Arabic (for example
"تصميم مواقع للمطاعم في الإمارات", "أتمتة الأعمال بالذكاء الاصطناعي دبي").
