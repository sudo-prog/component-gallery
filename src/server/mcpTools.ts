import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyzeComponentCode, slugify } from '../lib/componentAnalyzer.ts';
import { buildRagSchemaContext, queryReactBitsRag } from '../lib/reactbitsRag.ts';
import { REACTBITS_REFERENCE } from '../data/reactbitsReference.ts';
import { getGalleryStore, saveGalleryStore } from './githubStore.ts';
import type { GalleryStore } from './galleryStore.ts';
import type {
  ComponentItem,
  CustomPropControl,
  FrameworkId,
  PreviewBackdrop,
} from '../types/component.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../..');

export const MCP_TOOLS = [
  {
    name: 'list_components',
    description: 'List or search saved UI components in the Component Gallery.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search text across title, description, tags' },
        framework: { type: 'string', description: 'Filter by framework (react, html, threejs, webgl, vue, svelte, react-native)' },
        tag: { type: 'string', description: 'Filter by exact tag' },
      },
    },
  },
  {
    name: 'get_component',
    description: 'Get full code, tags, and customProps schema for a component by id or slug.',
    inputSchema: {
      type: 'object',
      properties: {
        idOrSlug: { type: 'string', description: 'Component id or slug' },
      },
      required: ['idOrSlug'],
    },
  },
  {
    name: 'analyze_component',
    description: 'Analyze raw HTML/CSS/JS, React TSX, Three.js, or GLSL code using the ReactBits RAG pipeline to infer framework, tags, category, and customProps.',
    inputSchema: {
      type: 'object',
      properties: {
        code: { type: 'string', description: 'Source code to analyze' },
        sourceUrl: { type: 'string', description: 'Optional original reference URL' },
        defaultBackdrop: { type: 'string', enum: ['dark', 'light', 'grid'] },
      },
      required: ['code'],
    },
  },
  {
    name: 'upsert_component',
    description: 'Create or update a component in the gallery. Pass raw `code` to auto-configure via RAG analyzer, or provide structured fields.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        title: { type: 'string' },
        description: { type: 'string' },
        code: { type: 'string', description: 'Optional raw single-file source code to auto-analyze' },
        sourceUrl: { type: 'string' },
        framework: { type: 'string' },
        tags: { type: 'array', items: { type: 'string' } },
        customProps: { type: 'array', items: { type: 'object' } },
        previewBg: { type: 'string', enum: ['dark', 'light', 'grid'] },
      },
    },
  },
  {
    name: 'customize_component',
    description: 'Update customProps, tags, previewBg, or code sections of an existing gallery component.',
    inputSchema: {
      type: 'object',
      properties: {
        idOrSlug: { type: 'string' },
        title: { type: 'string' },
        description: { type: 'string' },
        tags: { type: 'array', items: { type: 'string' } },
        customProps: { type: 'array', items: { type: 'object' } },
        propValues: { type: 'object', description: 'Key/value overrides for existing customProps' },
        previewBg: { type: 'string', enum: ['dark', 'light', 'grid'] },
        codeMarkup: { type: 'string' },
        codeCss: { type: 'string' },
        codeScript: { type: 'string' },
      },
      required: ['idOrSlug'],
    },
  },
  {
    name: 'query_reactbits_rag',
    description: 'Search the 239-component reactbits.dev reference knowledge base for taxonomy, tags, descriptions, and matching component patterns.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Component name, interaction style, or capability keywords' },
        limit: { type: 'number', description: 'Max matches to return (default 8)' },
      },
      required: ['query'],
    },
  },
  {
    name: 'read_project_file',
    description: 'Read a source file in the Component Gallery workspace (e.g., src/workers/componentAnalyzer.worker.ts, src/lib/componentAnalyzer.ts, src/lib/sandboxBuilder.ts).',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'Relative workspace path inside src/, server.ts, or package.json' },
      },
      required: ['path'],
    },
  },
  {
    name: 'write_project_file',
    description: 'Update a source file inside src/ to refine analyzers, workers, or custom component features.',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'Relative path inside src/' },
        content: { type: 'string', description: 'Complete file contents' },
      },
      required: ['path', 'content'],
    },
  },
];

function resolveSafeProjectPath(relPath: string, writeMode: boolean): string {
  if (!relPath || typeof relPath !== 'string' || relPath.includes('\0')) {
    throw new Error('Invalid file path.');
  }
  const normalized = relPath.replace(/^\/+/, '');
  const resolved = path.resolve(ROOT_DIR, normalized);
  const srcRoot = path.resolve(ROOT_DIR, 'src');

  if (writeMode) {
    if (!resolved.startsWith(srcRoot + path.sep)) {
      throw new Error('Write access is restricted to files inside src/.');
    }
  } else {
    const allowedRead =
      resolved.startsWith(srcRoot + path.sep) ||
      resolved === path.resolve(ROOT_DIR, 'package.json') ||
      resolved === path.resolve(ROOT_DIR, 'server.ts');
    if (!allowedRead) {
      throw new Error('Read access is restricted to src/, server.ts, and package.json.');
    }
  }

  const base = path.basename(resolved);
  if (base.startsWith('.env') || /secret|key/i.test(base)) {
    throw new Error('Access to sensitive files is denied.');
  }
  return resolved;
}

export async function executeMcpTool(name: string, args: Record<string, unknown>): Promise<unknown> {
  // Some tools don't need store, but be safe to load lazily later
  const store: GalleryStore = await getGalleryStore();

  switch (name) {
    case 'list_components': {
      const q = String(args.query || '').trim().toLowerCase();
      const fw = String(args.framework || '').trim().toLowerCase();
      const tag = String(args.tag || '').trim().toLowerCase();

      const items = store.components
        .filter((c) => {
          if (fw && c.framework.toLowerCase() !== fw) return false;
          if (tag && !c.tags.some((t) => t.toLowerCase() === tag)) return false;
          if (q) {
            const hay = `${c.title} ${c.description} ${c.tags.join(' ')} ${c.framework}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        })
        .map((c) => ({
          id: c.id,
          slug: c.slug,
          title: c.title,
          framework: c.framework,
          tags: c.tags,
          description: c.description,
          previewBg: c.previewBg,
          customPropsCount: c.customProps?.length ?? 0,
        }));

      return { count: items.length, components: items };
    }

    case 'get_component': {
      const key = String(args.idOrSlug || '');
      const found = store.components.find((c) => c.id === key || c.slug === key);
      if (!found) throw new Error(`Component not found: ${key}`);
      return found;
    }

    case 'analyze_component': {
      const code = String(args.code || '');
      const sourceUrl = args.sourceUrl ? String(args.sourceUrl) : undefined;
      const defaultBackdrop = (args.defaultBackdrop as PreviewBackdrop | undefined) || 'dark';
      const analyzed = analyzeComponentCode(code, { sourceUrl, defaultBackdrop });
      if (!analyzed) throw new Error('Empty or invalid source code.');
      return analyzed;
    }

    case 'upsert_component': {
      const now = Date.now();
      const rawCode = typeof args.code === 'string' ? args.code : '';
      const analyzed = rawCode
        ? analyzeComponentCode(rawCode, {
            sourceUrl: args.sourceUrl ? String(args.sourceUrl) : undefined,
            defaultBackdrop: (args.previewBg as PreviewBackdrop | undefined) || 'dark',
          })
        : null;

      const title = String(args.title || analyzed?.title || 'Agent Component').slice(0, 120);
      const id = String(args.id || `comp-${slugify(title)}-${now.toString(36)}`);
      const existingIdx = store.components.findIndex((c) => c.id === id);

      const matchedCollection = analyzed
        ? store.collections.find(
            (col) => col.name.toLowerCase() === analyzed.suggestedCategory.toLowerCase(),
          )
        : undefined;

      const item: ComponentItem = {
        id,
        ownerId: 'mcp-agent',
        title,
        slug: slugify(title),
        description: String(args.description || analyzed?.description || ''),
        framework: ((args.framework as FrameworkId | undefined) || analyzed?.framework || 'react'),
        libraries: analyzed?.libraries || [],
        tags: Array.isArray(args.tags) ? args.tags.map(String) : analyzed?.tags || [],
        collectionId: matchedCollection?.id,
        codeMarkup: analyzed?.codeMarkup || '',
        codeCss: analyzed?.codeCss || '',
        codeScript: analyzed?.codeScript || '',
        dependencies: analyzed?.dependencies || '',
        sourceUrl: args.sourceUrl ? String(args.sourceUrl) : analyzed?.sourceUrl,
        customProps: Array.isArray(args.customProps)
          ? (args.customProps as CustomPropControl[])
          : analyzed?.customProps || [],
        previewBg: (args.previewBg as PreviewBackdrop | undefined) || analyzed?.previewBg || 'dark',
        isFavorite: existingIdx >= 0 ? store.components[existingIdx].isFavorite : false,
        createdAtMs: existingIdx >= 0 ? store.components[existingIdx].createdAtMs : now,
        updatedAtMs: now,
      };

      if (existingIdx >= 0) {
        store.components[existingIdx] = item;
      } else {
        store.components.unshift(item);
      }
      await saveGalleryStore(store);
      return { saved: true, component: item };
    }

    case 'customize_component': {
      const key = String(args.idOrSlug || '');
      const idx = store.components.findIndex((c) => c.id === key || c.slug === key);
      if (idx === -1) throw new Error(`Component not found: ${key}`);
      const prev = store.components[idx];

      let nextProps = Array.isArray(args.customProps)
        ? (args.customProps as CustomPropControl[])
        : [...(prev.customProps || [])];

      if (args.propValues && typeof args.propValues === 'object') {
        const overrides = args.propValues as Record<string, unknown>;
        nextProps = nextProps.map((p) =>
          Object.prototype.hasOwnProperty.call(overrides, p.key)
            ? { ...p, value: overrides[p.key] as CustomPropControl['value'] }
            : p,
        );
      }

      const updated: ComponentItem = {
        ...prev,
        title: typeof args.title === 'string' ? args.title : prev.title,
        description: typeof args.description === 'string' ? args.description : prev.description,
        tags: Array.isArray(args.tags) ? args.tags.map(String) : prev.tags,
        customProps: nextProps,
        previewBg: (args.previewBg as PreviewBackdrop | undefined) || prev.previewBg,
        codeMarkup: typeof args.codeMarkup === 'string' ? args.codeMarkup : prev.codeMarkup,
        codeCss: typeof args.codeCss === 'string' ? args.codeCss : prev.codeCss,
        codeScript: typeof args.codeScript === 'string' ? args.codeScript : prev.codeScript,
        updatedAtMs: Date.now(),
      };

      store.components[idx] = updated;
      await saveGalleryStore(store);
      return { updated: true, component: updated };
    }

    case 'query_reactbits_rag': {
      const q = String(args.query || '');
      const limit = typeof args.limit === 'number' ? Math.max(1, Math.min(25, args.limit)) : 8;
      return {
        summary: buildRagSchemaContext(),
        matches: queryReactBitsRag(q, limit),
      };
    }

    case 'read_project_file': {
      const target = resolveSafeProjectPath(String(args.path || ''), false);
      const content = fs.readFileSync(target, 'utf8');
      return { path: String(args.path), content };
    }

    case 'write_project_file': {
      const rel = String(args.path || '');
      const target = resolveSafeProjectPath(rel, true);
      const content = String(args.content ?? '');
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, content, 'utf8');
      return { written: true, path: rel, bytes: Buffer.byteLength(content, 'utf8') };
    }

    default:
      throw new Error(`Unknown MCP tool: ${name}`);
  }
}

export async function handleJsonRpcMessage(msg: Record<string, unknown>): Promise<Record<string, unknown> | null> {
  const id = msg.id ?? null;
  const method = String(msg.method || '');
  const params = (msg.params && typeof msg.params === 'object' ? msg.params : {}) as Record<string, unknown>;

  if (method.startsWith('notifications/')) {
    return null;
  }

  try {
    switch (method) {
      case 'initialize':
        return {
          jsonrpc: '2.0',
          id,
          result: {
            protocolVersion: '2025-03-26',
            serverInfo: {
              name: 'component-gallery-mcp',
              version: '1.0.0',
            },
            capabilities: {
              tools: { listChanged: true },
              resources: { subscribe: false, listChanged: false },
            },
          },
        };

      case 'ping':
        return { jsonrpc: '2.0', id, result: {} };

      case 'tools/list':
        return { jsonrpc: '2.0', id, result: { tools: MCP_TOOLS } };

      case 'tools/call': {
        const toolName = String(params.name || '');
        const toolArgs = (params.arguments && typeof params.arguments === 'object'
          ? params.arguments
          : {}) as Record<string, unknown>;
        const data = await executeMcpTool(toolName, toolArgs);
        return {
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: JSON.stringify(data, null, 2) }],
          },
        };
      }

      case 'resources/list':
        return {
          jsonrpc: '2.0',
          id,
          result: {
            resources: [
              {
                uri: 'reactbits://catalog',
                name: 'ReactBits Reference Catalog',
                description: 'All 239 reactbits.dev components with categories, tags, and descriptions.',
                mimeType: 'application/json',
              },
              {
                uri: 'gallery://components',
                name: 'Component Gallery Library',
                description: 'Saved UI components, customProps schemas, and source sections.',
                mimeType: 'application/json',
              },
            ],
          },
        };

      case 'resources/read': {
        const uri = String(params.uri || '');
        if (uri === 'reactbits://catalog') {
          return {
            jsonrpc: '2.0',
            id,
            result: {
              contents: [
                {
                  uri,
                  mimeType: 'application/json',
                  text: JSON.stringify(REACTBITS_REFERENCE, null, 2),
                },
              ],
            },
          };
        }
        if (uri === 'gallery://components') {
          const store = await getGalleryStore();
          return {
            jsonrpc: '2.0',
            id,
            result: {
              contents: [
                {
                  uri,
                  mimeType: 'application/json',
                  text: JSON.stringify(store, null, 2),
                },
              ],
            },
          };
        }
        throw new Error(`Resource not found: ${uri}`);
      }

      default:
        return {
          jsonrpc: '2.0',
          id,
          error: { code: -32601, message: `Method not found: ${method}` },
        };
    }
  } catch (err) {
    return {
      jsonrpc: '2.0',
      id,
      error: {
        code: -32000,
        message: err instanceof Error ? err.message : String(err),
      },
    };
  }
}

export function getMcpInfo(origin: string) {
  return {
    name: 'component-gallery-mcp',
    protocolVersion: '2025-03-26',
    httpEndpoint: `${origin}/api/mcp`,
    sseEndpoint: `${origin}/api/mcp/sse`,
    ragComponentsCount: REACTBITS_REFERENCE.length,
    tools: MCP_TOOLS.map((t) => ({ name: t.name, description: t.description })),
  };
}
