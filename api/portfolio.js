import { list } from '@vercel/blob';

const STATE_KEY = 'portfolio/state.json';

function getRoleRank(role) {
  const key = String(role || '').trim().toLowerCase();
  if (key === 'ccc') return 0;
  if (key === 'ccm') return 1;
  if (key === 'marketer') return 2;
  if (key === 'marketing director') return 3;
  return 4;
}

function sortGamesByRole(games) {
  return [...games].sort((a, b) => {
    const rDiff = getRoleRank(a?.role) - getRoleRank(b?.role);
    if (rDiff !== 0) return rDiff;
    const sA = a?.status === 'Retired' ? 1 : 0;
    const sB = b?.status === 'Retired' ? 1 : 0;
    if (sA !== sB) return sA - sB;
    const wDiff = (Number(b?.sortWeight) || 0) - (Number(a?.sortWeight) || 0);
    if (wDiff !== 0) return wDiff;
    const cDiff = (Number(b?.ccCount) || 0) - (Number(a?.ccCount) || 0);
    if (cDiff !== 0) return cDiff;
    return String(a?.title || '').localeCompare(String(b?.title || ''));
  });
}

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
      games: Array.isArray(data.games) ? sortGamesByRole(data.games) : null,
      stats: Array.isArray(data.stats) ? data.stats : null,
      ledger: Array.isArray(data.ledger) ? data.ledger : null,
    });
  } catch (err) {
    return res.status(200).json({ custom: false, storageConfigured: true, error: err.message });
  }
}
