import React, { useMemo, useState } from 'react';
import { X, Download, FolderOutput, Copy, Check, FileArchive } from 'lucide-react';
import { ComponentItem } from '../types/component';
import {
  buildSingleFileCode,
  downloadComponentFile,
  exportComponentsZip,
  parseDependencies,
  saveToLocalProjectFolder,
} from '../lib/exportUtils';
import { hydrateComponentSource } from '../lib/vaultService';

interface ExportModalProps {
  components: ComponentItem[];
  bundleTitle: string;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  components,
  bundleTitle,
  onClose,
}) => {
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [exporting, setExporting] = useState(false);

  const isSingle = components.length === 1;
  const singleComp = isSingle ? components[0] : null;

  const allDeps = useMemo(() => {
    const set = new Set<string>();
    for (const c of components) {
      parseDependencies(c.dependencies, c.libraries).forEach((d) => set.add(d));
    }
    return Array.from(set).sort();
  }, [components]);

  const installCommand = allDeps.length > 0 ? `npm install ${allDeps.join(' ')}` : '';

  const handleCopyInstall = async () => {
    if (!installCommand) return;
    await navigator.clipboard.writeText(installCommand);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1600);
  };

  const hydrateAll = async (): Promise<ComponentItem[]> => {
    const out: ComponentItem[] = [];
    for (let i = 0; i < components.length; i += 20) {
      const batch = await Promise.all(
        components.slice(i, i + 20).map((c) => hydrateComponentSource(c)),
      );
      out.push(...batch);
    }
    return out;
  };

  const handleZipExport = async () => {
    setExporting(true);
    setStatusMsg(null);
    try {
      const hydrated = await hydrateAll();
      const slug = bundleTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'component-gallery';
      await exportComponentsZip(hydrated, slug);
      setStatusMsg(`Downloaded ${slug}.zip (${hydrated.length} component${hydrated.length === 1 ? '' : 's'}).`);
    } finally {
      setExporting(false);
    }
  };

  const handleFolderExport = async () => {
    setExporting(true);
    setStatusMsg(null);
    try {
      const hydrated = await hydrateAll();
      const res = await saveToLocalProjectFolder(hydrated);
      if (res.status === 'saved') {
        setStatusMsg(`Wrote ${res.count} component folder${res.count === 1 ? '' : 's'} directly into "${res.folderName}".`);
      } else if (res.status === 'unsupported' || res.status === 'blocked') {
        setStatusMsg(
          'Direct folder picker is unavailable in this browser frame. Downloading a ready-to-unzip .zip bundle instead.',
        );
        const slug = bundleTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'component-gallery';
        await exportComponentsZip(hydrated, slug);
      }
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-[14px] border border-[var(--inset-border)] bg-[var(--bg-card)] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--inset-divider)]">
          <div>
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              Export to Project
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5 tabular-nums">
              {components.length} component{components.length === 1 ? '' : 's'} · {bundleTitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export dialog"
            className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          <div>
            <div className="text-xs font-medium text-[var(--text-muted)] mb-2">
              Output structure
            </div>
            <div className="max-h-36 overflow-y-auto rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-body)] p-3 font-mono text-xs text-[var(--text-secondary)] space-y-1">
              {components.map((comp) => {
                const { filename } = buildSingleFileCode(comp);
                return (
                  <div key={comp.id} className="truncate">
                    {comp.slug}/{filename}
                    {comp.codeCss.trim() ? `, ${comp.slug}.css` : ''}
                  </div>
                );
              })}
              {components.some((c) => c.framework === 'react') && (
                <div className="text-[var(--text-dimmed)]">index.ts</div>
              )}
              <div className="text-[var(--text-dimmed)]">dependencies.json</div>
            </div>
          </div>

          {installCommand && (
            <div>
              <div className="text-xs font-medium text-[var(--text-muted)] mb-2">
                Required packages
              </div>
              <div className="flex items-center justify-between gap-2 rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-body)] px-3 py-2">
                <code className="font-mono text-xs text-[var(--text-primary)] truncate">
                  {installCommand}
                </code>
                <button
                  type="button"
                  onClick={handleCopyInstall}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors shrink-0"
                >
                  {copiedCmd ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCmd ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={exporting}
              onClick={handleFolderExport}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] bg-[var(--text-primary)] text-[var(--bg-body)] text-sm font-medium hover:opacity-90 disabled:opacity-50 transition-opacity whitespace-nowrap"
            >
              <FolderOutput className="w-4 h-4 shrink-0" />
              <span>Write to Local Folder</span>
            </button>

            <button
              type="button"
              disabled={exporting}
              onClick={handleZipExport}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-body)] text-[var(--text-primary)] text-sm font-medium hover:bg-[var(--bg-hover)] disabled:opacity-50 transition-colors whitespace-nowrap"
            >
              <FileArchive className="w-4 h-4 shrink-0" />
              <span>Download .zip Bundle</span>
            </button>
          </div>

          {singleComp && (
            <button
              type="button"
              onClick={() => {
                downloadComponentFile(singleComp);
                setStatusMsg(`Downloaded ${buildSingleFileCode(singleComp).filename}.`);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-[10px] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Single Component File ({buildSingleFileCode(singleComp).filename})</span>
            </button>
          )}

          {statusMsg && (
            <div className="rounded-[10px] bg-[var(--bg-body)] border border-[var(--inset-border)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
              {statusMsg}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
