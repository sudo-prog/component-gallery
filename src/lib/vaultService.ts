import { STARTER_COLLECTIONS, STARTER_COMPONENTS } from '../data/starterComponents';
import { ComponentCollection, ComponentItem } from '../types/component';

const LOCAL_STORAGE_KEY = 'component_gallery_vault_v5';
const PREV_LOCAL_STORAGE_KEY = 'component_gallery_vault_v4';

export interface LocalVaultState {
  collections: ComponentCollection[];
  components: ComponentItem[];
}

export function loadLocalVault(): LocalVaultState {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as LocalVaultState;
      if (Array.isArray(parsed.components) && Array.isArray(parsed.collections)) {
        return parsed;
      }
    }
    const prevRaw = localStorage.getItem(PREV_LOCAL_STORAGE_KEY);
    if (prevRaw) {
      const prev = JSON.parse(prevRaw) as LocalVaultState;
      if (Array.isArray(prev.components) && Array.isArray(prev.collections)) {
        const userComps = prev.components.filter((c) => !c.isStarter);
        const starterIds = new Set(STARTER_COMPONENTS.map((s) => s.id));
        const mergedComps = [
          ...userComps.filter((c) => !starterIds.has(c.id)),
          ...STARTER_COMPONENTS,
        ];
        const colIds = new Set(STARTER_COLLECTIONS.map((s) => s.id));
        const mergedCols = [
          ...prev.collections.filter((c) => !colIds.has(c.id)),
          ...STARTER_COLLECTIONS,
        ];
        const nextState = { collections: mergedCols, components: mergedComps };
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextState));
        return nextState;
      }
    }
  } catch {
    // Ignore corrupt localStorage and restore starters
  }
  return {
    collections: STARTER_COLLECTIONS,
    components: STARTER_COMPONENTS,
  };
}

export function saveLocalVault(state: LocalVaultState): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export async function fetchGalleryFromServer(): Promise<LocalVaultState | null> {
  try {
    const res = await fetch('/api/gallery');
    if (!res.ok) return null;
    const data = (await res.json()) as Partial<LocalVaultState>;
    if (Array.isArray(data.components) && Array.isArray(data.collections)) {
      return { collections: data.collections, components: data.components };
    }
    return null;
  } catch {
    return null;
  }
}

export async function pushGalleryToServer(state: LocalVaultState): Promise<void> {
  try {
    await fetch('/api/gallery', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state),
    });
  } catch {
    // Ignore when static preview without server
  }
}

export function generateComponentId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  const ts = Date.now().toString(36);
  return `${prefix}-${ts}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}