import type { VercelRequest, VercelResponse } from '@vercel/node';
import { handleJsonRpcMessage } from '../src/server/mcpTools.ts';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const payload = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body;

  if (Array.isArray(payload)) {
    const results = (await Promise.all(payload.map((m) => handleJsonRpcMessage(m)))).filter(Boolean);
    res.status(200).json(results);
    return;
  }

  const reply = await handleJsonRpcMessage((payload || {}) as Record<string, unknown>);
  if (!reply) {
    res.status(202).end();
    return;
  }
  res.status(200).json(reply);
}
