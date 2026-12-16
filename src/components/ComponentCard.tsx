import React, { useEffect, useRef, useState } from 'react';
import { Heart, Copy, Check, Download } from 'lucide-react';
import { ComponentItem, getFrameworkMeta } from '../types/component';
import { buildSingleFileCode, downloadComponentFile } from '../lib/exportUtils';
import { SandboxPreview } from './SandboxPreview';

interface ComponentCardProps {
  component: ComponentItem;
  collectionName?: string;
  darkMode: boolean;
  onSelect: (comp: ComponentItem) => void;
  onToggleFavorite: (comp: ComponentItem) => void;
  onTagClick: (tag: string) => void;
}

export const ComponentCard: React.FC<ComponentCardProps> = ({
  component,
  collectionName,
  darkMode,
  onSelect,
  onToggleFavorite,
}) => {
  const [copied, setCopied] = useState(false);
  const [inView, setInView] = useState(false);
  const cardRef = useRef<HTMLElement | null>(null);
  const fwMeta = getFrameworkMeta(component.framework);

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

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const { content } = buildSingleFileCode(component);
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleExportFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    downloadComponentFile(component);
  };

  const subtitle = collectionName
    ? `${collectionName.split(' ')[0]} · ${fwMeta.label}`
    : fwMeta.label;

  const cardBackdrop = darkMode
    ? component.previewBg === 'grid'
      ? 'grid'
      : 'dark'
    : 'light';

  return (
    <article
      ref={cardRef}
      onClick={() => onSelect(component)}
      className="group cursor-pointer flex flex-col rounded-[22px] bg-[var(--bg-card)] hover:bg-[var(--bg-elevated)]/80 p-[6px] transition-colors min-w-0 border border-black/10 dark:border-0"
    >
      {/* Inner Live Preview Well matching ReactBits (.browse-card-well: 190px height, 16px radius) */}
      <div className="relative h-[190px] w-full rounded-[16px] bg-[var(--bg-body)] border border-[var(--preview-border)] overflow-hidden">
        {inView && fwMeta.livePreviewSupported ? (
          <div className="w-full h-full pointer-events-none">
            <SandboxPreview
              component={component}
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

        {/* Top-right Favorite Heart Button */}
        <button
          type="button"
          aria-label={component.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(component);
          }}
          className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-[9px] bg-[var(--bg-card)] hover:bg-[var(--bg-hover)] flex items-center justify-center transition-colors border border-black/10 dark:border-0"
        >
          <Heart
            className={`w-3.5 h-3.5 transition-colors ${
              component.isFavorite
                ? 'fill-[var(--text-primary)] text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          />
        </button>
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
