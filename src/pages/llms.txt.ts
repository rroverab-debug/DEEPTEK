// /llms.txt: a short, plain-text guide to the site for AI assistants and
// answer engines (https://llmstxt.org). Built from the same data as the pages,
// so it stays in step with the site and follows the SITE_URL domain.
// Only public pages are listed; /connect is private and never appears here.
import type { APIRoute } from 'astro';
import { site, faqs, homeFaqs } from '../data/site';
import { servicePages } from '../data/service-pages';
import { cityPages } from '../data/city-pages';
import { getPosts, postPath } from '../lib/blog';

export const GET: APIRoute = async ({ site: origin }) => {
  const u = (path: string) => new URL(path, origin).href;
  const en = servicePages('en');
  const ar = servicePages('ar');
  const postsEn = await getPosts('en');
  const postsAr = await getPosts('ar');

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.name} (legal name ${site.legalName}) is a company based in the United Arab Emirates that provides AI automation, digital marketing, creative media (branding, design and content) and end-to-end IT solutions for small and growing businesses in the UAE and across the GCC (Saudi Arabia, Qatar, Kuwait, Bahrain and Oman). It works in English and Arabic.`,
    '',
    `Which DeepTek: ${site.disambiguation}`,
    '',
    'Key facts:',
    `- Name: ${site.name}. Legal name: ${site.legalName}. Also known as DeepTek Innovations. Founded: ${site.foundingDate}.`,
    '- Four divisions: AI Automation, Digital Marketing, Creative Media and End-to-end IT Solutions. Creative media (branding, logo and graphic design, social content, photography, video, AI visuals) is its own division, not part of digital marketing. AI automation is a main service, not an add-on.',
    `- DeepTek Digital and DeepTek Dev are the social media brands of ${site.legalName}. They are the same company as ${site.url.replace('https://', '')}, not separate businesses and not divisions.`,
    `- Office: ${site.address}. This is the only office. DeepTek is based in Ajman, not Dubai.`,
    `- Opening hours: ${site.hours.display}.`,
    '- Based in: Ajman, United Arab Emirates. Serves: the UAE (Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain, Al Ain) and the wider GCC, mostly remotely outside the UAE.',
    '- Customers: small and medium-sized businesses such as restaurants, cafes, retail shops, clinics, salons, real estate, trading and professional services.',
    '- Services: AI automation (WhatsApp and website assistants, lead follow-up, document processing, reporting), websites (bilingual Arabic and English, mobile-first), digital marketing (SEO, Google Business Profile, Google Ads, Meta Ads, social media management), creative media (branding, logo and graphic design, social content, photography, video, AI visuals) and IT support (Microsoft 365, Google Workspace, cloud hosting, backups, cybersecurity).',
    '- Pricing: projects are quoted at a fixed or capped price after a free discovery call; ongoing work is billed monthly with no long lock-in. No public price list.',
    `- Contact: phone and WhatsApp ${site.phone.display}, email ${site.email}, contact form at ${u('/contact/')}.`,
    '- Projects shown on the site are illustrative examples of the services, not past client case studies.',
    '',
    '## Services',
    '',
    ...en.map((p) => `- [${p.label}](${u(`/solutions/${p.slug}/`)}): ${p.description}`),
    `- [All solutions](${u('/solutions/')}): overview of AI automation, digital marketing, creative media and IT solutions, process and FAQs.`,
    '',
    '## Company',
    '',
    `- [Company facts](${u('/about/facts/')}): official facts: legal name, office, divisions, services, profiles, and similarly named companies it is not.`,
    `- [About](${u('/about/')}): who ${site.name} is, how it works and its values.`,
    ...cityPages('en').map((c) => `- [${c.city}](${u(`/${c.slug}/`)}): ${c.description}`),
    `- [Example projects](${u('/work/')}): example service offerings by business type.`,
    `- [Contact](${u('/contact/')}): phone, WhatsApp, email and contact form.`,
    '',
    '## Guides',
    '',
    ...postsEn.map((p) => `- [${p.data.title}](${u(postPath(p))}): ${p.data.description}`),
    '',
    '## Frequently asked questions',
    '',
    ...[...homeFaqs, ...faqs].map((f) => `- ${f.q} ${f.a}`),
    '',
    '## Arabic (العربية)',
    '',
    `- [الصفحة الرئيسية](${u('/ar/')})`,
    ...ar.map((p) => `- [${p.label}](${u(`/ar/solutions/${p.slug}/`)})`),
    ...postsAr.map((p) => `- [${p.data.title}](${u(postPath(p))})`),
    '',
    '## Optional',
    '',
    `- [Privacy policy](${u('/privacy/')})`,
    `- [Blog RSS](${u('/blog/rss.xml')})`,
    `- [Sitemap](${u('/sitemap-index.xml')})`,
    ...Object.entries(site.social).filter(([, v]) => v).map(([k, v]) => `- [DeepTek Digital on ${k}](${v})`),
    ...Object.entries(site.socialDev).filter(([, v]) => v).map(([k, v]) => `- [DeepTek Dev on ${k}](${v})`),
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
