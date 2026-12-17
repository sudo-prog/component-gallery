import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  CopyPlus,
  Download,
  ExternalLink,
  Eye,
  Code2,
  MoreHorizontal,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  COMMON_LIBRARIES,
  ComponentCollection,
  ComponentItem,
  CustomPropControl,
  CustomPropType,
  FRAMEWORKS,
  FrameworkId,
  getFrameworkMeta,
  slugify,
  toPascalCase,
} from '../types/component';
import { buildSingleFileCode, parseDependencies } from '../lib/exportUtils';
import { BLUEPRINT_LIMITS } from '../lib/limits';
import { hydrateComponentSource, normalizeStarRating } from '../lib/vaultService';
import { SandboxPreview } from './SandboxPreview';

interface ComponentWorkbenchProps {
  component: ComponentItem;
  isNew: boolean;
  darkMode: boolean;
  collections: ComponentCollection[];
  onBack: () => void;
  onSave: (updated: ComponentItem, isNew: boolean) => Promise<void>;
  onDuplicate: (comp: ComponentItem) => void;
  onDelete: (comp: ComponentItem) => Promise<void>;
  onOpenExport: (comp: ComponentItem) => void;
  onTagSelect?: (tag: string) => void;
}

type PageTab = 'preview' | 'code' | 'edit';
type EditorSubTab = 'markup' | 'css' | 'script' | 'meta';

interface ScrubSliderRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (next: number) => void;
  onRemove?: () => void;
}

const ScrubSliderRow: React.FC<ScrubSliderRowProps> = ({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
  onRemove,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const touchStartRef = useRef<{ id: number; x: number; y: number } | null>(null);

  const safeMin = Number.isFinite(min) ? min : 0;
  const safeMax = Number.isFinite(max) && max > safeMin ? max : safeMin + 10;
  const safeStep = Number.isFinite(step) && step > 0 ? step : 0.1;
  const clamped = Math.min(safeMax, Math.max(safeMin, Number(value) || safeMin));
  const pct = ((clamped - safeMin) / (safeMax - safeMin)) * 100;

  const snapValue = (rawRatio: number) => {
    const ratio = Math.min(1, Math.max(0, rawRatio));
    const raw = safeMin + ratio * (safeMax - safeMin);
    const snapped = Math.round((raw - safeMin) / safeStep) * safeStep + safeMin;
    const decimals = (safeStep.toString().split('.')[1] || '').length;
    return Number(Math.min(safeMax, Math.max(safeMin, snapped)).toFixed(decimals));
  };

  const updateFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    onChange(snapValue((clientX - rect.left) / rect.width));
  };

  return (
    <div className="group relative flex items-center gap-1.5">
      <div
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={safeMin}
        aria-valuemax={safeMax}
        aria-valuenow={clamped}
        onPointerDown={(e) => {
          if (e.pointerType === 'touch') {
            touchStartRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
            return;
          }
          e.preventDefault();
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          const touchStart = touchStartRef.current;
          if (touchStart) {
            if (e.pointerId !== touchStart.id) return;
            const dx = Math.abs(e.clientX - touchStart.x);
            const dy = Math.abs(e.clientY - touchStart.y);
            if (dx < 6 && dy < 6) return;
            touchStartRef.current = null;
            if (dy >= dx) return;
            draggingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
            return;
          }
          if (!draggingRef.current) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={(e) => {
          if (touchStartRef.current && touchStartRef.current.id === e.pointerId) {
            updateFromClientX(e.clientX);
          }
          touchStartRef.current = null;
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          touchStartRef.current = null;
          draggingRef.current = false;
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
            e.preventDefault();
            onChange(Math.min(safeMax, Number((clamped + safeStep).toFixed(4))));
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
            e.preventDefault();
            onChange(Math.max(safeMin, Number((clamped - safeStep).toFixed(4))));
          }
        }}
        className="relative flex-1 h-10 rounded-[10px] bg-[var(--bg-card)] overflow-hidden select-none cursor-ew-resize touch-pan-y flex items-center justify-between px-3 focus:outline-none focus:ring-1 focus:ring-[var(--border-primary)]"
      >
        {/* Subtle tick marks matching ReactBits slider track */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-between px-3.5 opacity-20"
        >
          {Array.from({ length: 11 }).map((_, idx) => (
            <span key={idx} className="w-[1px] h-2 bg-[var(--text-muted)]" />
          ))}
        </div>

        {/* Left filled bar */}
        <div
          aria-hidden="true"
          style={{ width: `${pct}%` }}
          className="pointer-events-none absolute inset-y-0 left-0 bg-[var(--slider-fill)]"
        />

        {/* Vertical thumb indicator */}
        <div
          aria-hidden="true"
          style={{ left: `clamp(6px, ${pct}%, calc(100% - 8px))` }}
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[3px] h-3.5 rounded-full bg-[var(--slider-thumb)]"
        />

        <span className="relative z-10 text-[12.5px] text-[var(--text-muted)] pointer-events-none truncate pr-2">
          {label}
        </span>
        <span className="relative z-10 text-[12.5px] font-mono tabular-nums text-[var(--text-primary)] pointer-events-none shrink-0">
          {clamped}
          {unit || ''}
        </span>
      </div>

      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${label}`}
          className="w-7 h-7 rounded-[7px] flex items-center justify-center text-[var(--text-muted)] hover:text-red-400 transition-colors shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};

export const ComponentWorkbench: React.FC<ComponentWorkbenchProps> = ({
  component,
  isNew,
  darkMode,
  collections,
  onBack,
  onSave,
  onDuplicate,
  onDelete,
  onOpenExport,
  onTagSelect,
}) => {
  const [draft, setDraft] = useState<ComponentItem>(() => ({
    ...component,
    previewBg: darkMode ? (component.previewBg === 'grid' ? 'grid' : 'dark') : 'light',
  }));
  const [pageTab, setPageTab] = useState<PageTab>('preview');
  const [editorTab, setEditorTab] = useState<EditorSubTab>(
    component.framework === 'threejs' && !component.codeMarkup.trim() ? 'script' : 'markup',
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [tagInput, setTagInput] = useState('');
  const [customLibInput, setCustomLibInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [addingControl, setAddingControl] = useState(false);
  const [editingControls, setEditingControls] = useState(false);
  const [newPropKey, setNewPropKey] = useState('');
  const [newPropLabel, setNewPropLabel] = useState('');
  const [newPropType, setNewPropType] = useState<CustomPropType>('number');

  const menuRef = useRef<HTMLDivElement | null>(null);
  const prevDarkModeRef = useRef(darkMode);

  useEffect(() => {
    setDraft({
      ...component,
      previewBg: darkMode ? (component.previewBg === 'grid' ? 'grid' : 'dark') : 'light',
    });
    setConfirmDelete(false);
    setMenuOpen(false);
    if (component.codeMarkup.trim().length === 0 && component.framework === 'react') {
      let cancelled = false;
      hydrateComponentSource(component).then((hydrated) => {
        if (!cancelled && hydrated.codeMarkup.trim().length > 0) {
          setDraft((prev) =>
            prev.id === hydrated.id
              ? {
                  ...prev,
                  codeMarkup: hydrated.codeMarkup,
                  dependencies: hydrated.dependencies || prev.dependencies,
                }
              : prev,
          );
        }
      });
      return () => {
        cancelled = true;
      };
    }
  }, [component]);

  useEffect(() => {
    if (prevDarkModeRef.current !== darkMode) {
      prevDarkModeRef.current = darkMode;
      setDraft((prev) => ({
        ...prev,
        previewBg: darkMode ? 'dark' : 'light',
      }));
    }
  }, [darkMode]);

  useEffect(() => {
    if (!menuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [menuOpen]);

  const isDirty =
    isNew ||
    draft.title !== component.title ||
    draft.slug !== component.slug ||
    draft.description !== component.description ||
    draft.framework !== component.framework ||
    draft.collectionId !== component.collectionId ||
    draft.codeMarkup !== component.codeMarkup ||
    draft.codeCss !== component.codeCss ||
    draft.codeScript !== component.codeScript ||
    draft.dependencies !== component.dependencies ||
    draft.sourceUrl !== component.sourceUrl ||
    draft.previewBg !== component.previewBg ||
    draft.isFavorite !== component.isFavorite ||
    normalizeStarRating(draft.starRating, draft.isFavorite) !==
      normalizeStarRating(component.starRating, component.isFavorite) ||
    JSON.stringify(draft.libraries) !== JSON.stringify(component.libraries) ||
    JSON.stringify(draft.tags) !== JSON.stringify(component.tags) ||
    JSON.stringify(draft.customProps || []) !== JSON.stringify(component.customProps || []);

  const fwMeta = getFrameworkMeta(draft.framework);
  const propsList = draft.customProps ?? [];
  const deps = useMemo(
    () => parseDependencies(draft.dependencies, draft.libraries),
    [draft.dependencies, draft.libraries],
  );
  const installCmd = deps.length > 0 ? `npm install ${deps.join(' ')}` : '';
  const singleFile = useMemo(() => buildSingleFileCode(draft), [draft]);

  const liveUsageSnippet = useMemo(() => {
    const pascal = toPascalCase(draft.slug);
    if (draft.framework === 'react') {
      if (propsList.length === 0) {
        return `import ${pascal} from './${pascal}';\n\nexport default function Demo() {\n  return <${pascal} />;\n}`;
      }
      const attrLines = propsList.map((p) => {
        if (typeof p.value === 'string') return `      ${p.key}="${p.value}"`;
        return `      ${p.key}={${JSON.stringify(p.value)}}`;
      });
      return `import ${pascal} from './${pascal}';\n\nexport default function Demo() {\n  return (\n    <${pascal}\n${attrLines.join('\n')}\n    />\n  );\n}`;
    }
    return singleFile.content;
  }, [draft.framework, draft.slug, propsList, singleFile.content]);

  const handleCopy = async (key: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const normalized: ComponentItem = {
        ...draft,
        title: draft.title.trim() || 'Untitled Component',
        slug: slugify(draft.slug || draft.title),
        updatedAtMs: Date.now(),
      };
      await onSave(normalized, isNew);
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 1800);
    } finally {
      setSaving(false);
    }
  };

  const updatePropValue = (key: string, nextVal: number | string | boolean) => {
    setDraft((prev) => ({
      ...prev,
      customProps: (prev.customProps ?? []).map((p) =>
        p.key === key ? { ...p, value: nextVal } : p,
      ),
    }));
  };

  const resetAllProps = () => {
    setDraft((prev) => ({
      ...prev,
      customProps: (prev.customProps ?? []).map((p) => ({ ...p, value: p.defaultValue })),
    }));
  };

  const removeCustomProp = (key: string) => {
    setDraft((prev) => ({
      ...prev,
      customProps: (prev.customProps ?? []).filter((p) => p.key !== key),
    }));
  };

  const handleCreateCustomProp = (e: React.FormEvent) => {
    e.preventDefault();
    const key = newPropKey.trim().replace(/\s+/g, '');
    if (!key) return;
    const label = newPropLabel.trim() || key;
    const defaultVal: number | string | boolean =
      newPropType === 'number'
        ? 1
        : newPropType === 'color'
          ? '#9280ff'
          : newPropType === 'boolean'
            ? true
            : 'Sample';

    const newCtrl: CustomPropControl = {
      key: key.slice(0, 64),
      label: label.slice(0, 80),
      type: newPropType,
      value: defaultVal,
      defaultValue: defaultVal,
      ...(newPropType === 'number' ? { min: 0, max: 10, step: 0.1 } : {}),
    };

    setDraft((prev) => ({
      ...prev,
      customProps: [...(prev.customProps ?? []).filter((p) => p.key !== newCtrl.key), newCtrl].slice(
        0,
        BLUEPRINT_LIMITS.CUSTOM_PROPS_MAX,
      ),
    }));
    setNewPropKey('');
    setNewPropLabel('');
    setAddingControl(false);
  };

  const handleTabKey = (
    e: React.KeyboardEvent<HTMLTextAreaElement>,
    field: 'codeMarkup' | 'codeCss' | 'codeScript',
  ) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const value = draft[field];
      const next = value.substring(0, start) + '  ' + value.substring(end);
      setDraft((prev) => ({ ...prev, [field]: next }));
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    }
  };

  const toggleLibrary = (libId: string) => {
    setDraft((prev) => {
      const exists = prev.libraries.includes(libId);
      if (exists) return { ...prev, libraries: prev.libraries.filter((l) => l !== libId) };
      if (prev.libraries.length >= BLUEPRINT_LIMITS.ARRAY_MAX) return prev;
      return { ...prev, libraries: [...prev.libraries, libId] };
    });
  };

  const addTag = (raw: string) => {
    const clean = raw.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '');
    if (!clean) return;
    setDraft((prev) => {
      if (prev.tags.includes(clean) || prev.tags.length >= BLUEPRINT_LIMITS.ARRAY_MAX) return prev;
      return { ...prev, tags: [...prev.tags, clean.slice(0, BLUEPRINT_LIMITS.TAG_MAX_LEN)] };
    });
    setTagInput('');
  };

  const addCustomLib = (raw: string) => {
    const clean = raw.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '');
    if (!clean) return;
    setDraft((prev) => {
      if (prev.libraries.includes(clean) || prev.libraries.length >= BLUEPRINT_LIMITS.ARRAY_MAX) return prev;
      return { ...prev, libraries: [...prev.libraries, clean.slice(0, BLUEPRINT_LIMITS.TAG_MAX_LEN)] };
    });
    setCustomLibInput('');
  };

  const activeCodeField: 'codeMarkup' | 'codeCss' | 'codeScript' | null =
    editorTab === 'markup'
      ? 'codeMarkup'
      : editorTab === 'css'
        ? 'codeCss'
        : editorTab === 'script'
          ? 'codeScript'
          : null;

  return (
    <div className="w-full max-w-[760px] min-w-0 mx-auto pb-12 space-y-3.5">
      {/* Top Breadcrumb / Save Row */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Components</span>
        </button>

        <div className="flex items-center gap-2">
          {(isDirty || isNew) && (
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[9px] bg-[var(--text-primary)] text-[var(--bg-body)] text-xs font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity whitespace-nowrap"
            >
              {savedNotice ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
              <span>{saving ? 'Saving...' : savedNotice ? 'Saved' : 'Save Changes'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Hero Title + Description (tight ReactBits typography) */}
      <div className="space-y-1.5">
        <h1 className="text-[28px] sm:text-[34px] font-medium tracking-[-0.035em] text-[var(--text-primary)] leading-[1.08]">
          {draft.title}
        </h1>

        {draft.description && (
          <p className="text-[13px] sm:text-[14px] text-[var(--text-muted)] max-w-2xl leading-[1.5]">
            {draft.description}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-0.5 text-[11.5px] text-[var(--text-dimmed)]">
          <span>{fwMeta.label}</span>
          {draft.libraries.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>{draft.libraries.join(' · ')}</span>
            </>
          )}
          {draft.sourceUrl && (
            <>
              <span aria-hidden="true">·</span>
              <a
                href={draft.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:underline"
              >
                <span>Reference</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </>
          )}
          {draft.tags.slice(0, 5).map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                if (onTagSelect) {
                  onTagSelect(tag);
                  onBack();
                }
              }}
              className="font-mono hover:text-[var(--text-primary)] transition-colors"
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Segmented Control Bar: Preview | Code + "..." Menu (exact 34px/36px proportions) */}
      <div className="flex items-center justify-between gap-2 pt-0.5">
        <div className="flex-1 sm:flex-none sm:w-[210px] grid grid-cols-2 p-[3px] rounded-[10px] bg-[var(--bg-card)] border border-[var(--inset-border)]">
          <button
            type="button"
            onClick={() => setPageTab('preview')}
            className={`inline-flex items-center justify-center gap-1.5 h-[28px] rounded-[7px] text-[12px] font-medium transition-colors ${
              pageTab === 'preview'
                ? 'bg-[var(--bg-elevated)] border border-[var(--inset-border)] text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Preview</span>
          </button>
          <button
            type="button"
            onClick={() => setPageTab('code')}
            className={`inline-flex items-center justify-center gap-1.5 h-[28px] rounded-[7px] text-[12px] font-medium transition-colors ${
              pageTab === 'code'
                ? 'bg-[var(--bg-elevated)] border border-[var(--inset-border)] text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Code</span>
          </button>
        </div>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Component options"
            className={`w-[34px] h-[34px] rounded-[10px] border border-[var(--inset-border)] flex items-center justify-center transition-colors ${
              pageTab === 'edit' || menuOpen
                ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                : 'bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
            }`}
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-48 rounded-[12px] bg-[var(--bg-elevated)] border border-[var(--inset-border)] shadow-2xl p-1.5 z-40">
              <button
                type="button"
                onClick={() => {
                  setPageTab('edit');
                  setMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
              >
                <Pencil className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                <span>Edit Source & Tags</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenExport(draft);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                <span>Export to Project</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const curRating = normalizeStarRating(draft.starRating, draft.isFavorite);
                  const nextRating = curRating > 0 ? 0 : 5;
                  setDraft((prev) => ({
                    ...prev,
                    starRating: nextRating,
                    isFavorite: nextRating > 0,
                  }));
                  setMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
              >
                <Star
                  className={`w-3.5 h-3.5 ${
                    normalizeStarRating(draft.starRating, draft.isFavorite) > 0
                      ? 'fill-[var(--text-primary)] text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)]'
                  }`}
                />
                <span>
                  {normalizeStarRating(draft.starRating, draft.isFavorite) > 0
                    ? `Clear Stars (${normalizeStarRating(draft.starRating, draft.isFavorite)}★)`
                    : 'Rate 5 Stars'}
                </span>
              </button>

              {!isNew && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onDuplicate(draft);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
                >
                  <CopyPlus className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  <span>Duplicate</span>
                </button>
              )}

              {!isNew && (
                <div className="my-1 border-t border-[var(--inset-divider)]" />
              )}

              {!isNew && !confirmDelete && (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-xs font-medium text-rose-400 hover:bg-rose-500/10 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              )}

              {!isNew && confirmDelete && (
                <div className="p-1.5 space-y-1.5">
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={async () => {
                      setDeleting(true);
                      try {
                        await onDelete(draft);
                      } finally {
                        setDeleting(false);
                      }
                    }}
                    className="w-full px-3 py-1.5 rounded-[8px] bg-rose-600 text-white text-xs font-medium hover:bg-rose-500"
                  >
                    {deleting ? 'Deleting...' : 'Confirm Delete'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="w-full px-3 py-1.5 rounded-[8px] text-xs text-[var(--text-muted)] hover:bg-[var(--bg-hover)]"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* TAB 1: Expanded Preview + Customize Frame (.skel-frame 4px pad, 12px inner inset, 40px full-width rows) */}
      {pageTab === 'preview' && (
        <div className="space-y-4">
          <SandboxPreview
            component={draft}
            backdrop={draft.previewBg}
            onBackdropChange={(bg) => setDraft((prev) => ({ ...prev, previewBg: bg }))}
            minHeightClass="h-[340px] sm:h-[420px]"
          />

          <section className="rounded-[14px] bg-[var(--bg-card)] border border-[var(--border-subtle)] dark:border-transparent p-1">
            <div className="flex items-center justify-between gap-3 h-[44px] px-3.5 pb-0.5">
              <h2 className="text-[14px] font-medium text-[var(--text-primary)]">
                Customize
              </h2>

              <div className="flex items-center gap-0.5">
                {propsList.length > 0 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setEditingControls((v) => !v)}
                      aria-label="Toggle remove controls"
                      className={`w-7 h-7 rounded-[7px] flex items-center justify-center transition-colors ${
                        editingControls
                          ? 'bg-[var(--bg-hover)] text-[var(--text-primary)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                      }`}
                    >
                      <Pencil className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={resetAllProps}
                      aria-label="Reset settings"
                      className="w-7 h-7 rounded-[7px] hover:bg-[var(--bg-hover)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setAddingControl((v) => !v)}
                  aria-label="Add control"
                  className="w-7 h-7 rounded-[7px] hover:bg-[var(--bg-hover)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {addingControl && (
              <form
                onSubmit={handleCreateCustomProp}
                className="grid grid-cols-1 sm:grid-cols-4 gap-1.5 p-2.5 mb-1 rounded-[9px] bg-[var(--bg-body)] border border-[var(--inset-border)]"
              >
                <input
                  type="text"
                  required
                  value={newPropKey}
                  onChange={(e) => setNewPropKey(e.target.value)}
                  placeholder="Prop key (e.g. speed)"
                  className="px-2.5 py-1.5 rounded-[8px] border border-[var(--inset-border)] bg-[var(--bg-card)] font-mono text-[16px] sm:text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)]"
                />
                <input
                  type="text"
                  value={newPropLabel}
                  onChange={(e) => setNewPropLabel(e.target.value)}
                  placeholder="Label (e.g. Speed)"
                  className="px-2.5 py-1.5 rounded-[8px] border border-[var(--inset-border)] bg-[var(--bg-card)] text-[16px] sm:text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)]"
                />
                <select
                  value={newPropType}
                  onChange={(e) => setNewPropType(e.target.value as CustomPropType)}
                  className="px-2.5 py-1.5 rounded-[8px] border border-[var(--inset-border)] bg-[var(--bg-card)] text-[16px] sm:text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)]"
                >
                  <option value="number">Slider (Number)</option>
                  <option value="color">Color Picker</option>
                  <option value="boolean">Toggle (Boolean)</option>
                  <option value="text">Text Input</option>
                </select>
                <div className="flex items-center gap-1.5">
                  <button
                    type="submit"
                    className="flex-1 px-3 py-1.5 rounded-[8px] bg-[var(--text-primary)] text-[var(--bg-body)] text-xs font-semibold hover:opacity-90"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => setAddingControl(false)}
                    className="w-7 h-7 rounded-[7px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}

            <div className="rounded-[9px] bg-[var(--bg-body)] border border-[var(--inset-border)] p-2.5 space-y-2">
              {propsList.length === 0 ? (
                <div className="py-5 text-center text-xs text-[var(--text-muted)]">
                  No controls yet. Click + above to bind colors, sliders, or switches.
                </div>
              ) : (
                propsList.map((ctrl) => {
                  if (ctrl.type === 'number') {
                    return (
                      <ScrubSliderRow
                        key={ctrl.key}
                        label={ctrl.label}
                        value={Number(ctrl.value)}
                        min={ctrl.min ?? 0}
                        max={ctrl.max ?? 10}
                        step={ctrl.step ?? 0.1}
                        unit={ctrl.unit}
                        onChange={(next) => updatePropValue(ctrl.key, next)}
                        onRemove={editingControls ? () => removeCustomProp(ctrl.key) : undefined}
                      />
                    );
                  }

                  if (ctrl.type === 'color') {
                    return (
                      <div key={ctrl.key} className="flex items-center gap-1.5">
                        <div className="flex-1 h-10 rounded-[10px] bg-[var(--bg-card)] px-3 flex items-center justify-between gap-3">
                          <span className="text-[12.5px] text-[var(--text-muted)] truncate">
                            {ctrl.label}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <label className="relative w-[22px] h-[22px] rounded-[6px] overflow-hidden border border-[var(--inset-border)] cursor-pointer shrink-0">
                              <input
                                type="color"
                                value={String(ctrl.value)}
                                onChange={(e) => updatePropValue(ctrl.key, e.target.value)}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                              />
                              <span
                                style={{ backgroundColor: String(ctrl.value) }}
                                className="block w-full h-full"
                              />
                            </label>
                            <input
                              type="text"
                              value={String(ctrl.value)}
                              onChange={(e) => updatePropValue(ctrl.key, e.target.value)}
                              className="w-[78px] h-[26px] px-2 rounded-[7px] border border-[var(--inset-border)] bg-[var(--bg-body)] font-mono text-[11.5px] text-center text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)]"
                            />
                          </div>
                        </div>
                        {editingControls && (
                          <button
                            type="button"
                            onClick={() => removeCustomProp(ctrl.key)}
                            aria-label={`Remove ${ctrl.label}`}
                            className="w-7 h-7 rounded-[7px] flex items-center justify-center text-[var(--text-muted)] hover:text-red-400 transition-colors shrink-0"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  }

                  if (ctrl.type === 'boolean') {
                    const checked = Boolean(ctrl.value);
                    return (
                      <div key={ctrl.key} className="flex items-center gap-1.5">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={checked}
                          onClick={() => updatePropValue(ctrl.key, !checked)}
                          className="flex-1 h-10 rounded-[10px] bg-[var(--bg-card)] px-3 flex items-center justify-between gap-3 text-left"
                        >
                          <span className="text-[12.5px] text-[var(--text-muted)] truncate">
                            {ctrl.label}
                          </span>
                          <span
                            style={{
                              backgroundColor: checked
                                ? 'var(--switch-track-checked)'
                                : 'var(--switch-track)',
                            }}
                            className={`w-[36px] h-[20px] rounded-full p-[3px] transition-colors flex items-center shrink-0 ${
                              checked ? 'justify-end' : 'justify-start'
                            }`}
                          >
                            <span
                              style={{
                                backgroundColor: checked
                                  ? 'var(--switch-knob-checked)'
                                  : 'var(--switch-knob)',
                              }}
                              className="w-[14px] h-[14px] rounded-full transition-transform"
                            />
                          </span>
                        </button>
                        {editingControls && (
                          <button
                            type="button"
                            onClick={() => removeCustomProp(ctrl.key)}
                            aria-label={`Remove ${ctrl.label}`}
                            className="w-7 h-7 rounded-[7px] flex items-center justify-center text-[var(--text-muted)] hover:text-red-400 transition-colors shrink-0"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  }

                  return (
                    <div key={ctrl.key} className="flex items-center gap-1.5">
                      <div className="flex-1 h-10 rounded-[10px] bg-[var(--bg-card)] px-3 flex items-center justify-between gap-3">
                        <span className="text-[12.5px] text-[var(--text-muted)] truncate">
                          {ctrl.label}
                        </span>
                        <input
                          type="text"
                          value={String(ctrl.value)}
                          onChange={(e) => updatePropValue(ctrl.key, e.target.value)}
                          className="w-32 h-[26px] px-2 rounded-[7px] border border-[var(--inset-border)] bg-[var(--bg-body)] text-[12px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)]"
                        />
                      </div>
                      {editingControls && (
                        <button
                          type="button"
                          onClick={() => removeCustomProp(ctrl.key)}
                          aria-label={`Remove ${ctrl.label}`}
                          className="w-7 h-7 rounded-[7px] flex items-center justify-center text-[var(--text-muted)] hover:text-red-400 transition-colors shrink-0"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: Installation, Usage & Code */}
      {pageTab === 'code' && (
        <div className="space-y-4">
          {installCmd && (
            <div className="rounded-[14px] border border-[var(--inset-border)] bg-[var(--bg-card)] overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--inset-divider)]">
                <span className="text-xs font-medium text-[var(--text-muted)]">
                  Installation
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('install', installCmd)}
                  className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  {copiedKey === 'install' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'install' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="p-4 font-mono text-xs text-[var(--text-primary)] bg-[var(--bg-body)] overflow-x-auto">
                {installCmd}
              </pre>
            </div>
          )}

          {draft.framework === 'react' && propsList.length > 0 && (
            <div className="rounded-[14px] border border-[var(--inset-border)] bg-[var(--bg-card)] overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--inset-divider)]">
                <span className="text-xs font-medium text-[var(--text-muted)]">
                  Usage
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('usage', liveUsageSnippet)}
                  className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  {copiedKey === 'usage' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'usage' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)] bg-[var(--bg-body)] overflow-x-auto">
                {liveUsageSnippet}
              </pre>
            </div>
          )}

          <div className="rounded-[14px] border border-[var(--inset-border)] bg-[var(--bg-card)] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--inset-divider)]">
              <span className="text-xs font-mono text-[var(--text-muted)]">
                {singleFile.filename}
              </span>
              <button
                type="button"
                onClick={() => handleCopy('source', singleFile.content)}
                className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                {copiedKey === 'source' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'source' ? 'Copied' : 'Copy Code'}</span>
              </button>
            </div>
            <pre className="p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)] bg-[var(--bg-body)] overflow-x-auto max-h-[540px]">
              {singleFile.content}
            </pre>
          </div>
        </div>
      )}

      {/* TAB 3: Edit Source & Tags */}
      {pageTab === 'edit' && (
        <div className="rounded-[14px] border border-[var(--inset-border)] bg-[var(--bg-card)] overflow-hidden">
          <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-[var(--inset-divider)] overflow-x-auto">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setEditorTab('markup')}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-medium transition-colors whitespace-nowrap ${
                  editorTab === 'markup'
                    ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {fwMeta.markupLabel}
              </button>
              <button
                type="button"
                onClick={() => setEditorTab('css')}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-medium transition-colors whitespace-nowrap ${
                  editorTab === 'css'
                    ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                Styles (CSS)
              </button>
              <button
                type="button"
                onClick={() => setEditorTab('script')}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-medium transition-colors whitespace-nowrap ${
                  editorTab === 'script'
                    ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {fwMeta.scriptLabel}
              </button>
              <button
                type="button"
                onClick={() => setEditorTab('meta')}
                className={`px-3 py-1.5 rounded-[8px] text-xs font-medium transition-colors whitespace-nowrap ${
                  editorTab === 'meta'
                    ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                Settings & Tags
              </button>
            </div>
          </div>

          {activeCodeField ? (
            <textarea
              spellCheck={false}
              rows={20}
              value={draft[activeCodeField]}
              onKeyDown={(e) => handleTabKey(e, activeCodeField)}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  [activeCodeField]: e.target.value,
                }))
              }
              placeholder={`Write ${editorTab} code here...`}
              className="code-editor w-full p-4 bg-[var(--bg-body)] font-mono text-[13px] leading-6 text-[var(--text-primary)] focus:outline-none resize-y min-h-[420px]"
            />
          ) : (
            <div className="p-5 space-y-5 bg-[var(--bg-body)]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                    Title
                  </label>
                  <input
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.TITLE_MAX}
                    value={draft.title}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        title: e.target.value,
                        slug: isNew ? slugify(e.target.value) : prev.slug,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-card)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                    Export File Slug
                  </label>
                  <input
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.SLUG_MAX}
                    value={draft.slug}
                    onChange={(e) => setDraft((prev) => ({ ...prev, slug: slugify(e.target.value) }))}
                    className="w-full px-3 py-2 rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-card)] font-mono text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                    Framework / Target
                  </label>
                  <select
                    value={draft.framework}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, framework: e.target.value as FrameworkId }))
                    }
                    className="w-full px-3 py-2 rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-card)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)]"
                  >
                    {FRAMEWORKS.map((fw) => (
                      <option key={fw.id} value={fw.id}>
                        {fw.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                    Category
                  </label>
                  <select
                    value={draft.collectionId || ''}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        collectionId: e.target.value || undefined,
                      }))
                    }
                    className="w-full px-3 py-2 rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-card)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)]"
                  >
                    <option value="">Uncategorized</option>
                    {collections.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                  Description
                </label>
                <textarea
                  rows={2}
                  maxLength={BLUEPRINT_LIMITS.DESC_MAX}
                  value={draft.description}
                  onChange={(e) => setDraft((prev) => ({ ...prev, description: e.target.value }))}
                  className="w-full px-3 py-2 rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-card)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)] resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                  Original Website URL (optional)
                </label>
                <input
                  type="url"
                  maxLength={BLUEPRINT_LIMITS.SOURCE_URL_MAX}
                  value={draft.sourceUrl || ''}
                  onChange={(e) => setDraft((prev) => ({ ...prev, sourceUrl: e.target.value }))}
                  placeholder="https://reactbits.dev/..."
                  className="w-full px-3 py-2 rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-card)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-2">
                  CSS & Animation Libraries
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {COMMON_LIBRARIES.map((lib) => {
                    const active = draft.libraries.includes(lib.id);
                    return (
                      <button
                        key={lib.id}
                        type="button"
                        onClick={() => toggleLibrary(lib.id)}
                        className={`px-3 py-1.5 rounded-[8px] text-xs font-medium border transition-colors ${
                          active
                            ? 'bg-[var(--text-primary)] border-[var(--text-primary)] text-[var(--bg-body)]'
                            : 'border-[var(--inset-border)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {lib.label}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="text"
                    value={customLibInput}
                    onChange={(e) => setCustomLibInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomLib(customLibInput);
                      }
                    }}
                    placeholder="Add custom library..."
                    className="flex-1 px-3 py-1.5 rounded-[8px] border border-[var(--inset-border)] bg-[var(--bg-card)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)]"
                  />
                  <button
                    type="button"
                    onClick={() => addCustomLib(customLibInput)}
                    className="px-2.5 py-1.5 rounded-[8px] border border-[var(--inset-border)] bg-[var(--bg-card)] text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-2">
                  Tags ({draft.tags.length}/{BLUEPRINT_LIMITS.ARRAY_MAX})
                </label>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {draft.tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          tags: prev.tags.filter((t) => t !== tag),
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-muted)] hover:text-rose-400"
                    >
                      <span>#{tag}</span>
                      <X className="w-3 h-3" />
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ',') {
                        e.preventDefault();
                        addTag(tagInput);
                      }
                    }}
                    placeholder="Add tag and press Enter..."
                    className="flex-1 px-3 py-1.5 rounded-[8px] border border-[var(--inset-border)] bg-[var(--bg-card)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)]"
                  />
                  <button
                    type="button"
                    onClick={() => addTag(tagInput)}
                    className="px-3 py-1.5 rounded-[8px] border border-[var(--inset-border)] bg-[var(--bg-card)] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    Add
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">
                  npm Dependencies
                </label>
                <input
                  type="text"
                  maxLength={BLUEPRINT_LIMITS.DEPS_MAX}
                  value={draft.dependencies}
                  onChange={(e) => setDraft((prev) => ({ ...prev, dependencies: e.target.value }))}
                  className="w-full px-3 py-2 rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-card)] font-mono text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)]"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
