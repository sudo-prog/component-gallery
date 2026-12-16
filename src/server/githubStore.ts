import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { STARTER_COLLECTIONS, STARTER_COMPONENTS } from '../data/starterComponents.ts';
import type { GalleryStore } from './galleryStore.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../..');
const DATA_DIR = path.join(ROOT_DIR, '.gallery-data');
const DATA_FILE = path.join(DATA_DIR, 'components.json');

function getOwner(): string {
  return process.env.GALLERY_REPO_OWNER || 'sudo-prog';
}
function getRepo(): string {
  return process.env.GALLERY_REPO_NAME || 'component-gallery-data';
}
function getBranch(): string {
  return process.env.GALLERY_REPO_BRANCH || 'main';
}
function getDataPath(): string {
  return process.env.GALLERY_DATA_PATH || 'data/gallery.json';
}

export function isGitHubBacked(): boolean {
  return Boolean(process.env.GITHUB_TOKEN);
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function getStarterStore(): GalleryStore {
  return {
    collections: STARTER_COLLECTIONS,
    components: STARTER_COMPONENTS,
    updatedAtMs: Date.now(),
  };
}

function loadLocalFallback(): GalleryStore {
  ensureDataDir();
  if (fs.existsSync(DATA_FILE)) {
    try {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      const parsed = JSON.parse(raw) as Partial<GalleryStore>;
      if (Array.isArray(parsed.components) && Array.isArray(parsed.collections)) {
        return {
          collections: parsed.collections,
          components: parsed.components,
          updatedAtMs: Number(parsed.updatedAtMs || Date.now()),
        };
      }
    } catch {
      // Fallback to starters if corrupted
    }
  }
  const initial = getStarterStore();
  ensureDataDir();
  fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf8');
  return initial;
}

function saveLocalFallback(store: GalleryStore): void {
  ensureDataDir();
  store.updatedAtMs = Date.now();
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf8');
}

async function githubRequest(url: string, init?: RequestInit): Promise<Response> {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (init?.headers) Object.assign(headers, init.headers);
  return fetch(url, { ...init, headers });
}

let writeChain: Promise<unknown> = Promise.resolve();

export async function getGalleryStoreFromGitHub(): Promise<GalleryStore> {
  const owner = getOwner();
  const repo = getRepo();
  const branch = getBranch();
  const dataPath = getDataPath();
  const url = `https://api.github.com/repos/${owner}/${repo}/contents/${dataPath}?ref=${branch}`;
  const res = await githubRequest(url);
  if (res.status === 404) {
    const starter = getStarterStore();
    await saveGalleryStoreToGitHub(starter);
    return starter;
  }
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { message?: string };
    throw new Error(`GitHub read failed: ${body.message || res.statusText}`);
  }
  const data = (await res.json()) as { content?: string; encoding?: string };
  const raw = Buffer.from(data.content || '', 'base64').toString('utf8');
  return JSON.parse(raw) as GalleryStore;
}

export async function saveGalleryStoreToGitHub(store: GalleryStore): Promise<GalleryStore> {
  // Serialise writes
  writeChain = writeChain.then(async () => {
    const owner = getOwner();
    const repo = getRepo();
    const branch = getBranch();
    const dataPath = getDataPath();
    const url = `https://api.github.com/repos/${owner}/${repo}/contents/${dataPath}?ref=${branch}`;

    // GET current sha if exists
    let sha: string | undefined;
    const getRes = await githubRequest(url);
    if (getRes.ok) {
      const cur = (await getRes.json().catch(() => ({}))) as { sha?: string };
      sha = cur.sha;
    } else if (getRes.status !== 404) {
      const body = (await getRes.json().catch(() => ({}))) as { message?: string };
      throw new Error(`GitHub read for sha failed: ${body.message || getRes.statusText}`);
    }

    store.updatedAtMs = Date.now();
    const jsonStr = JSON.stringify(store, null, 2);
    const contentB64 = Buffer.from(jsonStr, 'utf8').toString('base64');
    const putRes = await githubRequest(`https://api.github.com/repos/${owner}/${repo}/contents/${dataPath}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: 'Update gallery data',
        content: contentB64,
        branch,
        ...(sha ? { sha } : {}),
      }),
    });
    if (!putRes.ok) {
      const body = (await putRes.json().catch(() => ({}))) as { message?: string };
      throw new Error(`GitHub write failed: ${body.message || putRes.statusText}`);
    }
    return store;
  });
  return writeChain as Promise<GalleryStore>;
}

export async function getGalleryStore(): Promise<GalleryStore> {
  if (isGitHubBacked()) return getGalleryStoreFromGitHub();
  return loadLocalFallback();
}

export async function saveGalleryStore(store: GalleryStore): Promise<GalleryStore> {
  if (isGitHubBacked()) return saveGalleryStoreToGitHub(store);
  saveLocalFallback(store);
  return store;
}
