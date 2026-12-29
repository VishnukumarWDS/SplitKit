import { PDFDocument, degrees, rgb, StandardFonts } from 'pdf-lib';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

function downloadPdf(bytes, filename) {
  saveAs(new Blob([bytes], { type: 'application/pdf' }), filename);
}

export async function mergePdfs(files) {
  if (files.length < 2) throw new Error('Choose at least two PDF files to merge.');
  const mergedPdf = await PDFDocument.create();
  for (const file of files) {
    const pdf = await PDFDocument.load(await file.arrayBuffer());
    const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    pages.forEach((page) => mergedPdf.addPage(page));
  }
  downloadPdf(await mergedPdf.save(), 'SplitKit-Merged.pdf');
}

export async function splitPdfAllPages(file) {
  const pdf = await PDFDocument.load(await file.arrayBuffer());
  const zip = new JSZip();

  for (let i = 0; i < pdf.getPageCount(); i += 1) {
    const pagePdf = await PDFDocument.create();
    const [page] = await pagePdf.copyPages(pdf, [i]);
    pagePdf.addPage(page);
    zip.file(`page-${i + 1}.pdf`, await pagePdf.save());
  }
  saveAs(await zip.generateAsync({ type: 'blob' }), 'SplitKit-Split-Pages.zip');
}

export async function imagesToPdf(files) {
  if (!files.length) throw new Error('Choose at least one PNG or JPG image.');
  const pdf = await PDFDocument.create();
  for (const file of files) {
    const bytes = await file.arrayBuffer();
    const image = file.type === 'image/png'
      ? await pdf.embedPng(bytes)
      : await pdf.embedJpg(bytes);
    const page = pdf.addPage([image.width, image.height]);
    page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
  }
  downloadPdf(await pdf.save(), 'SplitKit-Images.pdf');
}

export async function pdfToAllImages(file) {
  const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
  const zip = new JSZip();

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
    const page = await pdf.getPage(pageNum);
    const viewport = page.getViewport({ scale: 2 });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Your browser could not create an image canvas.');
    await page.render({ canvasContext: context, viewport }).promise;
    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob((result) => {
        if (result) resolve(result);
        else reject(new Error(`Could not render page ${pageNum} as an image.`));
      }, 'image/jpeg', 0.92);
    });
    zip.file(`page-${String(pageNum).padStart(3, '0')}.jpg`, blob);
  }
  saveAs(await zip.generateAsync({ type: 'blob' }), 'SplitKit-All-Images.zip');
}

export async function rotatePdf(file, angle = 90) {
  const pdf = await PDFDocument.load(await file.arrayBuffer());
  pdf.getPages().forEach((page) => {
    const current = page.getRotation().angle;
    page.setRotation(degrees((current + angle) % 360));
  });
  downloadPdf(await pdf.save(), 'SplitKit-Rotated.pdf');
}

export async function addWatermark(file, text = 'CONFIDENTIAL') {
  const pdf = await PDFDocument.load(await file.arrayBuffer());
  const font = await pdf.embedFont(StandardFonts.HelveticaBold);
  pdf.getPages().forEach((page) => {
    const { width, height } = page.getSize();
    page.drawText(text, {
      x: width / 4,
      y: height / 2,
      size: 48,
      font,
      color: rgb(0.85, 0.1, 0.1),
      opacity: 0.3,
      rotate: degrees(45),
    });
  });
  downloadPdf(await pdf.save(), 'SplitKit-Watermarked.pdf');
}
