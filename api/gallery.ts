import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getGalleryStore, saveGalleryStore } from '../src/server/githubStore.ts';
import type { GalleryStore } from '../src/server/galleryStore.ts';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'GET') {
    try {
      const store = await getGalleryStore();
      res.status(200).json(store);
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : String(err) });
    }
    return;
  }

  if (req.method === 'PUT') {
    const body = (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body) as Partial<GalleryStore>;
    if (!Array.isArray(body?.components) || !Array.isArray(body?.collections)) {
      res.status(400).json({ error: 'Expected collections and components arrays.' });
      return;
    }
    const store: GalleryStore = {
      collections: body.collections,
      components: body.components,
      updatedAtMs: Date.now(),
    };
    const saved = await saveGalleryStore(store);
    res.status(200).json({ ok: true, updatedAtMs: saved.updatedAtMs });
    return;
  }

  res.status(405).json({ error: 'Method not allowed' });
}
