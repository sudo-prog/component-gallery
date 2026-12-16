import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getGalleryStore, isGitHubBacked } from '../src/server/githubStore.ts';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  try {
    const store = await getGalleryStore();
    res.status(200).json({
      ok: true,
      name: 'component-gallery',
      gallery: {
        backend: isGitHubBacked() ? 'github' : 'local',
        components: store.components.length,
        collections: store.collections.length,
      },
    });
  } catch (err) {
    res.status(500).json({ ok: false, error: err instanceof Error ? err.message : String(err) });
  }
}
