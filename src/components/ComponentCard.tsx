import React, { useEffect, useRef, useState } from 'react';
import { Copy, Check, Download } from 'lucide-react';
import { ComponentItem, getFrameworkMeta } from '../types/component';
import { buildSingleFileCode, downloadComponentFile } from '../lib/exportUtils';
import { hydrateComponentSource, normalizeStarRating } from '../lib/vaultService';
import { SandboxPreview } from './SandboxPreview';
import { StarRatingControl } from './StarRatingControl';

interface ComponentCardProps {
  component: ComponentItem;
  collectionName?: string;
  darkMode: boolean;
  onSelect: (comp: ComponentItem) => void;
  onRate: (comp: ComponentItem, nextRating: number) => void;
  onTagClick: (tag: string) => void;
}

const DOUBLE_TAP_WINDOW_MS = 290;

export const ComponentCard: React.FC<ComponentCardProps> = ({
  component,
  collectionName,
  darkMode,
  onSelect,
  onRate,
}) => {
  const [copied, setCopied] = useState(false);
  const [inView, setInView] = useState(false);
  const [hydratedSource, setHydratedSource] = useState<{ codeMarkup: string; dependencies: string } | null>(
    null,
  );

  const lastTapMsRef = useRef(0);
  const cardRef = useRef<HTMLElement | null>(null);
  const expandedRef = useRef(false);
  const resolvedRef = useRef<ComponentItem>(component);

  const fwMeta = getFrameworkMeta(component.framework);

  const resolvedComponent: ComponentItem =
    component.codeMarkup.trim().length > 0 || !hydratedSource
      ? component
      : {
          ...component,
          codeMarkup: hydratedSource.codeMarkup,
          dependencies: hydratedSource.dependencies || component.dependencies,
        };

  resolvedRef.current = resolvedComponent;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
        }
      },
      { rootMargin: '160px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (resolvedComponent.codeMarkup.trim().length > 0 || !fwMeta.livePreviewSupported) {
      return;
    }
    let cancelled = false;
    hydrateComponentSource(component).then((next) => {
      if (!cancelled && next.codeMarkup.trim().length > 0) {
        setHydratedSource({ codeMarkup: next.codeMarkup, dependencies: next.dependencies });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [component.id, component.slug, resolvedComponent.codeMarkup, fwMeta.livePreviewSupported]);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (!e.data || e.data.type !== 'GALLERY_IFRAME_TAP' || e.data.id !== component.id) return;
      const now = Date.now();
      const isDouble = now - lastTapMsRef.current <= DOUBLE_TAP_WINDOW_MS;
      if (isDouble) {
        lastTapMsRef.current = 0;
        onSelect(resolvedRef.current);
        return;
      }
      lastTapMsRef.current = now;
      if (!expandedRef.current) {
        expandedRef.current = true;
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [component.id, onSelect]);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const full = await hydrateComponentSource(resolvedComponent);
    const { content } = buildSingleFileCode(full);
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleExportFile = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const full = await hydrateComponentSource(resolvedComponent);
    downloadComponentFile(full);
  };

  const subtitle = collectionName
    ? `${collectionName.split(' ')[0]} · ${fwMeta.label}`
    : fwMeta.label;

  const cardBackdrop = darkMode
    ? component.previewBg === 'grid'
      ? 'grid'
      : 'dark'
    : 'light';

  const starRating = normalizeStarRating(component.starRating, component.isFavorite);

  return (
    <article
      ref={cardRef}
      onClick={() => onSelect(component)}
      className="group cursor-pointer flex flex-col rounded-[22px] bg-[var(--bg-card)] hover:bg-[var(--bg-elevated)]/80 p-[6px] transition-colors min-w-0 border border-black/10 dark:border-0"
    >
      {/* Inner Live Preview Well matching ReactBits (.browse-card-well: 190px height, 16px radius) */}
      <div className="relative h-[190px] w-full rounded-[16px] bg-[var(--bg-body)] border border-[var(--preview-border)] overflow-hidden">
        {inView && fwMeta.livePreviewSupported && resolvedComponent.codeMarkup.trim().length > 0 ? (
          <div className="w-full h-full pointer-events-auto">
            <SandboxPreview
              component={resolvedComponent}
              backdrop={cardBackdrop}
              compact
            />
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center p-4 text-xs font-mono text-[var(--text-muted)]">
            {fwMeta.label}
          </div>
        )}

        {/* Top-left Pill matching ReactBits badge */}
        <span className="absolute top-2.5 left-2.5 z-10 px-2 py-[2px] rounded-[6px] bg-[var(--surface-ghost)] text-[10px] font-medium tracking-[0.02em] uppercase text-[var(--text-primary)]">
          {component.framework}
        </span>

        {/* Top-right 5-Star Tap / Hold-and-Drag Rating Widget */}
        <div
          className="absolute top-2.5 right-2.5 z-20"
          onClick={(e) => e.stopPropagation()}
          onDoubleClick={(e) => e.stopPropagation()}
        >
          <StarRatingControl
            value={starRating}
            onChange={(nextRating) => onRate(resolvedComponent, nextRating)}
          />
        </div>
      </div>

      {/* Exact ReactBits Card Caption (px-2.5 pt-3 pb-2, 14.5px title, 12px dim subtitle) */}
      <div className="flex items-center justify-between gap-2 px-2.5 pt-3 pb-2">
        <div className="min-w-0">
          <h3 className="text-[14.5px] font-medium leading-[1.25] tracking-[-0.25px] text-[var(--text-primary)] truncate">
            {component.title}
          </h3>
          <p className="mt-[3px] text-[12px] font-medium text-[var(--text-dimmed)] truncate leading-tight">
            {subtitle}
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-0.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy component code"
            className="w-7 h-7 rounded-[7px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={handleExportFile}
            aria-label="Download component file"
            className="w-7 h-7 rounded-[7px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
