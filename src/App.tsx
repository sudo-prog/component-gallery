import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Plus,
  Moon,
  Sun,
  Star,
  Folder,
  Layers,
  Download,
  Menu,
  X,
  Pencil,
  Trash2,
  Sparkles,
  LayoutGrid,
  ListFilter,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cpu,
} from 'lucide-react';
import {
  fetchGalleryFromServer,
  generateComponentId,
  hydrateComponentBatch,
  hydrateComponentSource,
  loadLocalVault,
  normalizeStarRating,
  pushGalleryToServer,
  saveLocalVault,
} from './lib/vaultService';
import {
  COMMON_LIBRARIES,
  ComponentCollection,
  ComponentItem,
  FRAMEWORKS,
  FrameworkId,
  slugify,
} from './types/component';
import { BUILT_IN_COMPONENTS_239 } from './data/catalog239';
import { STARTER_COLLECTIONS } from './data/starterComponents';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ComponentCard } from './components/ComponentCard';
import { ComponentWorkbench } from './components/ComponentWorkbench';
import { ExportModal } from './components/ExportModal';
import { CollectionModal } from './components/CollectionModal';
import { QuickImportModal } from './components/QuickImportModal';
import { McpConnectModal } from './components/McpConnectModal';

type ViewScope = 'all' | 'favorites' | `stars:${number}` | string;
type SortMode =
  | 'recent'
  | 'alpha'
  | 'favorites'
  | 'stars:5'
  | 'stars:4'
  | 'stars:3'
  | 'stars:2'
  | 'stars:1';

const MAX_HEAVY_PER_PAGE = 10;
const MAX_TOTAL_PER_PAGE = 18;

function isHeavyGpuComponent(comp: ComponentItem): boolean {
  if (
    comp.framework === 'webgl' ||
    comp.framework === 'threejs' ||
    comp.collectionId === 'col-threejs-webgl'
  ) {
    return true;
  }
  if (comp.libraries.some((lib) => lib === 'three' || lib === 'ogl' || lib === 'glsl')) {
    return true;
  }
  const deps = (comp.dependencies || '').toLowerCase();
  if (
    deps.includes('three') ||
    deps.includes('ogl') ||
    deps.includes('vgpu') ||
    deps.includes('@react-three')
  ) {
    return true;
  }
  return comp.tags.some((t) => {
    const lt = t.toLowerCase();
    return lt.includes('webgl') || lt.includes('shader') || lt.includes('three') || lt.includes('glsl');
  });
}

function paginateWithGpuCap(items: ComponentItem[]): ComponentItem[][] {
  if (items.length === 0) return [];
  const pages: ComponentItem[][] = [];
  let current: ComponentItem[] = [];
  let heavyCount = 0;

  for (const item of items) {
    const heavy = isHeavyGpuComponent(item);
    const wouldExceedHeavy = heavy && heavyCount >= MAX_HEAVY_PER_PAGE;
    const wouldExceedTotal = current.length >= MAX_TOTAL_PER_PAGE;
    if (current.length > 0 && (wouldExceedHeavy || wouldExceedTotal)) {
      pages.push(current);
      current = [];
      heavyCount = 0;
    }
    current.push(item);
    if (heavy) heavyCount++;
  }
  if (current.length > 0) pages.push(current);
  return pages;
}

function VaultApp() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('gallery_theme');
      if (saved === 'light') return false;
      if (saved === 'dark') return true;
    } catch {
      // ignore
    }
    return true;
  });

  const [collections, setCollections] = useState<ComponentCollection[]>(() => loadLocalVault().collections);
  const [components, setComponents] = useState<ComponentItem[]>(() => loadLocalVault().components);

  const [viewScope, setViewScope] = useState<ViewScope>('all');
  const [frameworkFilter, setFrameworkFilter] = useState<FrameworkId | 'all'>('all');
  const [libraryFilter, setLibraryFilter] = useState<string>('all');
  const [tagFilter, setTagFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('recent');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [activeComponent, setActiveComponent] = useState<{ item: ComponentItem; isNew: boolean } | null>(null);
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [mcpModalOpen, setMcpModalOpen] = useState(false);
  const [exportPayload, setExportPayload] = useState<{ items: ComponentItem[]; title: string } | null>(null);
  const [collectionModal, setCollectionModal] = useState<{ open: boolean; editing?: ComponentCollection | null }>({
    open: false,
  });

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const suppressServerPushRef = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('gallery_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    saveLocalVault({ collections, components });
    if (suppressServerPushRef.current) {
      suppressServerPushRef.current = false;
    } else {
      pushGalleryToServer({ collections, components });
    }
  }, [collections, components]);

  useEffect(() => {
    let active = true;
    fetchGalleryFromServer().then((serverVault) => {
      if (!active || !serverVault) return;
      const local = loadLocalVault();
      const mergedMap = new Map<string, ComponentItem>();
      local.components.forEach((c) => mergedMap.set(c.id, c));
      serverVault.components.forEach((c) => {
        const existing = mergedMap.get(c.id);
        if (!existing || c.updatedAtMs > existing.updatedAtMs) {
          mergedMap.set(c.id, c);
        }
      });
      suppressServerPushRef.current = true;
      setComponents(Array.from(mergedMap.values()).sort((a, b) => b.updatedAtMs - a.updatedAtMs));
    });

    const es = new EventSource('/api/gallery/events');
    es.addEventListener('gallery-updated', () => {
      fetchGalleryFromServer().then((serverVault) => {
        if (!active || !serverVault) return;
        suppressServerPushRef.current = true;
        setCollections(serverVault.collections);
        setComponents(serverVault.components);
      });
    });

    return () => {
      active = false;
      es.close();
    };
  }, []);

  const collectionMap = useMemo(() => {
    const m = new Map<string, ComponentCollection>();
    collections.forEach((c) => m.set(c.id, c));
    return m;
  }, [collections]);

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of components) {
      for (const t of c.tags) {
        counts.set(t, (counts.get(t) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 18);
  }, [components]);

  const starCounts = useMemo(() => {
    const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const c of components) {
      const r = normalizeStarRating(c.starRating, c.isFavorite);
      if (r >= 1 && r <= 5) counts[r]++;
    }
    return counts;
  }, [components]);

  const filteredComponents = useMemo(() => {
    let q = searchQuery.trim().toLowerCase();
    let starExact: number | null = null;
    let starMin: number | null = null;

    if (sortMode.startsWith('stars:')) {
      starExact = Number(sortMode.slice(6)) || null;
    }

    if (q) {
      const plusMatch = q.match(/(?:>=?\s*([1-5])|([1-5])\s*\+)\s*(?:stars?|★)?/);
      const exactMatch = !plusMatch ? q.match(/\b([0-5])\s*(?:stars?|★)\b/) : null;
      if (plusMatch) {
        starMin = Number(plusMatch[1] || plusMatch[2]);
        q = q.replace(plusMatch[0], '').trim();
      } else if (exactMatch) {
        starExact = Number(exactMatch[1]);
        q = q.replace(exactMatch[0], '').trim();
      } else if (q === 'starred') {
        starMin = 1;
        q = '';
      }
    }

    const list = components.filter((c) => {
      const rating = normalizeStarRating(c.starRating, c.isFavorite);
      if (viewScope === 'favorites' && rating === 0) return false;
      if (viewScope.startsWith('stars:')) {
        const minStars = Number(viewScope.slice(6)) || 1;
        if (minStars === 5 ? rating !== 5 : rating < minStars) return false;
      }
      if (
        viewScope !== 'all' &&
        viewScope !== 'favorites' &&
        !viewScope.startsWith('stars:') &&
        c.collectionId !== viewScope
      ) {
        return false;
      }
      if (frameworkFilter !== 'all' && c.framework !== frameworkFilter) return false;
      if (libraryFilter !== 'all' && !c.libraries.includes(libraryFilter)) return false;
      if (tagFilter && !c.tags.includes(tagFilter)) return false;
      if (starExact !== null && rating !== starExact) return false;
      if (starMin !== null && rating < starMin) return false;

      if (q) {
        const haystack = [
          c.title,
          c.description,
          c.framework,
          ...c.libraries,
          ...c.tags,
          rating > 0 ? `${rating} stars ${rating}★ starred` : '0 stars unrated',
          c.codeMarkup,
          c.codeScript,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortMode === 'alpha') return a.title.localeCompare(b.title);
      if (sortMode === 'favorites') {
        const ra = normalizeStarRating(a.starRating, a.isFavorite);
        const rb = normalizeStarRating(b.starRating, b.isFavorite);
        if (ra !== rb) return rb - ra;
      }
      return b.updatedAtMs - a.updatedAtMs;
    });
  }, [components, viewScope, frameworkFilter, libraryFilter, tagFilter, searchQuery, sortMode]);

  const pages = useMemo(() => paginateWithGpuCap(filteredComponents), [filteredComponents]);
  const totalPages = Math.max(1, pages.length);
  const safePage = Math.min(currentPage, totalPages);
  const visibleComponents = pages[safePage - 1] || [];

  useEffect(() => {
    setCurrentPage(1);
  }, [viewScope, frameworkFilter, libraryFilter, tagFilter, searchQuery, sortMode]);

  useEffect(() => {
    const missing = visibleComponents.filter(
      (c) => c.framework === 'react' && c.codeMarkup.trim().length === 0,
    );
    if (missing.length === 0) return;
    let cancelled = false;
    hydrateComponentBatch(missing).then((batchMap) => {
      if (cancelled || batchMap.size === 0) return;
      suppressServerPushRef.current = true;
      setComponents((prev) => {
        let changed = false;
        const next = prev.map((c) => {
          if (c.codeMarkup.trim().length > 0) return c;
          const hit = batchMap.get(c.slug);
          if (!hit) return c;
          changed = true;
          return {
            ...c,
            codeMarkup: hit.codeMarkup,
            dependencies: hit.dependencies || c.dependencies,
          };
        });
        return changed ? next : prev;
      });
    });
    return () => {
      cancelled = true;
    };
  }, [visibleComponents]);

  const activeScopeTitle = useMemo(() => {
    if (activeComponent) return activeComponent.item.title;
    if (viewScope === 'all') return 'Components';
    if (viewScope === 'favorites') return 'Starred';
    if (viewScope.startsWith('stars:')) {
      const n = Number(viewScope.slice(6));
      return n === 5 ? '5 Stars' : `${n}+ Stars`;
    }
    return collectionMap.get(viewScope)?.name ?? 'Category';
  }, [activeComponent, viewScope, collectionMap]);

  const hasActiveFilters =
    frameworkFilter !== 'all' ||
    libraryFilter !== 'all' ||
    tagFilter !== null ||
    searchQuery.trim() !== '' ||
    sortMode.startsWith('stars:');

  const clearFilters = () => {
    setFrameworkFilter('all');
    setLibraryFilter('all');
    setTagFilter(null);
    setSearchQuery('');
    if (sortMode.startsWith('stars:')) setSortMode('recent');
  };

  const handleSaveComponent = async (updated: ComponentItem, isNew: boolean) => {
    const nextItem: ComponentItem = {
      ...updated,
      ownerId: 'gallery',
      isStarter: false,
      updatedAtMs: Date.now(),
    };

    setComponents((prev) => {
      const exists = prev.some((c) => c.id === nextItem.id);
      if (exists) {
        return prev.map((c) => (c.id === nextItem.id ? nextItem : c));
      }
      return [nextItem, ...prev];
    });
    setActiveComponent({ item: nextItem, isNew: false });
  };

  const handleImportAdd = async (newItem: ComponentItem) => {
    await handleSaveComponent(newItem, true);
  };

  const handleRateComponent = async (comp: ComponentItem, nextRating: number) => {
    const rating = normalizeStarRating(nextRating);
    const nextFav = rating > 0;
    setComponents((prev) =>
      prev.map((c) =>
        c.id === comp.id
          ? { ...c, starRating: rating, isFavorite: nextFav, updatedAtMs: Date.now() }
          : c,
      ),
    );
  };

  const handleOpenComponent = (item: ComponentItem) => {
    setActiveComponent({ item, isNew: false });
    if (item.codeMarkup.trim().length === 0 && item.framework === 'react') {
      hydrateComponentSource(item).then((hydrated) => {
        if (hydrated.codeMarkup.trim().length > 0) {
          setComponents((prev) =>
            prev.map((c) =>
              c.id === hydrated.id
                ? { ...c, codeMarkup: hydrated.codeMarkup, dependencies: hydrated.dependencies || c.dependencies }
                : c,
            ),
          );
          setActiveComponent((cur) =>
            cur && cur.item.id === hydrated.id
              ? { ...cur, item: { ...cur.item, codeMarkup: hydrated.codeMarkup, dependencies: hydrated.dependencies || cur.item.dependencies } }
              : cur,
          );
        }
      });
    }
  };

  const handleDuplicate = (comp: ComponentItem) => {
    const now = Date.now();
    const copy: ComponentItem = {
      ...comp,
      id: generateComponentId('comp'),
      ownerId: 'gallery',
      title: `${comp.title} Copy`,
      slug: slugify(`${comp.slug}-copy`),
      isStarter: false,
      createdAtMs: now,
      updatedAtMs: now,
    };
    setActiveComponent({ item: copy, isNew: true });
  };

  const handleDeleteComponent = async (comp: ComponentItem) => {
    setComponents((prev) => prev.filter((c) => c.id !== comp.id));
    setActiveComponent(null);
  };

  const handleSaveCollection = async (name: string, description: string) => {
    const editing = collectionModal.editing;
    const now = Date.now();

    const col: ComponentCollection = editing
      ? {
          ...editing,
          name,
          slug: slugify(name),
          description,
          updatedAtMs: now,
        }
      : {
          id: generateComponentId('col'),
          ownerId: 'gallery',
          name,
          slug: slugify(name),
          description,
          createdAtMs: now,
          updatedAtMs: now,
        };

    setCollections((prev) => {
      if (editing) {
        return prev.map((c) => (c.id === col.id ? col : c));
      }
      return [col, ...prev];
    });
  };

  const handleDeleteCollection = async (col: ComponentCollection) => {
    const affectedIds = components.filter((c) => c.collectionId === col.id).map((c) => c.id);
    setCollections((prev) => prev.filter((c) => c.id !== col.id));
    setComponents((prev) =>
      prev.map((c) => (c.collectionId === col.id ? { ...c, collectionId: undefined } : c)),
    );
    if (viewScope === col.id) setViewScope('all');
  };

  const handleSeedStarters = async () => {
    setCollections(STARTER_COLLECTIONS);
    setComponents(BUILT_IN_COMPONENTS_239);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full py-5 px-3.5 gap-6 overflow-y-auto">
      <div>
        <div className="px-2.5 mb-2 text-xs font-medium text-[var(--text-dimmed)]">
          Browse
        </div>
        <div className="space-y-0.5">
          <button
            type="button"
            onClick={() => {
              setViewScope('all');
              setActiveComponent(null);
              setMobileSidebarOpen(false);
            }}
            className={`w-full flex items-center justify-between px-2.5 py-2 rounded-[10px] text-sm transition-colors ${
              viewScope === 'all' && !activeComponent
                ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] font-medium'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Layers className="w-4 h-4" />
              <span>All components</span>
            </span>
            <span className="text-xs font-mono tabular-nums opacity-70">{components.length}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setViewScope('favorites');
              setActiveComponent(null);
              setMobileSidebarOpen(false);
            }}
            className={`w-full flex items-center justify-between px-2.5 py-2 rounded-[10px] text-sm transition-colors ${
              viewScope === 'favorites' && !activeComponent
                ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] font-medium'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Star className="w-4 h-4" />
              <span>Starred</span>
            </span>
            <span className="text-xs font-mono tabular-nums opacity-70">
              {components.filter((c) => normalizeStarRating(c.starRating, c.isFavorite) > 0).length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMcpModalOpen(true);
              setMobileSidebarOpen(false);
            }}
            className="w-full flex items-center justify-between px-2.5 py-2 rounded-[10px] text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <Cpu className="w-4 h-4" />
              <span>MCP Server</span>
            </span>
          </button>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between px-2.5 mb-2">
          <span className="text-xs font-medium text-[var(--text-dimmed)]">
            Categories
          </span>
          <button
            type="button"
            onClick={() => setCollectionModal({ open: true, editing: null })}
            aria-label="New category"
            className="w-6 h-6 rounded-[6px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-0.5">
          {collections.map((col) => {
            const count = components.filter((c) => c.collectionId === col.id).length;
            const active = viewScope === col.id && !activeComponent;
            return (
              <div
                key={col.id}
                className={`group flex items-center justify-between rounded-[10px] transition-colors ${
                  active
                    ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] font-medium'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setViewScope(col.id);
                    setActiveComponent(null);
                    setMobileSidebarOpen(false);
                  }}
                  className="flex-1 flex items-center gap-2.5 px-2.5 py-2 text-sm text-left min-w-0"
                >
                  <Folder className="w-4 h-4 shrink-0" />
                  <span className="truncate">{col.name}</span>
                </button>
                <div className="flex items-center gap-0.5 pr-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setCollectionModal({ open: true, editing: col })}
                    aria-label={`Edit ${col.name}`}
                    className="hidden group-hover:inline-flex p-1 rounded text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <Pencil className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteCollection(col)}
                    aria-label={`Delete ${col.name}`}
                    className="hidden group-hover:inline-flex p-1 rounded text-[var(--text-muted)] hover:text-rose-400"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                  <span className="group-hover:hidden text-xs font-mono tabular-nums opacity-70 pl-1">
                    {count}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <div className="px-2.5 mb-2 text-xs font-medium text-[var(--text-dimmed)]">
          Frameworks
        </div>
        <div className="space-y-0.5">
          {FRAMEWORKS.map((fw) => {
            const count = components.filter((c) => c.framework === fw.id).length;
            const active = frameworkFilter === fw.id;
            return (
              <button
                key={fw.id}
                type="button"
                onClick={() => {
                  setFrameworkFilter(active ? 'all' : fw.id);
                  setActiveComponent(null);
                  setMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-[10px] text-xs transition-colors ${
                  active
                    ? 'bg-[var(--text-primary)] text-[var(--bg-body)] font-medium'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]'
                }`}
              >
                <span>{fw.label}</span>
                <span className="font-mono tabular-nums opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="px-2.5 mb-2 text-xs font-medium text-[var(--text-dimmed)]">
          Libraries & Styling
        </div>
        <div className="flex flex-wrap gap-1 px-1.5">
          {COMMON_LIBRARIES.map((lib) => {
            const active = libraryFilter === lib.id;
            return (
              <button
                key={lib.id}
                type="button"
                onClick={() => {
                  setLibraryFilter(active ? 'all' : lib.id);
                  setActiveComponent(null);
                  setMobileSidebarOpen(false);
                }}
                className={`px-2.5 py-1 rounded-[8px] text-xs transition-colors ${
                  active
                    ? 'bg-[var(--text-primary)] text-[var(--bg-body)] font-medium'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]'
                }`}
              >
                {lib.label}
              </button>
            );
          })}
        </div>
      </div>

      {allTags.length > 0 && (
        <div>
          <div className="px-2.5 mb-2 text-xs font-medium text-[var(--text-dimmed)]">
            Tags
          </div>
          <div className="flex flex-wrap gap-x-2.5 gap-y-1.5 px-2.5">
            {allTags.map(([tag]) => {
              const active = tagFilter === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setTagFilter(active ? null : tag);
                    setActiveComponent(null);
                    setMobileSidebarOpen(false);
                  }}
                  className={`text-xs font-mono transition-colors ${
                    active
                      ? 'text-[var(--text-primary)] font-semibold underline underline-offset-4'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  #{tag}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-[var(--bg-body)] text-[var(--text-primary)]">
      {/* ReactBits Navbar (exact 64px height, borderless dark #151517 36x36 rounded-[11px] buttons) */}
      <header className="sticky top-0 z-30 h-16 w-full flex items-center justify-between gap-2 px-4 sm:px-6 bg-[var(--bg-body)]/92 backdrop-blur-md">
        <button
          type="button"
          onClick={() => {
            setActiveComponent(null);
            setViewScope('all');
          }}
          className="inline-flex items-center gap-2 font-medium text-[15px] tracking-[-0.02em] text-[var(--text-primary)] whitespace-nowrap min-w-0 truncate"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-5 h-5 text-[var(--text-primary)] shrink-0"
            aria-hidden="true"
          >
            <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.6" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.6" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="12" cy="12" r="1.75" fill="currentColor" />
          </svg>
          <span className="truncate">Component Gallery</span>
        </button>

        {/* Right Icon-Square Bar matching IMG_7482 (36x36px #151517 rounded-[11px], 6px gap) */}
        <div className="flex items-center gap-1.5 shrink-0">
          {!activeComponent && filteredComponents.length > 0 && (
            <button
              type="button"
              onClick={() =>
                setExportPayload({
                  items: filteredComponents,
                  title: activeScopeTitle,
                })
              }
              aria-label="Export visible components"
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-[11px] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap border border-black/10 dark:border-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setActiveComponent(null);
              requestAnimationFrame(() => searchInputRef.current?.focus());
            }}
            aria-label="Focus search"
            className="w-9 h-9 rounded-[11px] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors border border-black/10 dark:border-0"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Big + Button matching navbar button style with Hover "New component" Reveal */}
          <button
            type="button"
            onClick={() => setImportModalOpen(true)}
            aria-label="New component"
            className="group h-9 min-w-9 px-2 sm:px-2.5 rounded-[11px] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] text-[var(--text-primary)] inline-flex items-center justify-center transition-all duration-200 shrink-0 overflow-hidden border border-black/10 dark:border-0"
          >
            <Plus className="w-[18px] h-[18px] stroke-[2.2] shrink-0" />
            <span className="hidden sm:inline-block max-w-0 opacity-0 group-hover:max-w-[130px] group-hover:opacity-100 group-hover:ml-1.5 group-focus-visible:max-w-[130px] group-focus-visible:opacity-100 group-focus-visible:ml-1.5 transition-all duration-200 text-xs font-medium whitespace-nowrap overflow-hidden">
              New component
            </span>
          </button>

          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 rounded-[11px] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors border border-black/10 dark:border-0"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileSidebarOpen(true)}
            aria-label="Open navigation"
            className="lg:hidden w-9 h-9 rounded-[11px] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors border border-black/10 dark:border-0"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Workspace Layout (natural document scroll, zero horizontal drift) */}
      <div className="flex-1 flex w-full max-w-full">
        <aside className="hidden lg:block w-64 shrink-0 px-3 py-2 bg-[var(--bg-body)]">
          <div className="sticky top-20 rounded-[22px] bg-[var(--bg-card)] max-h-[calc(100vh-6rem)] overflow-y-auto">
            {sidebarContent}
          </div>
        </aside>

        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              onClick={() => setMobileSidebarOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            />
            <aside className="relative z-10 w-72 max-w-[85vw] h-full bg-[var(--bg-body)] border-r border-[var(--shell-border)] flex flex-col">
              <div className="flex items-center justify-between px-4 h-14 border-b border-[var(--shell-border)]">
                <span className="font-medium text-[15px] text-[var(--text-primary)]">
                  Component Gallery
                </span>
                <button
                  type="button"
                  onClick={() => setMobileSidebarOpen(false)}
                  aria-label="Close navigation"
                  className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto">{sidebarContent}</div>
            </aside>
          </div>
        )}

        <main className="flex-1 min-w-0 px-4 pt-5 pb-12 sm:px-8 sm:py-6">
          {activeComponent ? (
            <ComponentWorkbench
              component={activeComponent.item}
              isNew={activeComponent.isNew}
              darkMode={darkMode}
              collections={collections}
              onBack={() => setActiveComponent(null)}
              onSave={handleSaveComponent}
              onDuplicate={handleDuplicate}
              onDelete={handleDeleteComponent}
              onOpenExport={(comp) => setExportPayload({ items: [comp], title: comp.title })}
              onTagSelect={(tag) => setTagFilter(tag)}
            />
          ) : (
            <div className="max-w-5xl mx-auto space-y-5">
              {/* ReactBits Gallery Heading + Count (.docs-catalog-title / .docs-catalog-status) */}
              <div>
                <h1 className="text-[34px] sm:text-[42px] font-medium tracking-[-0.042em] text-[var(--text-primary)] leading-[1.08]">
                  {activeScopeTitle}
                </h1>
                <p className="mt-2 text-[14px] leading-[20px] text-[var(--text-muted)] font-normal tabular-nums">
                  {filteredComponents.length} component{filteredComponents.length === 1 ? '' : 's'}
                </p>
              </div>

              {/* Exact ReactBits .docs-catalog-toolbar: 5px pad, 5px gap, borderless dark mode */}
              <div className="rounded-[16px] bg-[var(--bg-card)] p-[5px] flex flex-col sm:flex-row gap-[5px] border border-black/10 dark:border-0">
                <div className="relative flex-1 flex items-center h-10 sm:h-[38px] rounded-[11px] bg-[var(--bg-body)] px-3 border border-black/5 dark:border-0">
                  <Search className="w-[15px] h-[15px] text-[var(--text-muted)] shrink-0 mr-2" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search components"
                    className="w-full bg-transparent text-[16px] sm:text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-[1.3fr_1fr] sm:flex gap-[5px]">
                  {/* Category / Framework Select */}
                  <div className="relative flex items-center h-10 sm:h-[38px] sm:min-w-[155px] rounded-[11px] bg-[var(--bg-body)] px-2.5 border border-black/5 dark:border-0">
                    <LayoutGrid className="w-[15px] h-[15px] text-[var(--text-muted)] shrink-0 mr-1.5 pointer-events-none" />
                    <select
                      aria-label="Filter components"
                      value={frameworkFilter !== 'all' ? `fw:${frameworkFilter}` : viewScope}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val.startsWith('fw:')) {
                          setViewScope('all');
                          setFrameworkFilter(val.slice(3) as FrameworkId);
                        } else {
                          setFrameworkFilter('all');
                          setViewScope(val);
                        }
                      }}
                      className="w-full appearance-none bg-transparent pr-4 text-[12.5px] font-medium tracking-[-0.01em] text-[var(--text-primary)] focus:outline-none cursor-pointer truncate"
                    >
                      <option value="all" className="bg-[var(--bg-card)]">All components</option>
                      <option value="favorites" className="bg-[var(--bg-card)]">Starred</option>
                      <option value="stars:5" className="bg-[var(--bg-card)]">5 Stars</option>
                      <option value="stars:4" className="bg-[var(--bg-card)]">4+ Stars</option>
                      <option value="stars:3" className="bg-[var(--bg-card)]">3+ Stars</option>
                      {collections.map((c) => (
                        <option key={c.id} value={c.id} className="bg-[var(--bg-card)]">
                          {c.name}
                        </option>
                      ))}
                      {FRAMEWORKS.map((fw) => (
                        <option key={fw.id} value={`fw:${fw.id}`} className="bg-[var(--bg-card)]">
                          {fw.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] pointer-events-none shrink-0" />
                  </div>

                  {/* Sort & Star Number Select */}
                  <div className="relative flex items-center h-10 sm:h-[38px] sm:min-w-[140px] rounded-[11px] bg-[var(--bg-body)] px-2.5 border border-black/5 dark:border-0">
                    <ListFilter className="w-[15px] h-[15px] text-[var(--text-muted)] shrink-0 mr-1.5 pointer-events-none" />
                    <select
                      aria-label="Sort or filter by stars"
                      value={sortMode}
                      onChange={(e) => setSortMode(e.target.value as SortMode)}
                      className="w-full appearance-none bg-transparent pr-4 text-[12.5px] font-medium tracking-[-0.01em] text-[var(--text-primary)] focus:outline-none cursor-pointer truncate"
                    >
                      <option value="recent" className="bg-[var(--bg-card)]">Newest</option>
                      <option value="alpha" className="bg-[var(--bg-card)]">Name (A–Z)</option>
                      <option value="favorites" className="bg-[var(--bg-card)]">Highest Rated</option>
                      <option value="stars:5" className="bg-[var(--bg-card)]">
                        5 ★{starCounts[5] > 0 ? ` (${starCounts[5]})` : ''}
                      </option>
                      <option value="stars:4" className="bg-[var(--bg-card)]">
                        4 ★{starCounts[4] > 0 ? ` (${starCounts[4]})` : ''}
                      </option>
                      <option value="stars:3" className="bg-[var(--bg-card)]">
                        3 ★{starCounts[3] > 0 ? ` (${starCounts[3]})` : ''}
                      </option>
                      <option value="stars:2" className="bg-[var(--bg-card)]">
                        2 ★{starCounts[2] > 0 ? ` (${starCounts[2]})` : ''}
                      </option>
                      <option value="stars:1" className="bg-[var(--bg-card)]">
                        1 ★{starCounts[1] > 0 ? ` (${starCounts[1]})` : ''}
                      </option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] pointer-events-none shrink-0" />
                  </div>
                </div>
              </div>

              {hasActiveFilters && (
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)] px-0.5">
                  {tagFilter && <span className="font-mono">#{tagFilter}</span>}
                  {libraryFilter !== 'all' && <span>{libraryFilter}</span>}
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-[var(--text-primary)] hover:underline font-medium"
                  >
                    Reset filters
                  </button>
                </div>
              )}

              {filteredComponents.length === 0 ? (
                <div className="rounded-[14px] border border-[var(--inset-border)] bg-[var(--bg-card)] py-16 px-6 text-center max-w-lg mx-auto">
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {components.length === 0 ? 'Your gallery is empty' : 'No matching components'}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    {components.length === 0
                      ? 'Import the curated starter components or click + to paste your own code.'
                      : 'Try clearing your active search query or filters.'}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    {components.length === 0 ? (
                      <>
                        <button
                          type="button"
                          onClick={handleSeedStarters}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-[var(--text-primary)] text-[var(--bg-body)] text-sm font-medium hover:opacity-90 transition-opacity"
                        >
                          <Sparkles className="w-4 h-4" />
                          <span>Import Starter Pack</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setImportModalOpen(true)}
                          className="px-4 py-2 rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-body)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
                        >
                          Paste Code
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={clearFilters}
                        className="px-4 py-2 rounded-[10px] bg-[var(--text-primary)] text-[var(--bg-body)] text-sm font-medium hover:opacity-90 transition-opacity"
                      >
                        Reset All Filters
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {visibleComponents.map((comp) => (
                      <ComponentCard
                        key={comp.id}
                        component={comp}
                        darkMode={darkMode}
                        collectionName={
                          comp.collectionId ? collectionMap.get(comp.collectionId)?.name : undefined
                        }
                        onSelect={handleOpenComponent}
                        onRate={handleRateComponent}
                        onTagClick={(tag) => setTagFilter((prev) => (prev === tag ? null : tag))}
                      />
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <div className="pt-4 flex items-center justify-center gap-1.5">
                      <button
                        type="button"
                        disabled={safePage <= 1}
                        onClick={() => {
                          setCurrentPage((p) => Math.max(1, p - 1));
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        aria-label="Previous page"
                        className="w-9 h-9 rounded-[11px] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors border border-black/10 dark:border-0"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      <span className="px-3 text-xs font-mono tabular-nums text-[var(--text-muted)] select-none">
                        {safePage} / {totalPages}
                      </span>

                      <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() => {
                          setCurrentPage((p) => Math.min(totalPages, p + 1));
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        aria-label="Next page"
                        className="w-9 h-9 rounded-[11px] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors border border-black/10 dark:border-0"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </main>
      </div>

      {importModalOpen && (
        <QuickImportModal
          ownerId={'gallery'}
          darkMode={darkMode}
          collections={collections}
          defaultCollectionId={
            viewScope !== 'all' && viewScope !== 'favorites' && !viewScope.startsWith('stars:')
              ? viewScope
              : undefined
          }
          onAddComponent={handleImportAdd}
          onClose={() => setImportModalOpen(false)}
        />
      )}

      {mcpModalOpen && (
        <McpConnectModal onClose={() => setMcpModalOpen(false)} />
      )}

      {exportPayload && (
        <ExportModal
          components={exportPayload.items}
          bundleTitle={exportPayload.title}
          onClose={() => setExportPayload(null)}
        />
      )}

      {collectionModal.open && (
        <CollectionModal
          initial={collectionModal.editing}
          onSave={handleSaveCollection}
          onClose={() => setCollectionModal({ open: false, editing: null })}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <VaultApp />
    </ErrorBoundary>
  );
}
