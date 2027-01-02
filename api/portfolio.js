import { list } from '@vercel/blob';

const STATE_KEY = 'portfolio/state.json';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(200).json({ custom: false, storageConfigured: false });
  }

  try {
    const { blobs } = await list({ prefix: STATE_KEY, limit: 5 });
    const match = blobs.find((b) => b.pathname === STATE_KEY) || blobs[0];
    if (!match) {
      return res.status(200).json({ custom: false, storageConfigured: true });
    }

    const r = await fetch(`${match.url}?t=${Date.now()}`, { cache: 'no-store' });
    if (!r.ok) {
      return res.status(200).json({ custom: false, storageConfigured: true });
    }
    const data = await r.json();
    return res.status(200).json({
      custom: true,
      storageConfigured: true,
      updatedAt: data.updatedAt || match.uploadedAt,
      games: Array.isArray(data.games) ? data.games : null,
      stats: Array.isArray(data.stats) ? data.stats : null,
      ledger: Array.isArray(data.ledger) ? data.ledger : null,
    });
  } catch (err) {
    return res.status(200).json({ custom: false, storageConfigured: true, error: err.message });
  }
}
