import React, { useEffect, useRef, useState } from 'react';
import { Check, Link2, Loader2, X } from 'lucide-react';
import type { AnalyzedComponentSetup } from '../workers/componentAnalyzer.worker';
import { ComponentCollection, ComponentItem, getFrameworkMeta, slugify } from '../types/component';
import { generateComponentId } from '../lib/vaultService';

interface QuickImportModalProps {
  ownerId: string;
  darkMode: boolean;
  collections: ComponentCollection[];
  defaultCollectionId?: string;
  onAddComponent: (item: ComponentItem) => Promise<void>;
  onClose: () => void;
}

export const QuickImportModal: React.FC<QuickImportModalProps> = ({
  ownerId,
  darkMode,
  collections,
  defaultCollectionId,
  onAddComponent,
  onClose,
}) => {
  const [rawCode, setRawCode] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [collectionId, setCollectionId] = useState(defaultCollectionId || '');
  const [userSelectedCollection, setUserSelectedCollection] = useState(Boolean(defaultCollectionId));
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState<AnalyzedComponentSetup | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const workerRef = useRef<Worker | null>(null);
  const requestIdRef = useRef(0);

  useEffect(() => {
    const worker = new Worker(
      new URL('../workers/componentAnalyzer.worker.ts', import.meta.url),
      { type: 'module' },
    );
    worker.onmessage = (event: MessageEvent<{ requestId: number; result: AnalyzedComponentSetup | null }>) => {
      if (event.data.requestId !== requestIdRef.current) return;
      const res = event.data.result;
      setAnalyzed(res);
      if (res && !userSelectedCollection) {
        const matched = collections.find(
          (c) => c.name.toLowerCase() === res.suggestedCategory.toLowerCase(),
        );
        if (matched) setCollectionId(matched.id);
      }
      setAnalyzing(false);
    };
    workerRef.current = worker;

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, [collections, userSelectedCollection]);

  useEffect(() => {
    const trimmed = rawCode.trim();
    if (!trimmed) {
      setAnalyzed(null);
      setAnalyzing(false);
      return;
    }
    setAnalyzing(true);
    const nextId = ++requestIdRef.current;
    const timer = window.setTimeout(() => {
      workerRef.current?.postMessage({
        requestId: nextId,
        code: rawCode,
        sourceUrl,
        defaultBackdrop: darkMode ? 'dark' : 'light',
      });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [rawCode, sourceUrl, darkMode]);

  const isReady = Boolean(analyzed && !analyzing && rawCode.trim().length > 0);

  const handleConfirmAdd = async () => {
    if (!isReady || !analyzed || submitting) return;
    setSubmitting(true);
    try {
      const now = Date.now();
      const newItem: ComponentItem = {
        id: generateComponentId('comp'),
        ownerId: 'gallery',
        title: analyzed.title,
        slug: slugify(analyzed.slug || analyzed.title),
        description: analyzed.description,
        framework: analyzed.framework,
        libraries: analyzed.libraries,
        tags: analyzed.tags,
        collectionId: collectionId || undefined,
        codeMarkup: analyzed.codeMarkup,
        codeCss: analyzed.codeCss,
        codeScript: analyzed.codeScript,
        dependencies: analyzed.dependencies,
        sourceUrl: analyzed.sourceUrl,
        customProps: analyzed.customProps,
        previewBg: analyzed.previewBg,
        isFavorite: false,
        createdAtMs: now,
        updatedAtMs: now,
      };
      await onAddComponent(newItem);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
      <div className="w-full max-w-2xl rounded-[14px] border border-[var(--inset-border)] bg-[var(--bg-card)] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--inset-divider)]">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            New Component
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close popup"
            className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 overflow-y-auto flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2 relative">
              <Link2 className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="url"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                placeholder="Original URL (optional, e.g. https://reactbits.dev/micro/activity-ribbon)"
                className="w-full pl-9 pr-3 py-2 rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-body)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--border-primary)]"
              />
            </div>

            <select
              aria-label="Target category"
              value={collectionId}
              onChange={(e) => {
                setCollectionId(e.target.value);
                setUserSelectedCollection(true);
              }}
              className="px-3 py-2 rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-body)] text-xs text-[var(--text-primary)] focus:outline-none focus:border-[var(--border-primary)]"
            >
              <option value="">Uncategorized</option>
              {collections.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <textarea
              autoFocus
              rows={11}
              spellCheck={false}
              value={rawCode}
              onChange={(e) => setRawCode(e.target.value)}
              placeholder="Paste React TSX, HTML/CSS/JS, Three.js, GSAP, Vue SFC, or GLSL shader code here..."
              className="code-editor w-full p-4 rounded-[12px] border border-[var(--inset-border)] bg-[var(--bg-body)] font-mono text-xs leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--border-primary)] resize-y min-h-[220px]"
            />
          </div>

          {analyzed && (
            <div className="rounded-[12px] border border-[var(--inset-border)] bg-[var(--bg-body)] p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <input
                  type="text"
                  value={analyzed.title}
                  onChange={(e) =>
                    setAnalyzed((prev) =>
                      prev ? { ...prev, title: e.target.value, slug: slugify(e.target.value) } : prev,
                    )
                  }
                  className="bg-transparent text-sm font-semibold text-[var(--text-primary)] focus:outline-none border-b border-transparent focus:border-[var(--border-primary)]"
                />
                <span className="text-xs text-[var(--text-muted)]">
                  {getFrameworkMeta(analyzed.framework).label}
                  {analyzed.libraries.length > 0 ? ` · ${analyzed.libraries.join(' · ')}` : ''}
                </span>
              </div>

              <input
                type="text"
                value={analyzed.description}
                onChange={(e) =>
                  setAnalyzed((prev) => (prev ? { ...prev, description: e.target.value } : prev))
                }
                className="w-full bg-transparent text-xs text-[var(--text-muted)] focus:outline-none border-b border-transparent focus:border-[var(--border-primary)]"
              />

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-1 text-xs font-mono text-[var(--text-muted)]">
                {analyzed.tags.map((tag) => (
                  <span key={tag}>#{tag}</span>
                ))}
                {analyzed.customProps.length > 0 && (
                  <span className="text-[var(--text-primary)] font-sans ml-auto tabular-nums">
                    {analyzed.customProps.length} customizable control
                    {analyzed.customProps.length === 1 ? '' : 's'} detected
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer with Grey -> Green Tick Icon */}
        <div className="flex items-center justify-between px-5 py-3.5 border-t border-[var(--inset-divider)] bg-[var(--bg-body)]">
          <span className="text-xs text-[var(--text-muted)]">
            {analyzing
              ? 'Configuring environment & tags...'
              : isReady
                ? 'Environment & tags ready'
                : 'Paste code to auto-configure'}
          </span>

          <button
            type="button"
            disabled={!isReady || submitting}
            onClick={handleConfirmAdd}
            aria-label="Add component to gallery"
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 ${
              isReady
                ? 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-md shadow-emerald-500/25 cursor-pointer'
                : 'bg-[var(--bg-elevated)] text-[var(--text-muted)] cursor-not-allowed'
            }`}
          >
            {analyzing || submitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Check className="w-5 h-5 stroke-[2.5]" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
