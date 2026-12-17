import type { VercelRequest, VercelResponse } from '@vercel/node';
import { BUILT_IN_NAME_BY_SLUG } from '../../../src/data/catalog239.ts';

const UPSTREAM_BASE = 'https://reactbits.dev/r';

// Module-level cache so a warm lambda does not re-fetch the same slug.
const sourceCache = new Map<string, { codeMarkup: string; dependencies: string }>();

function cleanDependencies(deps: string[] | undefined): string {
  if (!Array.isArray(deps)) return '';
  return deps
    .map((d) => (d.startsWith('@') ? d.split('@').slice(0, 2).join('@') : d.split('@')[0]))
    .filter(Boolean)
    .join(', ');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const raw = req.query.slug;
  const slug = String(Array.isArray(raw) ? raw[0] : raw || '').trim().toLowerCase();
  if (!slug) {
    res.status(400).json({ error: 'Missing slug.' });
    return;
  }

  const cached = sourceCache.get(slug);
  if (cached) {
    res.status(200).json(cached);
    return;
  }

  const rbName = BUILT_IN_NAME_BY_SLUG.get(slug);
  if (!rbName) {
    res.status(404).json({ error: 'Source not found.' });
    return;
  }

  try {
    const upstream = await fetch(`${UPSTREAM_BASE}/${encodeURIComponent(rbName)}-TS-TW.json`);
    if (!upstream.ok) {
      res.status(404).json({ error: 'Upstream source not found.' });
      return;
    }
    const data = (await upstream.json()) as {
      files?: Array<{ content?: string }>;
      dependencies?: string[];
    };
    const codeMarkup = data.files?.[0]?.content || '';
    const dependencies = cleanDependencies(data.dependencies);
    const payload = { codeMarkup, dependencies };
    if (codeMarkup) sourceCache.set(slug, payload);
    res.status(200).json(payload);
  } catch {
    res.status(502).json({ error: 'Failed to fetch upstream source.' });
  }
}
