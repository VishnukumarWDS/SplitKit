import { useRef, useState } from 'react';
import {
  ArrowDownToLine, ArrowLeftRight, Check, ChevronDown, FileImage, FileText,
  Files, LockKeyhole, RotateCw, ShieldCheck, Sparkles, Upload, WandSparkles,
} from 'lucide-react';
import { addWatermark, imagesToPdf, mergePdfs, pdfToAllImages, rotatePdf, splitPdfAllPages } from './tools/clientPdfTools.js';
import { runServerTool } from './tools/officeApiBridge.js';

const tools = [
  { id: 'merge', name: 'Merge PDF', description: 'Combine PDFs in the order you choose.', icon: Files, category: 'Organize', accepts: '.pdf,application/pdf', multiple: true, local: true },
  { id: 'split', name: 'Split PDF', description: 'Save every page as a separate PDF.', icon: FileText, category: 'Organize', accepts: '.pdf,application/pdf', local: true },
  { id: 'rotate', name: 'Rotate PDF', description: 'Rotate every page 90 degrees clockwise.', icon: RotateCw, category: 'Organize', accepts: '.pdf,application/pdf', local: true },
  { id: 'watermark', name: 'Add watermark', description: 'Stamp custom text across every page.', icon: WandSparkles, category: 'Organize', accepts: '.pdf,application/pdf', local: true },
  { id: 'images-to-pdf', name: 'Images to PDF', description: 'Turn JPG and PNG images into a PDF.', icon: FileImage, category: 'Convert', accepts: '.jpg,.jpeg,.png,image/jpeg,image/png', multiple: true, local: true },
  { id: 'pdf-to-images', name: 'PDF to images', description: 'Export every page as a JPG in a ZIP.', icon: FileImage, category: 'Convert', accepts: '.pdf,application/pdf', local: true },
  { id: 'pdf-to-word', name: 'PDF to Word', description: 'Convert a PDF to an editable document.', icon: FileText, category: 'Convert', accepts: '.pdf,application/pdf' },
  { id: 'word-to-pdf', name: 'Word to PDF', description: 'Convert a Word document to PDF.', icon: ArrowLeftRight, category: 'Convert', accepts: '.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
  { id: 'pdf-to-excel', name: 'PDF to Excel', description: 'Extract tables to a CSV spreadsheet.', icon: ArrowLeftRight, category: 'Convert', accepts: '.pdf,application/pdf' },
  { id: 'pdf-to-ppt', name: 'PDF to PowerPoint', description: 'Convert a PDF to a presentation.', icon: ArrowLeftRight, category: 'Convert', accepts: '.pdf,application/pdf' },
  { id: 'compress-pdf', name: 'Compress PDF', description: 'Reduce the size of your PDF file.', icon: Sparkles, category: 'Optimize', accepts: '.pdf,application/pdf' },
  { id: 'ocr-pdf', name: 'OCR PDF', description: 'Make scanned pages searchable.', icon: FileText, category: 'Optimize', accepts: '.pdf,application/pdf' },
  { id: 'repair-pdf', name: 'Repair PDF', description: 'Try to recover a damaged PDF.', icon: ShieldCheck, category: 'Optimize', accepts: '.pdf,application/pdf' },
];

const engineConfigured = Boolean(import.meta.env.VITE_ENGINE_URL);

function App() {
  const [activeTool, setActiveTool] = useState(tools[0]);
  const [files, setFiles] = useState([]);
  const [watermark, setWatermark] = useState('CONFIDENTIAL');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const inputRef = useRef(null);

  function chooseTool(tool) {
    setActiveTool(tool);
    setFiles([]);
    setMessage('');
  }

  function updateFiles(fileList) {
    setFiles(Array.from(fileList ?? []));
    setMessage('');
  }

  async function processFiles() {
    if (!files.length) {
      setMessage('Choose a file to get started.');
      return;
    }
    if (activeTool.id === 'merge' && files.length < 2) {
      setMessage('Choose at least two PDFs to merge.');
      return;
    }
    setBusy(true);
    setMessage('');
    try {
      if (activeTool.id === 'merge') await mergePdfs(files);
      else if (activeTool.id === 'split') await splitPdfAllPages(files[0]);
      else if (activeTool.id === 'images-to-pdf') await imagesToPdf(files);
      else if (activeTool.id === 'pdf-to-images') await pdfToAllImages(files[0]);
      else if (activeTool.id === 'rotate') await rotatePdf(files[0]);
      else if (activeTool.id === 'watermark') await addWatermark(files[0], watermark.trim() || 'CONFIDENTIAL');
      else await runServerTool(activeTool.id, files[0]);
      setMessage('Done — your download should start automatically.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Something went wrong while processing your file.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="SplitKit home">
          <img src="./assets/splitkit-logo.png" alt="SplitKit" />
        </a>
        <nav className="top-nav" aria-label="Main navigation">
          <a href="#tools">All tools</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <a className="privacy-pill" href="#privacy"><LockKeyhole size={15} /> Privacy first</a>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> YOUR EVERYDAY FILE TOOLKIT</div>
            <h1>Make files work<br /><span>your way.</span></h1>
            <p>Simple tools for your PDFs and documents. Get it done in a few clicks, right in your browser.</p>
            <a className="primary-link" href="#tools">Explore all tools <ArrowDownToLine size={17} /></a>
          </div>
          <div className="hero-art" aria-label="SplitKit file toolkit">
            <img src="./assets/splitkit-banner.png" alt="" />
            <div className="hero-float float-one"><FileText size={19} /><span>PDF tools</span><Check size={17} /></div>
            <div className="hero-float float-two"><LockKeyhole size={18} /><span>Private by design</span></div>
          </div>
        </section>

        <section className="tool-section" id="tools">
          <div className="section-heading">
            <div><div className="eyebrow">ONE TOOLKIT, LESS FRICTION</div><h2>What would you like to do?</h2></div>
            <span className="tool-count">{tools.length} useful tools</span>
          </div>
          <div className="workspace">
            <div className="tool-picker">
              {['Organize', 'Convert', 'Optimize'].map((category) => (
                <div className="tool-group" key={category}>
                  <h3>{category}</h3>
                  {tools.filter((tool) => tool.category === category).map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <button className={`tool-choice ${activeTool.id === tool.id ? 'selected' : ''}`} key={tool.id} onClick={() => chooseTool(tool)}>
                        <Icon size={18} strokeWidth={1.8} /><span>{tool.name}</span>
                        {!tool.local && !engineConfigured && <span className="engine-dot" title="Backend not configured" />}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="work-panel">
              <div className="panel-title">
                <div className="selected-tool-icon"><activeTool.icon size={21} /></div>
                <div><h3>{activeTool.name}</h3><p>{activeTool.description}</p></div>
                <ChevronDown className="panel-chevron" size={18} />
              </div>
              {activeTool.id === 'watermark' && (
                <label className="watermark-field">Watermark text
                  <input value={watermark} maxLength={60} onChange={(event) => setWatermark(event.target.value)} />
                </label>
              )}
              <button
                className={`dropzone ${files.length ? 'has-files' : ''}`}
                onClick={() => inputRef.current?.click()}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => { event.preventDefault(); updateFiles(activeTool.multiple ? event.dataTransfer.files : [event.dataTransfer.files[0]]); }}
              >
                <input ref={inputRef} type="file" accept={activeTool.accepts} multiple={activeTool.multiple} hidden onChange={(event) => updateFiles(event.target.files)} />
                <span className="upload-icon"><Upload size={20} /></span>
                <strong>{files.length ? `${files.length} file${files.length === 1 ? '' : 's'} selected` : 'Drop your files here'}</strong>
                <span>{files.length ? files.map((file) => file.name).join(' · ') : 'or click to browse from your device'}</span>
                <small>{activeTool.multiple ? 'Select multiple files' : 'One file at a time'} · Max size depends on your browser</small>
              </button>
              <div className="action-row">
                <span className="privacy-note"><LockKeyhole size={14} /> {activeTool.local ? 'Files stay on your device' : (engineConfigured ? 'Secure engine connection' : 'Conversion engine not configured')}</span>
                <button className="run-button" disabled={busy} onClick={processFiles}>{busy ? 'Working…' : `Process ${activeTool.name}`} <ArrowDownToLine size={17} /></button>
              </div>
              {message && <p className={`feedback ${message.startsWith('Done') ? 'success' : 'error'}`} role="status">{message}</p>}
            </div>
          </div>
        </section>

        <section className="trust-row" id="how-it-works">
          <div><span className="trust-icon"><LockKeyhole size={19} /></span><div><strong>Private by design</strong><p>Browser tools process files locally.</p></div></div>
          <div><span className="trust-icon"><Sparkles size={19} /></span><div><strong>Simple, not complicated</strong><p>Pick a tool, add a file, and go.</p></div></div>
          <div><span className="trust-icon"><ShieldCheck size={19} /></span><div><strong>Made for everyday use</strong><p>Useful tools, without the clutter.</p></div></div>
        </section>
      </main>
      <footer id="privacy"><span>© {new Date().getFullYear()} SplitKit</span><span>Local tools keep your files on your device. Server conversions require a configured engine.</span></footer>
    </div>
  );
}

export default App;
