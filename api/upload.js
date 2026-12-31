import { put } from '@vercel/blob';
import { verifyRequestAuth, readJsonBody, sanitizeSlug } from './_auth.js';

const ALLOWED_TYPES = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
};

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
    const body = await readJsonBody(req, 4.5 * 1024 * 1024);
    const contentType = String(body.contentType || '').toLowerCase();
    const ext = ALLOWED_TYPES[contentType];
    if (!ext) {
      return res.status(400).json({ error: 'Only JPG, PNG, WebP, or GIF images are allowed.' });
    }

    let b64 = String(body.base64 || '');
    const commaIdx = b64.indexOf(',');
    if (commaIdx !== -1 && b64.startsWith('data:')) {
      b64 = b64.slice(commaIdx + 1);
    }
    if (!b64) {
      return res.status(400).json({ error: 'Missing image data.' });
    }

    const buffer = Buffer.from(b64, 'base64');
    if (buffer.length === 0 || buffer.length > 3.5 * 1024 * 1024) {
      return res.status(400).json({ error: 'Image must be between 1 byte and 3.5 MB.' });
    }

    const baseName = sanitizeSlug(body.filename || 'game');
    const pathname = `games/${baseName}-${Date.now()}.${ext}`;
    const blob = await put(pathname, buffer, {
      access: 'public',
      contentType: contentType === 'image/jpg' ? 'image/jpeg' : contentType,
      addRandomSuffix: true,
    });

    return res.status(200).json({ ok: true, url: blob.url, pathname: blob.pathname });
  } catch (err) {
    const status = err.statusCode || 500;
    return res.status(status).json({ error: err.message || 'Upload failed' });
  }
}
