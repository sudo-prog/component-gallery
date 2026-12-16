import express, { type Request, type Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { REACTBITS_REFERENCE } from './src/data/reactbitsReference.ts';
import { getGalleryStore, saveGalleryStore } from './src/server/githubStore.ts';
import type { GalleryStore } from './src/server/galleryStore.ts';
import { MCP_TOOLS, handleJsonRpcMessage, getMcpInfo } from './src/server/mcpTools.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = __dirname;
const PORT = Number(process.env.PORT || 3000);

const sseGalleryClients = new Set<Response>();
const sseMcpSessions = new Map<string, Response>();

function broadcastGalleryUpdated(store: GalleryStore): void {
  const payload = JSON.stringify({ updatedAtMs: store.updatedAtMs });
  for (const client of sseGalleryClients) {
    try {
      client.write(`event: gallery-updated\ndata: ${payload}\n\n`);
    } catch {
      sseGalleryClients.delete(client);
    }
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '4mb' }));

  // Gallery REST & SSE Sync API
  app.get('/api/gallery', async (_req: Request, res: Response) => {
    const store = await getGalleryStore();
    res.json(store);
  });

  app.put('/api/gallery', async (req: Request, res: Response) => {
    const body = req.body as Partial<GalleryStore>;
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
    broadcastGalleryUpdated(saved);
    res.json({ ok: true, updatedAtMs: saved.updatedAtMs });
  });

  app.get('/api/gallery/events', (req: Request, res: Response) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();
    res.write('event: connected\ndata: {}\n\n');
    sseGalleryClients.add(res);
    req.on('close', () => {
      sseGalleryClients.delete(res);
    });
  });

  // MCP Info endpoint for UI connect modal
  app.get('/api/mcp/info', (req: Request, res: Response) => {
    const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'http';
    const host = (req.headers['x-forwarded-host'] as string) || req.get('host') || `localhost:${PORT}`;
    const origin = `${proto}://${host}`;
    res.json(getMcpInfo(origin));
  });

  // Streamable HTTP MCP Endpoint (POST JSON-RPC 2.0)
  app.post('/api/mcp', async (req: Request, res: Response) => {
    const payload = req.body;
    const sessionId = typeof req.query.sessionId === 'string' ? req.query.sessionId : undefined;

    if (Array.isArray(payload)) {
      const results = (await Promise.all(payload.map((m) => handleJsonRpcMessage(m)))).filter(Boolean);
      res.json(results);
      return;
    }

    const reply = await handleJsonRpcMessage((payload || {}) as Record<string, unknown>);
    if (!reply) {
      res.status(202).end();
      return;
    }

    if (sessionId && sseMcpSessions.has(sessionId)) {
      const sseRes = sseMcpSessions.get(sessionId);
      sseRes?.write(`event: message\ndata: ${JSON.stringify(reply)}\n\n`);
      res.status(202).json(reply);
      return;
    }

    res.json(reply);
  });

  // Legacy SSE Transport Endpoint for MCP Clients (Cursor / Claude / Windsurf)
  app.get('/api/mcp/sse', (req: Request, res: Response) => {
    const sessionId = Math.random().toString(36).slice(2, 12);
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();
    sseMcpSessions.set(sessionId, res);
    res.write(`event: endpoint\ndata: /api/mcp?sessionId=${sessionId}\n\n`);
    const heartbeat = setInterval(() => {
      try {
        res.write(': ping\n\n');
      } catch {
        clearInterval(heartbeat);
      }
    }, 25000);
    req.on('close', () => {
      clearInterval(heartbeat);
      sseMcpSessions.delete(sessionId);
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const viteMod = await import('vite');
    const vite = await viteMod.createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Component Gallery & MCP server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
