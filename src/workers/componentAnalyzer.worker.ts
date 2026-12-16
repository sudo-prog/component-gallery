import { analyzeComponentCode, type AnalyzedComponentSetup } from '../lib/componentAnalyzer';
import { PreviewBackdrop } from '../types/component';

export type { AnalyzedComponentSetup };

export interface WorkerAnalyzeRequest {
  requestId: number;
  code: string;
  sourceUrl?: string;
  defaultBackdrop?: PreviewBackdrop;
}

self.onmessage = (event: MessageEvent<WorkerAnalyzeRequest>) => {
  const { requestId, code, sourceUrl, defaultBackdrop } = event.data;
  const result = analyzeComponentCode(code || '', {
    sourceUrl,
    defaultBackdrop: defaultBackdrop ?? 'dark',
  });
  self.postMessage({ requestId, result });
};
