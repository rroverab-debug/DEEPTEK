// robots.txt, built from the SITE_URL setting so the sitemap link follows the
// final domain.
//
// Each search and AI crawler has its own section so one policy can change
// later without touching the others. Every section currently has the same
// rules: crawl the whole public site, skip /api/ (the contact form endpoint).
//
// - OAI-SearchBot: ChatGPT search results and citations.
// - GPTBot: OpenAI model training. Kept SEPARATE from OAI-SearchBot on
//   purpose. Currently allowed; do not change without the owner's approval.
// - Googlebot, Bingbot: classic search (Bing also feeds Copilot).
// - *: every other crawler.
//
// /connect is deliberately not blocked here: it carries a noindex header and
// meta tag, and crawlers must be able to read those.
import type { APIRoute } from 'astro';

const sections: { agent: string; note: string }[] = [
  { agent: 'OAI-SearchBot', note: 'ChatGPT search' },
  { agent: 'GPTBot', note: 'OpenAI training (owner policy: allowed)' },
  { agent: 'Googlebot', note: 'Google Search' },
  { agent: 'Bingbot', note: 'Bing and Copilot' },
  { agent: '*', note: 'All other crawlers' },
];

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('/sitemap-index.xml', site).href;
  const lines: string[] = [];
  for (const { agent, note } of sections) {
    lines.push(`# ${note}`, `User-agent: ${agent}`, 'Allow: /', 'Disallow: /api/', '');
  }
  lines.push(`Sitemap: ${sitemap}`, '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
