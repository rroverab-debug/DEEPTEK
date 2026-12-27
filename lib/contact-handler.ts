/**
 * Contact form handler shared by every host.
 *
 * Receives the contact form, verifies the Turnstile spam check, validates
 * input, sends the enquiry by email and, when LEAD_DESK_URL is set, saves it
 * in the Lead Desk (a Google Sheet). Uses only Web-standard APIs (Request,
 * Response, fetch, FormData), so it runs on Vercel Functions (api/contact.ts)
 * and on Cloudflare Pages Functions (functions/api/contact.ts).
 *
 * Settings (environment variables, passed in by the host wrapper):
 *   TURNSTILE_SECRET_KEY  required  Turnstile secret key (keep it secret)
 *   EMAIL_API_KEY         required  Resend API key (keep it secret)
 *   CONTACT_TO_EMAIL      required  Inbox that receives enquiries
 *   CONTACT_FROM_EMAIL    required  Verified sender, e.g. "DeepTek Website <website@deeptek.ae>"
 *   LEAD_DESK_URL         optional  Lead Desk web app URL (keep it secret). Empty = email only
 *   ALLOWED_ORIGINS       optional  Comma-separated extra origins allowed to post
 *   ENVIRONMENT           optional  "production" disables the dev fallbacks
 */

export interface ContactEnv {
  TURNSTILE_SECRET_KEY?: string;
  EMAIL_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  LEAD_DESK_URL?: string;
  ALLOWED_ORIGINS?: string;
  ENVIRONMENT?: string;
}

export interface ContactOptions {
  /** Visitor IP as reported by the host, passed to Turnstile. */
  clientIp?: string | null;
  /** Origins allowed to post besides the request's own origin. */
  extraOrigins?: string[];
}

/** Entry point: POST sends the enquiry, OPTIONS answers, anything else is 405. */
export async function handleContact(request: Request, env: ContactEnv, opts: ContactOptions = {}): Promise<Response> {
  if (request.method === 'POST') return handlePost(request, env, opts);
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { Allow: 'POST' } });
  return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
}

type Fields = {
  name: string;
  email: string;
  company: string;
  phone: string;
  budget: string;
  interest: string[];
  message: string;
  source: { service: string; landing: string; referrer: string; utm: string };
};

const TURNSTILE_TEST_SECRET = '1x0000000000000000000000000000000AA';
const MAX_BODY_BYTES = 32 * 1024;
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9.-]{1,253}\.[A-Za-z]{2,24}$/;
// Must match the English pillar titles in src/data/site.ts. 'IT Solutions' stays
// accepted for pages cached before the rename.
const ALLOWED_INTERESTS = new Set([
  'AI Automation',
  'Digital Marketing',
  'Creative Media',
  'End-to-end IT Solutions',
  'IT Solutions',
  'Not sure',
]);

type Lang = 'en' | 'ar';

/** Visitor-facing error messages; FormError carries the key. */
const MESSAGES = {
  en: {
    server: 'Something went wrong on our side. Please email us directly.',
    origin: 'This form can only be submitted from our website.',
    unsupported: 'Unsupported request.',
    tooLong: 'Your message is too long.',
    unreadable: 'We could not read the form. Please try again.',
    spamMissing: 'Please complete the spam check and try again.',
    unavailable: 'The form is not available right now. Please email us directly.',
    spamUnreachable: 'We could not verify the spam check. Please try again shortly.',
    spamFailed: 'The spam check failed. Please refresh the page and try again.',
    name: 'Please enter your name.',
    email: 'Please enter a valid email address.',
    phone: 'Please check your phone number.',
    message: 'Please tell us a little more about your project (20 characters minimum).',
    consent: 'Please confirm you agree to the privacy notice.',
    sendFailed: 'We could not send your message right now. Please email us directly.',
  },
  ar: {
    server: 'حدث خطأ من جهتنا. يُرجى مراسلتنا عبر البريد الإلكتروني مباشرة.',
    origin: 'لا يمكن إرسال هذا النموذج إلا من موقعنا.',
    unsupported: 'طلب غير مدعوم.',
    tooLong: 'رسالتك طويلة جداً.',
    unreadable: 'تعذرت قراءة النموذج. يُرجى المحاولة مرة أخرى.',
    spamMissing: 'يُرجى إكمال التحقق من البريد المزعج والمحاولة مرة أخرى.',
    unavailable: 'النموذج غير متاح حالياً. يُرجى مراسلتنا عبر البريد الإلكتروني مباشرة.',
    spamUnreachable: 'تعذر التحقق من البريد المزعج. يُرجى المحاولة بعد قليل.',
    spamFailed: 'فشل التحقق من البريد المزعج. يُرجى تحديث الصفحة والمحاولة مرة أخرى.',
    name: 'يُرجى إدخال اسمك.',
    email: 'يُرجى إدخال بريد إلكتروني صحيح.',
    phone: 'يُرجى التحقق من رقم هاتفك.',
    message: 'يُرجى إخبارنا بالمزيد عن مشروعك (20 حرفاً على الأقل).',
    consent: 'يُرجى تأكيد موافقتك على إشعار الخصوصية.',
    sendFailed: 'تعذر إرسال رسالتك حالياً. يُرجى مراسلتنا عبر البريد الإلكتروني مباشرة.',
  },
} as const;
type MessageKey = keyof (typeof MESSAGES)['en'];

class FormError extends Error {
  constructor(
    message: MessageKey,
    public status = 400,
  ) {
    super(message);
  }
}

async function handlePost(request: Request, env: ContactEnv, opts: ContactOptions): Promise<Response> {
  const wantsJson = (request.headers.get('Accept') ?? '').includes('application/json');
  // The Arabic form posts to /api/contact?lang=ar so even early errors are in Arabic.
  const lang: Lang = new URL(request.url).searchParams.get('lang') === 'ar' ? 'ar' : 'en';

  try {
    checkOrigin(request, env, opts);
    checkContentType(request);

    const form = await readForm(request);

    // Honeypot filled in: treat as success so bots learn nothing.
    if (str(form.get('website'))) return success(request, wantsJson, lang);

    const token = str(form.get('cf-turnstile-response'));
    await verifyTurnstile(token, env, opts);

    const fields = validate(form);
    await deliver(fields, env, lang);

    return success(request, wantsJson, lang);
  } catch (err) {
    const status = err instanceof FormError ? err.status : 500;
    const key = (err instanceof FormError ? err.message : 'server') as MessageKey;
    const message = MESSAGES[lang][key];
    if (!(err instanceof FormError)) console.error('contact: unexpected error', err);
    return failure(message, status, wantsJson, lang);
  }
}

/* ---------------- checks ---------------- */

function checkOrigin(request: Request, env: ContactEnv, opts: ContactOptions) {
  const origin = request.headers.get('Origin');
  const self = new URL(request.url).origin;
  const extra = (env.ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean)
    .concat(opts.extraOrigins ?? []);
  // Browsers always send Origin on cross-site POSTs; reject anything foreign.
  if (origin && origin !== self && !extra.includes(origin)) {
    throw new FormError('origin', 403);
  }
}

function checkContentType(request: Request) {
  const type = request.headers.get('Content-Type') ?? '';
  if (!type.startsWith('multipart/form-data') && !type.startsWith('application/x-www-form-urlencoded')) {
    throw new FormError('unsupported', 415);
  }
  const length = Number(request.headers.get('Content-Length') ?? 0);
  if (length > MAX_BODY_BYTES) throw new FormError('tooLong', 413);
}

async function readForm(request: Request): Promise<FormData> {
  // Re-check size on the actual body in case Content-Length was missing.
  const buf = await request.arrayBuffer();
  if (buf.byteLength > MAX_BODY_BYTES) throw new FormError('tooLong', 413);
  const copy = new Request(request.url, { method: 'POST', headers: request.headers, body: buf });
  try {
    return await copy.formData();
  } catch {
    throw new FormError('unreadable');
  }
}

async function verifyTurnstile(token: string, env: ContactEnv, opts: ContactOptions) {
  if (!token || token.length > 2048) throw new FormError('spamMissing');
  if (!env.TURNSTILE_SECRET_KEY) {
    console.error('contact: TURNSTILE_SECRET_KEY is not set');
    throw new FormError('unavailable', 503);
  }

  if (env.TURNSTILE_SECRET_KEY === TURNSTILE_TEST_SECRET) {
    // The always-pass test secret would let every bot through on the live site.
    if (env.ENVIRONMENT === 'production') {
      console.error('contact: TURNSTILE_SECRET_KEY is the test key in production');
      throw new FormError('unavailable', 503);
    }
    // Local development: skip the network call so the form works offline.
    return;
  }

  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET_KEY);
  body.append('response', token);
  if (opts.clientIp) body.append('remoteip', opts.clientIp);
  body.append('idempotency_key', crypto.randomUUID());

  let res: Response;
  try {
    res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  } catch (err) {
    console.error('contact: turnstile unreachable', err);
    throw new FormError('spamUnreachable', 503);
  }
  const outcome = (await res.json().catch(() => ({ success: false }))) as {
    success: boolean;
    'error-codes'?: string[];
  };
  if (!outcome.success) {
    console.warn('contact: turnstile failed', outcome['error-codes']);
    throw new FormError('spamFailed', 403);
  }
}

/* ---------------- validation ---------------- */

/** Trim, drop control characters (keeps newlines where allowed) and cap length. */
function clean(value: string, max: number, multiline = false): string {
  const stripped = multiline
    ? value.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '')
    : value.replace(/[\u0000-\u001F\u007F]/g, ' ');
  return stripped.trim().slice(0, max);
}

function str(v: unknown): string {
  return typeof v === 'string' ? v : '';
}

function validate(form: FormData): Fields {
  const name = clean(str(form.get('name')), 100);
  const email = clean(str(form.get('email')), 200).toLowerCase();
  const company = clean(str(form.get('company')), 120);
  const phone = clean(str(form.get('phone')), 30);
  const budget = clean(str(form.get('budget')), 60);
  const message = clean(str(form.get('message')), 4000, true);
  const interest = form
    .getAll('interest')
    .map((v) => clean(str(v), 40))
    .filter((v) => ALLOWED_INTERESTS.has(v));

  // Enquiry source (hidden fields filled by the page script). Optional and
  // never shown to the visitor; anything unexpected is dropped, not rejected.
  const pick = (key: string, re: RegExp, max: number) => {
    const v = clean(str(form.get(key)), max);
    return re.test(v) ? v : '';
  };
  const source = {
    service: pick('service', /^[a-z0-9-]{1,40}$/, 40),
    landing: pick('landing', /^\/[A-Za-z0-9\-._~/%]{0,119}$/, 120),
    referrer: pick('referrer', /^[A-Za-z0-9.-]{1,100}$/, 100),
    utm: clean(str(form.get('utm')), 200),
  };

  if (name.length < 2) throw new FormError('name');
  if (!EMAIL_RE.test(email)) throw new FormError('email');
  if (phone && !/^[+()\d\s-]{6,30}$/.test(phone)) throw new FormError('phone');
  if (message.length < 20) throw new FormError('message');
  if (str(form.get('consent')) !== 'yes') throw new FormError('consent');

  return { name, email, company, phone, budget, interest, message, source };
}

/* ---------------- delivery ---------------- */

/** Email and Lead Desk run together. One success is enough: the enquiry is not lost. */
async function deliver(f: Fields, env: ContactEnv, lang: Lang) {
  if (!env.LEAD_DESK_URL) return sendEmail(f, env, lang);

  const [email, lead] = await Promise.allSettled([sendEmail(f, env, lang), saveLead(f, env.LEAD_DESK_URL)]);
  if (lead.status === 'rejected') console.error('contact: lead desk failed', lead.reason);
  if (email.status === 'rejected') {
    if (lead.status === 'rejected') throw email.reason;
    console.error('contact: email failed, enquiry saved in the lead desk', email.reason);
  }
}

/* ---------------- lead desk ---------------- */

const LEAD_DESK_TIMEOUT_MS = 15_000;

// Lead Desk categories by service page. Pages not listed count as Other.
const SERVICE_BY_PAGE: Record<string, string> = {
  websites: 'Website',
  'mobile-apps': 'Website',
  seo: 'SEO',
  'ai-automation': 'Automation',
  'ai-agents': 'Automation',
  'whatsapp-automation': 'Automation',
  'social-media': 'Content',
  'creative-media': 'Content',
  branding: 'Content',
  'graphic-design': 'Content',
  'video-production': 'Content',
  'ai-video': 'Content',
  photography: 'Content',
};

function leadService(f: Fields): string {
  if (f.source.service) return SERVICE_BY_PAGE[f.source.service] ?? 'Other';
  const known = f.interest.filter((i) => i !== 'Not sure');
  if (known.length !== 1) return known.length ? 'Other' : '';
  return { 'AI Automation': 'Automation', 'Creative Media': 'Content' }[known[0]] ?? 'Other';
}

function leadBrand(f: Fields): string {
  const digital = ['Digital Marketing', 'Creative Media'];
  const known = f.interest.filter((i) => i !== 'Not sure');
  const marketing = known.length > 0 && known.every((i) => digital.includes(i));
  return marketing || ['SEO', 'Content'].includes(leadService(f)) ? 'Deeptek Digital' : 'Deeptek Dev';
}

/** Saves the enquiry through the Lead Desk's Apps Script web app. */
async function saveLead(f: Fields, url: string) {
  const details = [
    f.interest.length ? `Interest: ${f.interest.join(', ')}` : '',
    f.budget ? `Budget: ${f.budget}` : '',
  ].filter(Boolean);
  const page = f.source.service ? `/solutions/${f.source.service}/` : '/contact/';
  const origin = [
    page,
    f.source.landing && `landed on ${f.source.landing}`,
    f.source.referrer && `from ${f.source.referrer}`,
    f.source.utm && `campaign ${f.source.utm}`,
  ];

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: f.name,
      email: f.email,
      company: f.company,
      // The Lead Desk needs at least 7 digits; the email still shows what was typed.
      phone: f.phone.replace(/\D/g, '').length >= 7 ? f.phone : '',
      service: leadService(f),
      brand: leadBrand(f),
      message: [f.message, details.join('\n')].filter(Boolean).join('\n\n'),
      page: origin.filter(Boolean).join(', '),
      consent: 'yes',
    }),
    signal: AbortSignal.timeout(LEAD_DESK_TIMEOUT_MS),
  });
  // Apps Script answers 200 with an HTML page when it is misconfigured, so check the body.
  const result = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!result?.ok) throw new Error(`status ${res.status}, ${result?.error ?? 'no valid answer'}`);
}

/* ---------------- email ---------------- */

/**
 * Sends the enquiry as a plain-text email through Resend (https://resend.com,
 * free tier). Swap the fetch call for Postmark, Brevo, SendGrid or ZeptoMail
 * if preferred. Plain text
 * avoids any HTML injection from user input.
 */
async function sendEmail(f: Fields, env: ContactEnv, lang: Lang) {
  const subject = `New enquiry from ${f.name}${f.company ? ` (${f.company})` : ''}`.slice(0, 150);
  const text = [
    `Name:      ${f.name}`,
    `Email:     ${f.email}`,
    `Company:   ${f.company || '-'}`,
    `Phone:     ${f.phone || '-'}`,
    `Interest:  ${f.interest.join(', ') || '-'}`,
    `Budget:    ${f.budget || '-'}`,
    `Language:  ${lang === 'ar' ? 'Arabic' : 'English'}`,
    '',
    'Where this enquiry came from:',
    `From page: ${f.source.service ? `/solutions/${f.source.service}/` : 'Contact page'}`,
    `Landed on: ${f.source.landing || '-'}`,
    `Referrer:  ${f.source.referrer || 'Direct or unknown'}`,
    `Campaign:  ${f.source.utm || '-'}`,
    '',
    'Message:',
    f.message,
    '',
    '-- Sent from the contact form on the DeepTek website',
  ].join('\n');

  if (!env.EMAIL_API_KEY || !env.CONTACT_TO_EMAIL || !env.CONTACT_FROM_EMAIL) {
    if (env.ENVIRONMENT === 'production') {
      console.error('contact: email settings are missing');
      throw new FormError('unavailable', 503);
    }
    // Local development without an email provider: log instead of sending.
    console.log(`contact (dev, not sent)\nSubject: ${subject}\n${text}`);
    return;
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.EMAIL_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL,
      to: [env.CONTACT_TO_EMAIL],
      reply_to: f.email,
      subject,
      text,
    }),
  });

  if (!res.ok) {
    console.error('contact: email provider error', res.status, await res.text().catch(() => ''));
    throw new FormError('sendFailed', 502);
  }
}

/* ---------------- responses ---------------- */

const baseHeaders = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

function success(request: Request, json: boolean, lang: Lang): Response {
  if (json) {
    return Response.json({ ok: true }, { headers: baseHeaders });
  }
  const thanks = lang === 'ar' ? '/ar/contact/thanks/' : '/contact/thanks/';
  return Response.redirect(new URL(thanks, request.url).toString(), 303);
}

function failure(message: string, status: number, json: boolean, lang: Lang): Response {
  if (json) {
    return Response.json({ ok: false, error: message }, { status, headers: baseHeaders });
  }
  // No-JS fallback: a minimal page with the error and a way back.
  const safe = message.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const t =
    lang === 'ar'
      ? { dir: 'rtl', title: 'لم تُرسل الرسالة', heading: 'لم تُرسل رسالتك', back: 'العودة إلى نموذج التواصل', href: '/ar/contact/' }
      : { dir: 'ltr', title: 'Message not sent', heading: 'Your message was not sent', back: 'Back to the contact form', href: '/contact/' };
  const html = `<!doctype html><html lang="${lang}" dir="${t.dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${t.title} | DeepTek</title></head><body style="font-family:system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1rem;line-height:1.6"><h1>${t.heading}</h1><p>${safe}</p><p><a href="${t.href}">${t.back}</a></p></body></html>`;
  return new Response(html, {
    status,
    headers: { ...baseHeaders, 'Content-Type': 'text/html; charset=utf-8' },
  });
}
