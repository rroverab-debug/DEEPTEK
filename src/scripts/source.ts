// Enquiry source: remembers how a visitor first arrived (landing page, the
// site that sent them and any utm_ tags) for this browser tab only, so the
// contact form can say which page or campaign an enquiry came from.
// sessionStorage only: no cookies, nothing sent anywhere until the visitor
// submits the contact form themselves.
const KEY = 'dt-source';

try {
  if (!sessionStorage.getItem(KEY)) {
    const url = new URL(window.location.href);
    const utm = ['utm_source', 'utm_medium', 'utm_campaign']
      .map((k) => url.searchParams.get(k)?.trim().slice(0, 60))
      .filter(Boolean)
      .join(' / ');
    let referrer = '';
    if (document.referrer) {
      const ref = new URL(document.referrer);
      if (ref.origin !== url.origin) referrer = ref.hostname;
    }
    sessionStorage.setItem(KEY, JSON.stringify({ landing: url.pathname.slice(0, 120), referrer, utm }));
  }
} catch {
  // Storage blocked (private mode, strict settings): tracking is optional.
}
