/**
 * Contact form endpoint: POST /api/contact
 * Everything else on the site is a static file and never reaches this code
 * (see "run_worker_first" in wrangler.jsonc).
 */
const TO = 'quotestudioksa@gmail.com';
const FROM = { email: 'info@quotestudiolab.com', name: 'Quote Studio Lab' };
const MAX_BYTES = 20_000;
const LIMITS = { name: 100, contact: 150, message: 4000 };

const EMAIL = /^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[^\s@<>(),;:"\\[\]]{2,}$/;
/** Arabic and Persian digits → 0-9, so ٠٥٥… is accepted as a phone number. */
const latinDigits = (v) => v.replace(/[٠-٩۰-۹]/g, (d) => String(d.charCodeAt(0) & 0xf));
const isPhone = (v) => /^\+?[\d\s().-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, ''));
/** One-line fields: control characters (including line breaks) become spaces. */
const line = (v) => v.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, ' ').trim();

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.replace(/\/$/, '') !== '/api/contact') return new Response('Not found', { status: 404 });
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });

    // Only our own pages may post here.
    const origin = request.headers.get('Origin');
    if (origin && origin !== url.origin) return reply(403, { ok: false, error: 'origin' });

    const body = await readLimited(request);
    if (body === null) return reply(413, { ok: false, error: 'too_large' });
    let form;
    try {
      form = await new Response(body, { headers: { 'Content-Type': request.headers.get('Content-Type') || '' } }).formData();
    } catch {
      return reply(400, { ok: false, error: 'invalid' });
    }
    const get = (k) => (typeof form.get(k) === 'string' ? form.get(k) : '');
    const lang = get('lang') === 'ar' ? 'ar' : 'en';
    // With JavaScript the page reads JSON; without it, the visitor goes back to the page.
    const wantsJson = (request.headers.get('Accept') || '').includes('application/json');
    const done = (status, data) =>
      wantsJson
        ? reply(status, data)
        : new Response(null, { status: 303, headers: { Location: `/${lang}/contact/#${data.ok ? 'sent' : 'failed'}` } });

    // Honeypot: people never see this field, so anything in it is a bot. Pretend it worked.
    if (get('website')) return done(200, { ok: true });

    const name = line(get('name'));
    const contact = latinDigits(line(get('contact')));
    const message = get('message').replace(/\r\n?/g, '\n').trim();
    const isEmail = EMAIL.test(contact);

    const fields = [];
    if (!name || name.length > LIMITS.name) fields.push('name');
    if (contact.length > LIMITS.contact || !(isEmail || isPhone(contact))) fields.push('contact');
    if (!message || message.length > LIMITS.message) fields.push('message');
    if (fields.length) return done(422, { ok: false, error: 'invalid', fields });

    try {
      await env.CONTACT_EMAIL.send({
        to: TO,
        from: FROM,
        ...(isEmail && { replyTo: contact }),
        subject: `Website message: ${name}`,
        text: `Name: ${name}\n${isEmail ? 'Email' : 'Phone'}: ${contact}\nPage: ${lang === 'ar' ? 'Arabic' : 'English'}\n\n${message}\n`,
      });
    } catch (err) {
      console.error('contact: send failed', err?.code, err?.message);
      return done(502, { ok: false, error: 'send' });
    }
    return done(200, { ok: true });
  },
};

const reply = (status, data) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

/** Reads the body, stopping as soon as it passes MAX_BYTES. */
async function readLimited(request) {
  if (!request.body) return new Uint8Array();
  const chunks = [];
  let size = 0;
  for await (const chunk of request.body) {
    size += chunk.byteLength;
    if (size > MAX_BYTES) return null;
    chunks.push(chunk);
  }
  return new Blob(chunks);
}
