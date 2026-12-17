import type { VercelRequest, VercelResponse } from '@vercel/node';
import { BUILT_IN_NAME_BY_SLUG } from '../../src/data/catalog239.ts';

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
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { slugs } = req.body as { slugs?: string[] };
  if (!Array.isArray(slugs) || slugs.length === 0) {
    res.status(400).json({ error: 'Missing slugs array.' });
    return;
  }

  const sources: Record<string, { codeMarkup: string; dependencies: string }> = {};

  for (const slug of slugs) {
    const cleanSlug = slug.trim().toLowerCase();
    if (!cleanSlug) continue;

    // Check cache first
    const cached = sourceCache.get(cleanSlug);
    if (cached) {
      sources[cleanSlug] = cached;
      continue;
    }

    const rbName = BUILT_IN_NAME_BY_SLUG.get(cleanSlug);
    if (!rbName) continue;

    try {
      const upstream = await fetch(`${UPSTREAM_BASE}/${encodeURIComponent(rbName)}-TS-TW.json`);
      if (!upstream.ok) continue;
      const data = (await upstream.json()) as {
        files?: Array<{ content?: string }>;
        dependencies?: string[];
      };
      const codeMarkup = data.files?.[0]?.content || '';
      const dependencies = cleanDependencies(data.dependencies);
      if (codeMarkup) {
        const payload = { codeMarkup, dependencies };
        sourceCache.set(cleanSlug, payload);
        sources[cleanSlug] = payload;
      }
    } catch {
      // Ignore individual fetch failures
    }
  }

  res.status(200).json({ sources });
}
