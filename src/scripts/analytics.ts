// Google Analytics 4, loaded only after the visitor accepts the cookie notice.
//
// - No choice yet: the notice shows; nothing is loaded and no cookie is set.
// - Accept: gtag.js loads from Google and page views plus the lead events
//   below are sent. Ads features and Google signals stay off.
// - Decline: nothing loads. "Cookie settings" in the footer reopens the
//   notice; declining after accepting turns GA off and clears its cookies.
//
// The choice is kept in localStorage ('dt-consent'), not in a cookie.
//
// Lead events (mark them as key events in GA4):
//   whatsapp_click  a link to our WhatsApp number
//   phone_click     a tel: link
//   email_click     a mailto: link to our address
//   generate_lead   contact form sent (fired on the thank-you page)
// Each carries link_location (header, footer, float, menu, contact, page)
// and page_lang (en/ar). generate_lead also carries lead_service when the
// visitor came from a service page.

const KEY = 'dt-consent';
const LEAD_KEY = 'dt-lead';

type Gtag = (...args: unknown[]) => void;
const w = window as unknown as { dataLayer?: unknown[]; gtag?: Gtag } & Record<string, unknown>;

const banner = document.querySelector<HTMLElement>('[data-consent]');
const id = banner?.dataset.ga ?? '';

const getChoice = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};
const setChoice = (v: 'granted' | 'denied') => {
  try {
    localStorage.setItem(KEY, v);
  } catch {
    /* storage blocked: the choice lasts for this page only */
  }
};

let loaded = false;
const load = () => {
  if (loaded || !id) return;
  loaded = true;
  w[`ga-disable-${id}`] = false;
  w.dataLayer = w.dataLayer || [];
  // gtag must push the arguments object itself, as Google's snippet does.
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  w.gtag('set', 'ads_data_redaction', true);
  w.gtag('js', new Date());
  w.gtag('config', id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.append(s);
  sendPendingLead();
};

const clearGaCookies = () => {
  const host = location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim();
    if (!/^_ga/.test(name)) return;
    domains.forEach((d) => {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`;
    });
  });
};

const lang = document.documentElement.lang === 'ar' ? 'ar' : 'en';

const track = (name: string, params: Record<string, string> = {}) => {
  if (!loaded || !w.gtag) return;
  w.gtag('event', name, { page_lang: lang, ...params });
};

// Contact form success: the form stores a flag before moving to the
// thank-you page, and the event is sent here (once) so it is never lost to
// the page change.
function sendPendingLead() {
  if (!loaded || !/\/contact\/thanks\/?$/.test(location.pathname)) return;
  let raw: string | null = null;
  try {
    raw = sessionStorage.getItem(LEAD_KEY);
    sessionStorage.removeItem(LEAD_KEY);
  } catch {
    return;
  }
  if (!raw) return;
  let service = '';
  try {
    service = String((JSON.parse(raw) as { service?: string }).service ?? '').slice(0, 60);
  } catch {
    /* ignore */
  }
  track('generate_lead', { form_name: 'contact', ...(service ? { lead_service: service } : {}) });
}

const where = (a: Element) => {
  if (a.closest('[data-wa]')) return 'float';
  if (a.closest('[data-contact-form], [data-fallback]')) return 'contact_form';
  if (a.closest('.site-footer, footer')) return 'footer';
  if (a.closest('header')) return a.closest('[data-menu]') ? 'menu' : 'header';
  if (/\/contact\/?$/.test(location.pathname)) return 'contact';
  return 'page';
};

if (banner && id) {
  const waNumber = banner.dataset.waNumber ?? '';
  const email = (banner.dataset.leadEmail ?? '').toLowerCase();

  // One listener for every link on the page, including the floating button.
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element | null)?.closest?.('a[href]');
      if (!a) return;
      const href = a.getAttribute('href') ?? '';
      let name = '';
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href) && waNumber && href.includes(waNumber)) name = 'whatsapp_click';
      else if (/^tel:/i.test(href)) name = 'phone_click';
      else if (/^mailto:/i.test(href) && email && href.toLowerCase().includes(email)) name = 'email_click';
      if (name) track(name, { link_location: where(a) });
    },
    { capture: true },
  );

  const show = (on: boolean) => {
    banner.hidden = !on;
  };

  banner.addEventListener('click', (e) => {
    const btn = (e.target as Element).closest<HTMLButtonElement>('[data-consent-choice]');
    if (!btn) return;
    const yes = btn.dataset.consentChoice === 'granted';
    setChoice(yes ? 'granted' : 'denied');
    show(false);
    if (yes) {
      load();
    } else {
      w[`ga-disable-${id}`] = true;
      clearGaCookies();
    }
  });

  document.querySelectorAll<HTMLElement>('[data-consent-open]').forEach((b) => {
    b.hidden = false;
    b.addEventListener('click', () => show(true));
  });

  const choice = getChoice();
  if (choice === 'granted') load();
  else if (choice !== 'denied') show(true);
}

export {};
