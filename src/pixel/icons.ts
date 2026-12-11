import { PixelGrid, RGBA, hex } from './core';
import { HUMAN_SECTION } from './humans';
import {
  SpriteAssetDef,
  SpriteSectionDef,
  WORLD_SECTIONS,
  drawRoundedGroundEdgeTile,
  drawRoundedTilledEdgeTile,
  drawSettlementPathTile,
} from './worldSuite';

// =============================================================================
// Source Sprite Lookup & Shadow-Stripped 16×16 Extractor
// =============================================================================

const SOURCE_ASSET_MAP = new Map<string, SpriteAssetDef>();
for (const sec of [HUMAN_SECTION, ...WORLD_SECTIONS]) {
  for (const item of sec.items) {
    SOURCE_ASSET_MAP.set(item.name, item);
  }
}

const iconCanvasCache = new Map<string, HTMLCanvasElement>();

function cloneTo16Canvas(g: PixelGrid): HTMLCanvasElement {
  return g.toCanvas();
}

function getSourceCellCanvas(assetName: string, cellIndex = 0): HTMLCanvasElement | null {
  const def = SOURCE_ASSET_MAP.get(assetName);
  if (!def) return null;
  const cols = def.cols ?? 4;
  const row = Math.floor(cellIndex / cols);
  const col = cellIndex % cols;
  return def.fn(cellIndex, row, col);
}

/**
 * Extracts the tight, shadowless foreground silhouette from an existing sprite cell
 * and centers it cleanly on a 16×16 transparent canvas.
 */
function extractSpriteIcon16(
  assetName: string,
  cellIndex = 0,
  yAnchor: 'center' | 'bottom' = 'center'
): HTMLCanvasElement {
  const cacheKey = `${assetName}#${cellIndex}#${yAnchor}`;
  const cached = iconCanvasCache.get(cacheKey);
  if (cached) return cached;

  const src = getSourceCellCanvas(assetName, cellIndex);
  const out = new PixelGrid(16, 16);
  if (!src) {
    const empty = out.toCanvas();
    iconCanvasCache.set(cacheKey, empty);
    return empty;
  }

  const ctx = src.getContext('2d');
  if (!ctx) {
    const empty = out.toCanvas();
    iconCanvasCache.set(cacheKey, empty);
    return empty;
  }

  const img = ctx.getImageData(0, 0, src.width, src.height);
  const d = img.data;

  // Locate opaque foreground pixels (filtering out translucent ground shadows alpha < 180)
  let minX = src.width;
  let minY = src.height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < src.height; y++) {
    for (let x = 0; x < src.width; x++) {
      const a = d[(y * src.width + x) * 4 + 3];
      if (a >= 180) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    // Fallback: accept any non-zero alpha if sprite is semi-transparent
    for (let y = 0; y < src.height; y++) {
      for (let x = 0; x < src.width; x++) {
        const a = d[(y * src.width + x) * 4 + 3];
        if (a > 0) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
  }

  if (maxX >= minX && maxY >= minY) {
    const bw = maxX - minX + 1;
    const bh = maxY - minY + 1;

    if (bw <= 16 && bh <= 16) {
      const ox = Math.floor((16 - bw) / 2);
      const oy =
        yAnchor === 'bottom' ? 15 - bh : Math.floor((16 - bh) / 2);
      for (let y = 0; y < bh; y++) {
        for (let x = 0; x < bw; x++) {
          const si = ((minY + y) * src.width + (minX + x)) * 4;
          const a = d[si + 3];
          if (a >= 180 || (bw <= 10 && a >= 100)) {
            out.set(ox + x, oy + y, [d[si], d[si + 1], d[si + 2], 255]);
          }
        }
      }
    } else {
      // Nearest-neighbor fit inside 16×16 if slightly oversized
      const scale = Math.min(16 / bw, 16 / bh);
      const tw = Math.max(1, Math.round(bw * scale));
      const th = Math.max(1, Math.round(bh * scale));
      const ox = Math.floor((16 - tw) / 2);
      const oy = Math.floor((16 - th) / 2);
      for (let y = 0; y < th; y++) {
        for (let x = 0; x < tw; x++) {
          const sx = minX + Math.min(bw - 1, Math.floor((x / tw) * bw));
          const sy = minY + Math.min(bh - 1, Math.floor((y / th) * bh));
          const si = (sy * src.width + sx) * 4;
          if (d[si + 3] >= 160) {
            out.set(ox + x, oy + y, [d[si], d[si + 1], d[si + 2], 255]);
          }
        }
      }
    }
  }

  const result = out.toCanvas();
  iconCanvasCache.set(cacheKey, result);
  return result;
}

/**
 * Helper to draw an ASCII pixel matrix with a color legend onto a 16×16 PixelGrid.
 */
function drawMatrix16(
  rows: string[],
  palette: Record<string, RGBA>,
  outlineCol?: RGBA,
  center = false
): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  let dx = 0;
  let dy = 0;

  if (center) {
    let minX = 16;
    let maxX = -1;
    let minY = 16;
    let maxY = -1;
    for (let y = 0; y < Math.min(16, rows.length); y++) {
      const row = rows[y];
      for (let x = 0; x < Math.min(16, row.length); x++) {
        const ch = row[x];
        if (ch !== '.' && ch !== ' ' && palette[ch]) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX >= minX && maxY >= minY) {
      const rW = maxX - minX + 1;
      const rH = maxY - minY + 1;
      const marginX = outlineCol && rW <= 14 ? 1 : 0;
      const marginY = outlineCol && rH <= 14 ? 1 : 0;
      const targetX = Math.max(
        marginX,
        Math.min(16 - marginX - rW, Math.floor((16 - rW) / 2))
      );
      const targetY = Math.max(
        marginY,
        Math.min(16 - marginY - rH, Math.floor((16 - rH) / 2))
      );
      dx = targetX - minX;
      dy = targetY - minY;
    }
  }

  for (let y = 0; y < Math.min(16, rows.length); y++) {
    const row = rows[y];
    for (let x = 0; x < Math.min(16, row.length); x++) {
      const ch = row[x];
      if (ch === '.' || ch === ' ') continue;
      const col = palette[ch];
      if (col) g.set(x + dx, y + dy, col);
    }
  }
  if (outlineCol) g.outline(outlineCol);
  return cloneTo16Canvas(g);
}

// =============================================================================
// 1. Human Heads (16×16 Side-View Spawn Heads matching humans.ts sprites)
// =============================================================================

const H_OUT = hex('#171315');

function drawHumanHeadIcon(opts: {
  skinLit: string;
  skinMid: string;
  skinDark: string;
  hairLit: string;
  hairMid: string;
  hairDark: string;
  eye: string;
  ribbon?: string;
  beard?: boolean;
  bun?: boolean;
  pigtails?: boolean;
  young?: boolean;
}): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const sL = hex(opts.skinLit);
  const sM = hex(opts.skinMid);
  const sD = hex(opts.skinDark);
  const hL = hex(opts.hairLit);
  const hM = hex(opts.hairMid);
  const hD = hex(opts.hairDark);
  const eye = hex(opts.eye);
  const ew = hex('#f5f2eb');
  const rib = opts.ribbon ? hex(opts.ribbon) : hL;

  // Facing right (+X) 3/4 side profile matching humans.ts drawHead/drawChildHead
  const yTop = opts.young ? 3 : 2;

  // Back bun for elder female (left/rear of skull)
  if (opts.bun) {
    g.rect(1, yTop + 3, 3, 3, hM);
    g.set(2, yTop + 3, hL);
    g.rect(3, yTop + 3, 1, 3, rib);
  }

  // Hair crown & rear volume (shifted slightly left, facing right)
  g.rect(4, yTop, 6, 2, hL);
  g.rect(3, yTop + 1, 8, 3, hM);
  g.rect(2, yTop + 3, 4, 5, hD);
  g.rect(3, yTop + 2, 4, 4, hM);

  // Back/side hair styling matching female, girl, elder female
  if (opts.pigtails) {
    g.rect(2, yTop + 5, 2, 5, hM);
    g.set(2, yTop + 9, hD);
    g.set(3, yTop + 5, rib);
    g.set(4, yTop + 5, rib);
  } else if (opts.ribbon) {
    g.rect(2, yTop + 5, 2, 6, hM);
    g.set(2, yTop + 10, hD);
    if (!opts.bun) {
      g.set(4, yTop + 5, rib);
      g.set(4, yTop + 6, rib);
    }
  }

  // Face profile facing right
  const faceY = yTop + 3;
  const faceH = opts.young ? 7 : 8;
  g.rect(6, faceY, 6, faceH, sM);
  g.rect(7, faceY, 5, 3, sL);
  g.rect(6, faceY + faceH - 1, 5, 1, sD);
  // Nose bridge & chin contour on right edge
  g.set(12, faceY + 3, sL);
  g.set(12, faceY + 4, sM);
  g.set(11, faceY + faceH - 1, sD);

  // Forehead fringe & sideburn
  g.rect(6, faceY - 1, 5, 2, hM);
  g.rect(7, faceY - 1, 3, 1, hL);
  g.rect(5, faceY + 1, 2, 2, hD);

  // Ear on left-center of profile
  g.rect(5, faceY + 3, 2, 2, sD);
  g.set(6, faceY + 3, sM);

  // Forward-facing profile eye (white + iris on right side)
  const eyeY = faceY + 2;
  g.set(10, eyeY, ew);
  g.set(11, eyeY, eye);
  g.set(10, eyeY + 1, ew);
  g.set(11, eyeY + 1, eye);

  // Mouth / cheek shadow
  g.set(10, eyeY + 3, sD);
  g.set(11, eyeY + 3, sD);

  // Sculpted silver side-profile beard for elder male
  if (opts.beard) {
    g.rect(6, faceY + 5, 6, 3, hM);
    g.rect(7, faceY + 5, 5, 2, hL);
    g.rect(7, faceY + 8, 4, 1, hD);
    g.set(12, faceY + 5, hL);
    g.set(12, faceY + 6, hM);
  }

  g.outline(H_OUT);
  return cloneTo16Canvas(g);
}

// =============================================================================
// 2. Livestock & Wildlife Side-View Head Icons (16×16 facing right)
// =============================================================================

function drawCowHead16(): HTMLCanvasElement {
  return drawMatrix16(
    [
      '................',
      '.....hh.hh......',
      '.....h...h......',
      '....hhWWWh......',
      '..ssWWWWWWs.....',
      '..s.WWWWWWss....',
      '....WWssWeWW....',
      '....WWssWWWWMM..',
      '...wWWWWWWWMMMM.',
      '...wwWWWWWMMMMM.',
      '....wwwwwwMmmmn.',
      '.....wwwwwmmmm..',
      '................',
      '................',
      '................',
      '................',
    ],
    {
      h: hex('#ebd7aa'),
      w: hex('#b8b2a8'),
      W: hex('#ede8df'),
      s: hex('#362c29'),
      e: hex('#171313'),
      M: hex('#f0b6b6'),
      m: hex('#d99191'),
      n: hex('#4f2c2c'),
    },
    hex('#211c1c'),
    true
  );
}

function drawCalfHead16(): HTMLCanvasElement {
  return drawMatrix16(
    [
      '................',
      '................',
      '....ss..........',
      '...ssWWWWs......',
      '..s.WWWWWWs.....',
      '....WWssWeWW....',
      '....WWssWWWWMM..',
      '....wWWWWWWMMMM.',
      '....wwWWWWWmmmn.',
      '.....wwwwwmmmm..',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
    {
      w: hex('#b8b2a8'),
      W: hex('#ede8df'),
      s: hex('#362c29'),
      e: hex('#171313'),
      M: hex('#f0b6b6'),
      m: hex('#d99191'),
      n: hex('#4f2c2c'),
    },
    hex('#211c1c'),
    true
  );
}

function drawPigHead16(isPiglet: boolean): HTMLCanvasElement {
  return drawMatrix16(
    isPiglet
      ? [
          '................',
          '................',
          '.....pp.........',
          '....pLllll......',
          '...lLLLLLLLl....',
          '..pLLLLLeLLLzz..',
          '..pLLLLLLLLLzZn.',
          '..dLLLLLLLLLzz..',
          '...ddddddddddd..',
          '....ddddddddd...',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ]
      : [
          '................',
          '.....pp.........',
          '....pdllll......',
          '...lllllllll....',
          '..lLLLLLLLLLl...',
          '..lLLLLLeLLLLz..',
          '..LLLLLLLLLLLzZn',
          '..LLLLLLLLLLLzZn',
          '..dLLLLLLLLLLzz.',
          '...ddddddddddd..',
          '....ddddddddd...',
          '................',
          '................',
          '................',
          '................',
          '................',
        ],
    {
      p: hex('#e3919b'),
      l: hex('#fab7bf'),
      L: hex('#e3919b'),
      d: hex('#b86872'),
      e: hex('#1c1214'),
      z: hex('#f2798b'),
      Z: hex('#ff99a8'),
      n: hex('#452b2e'),
    },
    hex('#2b191c'),
    true
  );
}

function drawSheepHead16(isLamb: boolean): HTMLCanvasElement {
  return drawMatrix16(
    isLamb
      ? [
          '................',
          '................',
          '....WWWWWW......',
          '...WWWWWWWW.....',
          '..wwWDDDDDWW....',
          '..d.WDDDeDDD....',
          '....wDDDDDDDD...',
          '.....dDDDDDDm...',
          '......dddddd....',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ]
      : [
          '................',
          '....WWWWWW......',
          '...WWWWWWWWw....',
          '..wWWWWWWWWWw...',
          '..wwWDDDDDDWw...',
          '.ddwWDDDDeDDd...',
          '.d..wDDDDDDDD...',
          '....dDDDDDDDm...',
          '.....dDDDDDDd...',
          '......dddddd....',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ],
    {
      W: hex('#ffffff'),
      w: hex('#d6d0c5'),
      D: hex('#3d3639'),
      d: hex('#242022'),
      m: hex('#595054'),
      e: hex('#f2ede4'),
    },
    hex('#292529'),
    true
  );
}

function drawChickenHead16(): HTMLCanvasElement {
  return drawMatrix16(
    [
      '................',
      '.....rr.rr......',
      '....rrrrrrr.....',
      '....LLLLLLL.....',
      '...LLWWWWWLL....',
      '...LWWWWeWWWLb..',
      '...WWWWWWWWWWbb.',
      '...wWWWWWWWWbbb.',
      '...wwWWWWWrrr...',
      '....wwwwwwrr....',
      '.....ddddd......',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
    {
      r: hex('#de3838'),
      L: hex('#ffffff'),
      W: hex('#e6dfd3'),
      w: hex('#b8ad9c'),
      d: hex('#b8ad9c'),
      e: hex('#1a1514'),
      b: hex('#f2a93b'),
    },
    hex('#261f1c'),
    true
  );
}

function drawChickHead16(): HTMLCanvasElement {
  return drawMatrix16(
    [
      '................',
      '................',
      '.....lllll......',
      '....lLLLLLL.....',
      '...lLLLLLLLL....',
      '...lLLLeLLLLbb..',
      '...lLLLLLLLLbbb.',
      '...dMMMMMMMMbb..',
      '....dddddddd....',
      '.....dddddd.....',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
    {
      l: hex('#faea9d'),
      L: hex('#e8ce72'),
      M: hex('#e8ce72'),
      d: hex('#bf9f4c'),
      e: hex('#1a1514'),
      b: hex('#f2a93b'),
    },
    hex('#261f1c'),
    true
  );
}

function drawSongbirdHead16(fledgling: boolean): HTMLCanvasElement {
  return drawMatrix16(
    fledgling
      ? [
          '................',
          '................',
          '.....ll.........',
          '....lMMMm.......',
          '...mMMMMMm......',
          '...mMMeCCbbb....',
          '...dMMCCCbb.....',
          '....ddCCC.......',
          '.....dddd.......',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ]
      : [
          '................',
          '.....llll.......',
          '....lMMMMm......',
          '...mMMMMMMm.....',
          '...mMMMeCCmbbb..',
          '...mMMMCCCbbbb..',
          '...dMMMCCCC.....',
          '....dddCCC......',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ],
    {
      l: hex('#7eb4f5'),
      M: hex('#4f84cf'),
      m: hex('#345d9e'),
      d: hex('#345d9e'),
      C: hex('#f2efe6'),
      e: hex('#141721'),
      b: hex('#f2a538'),
    },
    hex('#1b2230'),
    true
  );
}

function drawRobinHead16(fledgling: boolean): HTMLCanvasElement {
  return drawMatrix16(
    fledgling
      ? [
          '................',
          '................',
          '.....ll.........',
          '....lMMMd.......',
          '...dMMMMMd......',
          '...dMMeMMsbbb...',
          '...dMMssssbb....',
          '....ddssss......',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ]
      : [
          '................',
          '.....llll.......',
          '....lMMMMd......',
          '...dMMMMMMd.....',
          '...dMMMeMMmbbb..',
          '...dMMMrrrmbbb..',
          '...dMMrrrrr.....',
          '....ddrrrr......',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ],
    {
      l: hex('#b07756'),
      M: hex('#8c5a40'),
      m: hex('#8c5a40'),
      d: hex('#69412e'),
      r: hex('#e0643b'),
      s: hex('#e8b584'),
      e: hex('#171210'),
      b: hex('#f0c854'),
    },
    hex('#291c18'),
    true
  );
}

function drawBunnyHead16(
  variant: 'snow' | 'meadow' | 'sand',
  kit: boolean
): HTMLCanvasElement {
  const pal =
    variant === 'snow'
      ? {
          out: hex('#2a2530'),
          d: hex('#b8b0c4'),
          m: hex('#ded8e6'),
          l: hex('#f7f5fa'),
          c: hex('#f7f5fa'),
          p: hex('#f299ad'),
          t: hex('#ded8e6'),
          e: hex('#1e1924'),
        }
      : variant === 'meadow'
      ? {
          out: hex('#261812'),
          d: hex('#6e4226'),
          m: hex('#9c633b'),
          l: hex('#bf8454'),
          c: hex('#f2e4c9'),
          p: hex('#e8968e'),
          t: hex('#6e4226'),
          e: hex('#1a110d'),
        }
      : {
          out: hex('#2b2116'),
          d: hex('#a88459'),
          m: hex('#cfb082'),
          l: hex('#ebd4ad'),
          c: hex('#f7ead2'),
          p: hex('#dfa08c'),
          t: hex('#452c1e'),
          e: hex('#1c140e'),
        };

  const rows =
    variant === 'sand' && !kit
      ? [
          '...ttt..........',
          '...mppt.........',
          '....mpp.........',
          '....mpp.........',
          '.....mll........',
          '....llllll......',
          '...lllllllll....',
          '...llllllelll...',
          '...mmlllccccp...',
          '....mmcccccc....',
          '.....dddddd.....',
          '................',
          '................',
          '................',
          '................',
          '................',
        ]
      : kit
      ? [
          '................',
          '................',
          '....mm..........',
          '....mpp.........',
          '....mll.........',
          '...lllllll......',
          '...lllllelll....',
          '...mmllccccp....',
          '....dcccccc.....',
          '.....dddddd.....',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ]
      : [
          '................',
          '...ttt..........',
          '...mpp..........',
          '....mpp.........',
          '....mll.........',
          '...llllllll.....',
          '...llllllelll...',
          '...mmlllccccp...',
          '....mmcccccc....',
          '.....dddddd.....',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ];

  return drawMatrix16(rows, pal, pal.out, true);
}

function drawDeerHead16(kind: 'stag' | 'doe' | 'fawn'): HTMLCanvasElement {
  if (kind === 'stag') {
    return drawMatrix16(
      [
        '..a...a.a.......',
        '...a.aa.a.......',
        '....aaaa........',
        '.....aa.........',
        '...mm.lllll.....',
        '...mclMMMMMM....',
        '....mMMMMeMMM...',
        '....mMMMMMMMMn..',
        '.....mMMcccccc..',
        '......dcccccc...',
        '.......ddddd....',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
      {
        a: hex('#e3cca1'),
        l: hex('#c27d44'),
        M: hex('#9e5d2c'),
        m: hex('#733f1b'),
        d: hex('#733f1b'),
        c: hex('#edd7ba'),
        e: hex('#1a120e'),
        n: hex('#2e231f'),
      },
      hex('#261812'),
      true
    );
  }
  if (kind === 'doe') {
    return drawMatrix16(
      [
        '................',
        '..mm............',
        '..mcmm..........',
        '...mcllllll.....',
        '....mMMMMMMM....',
        '....mMMMMeMMM...',
        '.....MMMMMMMMn..',
        '.....dMMcccccc..',
        '......dcccccc...',
        '.......ddddd....',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
      {
        l: hex('#cf8d53'),
        M: hex('#ad6b37'),
        m: hex('#824b22'),
        d: hex('#824b22'),
        c: hex('#f2dfc4'),
        e: hex('#1a120e'),
        n: hex('#332722'),
      },
      hex('#291b14'),
      true
    );
  }
  return drawMatrix16(
    [
      '................',
      '................',
      '..mm............',
      '..mcmm..........',
      '...mcllslll.....',
      '....mMMMeMMM....',
      '.....MMMMMMMn...',
      '.....dMcccccc...',
      '......dddddd....',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
    {
      l: hex('#cf8d53'),
      M: hex('#ad6b37'),
      m: hex('#824b22'),
      d: hex('#824b22'),
      s: hex('#f5e8d3'),
      c: hex('#f2dfc4'),
      e: hex('#1a120e'),
      n: hex('#332722'),
    },
    hex('#291b14'),
    true
  );
}

function drawDuckHead16(kind: 'mallard' | 'mallardDuckling' | 'white' | 'whiteDuckling'): HTMLCanvasElement {
  if (kind === 'mallard') {
    return drawMatrix16(
      [
        '................',
        '.....llll.......',
        '....lMMMMm......',
        '...mMMMMMMm.....',
        '...mMMMeMMmbbbb.',
        '...mMMMMMMbbbbbb',
        '...dMMMMMMm.....',
        '....rrrrrr......',
        '.....dddd.......',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
      {
        l: hex('#43a36a'),
        M: hex('#2a784e'),
        m: hex('#1b4f35'),
        d: hex('#1b4f35'),
        r: hex('#f2efe9'),
        e: hex('#121614'),
        b: hex('#f0b63a'),
      },
      hex('#1a211d'),
      true
    );
  }
  if (kind === 'mallardDuckling') {
    return drawMatrix16(
      [
        '................',
        '................',
        '.....dddd.......',
        '....dLLLLl......',
        '...dLLLeLLlbbb..',
        '...dLLLLLLLbbbb.',
        '....MMMMMMm.....',
        '.....mmmm.......',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
      {
        d: hex('#6b5c4f'),
        l: hex('#edd279'),
        L: hex('#cfaf58'),
        M: hex('#cfaf58'),
        m: hex('#9e8542'),
        e: hex('#121614'),
        b: hex('#f0b63a'),
      },
      hex('#1a211d'),
      true
    );
  }
  if (kind === 'white') {
    return drawMatrix16(
      [
        '................',
        '.....llll.......',
        '....lWWWWd......',
        '...dWWWWWWd.....',
        '...dWWWeWWdbbbb.',
        '...dWWWWWWbbbbbb',
        '...dWWWWWWd.....',
        '....dddddd......',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
      ],
      {
        l: hex('#f7f7fa'),
        W: hex('#dfe2eb'),
        d: hex('#b8bfd1'),
        e: hex('#1c1a21'),
        b: hex('#f0952e'),
      },
      hex('#26242b'),
      true
    );
  }
  return drawMatrix16(
    [
      '................',
      '................',
      '.....llll.......',
      '....lWWWWd......',
      '...dWWWeWWdbbb..',
      '...dWWWWWWdbbbb.',
      '...dWWWWWWd.....',
      '....dddddd......',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
    {
      l: hex('#faf3cc'),
      W: hex('#ede2a6'),
      d: hex('#cfc284'),
      e: hex('#1c1a21'),
      b: hex('#f0952e'),
    },
    hex('#26242b'),
    true
  );
}

function drawWolfHead16(pup: boolean): HTMLCanvasElement {
  return drawMatrix16(
    pup
      ? [
          '................',
          '................',
          '....mm..........',
          '....mll.lll.....',
          '...dMMMMMMMM....',
          '..dMMMMMeMMMM...',
          '..dmMMMMMMbbbn..',
          '...dbbMbbbbbb...',
          '....dddddddd....',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ]
      : [
          '................',
          '....mm..........',
          '...mlM.lllll....',
          '...mMMMMMMMM....',
          '..dMMMMMeMMMM...',
          '..dmMMMMMMMMMMn.',
          '..dbbbMMMbbbbbb.',
          '..ddbbbbbbbbb...',
          '...dddddddddd...',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ],
    {
      l: hex('#919aad'),
      M: hex('#697182'),
      m: hex('#697182'),
      d: hex('#484e5c'),
      b: hex('#cfd6e3'),
      e: pup ? hex('#242026') : hex('#f0c243'),
      n: hex('#242026'),
    },
    hex('#1c1e26'),
    true
  );
}

function drawBearHead16(
  variant: 'brown' | 'polar' | 'black',
  cub: boolean
): HTMLCanvasElement {
  const pal =
    variant === 'polar'
      ? {
          out: hex('#42526a'),
          d: hex('#8899b2'),
          m: hex('#e8e3d5'),
          l: hex('#faf6ec'),
          z: hex('#f4efe2'),
          e: hex('#1e2430'),
        }
      : variant === 'black'
      ? {
          out: hex('#16161d'),
          d: hex('#2c2f3b'),
          m: hex('#434756'),
          l: hex('#646a7d'),
          z: hex('#b88254'),
          e: hex('#141216'),
        }
      : {
          out: hex('#241610'),
          d: hex('#543220'),
          m: hex('#784930'),
          l: hex('#9c6344'),
          z: hex('#c78f6b'),
          e: hex('#1f1512'),
        };

  const rows = cub
    ? [
        '................',
        '................',
        '....mm..mm......',
        '...lllllll......',
        '..lmmmmmmem.....',
        '..mmmmmmmzzze...',
        '..dmmmmmmzzzz...',
        '...dddddddddd...',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
      ]
    : variant === 'polar'
    ? [
        '................',
        '................',
        '....mm..mm......',
        '...llllllll.....',
        '..lmmmmmmmell...',
        '..mmmmmmmmmzzze.',
        '..dmmmmmmmmzzzz.',
        '...ddddddddddd..',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
      ]
    : [
        '................',
        '....mm..mm......',
        '...mlmllll......',
        '..lmmmmmmmml....',
        '..mmmmmmmemm....',
        '..mmmmmmmzzze...',
        '..dmmmmmmzzzz...',
        '...dddddddddd...',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
        '................',
      ];

  return drawMatrix16(rows, pal, pal.out, true);
}

function drawButterflyEmblem16(variant: 'monarch' | 'blue' | 'sulphur'): HTMLCanvasElement {
  const pal =
    variant === 'monarch'
      ? {
          out: hex('#1f161b'),
          b: hex('#261b22'),
          w: hex('#f58220'),
          l: hex('#ffbf47'),
          d: hex('#d95e1a'),
          s: hex('#fff7eb'),
          c: hex('#1f1b24'),
        }
      : variant === 'blue'
      ? {
          out: hex('#141d2e'),
          b: hex('#1d355e'),
          w: hex('#2f94f0'),
          l: hex('#7ce0ff'),
          d: hex('#1e69c4'),
          s: hex('#7ce0ff'),
          c: hex('#1b2436'),
        }
      : {
          out: hex('#2b2114'),
          b: hex('#cf7e19'),
          w: hex('#fae46b'),
          l: hex('#fff9b8'),
          d: hex('#e8c43a'),
          s: hex('#4a2c18'),
          c: hex('#3d2e1b'),
        };

  return drawMatrix16(
    [
      '................',
      '.....c....c.....',
      '......c..c......',
      '..bbb..cc..bbb..',
      '.bllsb.cc.bsllb.',
      '.bllwbbccbbwllb.',
      '.bwwwwbccbwwwwb.',
      '..bdddccccdddb..',
      '...bd.cccc.db...',
      '...bds.cc.sdb...',
      '....bb....bb....',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
    pal,
    pal.out,
    true
  );
}

function drawLionHead16(cub: boolean): HTMLCanvasElement {
  return drawMatrix16(
    cub
      ? [
          '................',
          '................',
          '....kk..kk......',
          '...kllllllll....',
          '...lMMMMMeMM....',
          '...dMMMMMMccn...',
          '....dMMMMcccc...',
          '.....ddddddd....',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ]
      : [
          '................',
          '....kK.kK.......',
          '...KKKKKKKK.....',
          '..KKKllMMMMl....',
          '.KKKKMMMeMMM....',
          '.KKKkMMMMMccn...',
          '.kkkKMMMMcccc...',
          '..kkkKKKKccc....',
          '...kkkkkkkk.....',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ],
    {
      k: hex('#522611'),
      K: hex('#7a3e1d'),
      l: hex('#f0ba5e'),
      M: hex('#d99c43'),
      d: hex('#a66e28'),
      c: hex('#f5e1ba'),
      e: hex('#1a110b'),
      n: hex('#24140c'),
    },
    hex('#24140c'),
    true
  );
}

function drawGazelleHead16(calf: boolean): HTMLCanvasElement {
  return drawMatrix16(
    calf
      ? [
          '................',
          '..mm............',
          '..mcmm..........',
          '...mclllll......',
          '....mMMMeMMM....',
          '....mMsMMMMMn...',
          '.....dscccccc...',
          '......dddddd....',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ]
      : [
          '..hh............',
          '.hh.............',
          '..hh............',
          '...hh...........',
          '...mm.lllll.....',
          '...mcMMMMMMM....',
          '....mMMMeMMM....',
          '....mMsMMMMMn...',
          '.....dscccccc...',
          '......dddddd....',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ],
    {
      h: hex('#362a24'),
      l: hex('#eba86a'),
      M: hex('#d49b57'),
      m: hex('#9c6a32'),
      d: hex('#9c6a32'),
      s: hex('#47311e'),
      c: hex('#f7efe2'),
      e: hex('#17110d'),
      n: hex('#241911'),
    },
    hex('#241911'),
    true
  );
}

function drawCamelHead16(
  variant: 'arabian' | 'bactrian',
  calf: boolean
): HTMLCanvasElement {
  const pal =
    variant === 'bactrian'
      ? {
          out: hex('#24170f'),
          d: hex('#704728'),
          M: hex('#9e683b'),
          l: hex('#c78c56'),
          k: hex('#693f22'),
          e: hex('#1a110b'),
        }
      : {
          out: hex('#291c11'),
          d: hex('#a67436'),
          M: hex('#d6a056'),
          l: hex('#ecc078'),
          k: hex('#8f5e28'),
          e: hex('#1c140d'),
        };

  const rows =
    variant === 'bactrian' && !calf
      ? [
          '................',
          '.....kkkk.......',
          '....kllllk......',
          '...kMMMMMMMM....',
          '..kkMMMMeMMMM...',
          '...kMMMMMMMMMe..',
          '...kkMMMMMMdd...',
          '....kkdddd......',
          '.....kkkk.......',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ]
      : calf
      ? [
          '................',
          '................',
          '....kkllll......',
          '...kMMMMMMMM....',
          '...dMMMeMMMMM...',
          '....MMMMMMMMMe..',
          '.....MMMMMMdd...',
          '......dddd......',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ]
      : [
          '................',
          '.....lllll......',
          '...kmMMMMMMM....',
          '...dMMMMeMMMM...',
          '....MMMMMMMMMe..',
          '....dMMMMMMdd...',
          '.....dMMMMMd....',
          '......dddd......',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ];

  return drawMatrix16(rows, pal, pal.out, true);
}

function drawScorpionHead16(nymph: boolean): HTMLCanvasElement {
  const pal = nymph
    ? {
        out: hex('#241510'),
        d: hex('#854b27'),
        M: hex('#b86f3b'),
        l: hex('#dba05e'),
        s: hex('#ebba52'),
        e: hex('#170f0c'),
      }
    : {
        out: hex('#241510'),
        d: hex('#6e3b1f'),
        M: hex('#9c562c'),
        l: hex('#c77a42'),
        s: hex('#ebba52'),
        e: hex('#170f0c'),
      };

  // Side-view scorpion head & raised pincer facing right (matching animal_scorpion_idle_4x4)
  return drawMatrix16(
    [
      '................',
      '.........ll.....',
      '........lMMl....',
      '........MMMdl...',
      '....llllMMdMM...',
      '...lMMMMMMd.....',
      '..dMMMMMeMM.....',
      '..dMMMMMMss.....',
      '...ddddddd......',
      '....dd..dd......',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
    pal,
    pal.out,
    true
  );
}

function drawPenguinHead16(chick: boolean): HTMLCanvasElement {
  const pal = chick
    ? {
        out: hex('#161a24'),
        d: hex('#566487'),
        M: hex('#7e8ca3'),
        l: hex('#aab6cc'),
        w: hex('#f2f6fa'),
        b: hex('#f09432'),
        e: hex('#11141c'),
      }
    : {
        out: hex('#161a24'),
        d: hex('#272f42'),
        M: hex('#3b4661'),
        l: hex('#566487'),
        w: hex('#f2f6fa'),
        b: hex('#f09432'),
        e: hex('#11141c'),
      };

  return drawMatrix16(
    [
      '................',
      '.....lllll......',
      '....lMMMMMd.....',
      '...dMMMMMMMd....',
      '...dMMMMewwdbbb.',
      '...dMMMwwwwwbb..',
      '...dMMwwwwww....',
      '....ddwwwww.....',
      '.....ddddd......',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
    pal,
    pal.out,
    true
  );
}

function drawFoxHead16(
  variant: 'snow' | 'red' | 'fennec',
  kit: boolean
): HTMLCanvasElement {
  const pal =
    variant === 'snow'
      ? {
          out: hex('#1d2638'),
          d: hex('#8ea4c4'),
          m: hex('#dce6f5'),
          l: hex('#f7faff'),
          c: hex('#f7faff'),
          k: hex('#617494'),
          p: hex('#8ea4c4'),
          n: hex('#1b202b'),
          e: hex('#121620'),
        }
      : variant === 'red'
      ? {
          out: hex('#21120e'),
          d: hex('#8c3318'),
          m: hex('#c74c23'),
          l: hex('#eb6c34'),
          c: hex('#f5ead6'),
          k: hex('#2b2428'),
          p: hex('#f5ead6'),
          n: hex('#1a1214'),
          e: hex('#140e10'),
        }
      : {
          out: hex('#2b1e16'),
          d: hex('#c99863'),
          m: hex('#e8c28e'),
          l: hex('#f7dfb8'),
          c: hex('#fff5e1'),
          k: hex('#c99863'),
          p: hex('#fff5e1'),
          n: hex('#291c18'),
          e: hex('#1c1412'),
        };

  if (variant === 'fennec') {
    return drawMatrix16(
      kit
        ? [
            '..kk............',
            '..kppk..........',
            '..kpppk.........',
            '...kpppllll.....',
            '...klllllelll...',
            '....mllllccccn..',
            '.....dcccccc....',
            '......dddddd....',
            '................',
            '................',
            '................',
            '................',
            '................',
            '................',
            '................',
            '................',
          ]
        : [
            '.kkk............',
            '.kpppk..........',
            '.kppppk.........',
            '..kppppklll.....',
            '...klllllelll...',
            '....mllllccccn..',
            '.....dcccccc....',
            '......dddddd....',
            '................',
            '................',
            '................',
            '................',
            '................',
            '................',
            '................',
            '................',
          ],
      { ...pal, K: pal.k },
      pal.out,
      true
    );
  }

  return drawMatrix16(
    kit
      ? [
          '................',
          '...kk...........',
          '...kpl..........',
          '...kmMllll......',
          '..dmMMMeMMMM....',
          '...mMMccccccn...',
          '....dccccccc....',
          '.....dddddd.....',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ]
      : [
          '................',
          '..kk............',
          '..kpk...........',
          '..kmMllllll.....',
          '..dlMMMeMMMM....',
          '..dmMMMccccccn..',
          '...dccccccccc...',
          '....dddddddd....',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ],
    { ...pal, M: pal.m },
    pal.out,
    true
  );
}

function drawEggsIcon16(): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  // Crisp trio of speckled eggs in a neat nest cluster using exact animal_eggs_4x4 colors
  const nestD = hex('#6b4631');
  const nestL = hex('#9c6e49');
  g.rect(3, 10, 10, 2, nestD);
  g.rect(4, 9, 8, 1, nestL);
  // Egg 1 (spotted white/tan)
  g.rect(3, 5, 4, 5, hex('#f2efe6'));
  g.rect(4, 4, 2, 1, hex('#f2efe6'));
  g.set(4, 6, hex('#8c6b4f'));
  g.set(5, 8, hex('#8c6b4f'));
  // Egg 2 (blue robin egg)
  g.rect(6, 4, 4, 6, hex('#7eb4f5'));
  g.rect(7, 3, 2, 1, hex('#a8d6ff'));
  g.rect(6, 8, 4, 2, hex('#4f84cf'));
  // Egg 3 (warm cream chicken egg)
  g.rect(9, 6, 4, 5, hex('#f0c896'));
  g.rect(10, 5, 2, 1, hex('#fae2be'));
  g.rect(9, 9, 4, 2, hex('#c7945c'));
  g.outline(hex('#261812'));
  return cloneTo16Canvas(g);
}

// =============================================================================
// 3. Trees (17 bespoke crisp 16×16 pixel-art trees matching PAL palettes)
// =============================================================================

function drawOakTreeIcon(variant: 'oak' | 'ancient' | 'apple'): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const out = hex('#1c2617');
  const d = hex('#2e5926');
  const m = hex('#437d31');
  const l = hex('#5ea33b');
  const h = hex('#86c449');
  const bD = hex('#4a3022');
  const bM = hex('#6b4631');
  const bH = hex('#8a5d42');

  if (variant === 'ancient') {
    // Broad gnarled trunk + wide lush canopy
    g.rect(6, 10, 4, 4, bM);
    g.rect(5, 13, 6, 1, bD);
    g.rect(7, 10, 1, 3, bH);
    g.rect(2, 4, 12, 6, d);
    g.rect(3, 2, 10, 7, m);
    g.rect(4, 2, 7, 4, l);
    g.rect(5, 2, 4, 2, h);
    g.rect(2, 5, 2, 3, m);
    g.rect(12, 5, 2, 3, d);
  } else {
    g.rect(7, 9, 2, 5, bM);
    g.set(7, 10, bH);
    g.rect(6, 13, 4, 1, bD);
    g.rect(4, 3, 8, 7, d);
    g.rect(3, 4, 10, 5, m);
    g.rect(5, 2, 6, 5, l);
    g.rect(5, 2, 3, 2, h);
    if (variant === 'apple') {
      const apple = hex('#e03442');
      const appleHi = hex('#ff828c');
      g.set(4, 6, apple);
      g.set(7, 4, apple);
      g.set(7, 3, appleHi);
      g.set(10, 6, apple);
      g.set(8, 8, apple);
    }
  }
  g.outline(out);
  return cloneTo16Canvas(g);
}

function drawPineTreeIcon(variant: 'pine' | 'snow' | 'tall'): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const out = hex('#13211b');
  const d = hex('#1b4031');
  const m = hex('#255941');
  const l = hex('#347855');
  const h = hex('#4c9c6b');
  const bD = hex('#3b271e');
  const bM = hex('#573a2c');

  g.rect(7, 11, 2, 3, bM);
  g.rect(6, 13, 4, 1, bD);

  if (variant === 'tall') {
    g.rect(7, 1, 2, 2, h);
    g.rect(6, 3, 4, 3, l);
    g.rect(5, 6, 6, 3, m);
    g.rect(4, 9, 8, 3, d);
    g.rect(6, 6, 2, 2, l);
    g.rect(5, 9, 3, 2, m);
  } else {
    // Classic 3-tier triangle conifer
    g.rect(7, 2, 2, 2, h);
    g.rect(5, 4, 6, 2, l);
    g.rect(4, 6, 8, 3, m);
    g.rect(3, 9, 10, 3, d);
    g.rect(5, 7, 3, 2, l);
    g.rect(4, 9, 4, 2, m);
    if (variant === 'snow') {
      const sL = hex('#f5fbff');
      const sM = hex('#d3e5f5');
      const sD = hex('#aecbe3');
      g.rect(7, 2, 2, 1, sL);
      g.rect(5, 4, 5, 1, sL);
      g.rect(4, 6, 4, 1, sL);
      g.rect(8, 6, 3, 1, sM);
      g.rect(3, 9, 4, 1, sM);
      g.rect(7, 9, 5, 1, sD);
    }
  }
  g.outline(out);
  return cloneTo16Canvas(g);
}

function drawAutumnBirchIcon(
  variant: 'red' | 'golden' | 'crimson' | 'twin'
): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const out = hex('#2b1714');
  const birch = hex('#e3ded3');
  const bShade = hex('#bab3a4');
  const bSpot = hex('#38332e');

  const pal =
    variant === 'golden'
      ? { d: hex('#9e6814'), m: hex('#d49824'), l: hex('#f2c844'), h: hex('#fff085') }
      : variant === 'crimson'
      ? { d: hex('#6e171f'), m: hex('#a8242e'), l: hex('#d93b42'), h: hex('#f5756c') }
      : { d: hex('#8a3021'), m: hex('#bd4b28'), l: hex('#e37830'), h: hex('#f7ad45') };

  if (variant === 'twin') {
    // Twin birch trunks
    g.rect(5, 9, 2, 5, birch);
    g.rect(9, 8, 2, 6, bShade);
    g.set(5, 11, bSpot);
    g.set(10, 10, bSpot);
    g.rect(2, 4, 6, 6, pal.d);
    g.rect(8, 3, 6, 6, pal.m);
    g.rect(3, 3, 4, 4, pal.l);
    g.rect(9, 2, 4, 4, pal.l);
    g.rect(4, 3, 2, 2, pal.h);
    g.rect(10, 2, 2, 2, pal.h);
  } else {
    g.rect(7, 9, 2, 5, birch);
    g.set(8, 10, bShade);
    g.set(7, 11, bSpot);
    g.set(8, 13, bSpot);
    g.rect(4, 3, 8, 7, pal.d);
    g.rect(3, 4, 10, 5, pal.m);
    g.rect(5, 2, 6, 5, pal.l);
    g.rect(5, 2, 3, 2, pal.h);
  }
  g.outline(out);
  return cloneTo16Canvas(g);
}

function drawPalmTreeIcon(isDatePalm: boolean): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const out = hex('#1b2615');
  const bD = isDatePalm ? hex('#4d3421') : hex('#573b26');
  const bM = isDatePalm ? hex('#704d33') : hex('#785235');
  const bH = isDatePalm ? hex('#966b49') : hex('#9c6e49');
  const fD = isDatePalm ? hex('#2f5732') : hex('#366b28');
  const fM = isDatePalm ? hex('#497a44') : hex('#4f8f34');
  const fL = isDatePalm ? hex('#6c9e59') : hex('#72b342');
  const fH = isDatePalm ? hex('#91bf70') : hex('#9bd154');

  // Curved trunk
  g.rect(7, 11, 2, 3, bD);
  g.rect(7, 8, 2, 3, bM);
  g.rect(8, 6, 2, 3, bH);
  // Sweeping fronds
  g.rect(2, 4, 5, 2, fM);
  g.rect(3, 3, 4, 1, fL);
  g.set(2, 6, fD);
  g.rect(9, 4, 5, 2, fM);
  g.rect(9, 3, 4, 1, fL);
  g.set(13, 6, fD);
  g.rect(6, 2, 5, 3, fL);
  g.rect(7, 2, 3, 1, fH);
  g.rect(5, 6, 2, 2, fD);
  g.rect(10, 6, 2, 2, fD);
  if (isDatePalm) {
    g.set(7, 6, hex('#eb9e34'));
    g.set(10, 6, hex('#a65e1c'));
  }
  g.outline(out);
  return cloneTo16Canvas(g);
}

function drawSavannaTreeIcon(variant: 'acacia' | 'baobab' | 'thorn'): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const out = hex('#262112');
  const d = hex('#6e7521');
  const m = hex('#9ca332');
  const l = hex('#c4ca49');
  const h = hex('#e3e66c');
  const bD = variant === 'thorn' ? hex('#755b26') : hex('#4f3622');
  const bM = variant === 'thorn' ? hex('#a68742') : hex('#735034');
  const bH = hex('#996f4a');

  if (variant === 'baobab') {
    // Massive thick bottle trunk
    g.rect(5, 7, 6, 7, bM);
    g.rect(6, 7, 2, 6, bH);
    g.rect(9, 8, 2, 6, bD);
    g.rect(3, 3, 10, 4, m);
    g.rect(4, 2, 8, 3, l);
    g.rect(5, 2, 4, 1, h);
    g.rect(2, 4, 2, 2, d);
    g.rect(12, 4, 2, 2, d);
  } else if (variant === 'acacia') {
    // Wide flat umbrella canopy + Y-forked trunk
    g.rect(7, 9, 2, 5, bM);
    g.set(6, 8, bM);
    g.set(9, 8, bD);
    g.rect(1, 5, 14, 3, d);
    g.rect(2, 4, 12, 3, m);
    g.rect(3, 3, 10, 2, l);
    g.rect(5, 3, 5, 1, h);
  } else {
    // Fever thorn airy layered canopy
    g.rect(7, 8, 2, 6, bM);
    g.rect(3, 4, 10, 4, m);
    g.rect(4, 2, 8, 4, l);
    g.rect(5, 2, 4, 2, h);
    g.rect(2, 6, 4, 2, d);
    g.rect(10, 6, 4, 2, d);
  }
  g.outline(out);
  return cloneTo16Canvas(g);
}

function drawDesertTreeIcon(variant: 'joshua' | 'mesquite'): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const out = hex('#241e14');
  if (variant === 'joshua') {
    const bD = hex('#4f3e2d');
    const bM = hex('#755e46');
    const yD = hex('#28574c');
    const yL = hex('#64ad94');
    const bl = hex('#f2e6bd');
    g.rect(7, 7, 2, 7, bM);
    g.rect(4, 7, 3, 2, bD);
    g.rect(9, 6, 3, 2, bM);
    // Spiky yucca tips + pale blooms
    g.rect(3, 4, 3, 3, yD);
    g.set(4, 4, yL);
    g.set(4, 3, bl);
    g.rect(6, 2, 4, 4, yL);
    g.set(7, 1, bl);
    g.rect(10, 3, 3, 3, yD);
    g.set(11, 3, yL);
  } else {
    const bD = hex('#4a3525');
    const bM = hex('#6b4f39');
    const d = hex('#42593a');
    const m = hex('#5f7d52');
    const l = hex('#85a672');
    const fl = hex('#f09d38');
    g.rect(7, 9, 2, 5, bM);
    g.set(6, 13, bD);
    g.rect(2, 5, 12, 4, d);
    g.rect(3, 4, 10, 4, m);
    g.rect(4, 3, 7, 3, l);
    g.set(5, 4, fl);
    g.set(10, 5, fl);
  }
  g.outline(out);
  return cloneTo16Canvas(g);
}

// =============================================================================
// 4. Oversized Crops, Cactus & Resource Piles (Bespoke crisp 16×16)
// =============================================================================

function drawSaguaroIcon16(): HTMLCanvasElement {
  return drawMatrix16(
    [
      '.......bb.......',
      '......mMMm......',
      '......mLMm......',
      '..mm..mLMm......',
      '..MM..mLMm..mm..',
      '..LMmmMLMm..MM..',
      '..dMMMMMMmmmML..',
      '...ddMLMMMMMMd..',
      '......MLMmddd...',
      '......MLMm......',
      '......MLMm......',
      '......MLMm......',
      '......dMMd......',
      '......dMMd......',
      '................',
      '................',
    ],
    {
      b: hex('#f05d87'),
      d: hex('#275933'),
      m: hex('#3c7d46'),
      M: hex('#5ea358'),
      L: hex('#8bcc6e'),
    },
    hex('#162417')
  );
}

function drawCornIcon16(): HTMLCanvasElement {
  return drawMatrix16(
    [
      '.......tt.......',
      '.......gg.......',
      '......gGGg......',
      '.....gGGGGg.....',
      '....lgGYYGg.....',
      '...llgYYYYgll...',
      '....lgYYYYgl....',
      '.....gYYYYg.....',
      '.....gGGGGg.....',
      '....llgGGgll....',
      '......gGGg......',
      '......dGGd......',
      '......dGGd......',
      '.......dd.......',
      '................',
      '................',
    ],
    {
      t: hex('#f2e6bd'),
      Y: hex('#ffd452'),
      g: hex('#3e732f'),
      G: hex('#5ea33b'),
      l: hex('#86c449'),
      d: hex('#2b5224'),
    },
    hex('#192416')
  );
}

function drawSugarcaneIcon16(plume: boolean): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const sD = hex('#3b6e29');
  const sM = hex('#5fa33e');
  const sL = hex('#91cc5c');
  const node = hex('#d9d496');

  // Three segmented vertical stalks
  for (const [x, top] of [
    [4, plume ? 4 : 3],
    [8, plume ? 3 : 2],
    [11, plume ? 5 : 4],
  ]) {
    for (let y = top; y <= 13; y++) {
      g.set(x, y, y % 3 === 0 ? node : sM);
      g.set(x + 1, y, y % 3 === 0 ? sD : sL);
    }
    g.set(x - 1, top + 2, sL);
    g.set(x + 2, top + 4, sD);
    if (plume) {
      g.rect(x, top - 2, 2, 2, hex('#f2ead8'));
      g.set(x + 1, top - 2, hex('#d4c2a3'));
    }
  }
  g.outline(hex('#192416'));
  return cloneTo16Canvas(g);
}

function drawWoodTrunksIcon16(): HTMLCanvasElement {
  return drawMatrix16(
    [
      '................',
      '................',
      '....bbbbbbbb....',
      '...bbHHHHHbbb...',
      '...bhbbbbbbbb...',
      '..bbbbbbbbbb....',
      '..bHHHHHHHHbbb..',
      '.bhbbhhhhhbbbbb.',
      '.bbbhbbbbbhbbbb.',
      '.bbbbbbbbbhhbbb.',
      '..dddddddddddd..',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
    {
      b: hex('#6b4631'),
      d: hex('#4a3022'),
      H: hex('#8a5d42'),
      h: hex('#cca06c'),
    },
    hex('#1c2617')
  );
}

function drawStoneBouldersIcon16(): HTMLCanvasElement {
  return drawMatrix16(
    [
      '................',
      '................',
      '......llll......',
      '.....lHHHHl.....',
      '....lMMMMMMm....',
      '...lMMMMMMMMm...',
      '..llmMMMMMMMmm..',
      '.lHHlMMmmMMlHHm.',
      '.lMMmdddddmMMMmd',
      '.dMMdddddddMMddd',
      '..ddddddddddddd.',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
    {
      H: hex('#b4bfd4'),
      l: hex('#8994ad'),
      M: hex('#6a748c'),
      m: hex('#4c5569'),
      d: hex('#383f52'),
    },
    hex('#232733')
  );
}

function drawStockpileBaseIcon16(): HTMLCanvasElement {
  return drawMatrix16(
    [
      '................',
      '................',
      '................',
      '....pppppppp....',
      '...pLLLLLLLLp...',
      '..pMMMMMMMMMMp..',
      '..pDDDDDDDDDDp..',
      '..kk........kk..',
      '..k..........k..',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
    {
      L: hex('#cca06c'),
      M: hex('#996745'),
      D: hex('#734a30'),
      p: hex('#734a30'),
      k: hex('#4f311f'),
    },
    hex('#1c1716')
  );
}

// =============================================================================
// 5. Buildings, Fences & Campfires (Bespoke 16×16 matching HOUSE/FENCE/CAMPFIRE_PAL)
// =============================================================================

function drawHouseTier1Icon16(): HTMLCanvasElement {
  return drawMatrix16(
    [
      '.......tt.......',
      '......tLLt......',
      '.....tLLLLt.....',
      '....tMMMMMMt....',
      '...tMMMMMMMMt...',
      '..tDDDDDDDDDDt..',
      '..sDDDDDDDDDDs..',
      '...bMMMMMMMMb...',
      '...bMMddddMMb...',
      '...bMMddddMMb...',
      '...bMMdMMdMMb...',
      '...bbbbddbbbb...',
      '................',
      '................',
      '................',
      '................',
    ],
    {
      t: hex('#b06e1e'),
      L: hex('#d99532'),
      M: hex('#b06e1e'),
      D: hex('#7d4710'),
      s: hex('#522c09'),
      b: hex('#734a30'),
      d: hex('#422717'),
    },
    hex('#1c1716')
  );
}

function drawHouseTier2Icon16(): HTMLCanvasElement {
  return drawMatrix16(
    [
      '..........ss....',
      '......cc..ss....',
      '.....cHHccss....',
      '....cLLLLLLc....',
      '...cMMMMMMMMc...',
      '..cDDDDDDDDDDc..',
      '..bMMMMMMMMMMb..',
      '..bMMwwMMwwMMb..',
      '..bMMwwddwwMMb..',
      '..bMMMMddMMMMb..',
      '..bMMMMddMMMMb..',
      '..bbbbbbbbbbbb..',
      '................',
      '................',
      '................',
      '................',
    ],
    {
      s: hex('#727c91'),
      c: hex('#875024'),
      H: hex('#cc8f4d'),
      L: hex('#ad7036'),
      M: hex('#875024'),
      D: hex('#5e3415'),
      b: hex('#734a30'),
      w: hex('#4e688a'),
      d: hex('#422717'),
    },
    hex('#1c1716')
  );
}

function drawHouseTier3Icon16(): HTMLCanvasElement {
  return drawMatrix16(
    [
      '..........ss....',
      '......rr..ss....',
      '.....rHHrrss....',
      '....rLLLLLLr....',
      '...rMMMMMMMMr...',
      '..rDDDDDDDDDDr..',
      '..bPPPPPPPPPPb..',
      '..bPPwwPPwwPPb..',
      '..sSSSSSSSSSSs..',
      '..sSSSdSSdSSSs..',
      '..sSSSdSSdSSSs..',
      '..ssssssssssss..',
      '................',
      '................',
      '................',
      '................',
    ],
    {
      s: hex('#727c91'),
      S: hex('#9aa5ba'),
      r: hex('#435e82'),
      H: hex('#789bc7'),
      L: hex('#5c7da8'),
      M: hex('#435e82'),
      D: hex('#2d405c'),
      P: hex('#e8dcc5'),
      b: hex('#734a30'),
      w: hex('#4e688a'),
      d: hex('#422717'),
    },
    hex('#1c1716')
  );
}

function drawTownHallTier1Icon16(): HTMLCanvasElement {
  return drawMatrix16(
    [
      '................',
      '..b..........b..',
      '...bLLLLLLLLb...',
      '..tHHHHHHHHHHt..',
      '..tLLLLMMLLLLt..',
      '.tMMMMgLLgMMMMt.',
      '.tDDDDbMMbDDDDt.',
      '..bMMMddddMMMb..',
      '..bMwMddddMwMb..',
      '..bMMMddddMMMb..',
      '..bbbbssssbbbb..',
      '.....ssssss.....',
      '................',
      '................',
      '................',
      '................',
    ],
    {
      b: hex('#734a30'),
      t: hex('#b06e1e'),
      H: hex('#f0b84a'),
      L: hex('#d99532'),
      M: hex('#b06e1e'),
      D: hex('#7d4710'),
      g: hex('#f2c44e'),
      w: hex('#4e688a'),
      d: hex('#422717'),
      s: hex('#727c91'),
    },
    hex('#1c1716')
  );
}

function drawTownHallTier2Icon16(): HTMLCanvasElement {
  return drawMatrix16(
    [
      '.......gg.......',
      '......cHHc......',
      '.....cggggc.....',
      '...ccbbddbbcc...',
      '..cLLLLLLLLLLc..',
      '..cMMMMggMMMMc..',
      '.cDDDDbPPbDDDDc.',
      '..bMwrMssMrrMb..',
      '..bMwrddddrrMb..',
      '..sSSSdggdSSSs..',
      '..sSSSddddSSSs..',
      '....ssssssss....',
      '................',
      '................',
      '................',
      '................',
    ],
    {
      g: hex('#f2c44e'),
      c: hex('#875024'),
      H: hex('#cc8f4d'),
      L: hex('#ad7036'),
      M: hex('#875024'),
      D: hex('#5e3415'),
      b: hex('#734a30'),
      P: hex('#e8dcc5'),
      w: hex('#4e688a'),
      r: hex('#bf3d34'),
      d: hex('#422717'),
      s: hex('#727c91'),
      S: hex('#9aa5ba'),
    },
    hex('#1c1716')
  );
}

function drawTownHallTier3Icon16(): HTMLCanvasElement {
  return drawMatrix16(
    [
      '.......gg.......',
      '......rHHr......',
      '.....rLLLLr.....',
      '..g...sPPs...g..',
      '.rHr.rLLLLr.rMr.',
      '.rLrLLLLMMMMrDr.',
      '.sSsPPBggBPPsss.',
      '.sSwPPBddBPPwSs.',
      '.sSSSSSSSSSSSSs.',
      '.sSSSdSggSdSSSs.',
      '.sSSSddddddSSSs.',
      '....ssssssss....',
      '................',
      '................',
      '................',
      '................',
    ],
    {
      g: hex('#ffe885'),
      r: hex('#435e82'),
      H: hex('#789bc7'),
      L: hex('#5c7da8'),
      M: hex('#435e82'),
      D: hex('#2d405c'),
      s: hex('#727c91'),
      S: hex('#9aa5ba'),
      P: hex('#e8dcc5'),
      B: hex('#376bb8'),
      w: hex('#4e688a'),
      d: hex('#422717'),
    },
    hex('#1c1716')
  );
}

function drawFenceIcon16(): HTMLCanvasElement {
  return drawMatrix16(
    [
      '................',
      '................',
      '..pp........pp..',
      '..pP..pppp..pP..',
      '..pMbbbbbbbbMp..',
      '..pM..p..p..Mp..',
      '..pM..p..p..Mp..',
      '..pMbbbbbbbbMp..',
      '..pD........Dp..',
      '..dd........dd..',
      '................',
      '................',
      '................',
      '................',
      '................',
      '................',
    ],
    {
      p: hex('#734a30'),
      P: hex('#edd09d'),
      M: hex('#996745'),
      D: hex('#4f311f'),
      b: hex('#996745'),
      d: hex('#4f311f'),
    },
    hex('#1c1716')
  );
}

function drawCampfireIcon16(lit: boolean): HTMLCanvasElement {
  return drawMatrix16(
    lit
      ? [
          '.......f........',
          '......fYf.......',
          '.....fYCYf......',
          '....rOYCYOr.....',
          '....rROYYOr.....',
          '...ssRRRRRss....',
          '..sSSbOOObSSs...',
          '..sMbbdddMMMs...',
          '..sMsssssssMs...',
          '...sssssssss....',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ]
      : [
          '................',
          '................',
          '................',
          '................',
          '.....sbbbs......',
          '...ssbbdbbss....',
          '..sSSbMMMbSSs...',
          '..sMbbdddMMMs...',
          '..sMsssssssMs...',
          '...sssssssss....',
          '................',
          '................',
          '................',
          '................',
          '................',
          '................',
        ],
    {
      f: hex('#eb7e26'),
      Y: hex('#f5bc42'),
      C: hex('#fff1a8'),
      O: hex('#eb7e26'),
      r: hex('#d64720'),
      R: hex('#d64720'),
      s: hex('#51596b'),
      M: hex('#737d91'),
      S: hex('#99a4b8'),
      b: hex('#734a30'),
      d: hex('#4f311f'),
    },
    hex('#1c1716')
  );
}

// =============================================================================
// 6. Terrain & Biome Swatches (16×16 Rounded Medallions)
// =============================================================================

function drawWaterBiomeIcon16(): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const out = hex('#1c4c8f');
  const deep = hex('#3482d9');
  const shallow = hex('#4bb3f2');
  const wave = hex('#8ad9ff');
  const glint = hex('#d6f3ff');

  for (let y = 2; y <= 13; y++) {
    for (let x = 2; x <= 13; x++) {
      if ((x === 2 || x === 13) && (y === 2 || y === 13)) continue;
      g.set(x, y, y >= 9 ? deep : shallow);
    }
  }
  g.rect(4, 5, 4, 1, wave);
  g.rect(8, 8, 4, 1, wave);
  g.set(5, 4, glint);
  g.set(10, 7, glint);
  g.outline(out);
  return cloneTo16Canvas(g);
}

// =============================================================================
// Helper Factories
// =============================================================================

function makeIconAsset(
  name: string,
  label: string,
  draw: () => HTMLCanvasElement
): SpriteAssetDef {
  return {
    name,
    label,
    cellW: 16,
    cellH: 16,
    cols: 1,
    rows: 1,
    animated: false,
    singleSprite: true,
    fn: () => draw(),
  };
}

function makeExtractedIconAsset(
  iconName: string,
  label: string,
  sourceAssetName: string,
  cellIndex = 0,
  yAnchor: 'center' | 'bottom' = 'center'
): SpriteAssetDef {
  return makeIconAsset(iconName, label, () =>
    extractSpriteIcon16(sourceAssetName, cellIndex, yAnchor)
  );
}

// =============================================================================
// Complete Entity Icon Catalog (16×16 per Entity)
// =============================================================================

export const ICON_SECTIONS: SpriteSectionDef[] = [
  {
    id: 'sec-icons-humans',
    short: 'Humans',
    title: 'Human Settler Head Icons (16×16)',
    description:
      'Spawn selection head icons for every human villager demographic: adult male/female, boy/girl, and male/female elders.',
    items: [
      makeIconAsset('icon_human_male', 'Settler — Adult Male', () =>
        drawHumanHeadIcon({
          skinLit: '#e8a87c',
          skinMid: '#cf8a5e',
          skinDark: '#a66341',
          hairLit: '#7a4d35',
          hairMid: '#593725',
          hairDark: '#3d2417',
          eye: '#1e1b24',
        })
      ),
      makeIconAsset('icon_human_female', 'Settler — Adult Female', () =>
        drawHumanHeadIcon({
          skinLit: '#f2bfa0',
          skinMid: '#db9c7a',
          skinDark: '#b57455',
          hairLit: '#c45c38',
          hairMid: '#9c4228',
          hairDark: '#6e2918',
          eye: '#233329',
          ribbon: '#6aa652',
        })
      ),
      makeIconAsset('icon_human_boy', 'Settler — Boy', () =>
        drawHumanHeadIcon({
          skinLit: '#edb891',
          skinMid: '#d4966e',
          skinDark: '#a86b47',
          hairLit: '#b5733b',
          hairMid: '#8a5027',
          hairDark: '#5c3217',
          eye: '#263324',
          young: true,
        })
      ),
      makeIconAsset('icon_human_girl', 'Settler — Girl', () =>
        drawHumanHeadIcon({
          skinLit: '#f4c6a8',
          skinMid: '#dea17f',
          skinDark: '#b57758',
          hairLit: '#7d5233',
          hairMid: '#5c3a22',
          hairDark: '#3d2415',
          eye: '#243642',
          ribbon: '#b84d57',
          pigtails: true,
          young: true,
        })
      ),
      makeIconAsset('icon_human_elder_male', 'Settler — Elder Male', () =>
        drawHumanHeadIcon({
          skinLit: '#deb08e',
          skinMid: '#c48c68',
          skinDark: '#996345',
          hairLit: '#c4bfb8',
          hairMid: '#918b85',
          hairDark: '#615a56',
          eye: '#1e1b24',
          beard: true,
        })
      ),
      makeIconAsset('icon_human_elder_female', 'Settler — Elder Female', () =>
        drawHumanHeadIcon({
          skinLit: '#e8bca1',
          skinMid: '#cf977a',
          skinDark: '#a66e54',
          hairLit: '#ccc2ba',
          hairMid: '#9c847a',
          hairDark: '#6e554d',
          eye: '#233329',
          ribbon: '#6aa652',
          bun: true,
        })
      ),
    ],
  },

  {
    id: 'sec-icons-livestock',
    short: 'Livestock',
    title: 'Domestic Livestock Head Icons (16×16)',
    description: 'Head icons for selecting adult livestock and juvenile farm animals to spawn.',
    items: [
      makeIconAsset('icon_livestock_cow', 'Cow', drawCowHead16),
      makeIconAsset('icon_livestock_calf', 'Calf', drawCalfHead16),
      makeIconAsset('icon_livestock_pig', 'Pig', () => drawPigHead16(false)),
      makeIconAsset('icon_livestock_piglet', 'Piglet', () => drawPigHead16(true)),
      makeIconAsset('icon_livestock_sheep', 'Sheep', () => drawSheepHead16(false)),
      makeIconAsset('icon_livestock_lamb', 'Lamb', () => drawSheepHead16(true)),
      makeIconAsset('icon_livestock_chicken', 'Chicken', drawChickenHead16),
      makeIconAsset('icon_livestock_chick', 'Chick', drawChickHead16),
    ],
  },

  {
    id: 'sec-icons-wildlife',
    short: 'Wildlife',
    title: 'Wild Fauna & Juvenile Head Icons (16×16)',
    description:
      'Head icons for every wildlife species, regional biome variant, juvenile offspring, plus butterfly emblems and eggs.',
    items: [
      makeIconAsset('icon_animal_songbird', 'Songbird', () => drawSongbirdHead16(false)),
      makeIconAsset('icon_animal_songbird_fledgling', 'Songbird Fledgling', () => drawSongbirdHead16(true)),
      makeIconAsset('icon_animal_robin', 'Robin', () => drawRobinHead16(false)),
      makeIconAsset('icon_animal_robin_fledgling', 'Robin Fledgling', () => drawRobinHead16(true)),
      makeIconAsset('icon_animal_bunny_snow', 'Snow Bunny', () => drawBunnyHead16('snow', false)),
      makeIconAsset('icon_animal_bunny_snow_kit', 'Snow Bunny Kit', () => drawBunnyHead16('snow', true)),
      makeIconAsset('icon_animal_bunny_meadow', 'Meadow Bunny', () => drawBunnyHead16('meadow', false)),
      makeIconAsset('icon_animal_bunny_meadow_kit', 'Meadow Bunny Kit', () => drawBunnyHead16('meadow', true)),
      makeIconAsset('icon_animal_bunny_sand', 'Sand Bunny', () => drawBunnyHead16('sand', false)),
      makeIconAsset('icon_animal_bunny_sand_kit', 'Sand Bunny Kit', () => drawBunnyHead16('sand', true)),
      makeIconAsset('icon_animal_deer_stag', 'Deer Stag', () => drawDeerHead16('stag')),
      makeIconAsset('icon_animal_deer_doe', 'Deer Doe', () => drawDeerHead16('doe')),
      makeIconAsset('icon_animal_deer_fawn', 'Deer Fawn', () => drawDeerHead16('fawn')),
      makeIconAsset('icon_animal_duck_mallard', 'Mallard Duck', () => drawDuckHead16('mallard')),
      makeIconAsset('icon_animal_duck_mallard_duckling', 'Mallard Duckling', () => drawDuckHead16('mallardDuckling')),
      makeIconAsset('icon_animal_duck_white', 'White Duck', () => drawDuckHead16('white')),
      makeIconAsset('icon_animal_duck_white_duckling', 'White Duckling', () => drawDuckHead16('whiteDuckling')),
      makeIconAsset('icon_animal_wolf_gray', 'Gray Wolf', () => drawWolfHead16(false)),
      makeIconAsset('icon_animal_wolf_gray_pup', 'Gray Wolf Pup', () => drawWolfHead16(true)),
      makeIconAsset('icon_animal_bear_brown', 'Brown Bear', () => drawBearHead16('brown', false)),
      makeIconAsset('icon_animal_bear_brown_cub', 'Brown Bear Cub', () => drawBearHead16('brown', true)),
      makeIconAsset('icon_animal_bear_polar', 'Polar Bear', () => drawBearHead16('polar', false)),
      makeIconAsset('icon_animal_bear_polar_cub', 'Polar Bear Cub', () => drawBearHead16('polar', true)),
      makeIconAsset('icon_animal_bear_black', 'Black Bear', () => drawBearHead16('black', false)),
      makeIconAsset('icon_animal_bear_black_cub', 'Black Bear Cub', () => drawBearHead16('black', true)),
      makeIconAsset('icon_animal_butterfly_monarch', 'Monarch Butterfly', () => drawButterflyEmblem16('monarch')),
      makeIconAsset('icon_animal_butterfly_blue', 'Blue Butterfly', () => drawButterflyEmblem16('blue')),
      makeIconAsset('icon_animal_butterfly_sulphur', 'Sulphur Butterfly', () => drawButterflyEmblem16('sulphur')),
      makeIconAsset('icon_animal_lion_savannah', 'Savannah Lion', () => drawLionHead16(false)),
      makeIconAsset('icon_animal_lion_savannah_cub', 'Savannah Lion Cub', () => drawLionHead16(true)),
      makeIconAsset('icon_animal_gazelle', 'Gazelle', () => drawGazelleHead16(false)),
      makeIconAsset('icon_animal_gazelle_calf', 'Gazelle Calf', () => drawGazelleHead16(true)),
      makeIconAsset('icon_animal_camel_arabian', 'Arabian Camel', () => drawCamelHead16('arabian', false)),
      makeIconAsset('icon_animal_camel_arabian_calf', 'Arabian Camel Calf', () => drawCamelHead16('arabian', true)),
      makeIconAsset('icon_animal_camel_bactrian', 'Bactrian Camel', () => drawCamelHead16('bactrian', false)),
      makeIconAsset('icon_animal_camel_bactrian_calf', 'Bactrian Camel Calf', () => drawCamelHead16('bactrian', true)),
      makeIconAsset('icon_animal_scorpion', 'Scorpion', () => drawScorpionHead16(false)),
      makeIconAsset('icon_animal_scorpion_nymph', 'Scorpion Nymph', () => drawScorpionHead16(true)),
      makeIconAsset('icon_animal_penguin', 'Penguin', () => drawPenguinHead16(false)),
      makeIconAsset('icon_animal_penguin_chick', 'Penguin Chick', () => drawPenguinHead16(true)),
      makeIconAsset('icon_animal_fox_snow', 'Snow Fox', () => drawFoxHead16('snow', false)),
      makeIconAsset('icon_animal_fox_snow_kit', 'Snow Fox Kit', () => drawFoxHead16('snow', true)),
      makeIconAsset('icon_animal_fox_red', 'Red Fox', () => drawFoxHead16('red', false)),
      makeIconAsset('icon_animal_fox_red_kit', 'Red Fox Kit', () => drawFoxHead16('red', true)),
      makeIconAsset('icon_animal_fox_fennec', 'Fennec Fox', () => drawFoxHead16('fennec', false)),
      makeIconAsset('icon_animal_fox_fennec_kit', 'Fennec Fox Kit', () => drawFoxHead16('fennec', true)),
      makeIconAsset('icon_animal_eggs', 'Animal Eggs', drawEggsIcon16),
    ],
  },

  {
    id: 'sec-icons-trees',
    short: 'Trees',
    title: 'Tree Species Icons (16×16)',
    description: 'All 17 biome tree species crafted in crisp 16×16 silhouettes.',
    items: [
      makeIconAsset('icon_tree_oak', 'Oak Tree', () => drawOakTreeIcon('oak')),
      makeIconAsset('icon_tree_oak_ancient', 'Ancient Broadleaf Oak', () => drawOakTreeIcon('ancient')),
      makeIconAsset('icon_tree_oak_apple', 'Apple Oak', () => drawOakTreeIcon('apple')),
      makeIconAsset('icon_tree_pine', 'Pine Tree', () => drawPineTreeIcon('pine')),
      makeIconAsset('icon_tree_pine_snow', 'Snowy Alpine Pine', () => drawPineTreeIcon('snow')),
      makeIconAsset('icon_tree_pine_tall', 'Tall Slender Spruce', () => drawPineTreeIcon('tall')),
      makeIconAsset('icon_tree_autumn', 'Autumn Birch', () => drawAutumnBirchIcon('red')),
      makeIconAsset('icon_tree_autumn_golden', 'Golden Aspen Birch', () => drawAutumnBirchIcon('golden')),
      makeIconAsset('icon_tree_autumn_crimson', 'Crimson Maple Birch', () => drawAutumnBirchIcon('crimson')),
      makeIconAsset('icon_tree_autumn_twin', 'Twin-Trunk Birch Grove', () => drawAutumnBirchIcon('twin')),
      makeIconAsset('icon_tree_palm', 'Tropical Palm', () => drawPalmTreeIcon(false)),
      makeIconAsset('icon_tree_savanna_acacia', 'Savanna Acacia', () => drawSavannaTreeIcon('acacia')),
      makeIconAsset('icon_tree_savanna_baobab', 'Savanna Baobab', () => drawSavannaTreeIcon('baobab')),
      makeIconAsset('icon_tree_savanna_thorn', 'Fever Thorn Tree', () => drawSavannaTreeIcon('thorn')),
      makeIconAsset('icon_tree_desert_date_palm', 'Desert Date Palm', () => drawPalmTreeIcon(true)),
      makeIconAsset('icon_tree_desert_joshua', 'Desert Joshua Tree', () => drawDesertTreeIcon('joshua')),
      makeIconAsset('icon_tree_desert_mesquite', 'Desert Mesquite', () => drawDesertTreeIcon('mesquite')),
    ],
  },

  {
    id: 'sec-icons-flora',
    short: 'Flora',
    title: 'Bushes, Cacti & Grass Icons (16×16)',
    description: 'Desert cacti, biome bushes, wildflowers, ferns, and wild grasses.',
    items: [
      makeIconAsset('icon_flora_cactus_saguaro', 'Saguaro Cactus', drawSaguaroIcon16),
      makeExtractedIconAsset('icon_flora_cactus_cluster', 'Prickly Pear & Barrel', 'veg_desert_cactus_cluster_4x4'),
      makeExtractedIconAsset('icon_flora_agave', 'Agave & Yucca', 'veg_desert_agave_4x4'),
      makeExtractedIconAsset('icon_flora_creosote_scrub', 'Creosote Scrub', 'veg_desert_scrub_4x4'),
      makeExtractedIconAsset('icon_bush_normal', 'Plains Bush', 'veg_bushes_normal_4x4'),
      makeExtractedIconAsset('icon_bush_red_berry', 'Red Berry Bush', 'veg_bushes_fruit_red_4x4'),
      makeExtractedIconAsset('icon_bush_blueberry', 'Blueberry Bush', 'veg_bushes_fruit_blue_4x4'),
      makeExtractedIconAsset('icon_bush_savanna', 'Savanna Scrub Bush', 'veg_bushes_savanna_4x4'),
      makeExtractedIconAsset('icon_bush_desert', 'Marigold Sage Bush', 'veg_bushes_desert_4x4'),
      makeExtractedIconAsset('icon_bush_snow', 'Frosted Alpine Bush', 'veg_bushes_snow_4x4'),
      makeExtractedIconAsset('icon_bush_autumn', 'Amber Berry Bush', 'veg_bushes_autumn_4x4'),
      makeExtractedIconAsset('icon_grass_plains', 'Plains Grass', 'veg_grass_plains_sway_4x4'),
      makeExtractedIconAsset('icon_grass_birch', 'Birch Grass', 'veg_grass_birch_sway_4x4'),
      makeExtractedIconAsset('icon_grass_savanna', 'Savanna Grass', 'veg_grass_savanna_sway_4x4'),
      makeExtractedIconAsset('icon_grass_tundra', 'Tundra Grass', 'veg_grass_tundra_sway_4x4'),
      makeExtractedIconAsset('icon_grass_plains_tall', 'Plains Tall Grass', 'veg_grass_plains_tall_4x4', 0, 'bottom'),
      makeExtractedIconAsset('icon_grass_birch_tall', 'Birch Tall Grass', 'veg_grass_birch_tall_4x4', 0, 'bottom'),
      makeExtractedIconAsset('icon_grass_savanna_tall', 'Savanna Tall Grass', 'veg_grass_savanna_tall_4x4', 0, 'bottom'),
      makeExtractedIconAsset('icon_grass_tundra_tall', 'Tundra Tall Grass', 'veg_grass_tundra_tall_4x4', 0, 'bottom'),
      makeExtractedIconAsset('icon_grass_meadow_tufts', 'Meadow Grass Tufts', 'veg_grass_plains_meadow_4x4'),
      makeExtractedIconAsset('icon_grass_birch_tufts', 'Birch Woodland Tufts', 'veg_grass_birch_meadow_4x4'),
      makeExtractedIconAsset('icon_grass_bunchgrass', 'Dry Bunchgrass', 'veg_grass_savanna_bunchgrass_4x4'),
      makeExtractedIconAsset('icon_flora_woodland_fern', 'Woodland Fern', 'veg_undergrowth_woodland_fern_4x4'),
      makeExtractedIconAsset('icon_flora_birch_undergrowth', 'Birch Undergrowth', 'veg_undergrowth_birch_fern_4x4'),
      makeExtractedIconAsset('icon_flora_savanna_undergrowth', 'Savanna Undergrowth', 'veg_undergrowth_savanna_scrub_4x4'),
      makeExtractedIconAsset('icon_flora_tundra_undergrowth', 'Tundra Undergrowth', 'veg_undergrowth_tundra_lichen_4x4'),
      makeExtractedIconAsset('icon_flora_wildflowers', 'Plains Wildflowers', 'veg_flowers_plains_wildflower_4x4'),
      makeExtractedIconAsset('icon_flora_birch_wildflowers', 'Birch Wildflowers', 'veg_flowers_birch_wildflower_4x4'),
      makeExtractedIconAsset('icon_flora_desert_stems', 'Desert Dry Stems', 'veg_groundcover_desert_dry_stems_4x4'),
      makeExtractedIconAsset('icon_flora_tundra_tussock', 'Tundra Tussock', 'veg_groundcover_tundra_tussock_4x4'),
    ],
  },

  {
    id: 'sec-icons-crops',
    short: 'Crops',
    title: 'Farm Crop Icons (16×16)',
    description: 'All 7 cultivated farm crops ready for inventory and build menus.',
    items: [
      makeExtractedIconAsset('icon_crop_wheat', 'Wheat', 'crop_wheat_4x4'),
      makeIconAsset('icon_crop_corn', 'Corn', drawCornIcon16),
      makeExtractedIconAsset('icon_crop_carrot', 'Carrot', 'crop_carrot_4x4'),
      makeExtractedIconAsset('icon_crop_pumpkin', 'Pumpkin', 'crop_pumpkin_4x4'),
      makeExtractedIconAsset('icon_crop_tomato', 'Tomato', 'crop_tomato_4x4'),
      makeIconAsset('icon_crop_sugarcane', 'Sugar Cane', () => drawSugarcaneIcon16(false)),
      makeIconAsset('icon_crop_sugarcane_plume', 'Flowering Sugar Cane', () => drawSugarcaneIcon16(true)),
    ],
  },

  {
    id: 'sec-icons-resources',
    short: 'Resources',
    title: 'Resources, Tools & Forage Icons (16×16)',
    description: 'Wood, stone, stockpiles, hand tools, harvested rations, and wild forage.',
    items: [
      makeExtractedIconAsset('icon_res_wood_logs', 'Wood Logs & Stump', 'res_wood_logs_4x4'),
      makeExtractedIconAsset('icon_res_wood_lumber', 'Firewood & Planks', 'res_wood_lumber_4x4'),
      makeIconAsset('icon_res_wood_trunks', 'Fallen Timber Trunks', drawWoodTrunksIcon16),
      makeExtractedIconAsset('icon_res_stone_rocks', 'Rocks & Pebbles', 'res_stone_rocks_4x4'),
      makeIconAsset('icon_res_stone_boulders', 'Boulder Outcrop', drawStoneBouldersIcon16),
      makeExtractedIconAsset('icon_res_stone_quarry', 'Stone Quarry Cairn', 'res_stone_quarry_4x4'),
      makeIconAsset('icon_stockpile_base', 'Stockpile Rack', drawStockpileBaseIcon16),
      makeExtractedIconAsset('icon_stockpile_food', 'Food Ration Bundle', 'stockpile_food_overlay'),
      makeExtractedIconAsset('icon_stockpile_wood', 'Wood Stack Overlay', 'stockpile_wood_overlay'),
      makeExtractedIconAsset('icon_item_raw_game', 'Raw Game Meat', 'item_raw_game'),
      makeExtractedIconAsset('icon_item_wood_log', 'Carried Wood Log', 'item_wood_log'),
      makeExtractedIconAsset('icon_prop_wood_bundle', 'Carried Wood Bundle', 'prop_wood_bundle'),
      makeExtractedIconAsset('icon_tool_stone_hatchet', 'Stone Hatchet', 'item_stone_hatchet'),
      makeExtractedIconAsset('icon_tool_wooden_mallet', 'Wooden Mallet', 'item_wooden_mallet'),
      makeExtractedIconAsset('icon_forage_clover', 'Clover Shoots', 'food_forage_clover_4x4'),
      makeExtractedIconAsset('icon_forage_seeds', 'Wild Seeds', 'food_forage_seeds_4x4'),
      makeExtractedIconAsset('icon_forage_roots', 'Wild Roots', 'food_forage_roots_4x4'),
      makeExtractedIconAsset('icon_forage_berries', 'Wild Berries', 'food_forage_berries_4x4'),
    ],
  },

  {
    id: 'sec-icons-buildings',
    short: 'Structures',
    title: 'Buildings, Fences & Campfire Icons (16×16)',
    description: 'Settlement housing tiers, wooden perimeter fence, and hearth campfires.',
    items: [
      makeIconAsset('icon_house_tier_1', 'House Tier 1 — Thatch Hut', drawHouseTier1Icon16),
      makeIconAsset('icon_house_tier_2', 'House Tier 2 — Timber Cabin', drawHouseTier2Icon16),
      makeIconAsset('icon_house_tier_3', 'House Tier 3 — Stone Homestead', drawHouseTier3Icon16),
      makeIconAsset('icon_town_hall_tier_1', 'Town Hall Tier 1 — Chieftain Longhouse', drawTownHallTier1Icon16),
      makeIconAsset('icon_town_hall_tier_2', 'Town Hall Tier 2 — Cedar Guildhall', drawTownHallTier2Icon16),
      makeIconAsset('icon_town_hall_tier_3', 'Town Hall Tier 3 — Stone Citadel Hall', drawTownHallTier3Icon16),
      makeIconAsset('icon_fence', 'Wooden Fence & Gate', drawFenceIcon16),
      makeIconAsset('icon_campfire_unlit', 'Campfire — Unlit', () => drawCampfireIcon16(false)),
      makeIconAsset('icon_campfire_lit', 'Campfire — Lit', () => drawCampfireIcon16(true)),
    ],
  },

  {
    id: 'sec-icons-terrain',
    short: 'Biomes',
    title: 'Terrain & Biome Icons (16×16)',
    description: 'Isolated 16×16 biome ground medallions, paths, farmland, and ocean water.',
    items: [
      makeIconAsset('icon_biome_plains', 'Biome — Plains Grass', () => drawRoundedGroundEdgeTile('plains', 0)),
      makeIconAsset('icon_biome_birch', 'Biome — Birch Meadow', () => drawRoundedGroundEdgeTile('birch', 0)),
      makeIconAsset('icon_biome_savanna', 'Biome — Savanna Dry Grass', () => drawRoundedGroundEdgeTile('savanna', 0)),
      makeIconAsset('icon_biome_desert', 'Biome — Desert Sand', () => drawRoundedGroundEdgeTile('desert', 0)),
      makeIconAsset('icon_biome_beach', 'Biome — Coastal Beach', () => drawRoundedGroundEdgeTile('beach', 0)),
      makeIconAsset('icon_biome_snow', 'Biome — Snow Tundra', () => drawRoundedGroundEdgeTile('snow', 0)),
      makeIconAsset('icon_biome_mountain', 'Biome — Mountain Stone', () => drawRoundedGroundEdgeTile('mountain', 0)),
      makeIconAsset('icon_biome_mountain_snow', 'Biome — Mountain Snow Peak', () => drawRoundedGroundEdgeTile('mountain_snow', 0)),
      makeIconAsset('icon_biome_tilled', 'Farmland — Tilled Soil', () => drawRoundedTilledEdgeTile(0)),
      makeIconAsset('icon_biome_path', 'Settlement Dirt Path', () => drawSettlementPathTile('plains', 0)),
      makeIconAsset('icon_biome_water', 'Water — Coastal Shallow', drawWaterBiomeIcon16),
    ],
  },
];

export const TOTAL_ICON_COUNT = ICON_SECTIONS.reduce(
  (sum, sec) => sum + sec.items.length,
  0
);
