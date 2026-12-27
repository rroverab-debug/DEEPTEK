/**
 * POST /api/contact on Vercel (Vercel Function, Node.js runtime).
 *
 * The logic lives in lib/contact-handler.ts, shared with the Cloudflare Pages
 * Function in functions/api/contact.ts.
 *
 * Vercel > Project > Settings > Environment Variables:
 *   TURNSTILE_SECRET_KEY       Sensitive  Turnstile secret key
 *   EMAIL_API_KEY              Sensitive  Resend API key (sending access, deeptek.ae only)
 *   PUBLIC_TURNSTILE_SITE_KEY  Plain      Turnstile site key (read at build time)
 *   LEAD_DESK_URL              Sensitive  optional, saves enquiries in the Lead Desk
 *   CONTACT_TO_EMAIL           optional   defaults to info@deeptek.ae
 *   CONTACT_FROM_EMAIL         optional   defaults to "DeepTek Website <website@deeptek.ae>"
 * Production deployments count as production automatically (VERCEL_ENV).
 */
import { handleContact, type ContactEnv } from '../lib/contact-handler.js';

const DEFAULT_TO = 'info@deeptek.ae';
const DEFAULT_FROM = 'DeepTek Website <website@deeptek.ae>';

// The site's own addresses. The request's own origin is always allowed too.
const SITE_ORIGINS = ['https://www.deeptek.ae', 'https://deeptek.ae', 'https://deeptek.vercel.app'];

function settings(): ContactEnv {
  const e = process.env;
  return {
    TURNSTILE_SECRET_KEY: e.TURNSTILE_SECRET_KEY,
    EMAIL_API_KEY: e.EMAIL_API_KEY,
    CONTACT_TO_EMAIL: e.CONTACT_TO_EMAIL || DEFAULT_TO,
    CONTACT_FROM_EMAIL: e.CONTACT_FROM_EMAIL || DEFAULT_FROM,
    LEAD_DESK_URL: e.LEAD_DESK_URL,
    ALLOWED_ORIGINS: e.ALLOWED_ORIGINS,
    ENVIRONMENT: e.ENVIRONMENT || (e.VERCEL_ENV === 'production' ? 'production' : 'development'),
  };
}

function handle(request: Request): Promise<Response> {
  // Vercel sets these; the first x-forwarded-for entry is the visitor.
  const clientIp =
    request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null;
  const host = request.headers.get('x-forwarded-host');
  const extraOrigins = host ? [...SITE_ORIGINS, `https://${host}`] : SITE_ORIGINS;
  return handleContact(request, settings(), { clientIp, extraOrigins });
}

export function POST(request: Request) {
  return handle(request);
}

export function OPTIONS(request: Request) {
  return handle(request);
}

export function GET(request: Request) {
  return handle(request);
}
