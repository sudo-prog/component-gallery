import { BUILT_IN_BY_ID, BUILT_IN_COMPONENTS_239, BUILT_IN_NAME_BY_SLUG } from '../data/catalog239';
import { STARTER_COLLECTIONS, STARTER_COMPONENTS } from '../data/starterComponents';
import { ComponentCollection, ComponentItem, PreviewBackdrop, toPascalCase } from '../types/component';

const LOCAL_STORAGE_KEY = 'component_gallery_vault_v5';
const PREV_LOCAL_STORAGE_KEY = 'component_gallery_vault_v4';

export interface LocalVaultState {
  collections: ComponentCollection[];
  components: ComponentItem[];
}

export interface ComponentOverride {
  starRating?: number;
  isFavorite?: boolean;
  previewBg?: PreviewBackdrop;
  collectionId?: string;
  updatedAtMs?: number;
}

const SOURCE_MEMORY_CACHE = new Map<string, { codeMarkup: string; dependencies: string }>();
const INFLIGHT_SOURCE_REQUESTS = new Map<string, Promise<{ codeMarkup: string; dependencies: string } | null>>();

export function normalizeStarRating(val: unknown, fallbackFav = false): number {
  if (typeof val === 'number' && Number.isFinite(val)) {
    return Math.max(0, Math.min(5, Math.round(val)));
  }
  return fallbackFav ? 5 : 0;
}

export function mergeWithBuiltInCatalog(
  userComponents: ComponentItem[],
  overrides: Record<string, ComponentOverride> = {},
): ComponentItem[] {
  const userById = new Map<string, ComponentItem>();
  for (const uc of userComponents) {
    const rating = normalizeStarRating(uc.starRating, uc.isFavorite);
    userById.set(uc.id, {
      ...uc,
      starRating: rating,
      isFavorite: rating > 0,
    });
  }

  const mergedBuiltIns = BUILT_IN_COMPONENTS_239.map((base) => {
    const userVersion = userById.get(base.id);
    if (userVersion) {
      userById.delete(base.id);
      return {
        ...base,
        ...userVersion,
        demoHints: base.demoHints,
      };
    }

    const ov = overrides[base.id];
    const starRating = normalizeStarRating(ov?.starRating ?? base.starRating, ov?.isFavorite ?? base.isFavorite);

    return {
      ...base,
      codeMarkup: base.codeMarkup || '',
      dependencies: base.dependencies || '',
      starRating,
      isFavorite: starRating > 0,
      previewBg: ov?.previewBg ?? base.previewBg,
      collectionId: ov?.collectionId ?? base.collectionId,
      updatedAtMs: ov?.updatedAtMs ?? base.updatedAtMs,
    };
  });

  const extraUserItems = Array.from(userById.values());
  return [...extraUserItems, ...mergedBuiltIns];
}

export async function hydrateComponentSource(component: ComponentItem): Promise<ComponentItem> {
  if (component.codeMarkup.trim().length > 0 || component.framework !== 'react') {
    return component;
  }

  const cached = SOURCE_MEMORY_CACHE.get(component.slug);
  if (cached) {
    return {
      ...component,
      codeMarkup: cached.codeMarkup,
      dependencies: cached.dependencies || component.dependencies,
    };
  }

  let pending = INFLIGHT_SOURCE_REQUESTS.get(component.slug);
  if (!pending) {
    pending = (async () => {
      try {
        const res = await fetch(
          `/api/reactbits/source?slug=${encodeURIComponent(component.slug)}`,
        );
        if (res.ok) {
          const data = (await res.json()) as { codeMarkup?: string; dependencies?: string };
          if (data.codeMarkup) {
            const entry = {
              codeMarkup: data.codeMarkup,
              dependencies: data.dependencies || '',
            };
            SOURCE_MEMORY_CACHE.set(component.slug, entry);
            return entry;
          }
        }
      } catch {
        // Fallback to direct reactbits registry fetch
      }

      try {
        const rbName = BUILT_IN_NAME_BY_SLUG.get(component.slug) || toPascalCase(component.slug);
        const res = await fetch(`https://reactbits.dev/r/${encodeURIComponent(rbName)}-TS-TW.json`);
        if (res.ok) {
          const data = (await res.json()) as {
            files?: Array<{ content?: string }>;
            dependencies?: string[];
          };
          const codeMarkup = data.files?.[0]?.content || '';
          const dependencies = (data.dependencies || [])
            .map((d) => (d.startsWith('@') ? d.split('@').slice(0, 2).join('@') : d.split('@')[0]))
            .join(', ');
          if (codeMarkup) {
            const entry = { codeMarkup, dependencies };
            SOURCE_MEMORY_CACHE.set(component.slug, entry);
            return entry;
          }
        }
      } catch {
        // Ignore network errors
      }
      return null;
    })();
    INFLIGHT_SOURCE_REQUESTS.set(component.slug, pending);
  }

  const resolved = await pending;
  INFLIGHT_SOURCE_REQUESTS.delete(component.slug);
  if (!resolved) return component;

  return {
    ...component,
    codeMarkup: resolved.codeMarkup,
    dependencies: resolved.dependencies || component.dependencies,
  };
}

export async function hydrateComponentBatch(
  items: ComponentItem[],
): Promise<Map<string, { codeMarkup: string; dependencies: string }>> {
  const result = new Map<string, { codeMarkup: string; dependencies: string }>();
  const missingSlugs: string[] = [];

  for (const item of items) {
    if (item.framework !== 'react' || item.codeMarkup.trim().length > 0) continue;
    const cached = SOURCE_MEMORY_CACHE.get(item.slug);
    if (cached) {
      result.set(item.slug, cached);
    } else if (!missingSlugs.includes(item.slug)) {
      missingSlugs.push(item.slug);
    }
  }

  if (missingSlugs.length === 0) return result;

  try {
    const res = await fetch('/api/reactbits/sources', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slugs: missingSlugs }),
    });
    if (res.ok) {
      const data = (await res.json()) as {
        sources?: Record<string, { codeMarkup?: string; dependencies?: string }>;
      };
      if (data.sources) {
        for (const [slug, val] of Object.entries(data.sources)) {
          if (val?.codeMarkup) {
            const entry = { codeMarkup: val.codeMarkup, dependencies: val.dependencies || '' };
            SOURCE_MEMORY_CACHE.set(slug, entry);
            result.set(slug, entry);
          }
        }
      }
    }
  } catch {
    // Fallback to per-component hydration if batch fails
  }

  return result;
}

export function loadLocalVault(): LocalVaultState {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as LocalVaultState;
      if (Array.isArray(parsed.components) && Array.isArray(parsed.collections)) {
        const userComponents = parsed.components.filter(
          (c) => c.id && !BUILT_IN_BY_ID.has(c.id),
        );
        const overrides: Record<string, ComponentOverride> = {};
        for (const item of parsed.components) {
          const builtIn = BUILT_IN_BY_ID.get(item.id);
          if (!builtIn) continue;
          const rating = normalizeStarRating(item.starRating, item.isFavorite);
          if (
            rating !== (builtIn.starRating ?? 0) ||
            item.previewBg !== builtIn.previewBg ||
            item.collectionId !== builtIn.collectionId
          ) {
            overrides[item.id] = {
              starRating: rating,
              isFavorite: rating > 0,
              previewBg: item.previewBg,
              collectionId: item.collectionId,
              updatedAtMs: item.updatedAtMs,
            };
          }
        }
        return {
          collections: parsed.collections,
          components: mergeWithBuiltInCatalog(userComponents, overrides),
        };
      }
    }
    const prevRaw = localStorage.getItem(PREV_LOCAL_STORAGE_KEY);
    if (prevRaw) {
      const prev = JSON.parse(prevRaw) as LocalVaultState;
      if (Array.isArray(prev.components) && Array.isArray(prev.collections)) {
        const userComps = prev.components.filter((c) => !c.isStarter);
        const mergedComps = [
          ...userComps.filter((c) => !BUILT_IN_BY_ID.has(c.id)),
          ...BUILT_IN_COMPONENTS_239,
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
    components: mergeWithBuiltInCatalog([]),
  };
}

function toCompactVault(state: LocalVaultState): {
  collections: ComponentCollection[];
  userComponents: ComponentItem[];
  overrides: Record<string, ComponentOverride>;
} {
  const userComponents: ComponentItem[] = [];
  const overrides: Record<string, ComponentOverride> = {};

  for (const item of state.components) {
    const builtIn = BUILT_IN_BY_ID.get(item.id);
    if (!builtIn) {
      userComponents.push(item);
      continue;
    }

    if (!item.isStarter) {
      userComponents.push(item);
      continue;
    }

    const starRating = normalizeStarRating(item.starRating, item.isFavorite);
    if (
      starRating !== (builtIn.starRating ?? 0) ||
      item.previewBg !== builtIn.previewBg ||
      item.collectionId !== builtIn.collectionId
    ) {
      overrides[item.id] = {
        starRating,
        isFavorite: starRating > 0,
        previewBg: item.previewBg,
        collectionId: item.collectionId,
        updatedAtMs: item.updatedAtMs,
      };
    }
  }

  return {
    collections: state.collections,
    userComponents,
    overrides,
  };
}

export function saveLocalVault(state: LocalVaultState): void {
  try {
    const compact = toCompactVault(state);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(compact));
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
      const userMap = new Map<string, ComponentItem>();
      const overrides: Record<string, ComponentOverride> = {};

      for (const comp of data.components) {
        if (BUILT_IN_BY_ID.has(comp.id) && comp.isStarter) {
          const rating = normalizeStarRating(comp.starRating, comp.isFavorite);
          overrides[comp.id] = {
            starRating: rating,
            isFavorite: rating > 0,
            previewBg: comp.previewBg,
            collectionId: comp.collectionId,
            updatedAtMs: comp.updatedAtMs,
          };
        } else {
          userMap.set(comp.id, comp);
        }
      }

      return {
        collections: data.collections.length > 0 ? data.collections : STARTER_COLLECTIONS,
        components: mergeWithBuiltInCatalog(Array.from(userMap.values()), overrides),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export async function pushGalleryToServer(state: LocalVaultState): Promise<void> {
  try {
    const compact = toCompactVault(state);
    await fetch('/api/gallery', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(compact),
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
