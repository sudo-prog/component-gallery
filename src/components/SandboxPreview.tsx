import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Monitor,
  Tablet,
  Smartphone,
  RotateCw,
  Sun,
  Moon,
  Grid,
  AlertTriangle,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { buildPropsRecord, buildSandboxHtml } from '../lib/sandboxBuilder';
import { ComponentItem, PreviewBackdrop } from '../types/component';

interface SandboxPreviewProps {
  component: Pick<
    ComponentItem,
    'id' | 'title' | 'slug' | 'isStarter' | 'framework' | 'libraries' | 'codeMarkup' | 'codeCss' | 'codeScript' | 'customProps' | 'demoHints' | 'collectionId'
  >;
  backdrop: PreviewBackdrop;
  onBackdropChange?: (bg: PreviewBackdrop) => void;
  minHeightClass?: string;
  compact?: boolean;
  embedded?: boolean;
}

type ViewportSize = 'desktop' | 'tablet' | 'mobile';

export const SandboxPreview: React.FC<SandboxPreviewProps> = ({
  component,
  backdrop,
  onBackdropChange,
  minHeightClass = 'h-[380px] sm:h-[460px]',
  compact = false,
  embedded = false,
}) => {
  const [viewport, setViewport] = useState<ViewportSize>('desktop');
  const [reloadKey, setReloadKey] = useState(0);
  const [sandboxError, setSandboxError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const compactRef = useRef(compact);
  compactRef.current = compact;

  const requiresStaticHtmlRebuild =
    component.framework === 'html' && !(component.codeScript || '').includes('gallery:props');

  const staticPropsKey = useMemo(
    () =>
      requiresStaticHtmlRebuild
        ? JSON.stringify((component.customProps || []).map((p) => [p.key, p.value]))
        : '',
    [requiresStaticHtmlRebuild, component.customProps],
  );

  // Embedded gallery cards should not rebuild srcDoc on theme or compact toggle:
  // both are pushed smoothly via postMessage so cards never flicker or reset state.
  const initialThemeRef = useRef<PreviewBackdrop>(backdrop);
  const effectiveBackdrop = embedded ? initialThemeRef.current : backdrop;

  const compiledHtml = useMemo(
    () => buildSandboxHtml(component, effectiveBackdrop, buildPropsRecord(component.customProps), compactRef.current),
    [
      component.id,
      component.framework,
      component.libraries,
      component.codeMarkup,
      component.codeCss,
      component.codeScript,
      effectiveBackdrop,
      staticPropsKey,
    ],
  );

  const [debouncedHtml, setDebouncedHtml] = useState<string>(compiledHtml);
  const isFirstRenderRef = useRef(true);

  useEffect(() => {
    setSandboxError(null);
    if (isFirstRenderRef.current || embedded) {
      isFirstRenderRef.current = false;
      setDebouncedHtml(compiledHtml);
      return;
    }
    const timer = window.setTimeout(() => {
      setDebouncedHtml(compiledHtml);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [compiledHtml, embedded]);

  useEffect(() => {
    const theme = backdrop === 'light' ? 'light' : 'dark';
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'GALLERY_THEME_UPDATE', theme },
      '*',
    );
  }, [backdrop]);

  useEffect(() => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'GALLERY_COMPACT_UPDATE', compact },
      '*',
    );
  }, [compact]);

  useEffect(() => {
    const props = buildPropsRecord(component.customProps);
    iframeRef.current?.contentWindow?.postMessage(
      { type: 'GALLERY_PROPS_UPDATE', props },
      '*',
    );
  }, [component.customProps]);

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.data && e.data.type === 'GALLERY_SANDBOX_ERROR') {
        setSandboxError(String(e.data.message || 'Sandbox execution error'));
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const widthStyle =
    viewport === 'mobile' ? '390px' : viewport === 'tablet' ? '768px' : '100%';

  const backdropContainerClass =
    backdrop === 'light'
      ? 'bg-[#ffffff]'
      : backdrop === 'grid'
        ? 'preview-checkerboard-dark'
        : 'bg-[#0b0b0c]';

  const frameSurfaceStyle: React.CSSProperties = {
    backgroundColor: backdrop === 'light' ? '#ffffff' : '#0b0b0c',
    colorScheme: backdrop === 'light' ? 'light' : 'dark',
  };

  if (compact || embedded) {
    return (
      <div className={`relative w-full h-full overflow-hidden ${backdropContainerClass}`}>
        <iframe
          ref={iframeRef}
          title={`Preview of ${component.title}`}
          sandbox="allow-scripts allow-same-origin"
          srcDoc={debouncedHtml}
          onLoad={() => {
            const props = buildPropsRecord(component.customProps);
            const theme = backdrop === 'light' ? 'light' : 'dark';
            iframeRef.current?.contentWindow?.postMessage({ type: 'GALLERY_THEME_UPDATE', theme }, '*');
            iframeRef.current?.contentWindow?.postMessage({ type: 'GALLERY_COMPACT_UPDATE', compact }, '*');
            iframeRef.current?.contentWindow?.postMessage({ type: 'GALLERY_PROPS_UPDATE', props }, '*');
          }}
          style={frameSurfaceStyle}
          className="w-full h-full border-0 block"
        />
      </div>
    );
  }

  const cycleBackdrop = () => {
    if (!onBackdropChange) return;
    const order: PreviewBackdrop[] = ['dark', 'light', 'grid'];
    const idx = order.indexOf(backdrop);
    onBackdropChange(order[(idx + 1) % order.length]);
  };

  return (
    <div
      className={
        expanded
          ? 'fixed inset-0 z-50 flex flex-col bg-[var(--bg-body)]'
          : `relative flex flex-col ${minHeightClass} rounded-[14px] border border-[var(--preview-border)] bg-[var(--bg-body)] overflow-hidden`
      }
    >
      {/* Subtle floating top-right preview controls (zero heavy top header bar) */}
      <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-0.5 p-0.5 rounded-[9px] bg-[var(--bg-card)]/85 backdrop-blur-xs border border-[var(--inset-border)] opacity-75 hover:opacity-100 transition-opacity">
        <div className="hidden sm:flex items-center gap-0.5 pr-0.5 mr-0.5 border-r border-[var(--inset-divider)]">
          <button
            type="button"
            onClick={() => setViewport('desktop')}
            aria-label="Desktop viewport"
            className={`w-6 h-6 rounded-[6px] flex items-center justify-center transition-colors ${
              viewport === 'desktop'
                ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Monitor className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => setViewport('tablet')}
            aria-label="Tablet viewport"
            className={`w-6 h-6 rounded-[6px] flex items-center justify-center transition-colors ${
              viewport === 'tablet'
                ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Tablet className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={() => setViewport('mobile')}
            aria-label="Mobile viewport"
            className={`w-6 h-6 rounded-[6px] flex items-center justify-center transition-colors ${
              viewport === 'mobile'
                ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Smartphone className="w-3 h-3" />
          </button>
        </div>

        {onBackdropChange && (
          <button
            type="button"
            onClick={cycleBackdrop}
            aria-label="Cycle preview canvas background"
            className="w-6 h-6 rounded-[6px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
          >
            {backdrop === 'light' ? (
              <Sun className="w-3 h-3" />
            ) : backdrop === 'grid' ? (
              <Grid className="w-3 h-3" />
            ) : (
              <Moon className="w-3 h-3" />
            )}
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            setSandboxError(null);
            setReloadKey((k) => k + 1);
          }}
          aria-label="Reload preview"
          className="w-6 h-6 rounded-[6px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
        >
          <RotateCw className="w-3 h-3" />
        </button>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label={expanded ? 'Exit fullscreen preview' : 'Expand preview'}
          className="w-6 h-6 rounded-[6px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
        >
          {expanded ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
        </button>
      </div>

      {/* Sandbox Iframe Stage */}
      <div className={`relative flex-1 flex items-center justify-center overflow-hidden ${backdropContainerClass}`}>
        <iframe
          ref={iframeRef}
          key={`${component.id}-${reloadKey}`}
          title={`Live preview of ${component.title}`}
          sandbox="allow-scripts allow-same-origin"
          srcDoc={debouncedHtml}
          onLoad={() => {
            const props = buildPropsRecord(component.customProps);
            const theme = backdrop === 'light' ? 'light' : 'dark';
            iframeRef.current?.contentWindow?.postMessage(
              { type: 'GALLERY_THEME_UPDATE', theme },
              '*',
            );
            iframeRef.current?.contentWindow?.postMessage(
              { type: 'GALLERY_PROPS_UPDATE', props },
              '*',
            );
          }}
          style={{ width: widthStyle }}
          className={`w-full h-full min-h-[340px] border-0 block transition-all duration-200 ${
            viewport !== 'desktop'
              ? 'border-x border-[var(--inset-border)] shadow-2xl'
              : ''
          }`}
        />
      </div>

      {sandboxError && (
        <div className="flex items-start justify-between gap-3 px-4 py-2.5 bg-red-500/10 border-t border-red-500/20 text-xs text-red-400">
          <div className="flex items-start gap-2 min-w-0">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="font-mono break-words">{sandboxError}</span>
          </div>
          <button
            type="button"
            onClick={() => setSandboxError(null)}
            className="text-red-300 hover:underline shrink-0 font-medium"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
};
