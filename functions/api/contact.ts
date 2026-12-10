/**
 * POST /api/contact on Cloudflare Pages (Pages Function).
 *
 * The logic lives in lib/contact-handler.ts, shared with the Vercel function
 * in api/contact.ts. Settings: see that file, set in Cloudflare Pages >
 * Settings > Variables (or .dev.vars locally).
 */
import { handleContact, type ContactEnv } from '../../lib/contact-handler.js';

export const onRequest: PagesFunction<ContactEnv> = ({ request, env }) =>
  handleContact(request, env, { clientIp: request.headers.get('CF-Connecting-IP') });
