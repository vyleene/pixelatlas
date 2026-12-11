export type RGBA = [number, number, number, number];

export interface BlobPalette {
  dark: RGBA;
  mid: RGBA;
  lit: RGBA;
  hi: RGBA;
  outline?: RGBA;
}

export function mulberry32(seed: number): () => number {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hex(h: string, a = 255): RGBA {
  const n = parseInt(h.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255, a];
}

export class PixelGrid {
  w: number;
  h: number;
  data: Uint8ClampedArray;

  constructor(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.data = new Uint8ClampedArray(w * h * 4);
  }

  fill(col: RGBA): void {
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++) {
        this.set(x, y, col);
      }
    }
  }

  set(x: number, y: number, col: RGBA): void {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = (y * this.w + x) * 4;
    this.data[i] = col[0];
    this.data[i + 1] = col[1];
    this.data[i + 2] = col[2];
    this.data[i + 3] = col[3] ?? 255;
  }

  setWrap(x: number, y: number, col: RGBA): void {
    x = ((Math.round(x) % this.w) + this.w) % this.w;
    y = ((Math.round(y) % this.h) + this.h) % this.h;
    const i = (y * this.w + x) * 4;
    this.data[i] = col[0];
    this.data[i + 1] = col[1];
    this.data[i + 2] = col[2];
    this.data[i + 3] = col[3] ?? 255;
  }

  blend(x: number, y: number, col: RGBA): void {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = (y * this.w + x) * 4;
    const sa = (col[3] ?? 255) / 255;
    const da = this.data[i + 3] / 255;
    const outA = sa + da * (1 - sa);
    if (outA <= 0) return;
    this.data[i] = (col[0] * sa + this.data[i] * da * (1 - sa)) / outA;
    this.data[i + 1] = (col[1] * sa + this.data[i + 1] * da * (1 - sa)) / outA;
    this.data[i + 2] = (col[2] * sa + this.data[i + 2] * da * (1 - sa)) / outA;
    this.data[i + 3] = outA * 255;
  }

  rect(x: number, y: number, w: number, h: number, col: RGBA): void {
    for (let yy = y; yy < y + h; yy++) {
      for (let xx = x; xx < x + w; xx++) {
        this.set(xx, yy, col);
      }
    }
  }

  ellipse(cx: number, cy: number, rx: number, ry: number, col: RGBA, blendMode = false): void {
    const x0 = Math.floor(cx - rx - 1);
    const x1 = Math.ceil(cx + rx + 1);
    const y0 = Math.floor(cy - ry - 1);
    const y1 = Math.ceil(cy + ry + 1);
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const dx = (x - cx) / rx;
        const dy = (y - cy) / ry;
        if (dx * dx + dy * dy <= 1.0) {
          if (blendMode) this.blend(x, y, col);
          else this.set(x, y, col);
        }
      }
    }
  }

  line(x0: number, y0: number, x1: number, y1: number, col: RGBA): void {
    x0 = Math.round(x0);
    y0 = Math.round(y0);
    x1 = Math.round(x1);
    y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0);
    const sx = x0 < x1 ? 1 : -1;
    const dy = -Math.abs(y1 - y0);
    const sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    while (true) {
      this.set(x0, y0, col);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) {
        err += dy;
        x0 += sx;
      }
      if (e2 <= dx) {
        err += dx;
        y0 += sy;
      }
    }
  }

  blob(cx: number, cy: number, rx: number, ry: number, pal: BlobPalette, rng: () => number, density = 1): void {
    const x0 = Math.floor(cx - rx - 1);
    const x1 = Math.ceil(cx + rx + 1);
    const y0 = Math.floor(cy - ry - 1);
    const y1 = Math.ceil(cy + ry + 1);
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const dx = (x - cx) / rx;
        const dy = (y - cy) / ry;
        const dist = dx * dx + dy * dy;
        if (dist <= 1.0 && rng() <= density) {
          const light = -dx * 0.45 - dy * 0.65 + (rng() - 0.5) * 0.35;
          let col = pal.mid;
          if (light > 0.38) col = pal.hi;
          else if (light > 0.12) col = pal.lit;
          else if (light < -0.25) col = pal.dark;
          this.set(x, y, col);
        }
      }
    }
  }

  outline(col: RGBA): void {
    const copy = new Uint8ClampedArray(this.data);
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++) {
        const i = (y * this.w + x) * 4;
        if (copy[i + 3] === 0) {
          const adj =
            (x > 0 && copy[(y * this.w + x - 1) * 4 + 3] > 180) ||
            (x < this.w - 1 && copy[(y * this.w + x + 1) * 4 + 3] > 180) ||
            (y > 0 && copy[((y - 1) * this.w + x) * 4 + 3] > 180) ||
            (y < this.h - 1 && copy[((y + 1) * this.w + x) * 4 + 3] > 180);
          if (adj) this.set(x, y, col);
        }
      }
    }
  }

  toCanvas(): HTMLCanvasElement {
    const c = document.createElement('canvas');
    c.width = this.w;
    c.height = this.h;
    const ctx = c.getContext('2d')!;
    const imgData = ctx.createImageData(this.w, this.h);
    imgData.data.set(this.data);
    ctx.putImageData(imgData, 0, 0);
    return c;
  }
}

export type CellDrawFn = (index: number, row: number, col: number) => HTMLCanvasElement;

export function makeSheet(
  cellW: number,
  cellH: number,
  drawCellFn: CellDrawFn,
  cols = 4,
  rows = 4
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = cellW * cols;
  c.height = cellH * rows;
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      ctx.drawImage(drawCellFn(row * cols + col, row, col), col * cellW, row * cellH);
    }
  }
  return c;
}

export function downloadCanvas(canvas: HTMLCanvasElement, filename: string, scale = 1): void {
  let out = canvas;
  if (scale > 1) {
    out = document.createElement('canvas');
    out.width = canvas.width * scale;
    out.height = canvas.height * scale;
    const ctx = out.getContext('2d')!;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(canvas, 0, 0, out.width, out.height);
  }
  const a = document.createElement('a');
  a.href = out.toDataURL('image/png');
  a.download = filename;
  a.click();
}
