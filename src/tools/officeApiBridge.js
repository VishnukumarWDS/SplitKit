import { saveAs } from 'file-saver';

const ENGINE_URL = import.meta.env.VITE_ENGINE_URL?.replace(/\/+$/, '');

const ENDPOINTS = {
  'pdf-to-word': { path: '/api/v1/convert/pdf/word', ext: 'docx', extra: { outputFormat: 'docx' } },
  'word-to-pdf': { path: '/api/v1/convert/file/pdf', ext: 'pdf' },
  'pdf-to-excel': { path: '/api/v1/convert/pdf/csv', ext: 'csv' },
  'pdf-to-ppt': { path: '/api/v1/convert/pdf/presentation', ext: 'pptx', extra: { outputFormat: 'pptx' } },
  'compress-pdf': { path: '/api/v1/misc/compress-pdf', ext: 'pdf', extra: { optimizeLevel: '2' } },
  'ocr-pdf': { path: '/api/v1/misc/ocr-pdf', ext: 'pdf', extra: { languages: 'eng', ocrType: 'skip-text' } },
  'repair-pdf': { path: '/api/v1/misc/repair', ext: 'pdf' },
};

export async function runServerTool(toolId, file) {
  const config = ENDPOINTS[toolId];
  if (!config) throw new Error('This server tool is not available.');
  if (!ENGINE_URL) throw new Error('The conversion engine is not configured yet.');

  const formData = new FormData();
  formData.append('fileInput', file);
  Object.entries(config.extra ?? {}).forEach(([key, value]) => formData.append(key, value));

  const response = await fetch(`${ENGINE_URL}${config.path}`, {
    method: 'POST',
    body: formData,
  });
  if (!response.ok) {
    const details = await response.text();
    throw new Error(details || `Conversion failed (HTTP ${response.status}).`);
  }
  saveAs(await response.blob(), `SplitKit-${toolId}.${config.ext}`);
}
