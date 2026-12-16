import React, { useEffect, useState } from 'react';
import { Check, Copy, Cpu, X } from 'lucide-react';

interface McpInfoPayload {
  name: string;
  protocolVersion: string;
  httpEndpoint: string;
  sseEndpoint: string;
  ragComponentsCount: number;
  tools: { name: string; description: string }[];
}

interface McpConnectModalProps {
  onClose: () => void;
}

export const McpConnectModal: React.FC<McpConnectModalProps> = ({ onClose }) => {
  const [info, setInfo] = useState<McpInfoPayload | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const origin = window.location.origin;
    fetch('/api/mcp/info')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) {
          setInfo(data);
        } else {
          setInfo({
            name: 'component-gallery-mcp',
            protocolVersion: '2025-03-26',
            httpEndpoint: `${origin}/api/mcp`,
            sseEndpoint: `${origin}/api/mcp/sse`,
            ragComponentsCount: 239,
            tools: [],
          });
        }
      })
      .catch(() => {
        setInfo({
          name: 'component-gallery-mcp',
          protocolVersion: '2025-03-26',
          httpEndpoint: `${origin}/api/mcp`,
          sseEndpoint: `${origin}/api/mcp/sse`,
          ragComponentsCount: 239,
          tools: [],
        });
      });
  }, []);

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const httpUrl = info?.httpEndpoint || `${origin}/api/mcp`;
  const sseUrl = info?.sseEndpoint || `${origin}/api/mcp/sse`;

  const clientConfigJson = JSON.stringify(
    {
      mcpServers: {
        'component-gallery': {
          url: httpUrl,
          sseUrl,
        },
      },
    },
    null,
    2,
  );

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
      <div className="w-full max-w-xl rounded-[14px] border border-[var(--inset-border)] bg-[var(--bg-card)] shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--inset-divider)]">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[var(--text-primary)]" />
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              MCP Agent Server
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close MCP modal"
            className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 overflow-y-auto">
          <div className="space-y-2">
            <div className="flex items-center justify-between rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-body)] px-3 py-2.5 gap-2">
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  Streamable HTTP
                </div>
                <div className="font-mono text-xs text-[var(--text-primary)] truncate">
                  {httpUrl}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('http', httpUrl)}
                aria-label="Copy HTTP MCP endpoint"
                className="w-7 h-7 rounded-[7px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] shrink-0"
              >
                {copiedKey === 'http' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-body)] px-3 py-2.5 gap-2">
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  SSE Transport
                </div>
                <div className="font-mono text-xs text-[var(--text-primary)] truncate">
                  {sseUrl}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('sse', sseUrl)}
                aria-label="Copy SSE MCP endpoint"
                className="w-7 h-7 rounded-[7px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] shrink-0"
              >
                {copiedKey === 'sse' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          <div className="rounded-[10px] border border-[var(--inset-border)] bg-[var(--bg-body)] overflow-hidden">
            <div className="flex items-center justify-between px-3 py-2 border-b border-[var(--inset-divider)]">
              <span className="text-xs font-medium text-[var(--text-muted)]">
                Client Config
              </span>
              <button
                type="button"
                onClick={() => handleCopy('cfg', clientConfigJson)}
                className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                {copiedKey === 'cfg' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedKey === 'cfg' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="p-3 font-mono text-[11.5px] leading-relaxed text-[var(--text-primary)] overflow-x-auto">
              {clientConfigJson}
            </pre>
          </div>

          {info?.tools && info.tools.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[var(--text-muted)]">
                Tools ({info.tools.length}) · RAG Corpus ({info.ragComponentsCount} ReactBits entries)
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {info.tools.map((t) => (
                  <div
                    key={t.name}
                    className="rounded-[9px] bg-[var(--bg-body)] border border-[var(--inset-border)] px-3 py-2"
                  >
                    <div className="font-mono text-xs font-medium text-[var(--text-primary)]">
                      {t.name}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] mt-0.5 leading-snug">
                      {t.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
