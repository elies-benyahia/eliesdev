// Formulaire de contact : envoie le message sur contact@eliesdev.fr (SMTP OVH).
// Variables à définir dans Vercel : SMTP_PASS (obligatoire), SMTP_USER, SMTP_HOST, TURNSTILE_SECRET (facultatives).
const nodemailer = require('nodemailer');

const hits = new Map(); // limite simple : 5 envois / 10 min / adresse IP (par instance)
const ALLOWED = new Set(['https://eliesdev.fr', 'https://www.eliesdev.fr']);
const clean =(v, n) => String(v || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, n);

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }); }

  // n'accepte que les envois venant du site lui-même, en JSON
  const origin = String(req.headers.origin || '');
  if (origin && !ALLOWED.has(origin)) return res.status(403).json({ ok: false, error: 'origin' });
  if (!String(req.headers['content-type'] || '').toLowerCase().startsWith('application/json')) {
    return res.status(415).json({ ok: false, error: 'json_only' });
  }

  const b = (req.body && typeof req.body === 'object') ? req.body : {};

  // champ piège invisible : les robots le remplissent, pas les humains
  if (b.website) return res.status(200).json({ ok: true });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'local';

  // anti-robot Cloudflare Turnstile : vérifié seulement si TURNSTILE_SECRET est défini dans Vercel
  if (process.env.TURNSTILE_SECRET) {
    const token = String(b.ts || '').slice(0, 2048);
    if (!token) return res.status(403).json({ ok: false, error: 'captcha' });
    try {
      const v = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET, response: token, remoteip: ip })
      }).then(r => r.json());
      if (!v.success || (v.hostname && !/(^|\.)eliesdev\.fr$/.test(v.hostname))) {
        return res.status(403).json({ ok: false, error: 'captcha' });
      }
    } catch (e) {
      console.error('contact: vérification Turnstile impossible');
      return res.status(502).json({ ok: false, error: 'captcha_check' });
    }
  }
  const now = Date.now();
  if (hits.size > 500) for (const [k, v] of hits) if (!v.some(t => now - t < 600000)) hits.delete(k);
  const list = (hits.get(ip) || []).filter(t => now - t < 600000);
  if (list.length >= 5) return res.status(429).json({ ok: false, error: 'too_many' });
  list.push(now); hits.set(ip, list);

  const nom = clean(b.nom, 80), tel = clean(b.tel, 30), mail = clean(b.mail, 120);
  const com = clean(b.com, 120), type = clean(b.type, 80);
  const msg = String(b.msg || '').trim().slice(0, 3000);
  if (!nom || (!tel && !mail)) return res.status(400).json({ ok: false, error: 'missing' });
  if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return res.status(400).json({ ok: false, error: 'email' });

  const user = process.env.SMTP_USER || 'contact@eliesdev.fr';
  if (!process.env.SMTP_PASS) return res.status(503).json({ ok: false, error: 'not_configured' });

  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'ssl0.ovh.net', port: 465, secure: true,
    auth: { user, pass: process.env.SMTP_PASS }
  });

  const head = [
    `Nom : ${nom}`,
    com ? `Commerce : ${com}` : '',
    type ? `Besoin : ${type}` : '',
    tel ? `Téléphone : ${tel}` : '',
    mail ? `E-mail : ${mail}` : ''
  ].filter(Boolean);
  const text = head.join('\n') + '\n\n' + (msg || '(pas de message)') + '\n\n— Envoyé depuis le formulaire de eliesdev.fr';

  try {
    await transport.sendMail({
      from: `"Site Elies.dev" <${user}>`,
      to: user,
      replyTo: mail ? `"${nom.replace(/"/g, '')}" <${mail}>` : undefined,
      subject: `Nouveau contact : ${nom}${com ? ' (' + com + ')' : ''}`,
      text
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('contact: envoi impossible', e && e.code);
    return res.status(502).json({ ok: false, error: 'send_failed' });
  }
};
