import { put } from '@vercel/blob';
import { verifyRequestAuth, readJsonBody, isSafeImageUrl } from './_auth.js';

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

function sanitizeGame(g, index) {
  const title = String(g?.title || '').trim().slice(0, 80);
  if (!title) return null;
  const image = String(g?.image || '').trim();
  if (!isSafeImageUrl(image)) {
    throw new Error(`Invalid image URL for "${title}"`);
  }
  const status = g?.status === 'Retired' ? 'Retired' : 'Active';
  const role = String(g?.role || 'CCM').trim().slice(0, 40) || 'CCM';
  const badgeStyleRaw = String(g?.badgeStyle || '').toLowerCase();
  const badgeStyle = ['active', 'retired', 'peak'].includes(badgeStyleRaw)
    ? badgeStyleRaw
    : status === 'Retired'
      ? 'retired'
      : 'active';

  const ccCount = Math.max(0, Math.min(100000, parseInt(g?.ccCount, 10) || 0));
  const sortWeight = Number.isFinite(Number(g?.sortWeight)) ? Number(g.sortWeight) : 50 - index;

  return {
    title,
    role,
    status,
    statusLabel: String(g?.statusLabel || (status === 'Retired' ? 'Retired' : 'Active')).trim().slice(0, 24),
    metricLabel: String(g?.metricLabel || 'Managing').trim().slice(0, 24),
    metricValue: String(g?.metricValue || '').trim().slice(0, 32),
    ccCount,
    sortWeight,
    image,
    imageFit: g?.imageFit === 'contain' ? 'contain' : 'cover',
    badgeStyle,
    note: String(g?.note || '').trim().slice(0, 400),
  };
}

function sanitizeStats(stats) {
  if (!Array.isArray(stats) || stats.length !== 4) return null;
  return stats.map((s, i) => ({
    value: String(s?.value || '').trim().slice(0, 24),
    label: String(s?.label || '').trim().slice(0, 36),
    highlight: Boolean(s?.highlight ?? i === 1),
  }));
}

const DEFAULT_LEDGER_KEYS = [
  { key: 'total', label: 'Total Creators Managed' },
  { key: 'active', label: 'Current Active Rosters' },
  { key: 'past', label: 'Past / Retired Titles' },
  { key: 'biggest', label: 'Biggest Single Roster' },
];

function sanitizeLedger(ledger) {
  if (!Array.isArray(ledger) || ledger.length !== 4) return null;
  return DEFAULT_LEDGER_KEYS.map((def, i) => {
    const item = ledger.find((l) => l?.key === def.key) || ledger[i] || {};
    return {
      key: def.key,
      label: String(item?.label || def.label).trim().slice(0, 36) || def.label,
      value: String(item?.value || '').trim().slice(0, 24),
    };
  });
}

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
    const body = await readJsonBody(req, 2 * 1024 * 1024);
    if (!Array.isArray(body.games) || body.games.length === 0) {
      return res.status(400).json({ error: 'Games list must be a non-empty array.' });
    }
    if (body.games.length > 200) {
      return res.status(400).json({ error: 'Maximum 200 games allowed.' });
    }

    const games = sortGamesByRole(body.games.map((g, i) => sanitizeGame(g, i)).filter(Boolean));
    if (games.length === 0) {
      return res.status(400).json({ error: 'At least one valid game with a title is required.' });
    }

    const stats = sanitizeStats(body.stats);
    const ledger = sanitizeLedger(body.ledger);
    const updatedAt = new Date().toISOString();
    const payload = {
      games,
      ...(stats ? { stats } : {}),
      ...(ledger ? { ledger } : {}),
      updatedAt,
    };

    const blob = await put(STATE_KEY, JSON.stringify(payload, null, 2), {
      access: 'public',
      contentType: 'application/json',
      addRandomSuffix: false,
      allowOverwrite: true,
    });

    return res.status(200).json({ ok: true, updatedAt, count: games.length, url: blob.url });
  } catch (err) {
    const status = err.statusCode || 400;
    return res.status(status).json({ error: err.message || 'Save failed' });
  }
}
