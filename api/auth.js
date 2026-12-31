import { safeEqualString, signToken, readJsonBody } from './_auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const configured = process.env.ADMIN_PASSWORD || '';
  if (!configured) {
    return res.status(500).json({ error: 'ADMIN_PASSWORD env var is not configured on Vercel.' });
  }

  try {
    const body = await readJsonBody(req, 64 * 1024);
    const password = String(body.password || '');
    if (!safeEqualString(password, configured)) {
      return res.status(401).json({ error: 'Incorrect passcode' });
    }
    const { token, expiresAt } = signToken();
    return res.status(200).json({ ok: true, token, expiresAt });
  } catch (err) {
    const status = err.statusCode || 400;
    return res.status(status).json({ error: err.message || 'Invalid request' });
  }
}
