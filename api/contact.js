/**
 * Serverless function that backs the contact form on every page.
 *
 * Required environment variables (set them in Vercel → Project → Settings →
 * Environment Variables):
 *   RESEND_API_KEY   — API key from https://resend.com (free tier).
 *   CONTACT_TO       — Recipient inbox (defaults to info@amergysolar.com).
 *   CONTACT_FROM     — From header (Resend's onboarding@resend.dev works in dev).
 *
 * If RESEND_API_KEY is not configured the function still returns 200 so the
 * form behaves correctly in local development, and logs the submission to
 * the server console. Wire up Resend (or swap for SendGrid/Postmark/SES)
 * before going live.
 */

function escapeHtml(s = '') {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isEmail(v = '') {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, tel, zip, message } = req.body ?? {};
  if (!name || !String(name).trim()) {
    return res.status(400).json({ error: 'Name is required' });
  }
  if (!email || !isEmail(email)) {
    return res.status(400).json({ error: 'A valid email is required' });
  }

  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const CONTACT_TO     = process.env.CONTACT_TO || 'info@amergysolar.com';
  const CONTACT_FROM   = process.env.CONTACT_FROM || 'Amergy Solar <onboarding@resend.dev>';

  const html = `
    <h2>New contact-form submission</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(tel || '—')}</p>
    <p><strong>ZIP:</strong> ${escapeHtml(zip || '—')}</p>
    <p><strong>Message:</strong></p>
    <pre style="font-family:inherit;white-space:pre-wrap">${escapeHtml(message || '')}</pre>
  `;

  if (!RESEND_API_KEY) {
    console.log('[contact] Resend not configured. Submission:', {
      name, email, tel, zip, message,
    });
    return res.status(200).json({ ok: true, delivered: false });
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: email,
        subject: `New Amergy Solar contact from ${name}`,
        html,
      }),
    });

    if (!r.ok) {
      const text = await r.text();
      console.error('[contact] Resend error', r.status, text);
      return res.status(502).json({ error: 'Could not send email at this time.' });
    }

    return res.status(200).json({ ok: true, delivered: true });
  } catch (err) {
    console.error('[contact] Unexpected error', err);
    return res.status(500).json({ error: 'Server error' });
  }
}
