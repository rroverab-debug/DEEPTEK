// robots.txt, built from the SITE_URL setting so the sitemap link follows the
// final domain. All search engines and AI answer engines (Googlebot, Bingbot,
// OAI-SearchBot, GPTBot, PerplexityBot, ClaudeBot and others) may crawl the
// public site. /connect is deliberately not blocked here: it carries a
// noindex header and meta tag, and crawlers must be able to read those.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('/sitemap-index.xml', site).href;
  const body = ['User-agent: *', 'Allow: /', 'Disallow: /api/', '', `Sitemap: ${sitemap}`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
