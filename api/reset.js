import { list, del } from '@vercel/blob';
import { verifyRequestAuth } from './_auth.js';

const STATE_KEY = 'portfolio/state.json';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const auth = verifyRequestAuth(req);
  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.error });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(500).json({ error: 'Vercel Blob is not connected.' });
  }

  try {
    const { blobs } = await list({ prefix: STATE_KEY, limit: 10 });
    if (blobs.length > 0) {
      await del(blobs.map((b) => b.url));
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Reset failed' });
  }
}
