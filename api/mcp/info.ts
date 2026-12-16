import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getMcpInfo } from '../../src/server/mcpTools.ts';

export default function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || 'https';
  const host = (req.headers['x-forwarded-host'] as string) || req.headers.host || 'localhost';
  const origin = `${proto}://${host}`;
  res.status(200).json(getMcpInfo(origin));
}
