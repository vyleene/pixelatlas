import JSZip from 'jszip';
import { makeSheet } from './core';
import { canvasToSvg } from './svgExport';
import { SpriteSectionDef } from './worldSuite';

export interface CachedSheetEntry {
  canvas: HTMLCanvasElement;
  svgText: string;
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function canvasToPngBlob(
  canvas: HTMLCanvasElement,
  scale = 1
): Promise<Blob> {
  let target = canvas;
  if (scale > 1) {
    target = document.createElement('canvas');
    target.width = canvas.width * scale;
    target.height = canvas.height * scale;
    const ctx = target.getContext('2d');
    if (ctx) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(canvas, 0, 0, target.width, target.height);
    }
  }

  return new Promise<Blob>((resolve, reject) => {
    target.toBlob((blob) => {
      if (blob) {
        resolve(blob);
        return;
      }
      try {
        const dataUrl = target.toDataURL('image/png');
        const base64 = dataUrl.split(',')[1] ?? '';
        const bin = atob(base64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) {
          bytes[i] = bin.charCodeAt(i);
        }
        resolve(new Blob([bytes], { type: 'image/png' }));
      } catch (err) {
        reject(err);
      }
    }, 'image/png');
  });
}

function sectionSlug(shortName: string): string {
  return shortName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export async function downloadSectionsAsSvgZip(
  sections: SpriteSectionDef[],
  options: {
    filename: string;
    getCached: (name: string) => CachedSheetEntry | undefined;
  }
): Promise<void> {
  const zip = new JSZip();
  const groupByCategory = sections.length > 1;

  for (const sec of sections) {
    const folder = groupByCategory ? zip.folder(sectionSlug(sec.short)) : zip;
    if (!folder) continue;

    for (const item of sec.items) {
      const cached = options.getCached(item.name);
      let svgText = cached?.svgText;
      if (!svgText) {
        const canvas =
          cached?.canvas ??
          (item.singleSprite
            ? item.fn(0, 0, 0)
            : makeSheet(
                item.cellW,
                item.cellH,
                item.fn,
                item.cols ?? 4,
                item.rows ?? 4
              ));
        svgText = canvasToSvg(canvas, item.name).svgText;
      }
      folder.file(`${item.name}.svg`, svgText);
    }
  }

  const zipBlob = await zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });
  triggerBlobDownload(zipBlob, options.filename);
}

export async function downloadSectionsAsPngZip(
  sections: SpriteSectionDef[],
  options: {
    filename: string;
    scale: number;
    getCached: (name: string) => CachedSheetEntry | undefined;
  }
): Promise<void> {
  const zip = new JSZip();
  const groupByCategory = sections.length > 1;
  const suffix = options.scale > 1 ? `_${options.scale}x.png` : '.png';

  for (const sec of sections) {
    const folder = groupByCategory ? zip.folder(sectionSlug(sec.short)) : zip;
    if (!folder) continue;

    for (const item of sec.items) {
      const cached = options.getCached(item.name);
      const canvas =
        cached?.canvas ??
        (item.singleSprite
          ? item.fn(0, 0, 0)
          : makeSheet(
              item.cellW,
              item.cellH,
              item.fn,
              item.cols ?? 4,
              item.rows ?? 4
            ));
      const pngBlob = await canvasToPngBlob(canvas, options.scale);
      folder.file(`${item.name}${suffix}`, pngBlob);
    }
  }

  const zipBlob = await zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });
  triggerBlobDownload(zipBlob, options.filename);
}
