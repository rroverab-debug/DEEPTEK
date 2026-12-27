/**
 * POST /api/contact on Cloudflare Pages (Pages Function).
 *
 * The logic lives in lib/contact-handler.ts, shared with the Vercel function
 * in api/contact.ts.
 *
 * Cloudflare Pages > Settings > Variables and Secrets:
 *   TURNSTILE_SECRET_KEY       Secret     Turnstile secret key
 *   EMAIL_API_KEY              Secret     Resend API key (sending access, deeptek.ae only)
 *   PUBLIC_TURNSTILE_SITE_KEY  Plaintext  Turnstile site key (read at build time)
 *   LEAD_DESK_URL              Secret     optional, saves enquiries in the Lead Desk
 *   CONTACT_TO_EMAIL           optional   defaults to info@deeptek.ae
 *   CONTACT_FROM_EMAIL         optional   defaults to "DeepTek Website <website@deeptek.ae>"
 *   ENVIRONMENT                optional   defaults to "production" on deeptek.ae and
 *                                         *.pages.dev, "development" elsewhere (local)
 * Locally (npm run preview) the values come from .dev.vars.
 */
import { handleContact, type ContactEnv } from '../../lib/contact-handler.js';

const DEFAULT_TO = 'info@deeptek.ae';
const DEFAULT_FROM = 'DeepTek Website <website@deeptek.ae>';

// The site's own addresses. The request's own origin is always allowed too.
const SITE_ORIGINS = ['https://www.deeptek.ae', 'https://deeptek.ae'];

function isLiveHost(host: string): boolean {
  return host === 'deeptek.ae' || host.endsWith('.deeptek.ae') || host.endsWith('.pages.dev');
}

export const onRequest: PagesFunction<ContactEnv> = ({ request, env }) => {
  const host = new URL(request.url).hostname;
  const settings: ContactEnv = {
    TURNSTILE_SECRET_KEY: env.TURNSTILE_SECRET_KEY,
    EMAIL_API_KEY: env.EMAIL_API_KEY,
    CONTACT_TO_EMAIL: env.CONTACT_TO_EMAIL || DEFAULT_TO,
    CONTACT_FROM_EMAIL: env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
    LEAD_DESK_URL: env.LEAD_DESK_URL,
    ALLOWED_ORIGINS: env.ALLOWED_ORIGINS,
    ENVIRONMENT: env.ENVIRONMENT || (isLiveHost(host) ? 'production' : 'development'),
  };
  return handleContact(request, settings, {
    clientIp: request.headers.get('CF-Connecting-IP'),
    extraOrigins: SITE_ORIGINS,
  });
};
