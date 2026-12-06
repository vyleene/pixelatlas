import { CellDrawFn, PixelGrid, RGBA, hex, mulberry32 } from './core';

export interface SpriteAssetDef {
  name: string;
  label: string;
  cellW: number;
  cellH: number;
  animated: boolean;
  fn: CellDrawFn;
  frameLabels?: string[];
  frameRowLabels?: string[];
}

export interface SpriteSectionDef {
  id: string;
  short: string;
  title: string;
  description?: string;
  items: SpriteAssetDef[];
}

const PAL = {
  grass: {
    base: hex('#64b53c'),
    sub: hex('#5ca836'),
    litPatch: hex('#6fc245'),
    dark: hex('#488f28'),
    lit: hex('#7fd44e'),
    flower1: hex('#f5e256'),
    flower2: hex('#f0758b'),
    flower3: hex('#91e6ff'),
    flowerW: hex('#f7f4e8'),
  },
  savanna: {
    base: hex('#b5b846'),
    sub: hex('#a9ad3d'),
    litPatch: hex('#c2c450'),
    dark: hex('#8a8d2c'),
    lit: hex('#d4d660'),
  },
  dirt: {
    base: hex('#8f6041'),
    sub: hex('#825537'),
    litPatch: hex('#9c6b49'),
    dark: hex('#69432a'),
    lit: hex('#ad7855'),
    pebble: hex('#7d7a74'),
    pebbleHi: hex('#a6a29a'),
  },
  sand: {
    base: hex('#edd287'),
    sub: hex('#e2c576'),
    litPatch: hex('#f5dc96'),
    dark: hex('#cca95c'),
    lit: hex('#faeaaf'),
    shell: hex('#f7ede2'),
    shellShadow: hex('#d1b39d'),
    coral: hex('#eb8673'),
  },
  snow: {
    base: hex('#e4f0fa'),
    sub: hex('#d3e5f5'),
    litPatch: hex('#f5fbff'),
    dark: hex('#aecbe3'),
    lit: hex('#ffffff'),
    ice: hex('#92bddb'),
    iceDark: hex('#6c99bd'),
    rock: hex('#737d94'),
    rockHi: hex('#9ca7bf'),
  },
  waterShallow: {
    base: hex('#4bb3f2'),
    swell: hex('#59bdf7'),
    wave: hex('#8ad9ff'),
    glint: hex('#d6f3ff'),
  },
  waterDeep: {
    base: hex('#3482d9'),
    swell: hex('#4192e8'),
    wave: hex('#6bb7f5'),
    glint: hex('#ccecff'),
  },
  waterVeryDeep: {
    base: hex('#266bc2'),
    swell: hex('#2d74cf'),
    wave: hex('#4c94e0'),
    glint: hex('#a8d9ff'),
  },
  stone: {
    outline: hex('#232733'),
    dark: hex('#4c5569'),
    mid: hex('#6a748c'),
    lit: hex('#8994ad'),
    hi: hex('#b4bfd4'),
  },
  oak: {
    outline: hex('#1c2617'),
    dark: hex('#2e5926'),
    mid: hex('#437d31'),
    lit: hex('#5ea33b'),
    hi: hex('#86c449'),
    barkDark: hex('#4a3022'),
    bark: hex('#6b4631'),
    barkHi: hex('#8a5d42'),
  },
  pine: {
    outline: hex('#13211b'),
    dark: hex('#1b4031'),
    mid: hex('#255941'),
    lit: hex('#347855'),
    hi: hex('#4c9c6b'),
    barkDark: hex('#3b271e'),
    bark: hex('#573a2c'),
  },
  autumn: {
    outline: hex('#2b1714'),
    dark: hex('#8a3021'),
    mid: hex('#bd4b28'),
    lit: hex('#e37830'),
    hi: hex('#f7ad45'),
    birch: hex('#e3ded3'),
    birchShade: hex('#bab3a4'),
    birchSpot: hex('#38332e'),
  },
  palm: {
    outline: hex('#1b2615'),
    dark: hex('#366b28'),
    mid: hex('#4f8f34'),
    lit: hex('#72b342'),
    hi: hex('#9bd154'),
    barkDark: hex('#573b26'),
    bark: hex('#785235'),
    barkHi: hex('#9c6e49'),
  },
  bush: {
    outline: hex('#192416'),
    dark: hex('#2b5224'),
    mid: hex('#3e732f'),
    lit: hex('#56943c'),
    hi: hex('#78b54c'),
    red: hex('#e03442'),
    redHi: hex('#ff828c'),
    blue: hex('#387de0'),
    blueHi: hex('#8cd4ff'),
    gold: hex('#eb9c26'),
    goldHi: hex('#ffdf73'),
    dryDark: hex('#5c4f2b'),
    dryMid: hex('#7d6b39'),
    dryLit: hex('#9e894c'),
  },
  savannaTree: {
    outline: hex('#262112'),
    dark: hex('#6e7521'),
    mid: hex('#9ca332'),
    lit: hex('#c4ca49'),
    hi: hex('#e3e66c'),
    barkDark: hex('#4f3622'),
    bark: hex('#735034'),
    barkHi: hex('#996f4a'),
    feverBark: hex('#a68742'),
    feverBarkDark: hex('#755b26'),
  },
  desertVeg: {
    outline: hex('#162417'),
    dark: hex('#275933'),
    mid: hex('#3c7d46'),
    lit: hex('#5ea358'),
    hi: hex('#8bcc6e'),
    spine: hex('#f2e6bd'),
    bloom: hex('#f05d87'),
    bloomHi: hex('#ffadc4'),
    bloomGold: hex('#ffd452'),
    agaveDark: hex('#28574c'),
    agaveMid: hex('#3f7d6b'),
    agaveLit: hex('#64ad94'),
    agaveHi: hex('#91d6b8'),
    scrubOutline: hex('#262115'),
    scrubDark: hex('#5e4e2a'),
    scrubMid: hex('#826f3c'),
    scrubLit: hex('#a69254'),
  },
  biomeBush: {
    savanna: {
      outline: hex('#262112'),
      dark: hex('#6e7521'),
      mid: hex('#9ca332'),
      lit: hex('#c4ca49'),
      hi: hex('#e3e66c'),
      twig: hex('#6e4c2e'),
      glint: hex('#f5e578'),
    },
    desert: {
      outline: hex('#1d2419'),
      dark: hex('#42593a'),
      mid: hex('#5f7d52'),
      lit: hex('#85a672'),
      hi: hex('#add192'),
      wood: hex('#7d663e'),
      flower: hex('#f09d38'),
      flowerHi: hex('#ffe075'),
    },
    snow: {
      outline: hex('#152229'),
      dark: hex('#1b3d3b'),
      mid: hex('#275952'),
      lit: hex('#397a6e'),
      hi: hex('#519c8b'),
      snowLit: hex('#eef7fc'),
      snowMid: hex('#cde2f2'),
      snowDark: hex('#9cb9d4'),
    },
    autumn: {
      outline: hex('#2b1714'),
      dark: hex('#8a3021'),
      mid: hex('#bd4b28'),
      lit: hex('#e37830'),
      hi: hex('#f7ad45'),
      berry: hex('#d4243b'),
      berryHi: hex('#ff8293'),
    },
  },
};

const WPAL = {
  bluebird: {
    outline: hex('#1b2230'),
    dark: hex('#345d9e'),
    mid: hex('#4f84cf'),
    lit: hex('#7eb4f5'),
    belly: hex('#f2efe6'),
    beak: hex('#f2a538'),
    eye: hex('#141721'),
  },
  robin: {
    outline: hex('#291c18'),
    dark: hex('#69412e'),
    mid: hex('#8c5a40'),
    lit: hex('#b07756'),
    breast: hex('#e0643b'),
    beak: hex('#f0c854'),
    feet: hex('#d99b43'),
    eye: hex('#171210'),
  },
  bunnyWhite: {
    outline: hex('#2a2530'),
    dark: hex('#b8b0c4'),
    mid: hex('#ded8e6'),
    lit: hex('#f7f5fa'),
    pink: hex('#f299ad'),
    eye: hex('#1e1924'),
  },
  bunnyMeadow: {
    outline: hex('#261812'),
    dark: hex('#6e4226'),
    mid: hex('#9c633b'),
    lit: hex('#bf8454'),
    cream: hex('#f2e4c9'),
    pink: hex('#e8968e'),
    eye: hex('#1a110d'),
  },
  bunnySand: {
    outline: hex('#2b2116'),
    dark: hex('#a88459'),
    mid: hex('#cfb082'),
    lit: hex('#ebd4ad'),
    cream: hex('#f7ead2'),
    earTip: hex('#452c1e'),
    pink: hex('#dfa08c'),
    eye: hex('#1c140e'),
  },
  deerStag: {
    outline: hex('#261812'),
    dark: hex('#733f1b'),
    mid: hex('#9e5d2c'),
    lit: hex('#c27d44'),
    cream: hex('#edd7ba'),
    antler: hex('#e3cca1'),
    hoof: hex('#2e231f'),
    eye: hex('#1a120e'),
  },
  deerDoe: {
    outline: hex('#291b14'),
    dark: hex('#824b22'),
    mid: hex('#ad6b37'),
    lit: hex('#cf8d53'),
    cream: hex('#f2dfc4'),
    spot: hex('#f5e8d3'),
    hoof: hex('#332722'),
    eye: hex('#1a120e'),
  },
  mallard: {
    outline: hex('#1a211d'),
    headDark: hex('#1b4f35'),
    headMid: hex('#2a784e'),
    headLit: hex('#43a36a'),
    ring: hex('#f2efe9'),
    chest: hex('#8a472e'),
    bodyDark: hex('#6b5c4f'),
    bodyMid: hex('#8c7a6b'),
    bodyLit: hex('#b09c8b'),
    bill: hex('#f0b63a'),
    eye: hex('#121614'),
    foam: [200, 242, 255, 200] as RGBA,
    ripple: [82, 173, 224, 150] as RGBA,
  },
  pekin: {
    outline: hex('#26242b'),
    dark: hex('#b8bfd1'),
    mid: hex('#dfe2eb'),
    lit: hex('#f7f7fa'),
    bill: hex('#f0952e'),
    eye: hex('#1c1a21'),
  },
  wolf: {
    outline: hex('#1c1e26'),
    dark: hex('#484e5c'),
    mid: hex('#697182'),
    lit: hex('#919aad'),
    belly: hex('#cfd6e3'),
    eye: hex('#f0c243'),
    nose: hex('#242026'),
  },
  bear: {
    outline: hex('#241610'),
    dark: hex('#543220'),
    mid: hex('#784930'),
    lit: hex('#9c6344'),
    muzzle: hex('#c78f6b'),
    darkFeature: hex('#1f1512'),
  },
  bearPolar: {
    outline: hex('#42526a'),
    dark: hex('#8899b2'),
    mid: hex('#e8e3d5'),
    lit: hex('#faf6ec'),
    muzzle: hex('#f4efe2'),
    darkFeature: hex('#1e2430'),
  },
  bearBlack: {
    outline: hex('#16161d'),
    dark: hex('#2c2f3b'),
    mid: hex('#434756'),
    lit: hex('#646a7d'),
    pawEdge: hex('#7d8396'),
    muzzle: hex('#b88254'),
    muzzleLit: hex('#cfa072'),
    darkFeature: hex('#141216'),
  },
  sheep: {
    outline: hex('#292529'),
    woolDark: hex('#aba398'),
    woolMid: hex('#d6d0c5'),
    woolLit: hex('#ede9e1'),
    woolHi: hex('#ffffff'),
    skinDark: hex('#242022'),
    skinMid: hex('#3d3639'),
    skinLit: hex('#595054'),
    eye: hex('#f2ede4'),
  },
  monarchButterfly: {
    outline: hex('#1f161b'),
    body: hex('#1f1b24'),
    border: hex('#261b22'),
    wingDark: hex('#d95e1a'),
    wingMid: hex('#f58220'),
    wingLit: hex('#ffbf47'),
    underside: hex('#e39c5b'),
    spot: hex('#fff7eb'),
  },
  blueButterfly: {
    outline: hex('#141d2e'),
    body: hex('#1b2436'),
    border: hex('#1d355e'),
    wingDark: hex('#1e69c4'),
    wingMid: hex('#2f94f0'),
    wingLit: hex('#7ce0ff'),
    underside: hex('#9ea8b8'),
    spot: hex('#7ce0ff'),
  },
  sulphurButterfly: {
    outline: hex('#2b2114'),
    body: hex('#3d2e1b'),
    border: hex('#cf7e19'),
    wingDark: hex('#e8c43a'),
    wingMid: hex('#fae46b'),
    wingLit: hex('#fff9b8'),
    underside: hex('#dec568'),
    spot: hex('#4a2c18'),
  },
  pig: {
    outline: hex('#2b191c'),
    dark: hex('#b86872'),
    mid: hex('#e3919b'),
    lit: hex('#fab7bf'),
    snout: hex('#f2798b'),
    hoof: hex('#452b2e'),
    eye: hex('#1c1214'),
  },
  cow: {
    outline: hex('#211c1c'),
    whiteDark: hex('#b8b2a8'),
    whiteMid: hex('#ede8df'),
    whiteLit: hex('#ffffff'),
    spotDark: hex('#362c29'),
    spotMid: hex('#4f403b'),
    muzzle: hex('#f0b6b6'),
    horn: hex('#ebd7aa'),
    hoof: hex('#262020'),
    eye: hex('#171313'),
  },
  chicken: {
    outline: hex('#261f1c'),
    dark: hex('#b8ad9c'),
    mid: hex('#e6dfd3'),
    lit: hex('#ffffff'),
    comb: hex('#de3838'),
    beak: hex('#f2a93b'),
    eye: hex('#1a1514'),
  },
  lion: {
    outline: hex('#24140c'),
    dark: hex('#a66e28'),
    mid: hex('#d99c43'),
    lit: hex('#f0ba5e'),
    maneDark: hex('#522611'),
    maneMid: hex('#7a3e1d'),
    maneLit: hex('#995329'),
    cream: hex('#f5e1ba'),
    eye: hex('#1a110b'),
  },
  gazelle: {
    outline: hex('#241911'),
    dark: hex('#9c6a32'),
    mid: hex('#d49b57'),
    lit: hex('#eba86a'),
    stripe: hex('#47311e'),
    cream: hex('#f7efe2'),
    horn: hex('#362a24'),
    eye: hex('#17110d'),
  },
  camel: {
    outline: hex('#291c11'),
    dark: hex('#a67436'),
    mid: hex('#d6a056'),
    lit: hex('#ecc078'),
    tuft: hex('#8f5e28'),
    hoof: hex('#3b2b1e'),
    eye: hex('#1c140d'),
  },
  camelBactrian: {
    outline: hex('#24170f'),
    dark: hex('#704728'),
    mid: hex('#9e683b'),
    lit: hex('#c78c56'),
    mane: hex('#693f22'),
    maneDark: hex('#4f2f1a'),
    tuft: hex('#59361d'),
    hoof: hex('#362519'),
    eye: hex('#1a110b'),
  },
  scorpion: {
    outline: hex('#241510'),
    dark: hex('#6e3b1f'),
    mid: hex('#9c562c'),
    lit: hex('#c77a42'),
    stinger: hex('#ebba52'),
    eye: hex('#170f0c'),
  },
  penguin: {
    outline: hex('#161a24'),
    dark: hex('#272f42'),
    mid: hex('#3b4661'),
    lit: hex('#566487'),
    belly: hex('#f2f6fa'),
    bellyShade: hex('#cdd9e6'),
    beak: hex('#f09432'),
    eye: hex('#11141c'),
  },
  snowFox: {
    outline: hex('#1d2638'),
    paw: hex('#617494'),
    dark: hex('#8ea4c4'),
    mid: hex('#dce6f5'),
    lit: hex('#f7faff'),
    nose: hex('#1b202b'),
    eye: hex('#121620'),
  },
  redFox: {
    outline: hex('#21120e'),
    sock: hex('#2b2428'),
    dark: hex('#8c3318'),
    mid: hex('#c74c23'),
    lit: hex('#eb6c34'),
    belly: hex('#f5ead6'),
    nose: hex('#1a1214'),
    eye: hex('#140e10'),
  },
  fennecFox: {
    outline: hex('#2b1e16'),
    paw: hex('#b38252'),
    dark: hex('#c99863'),
    mid: hex('#e8c28e'),
    lit: hex('#f7dfb8'),
    belly: hex('#fff5e1'),
    nose: hex('#291c18'),
    eye: hex('#1c1412'),
  },
};

function addSoftPatches(g: PixelGrid, colA: RGBA, colB: RGBA, seed: number) {
  const rng = mulberry32(seed);
  // Soft dappled patches (1-step darker/lighter than base)
  for (let i = 0; i < 6; i++) {
    const px = 1 + Math.floor(rng() * 12);
    const py = 1 + Math.floor(rng() * 12);
    const col = i % 2 === 0 ? colA : colB;
    g.set(px, py, col);
    g.set(px + 1, py, col);
    if (rng() > 0.35) g.set(px + 1, py + 1, col);
    if (rng() > 0.55) g.set(px, py + 1, col);
  }
  // Subtle micro-grain flecks for tactile pixel-art ground texture
  for (let i = 0; i < 6; i++) {
    const gx = 1 + Math.floor(rng() * 13);
    const gy = 1 + Math.floor(rng() * 13);
    const col = i % 2 === 0 ? colA : colB;
    g.set(gx, gy, col);
    if (rng() > 0.4) {
      g.set(gx + 1, gy, col);
    } else if (rng() > 0.5) {
      g.set(gx, gy + 1, col);
    }
  }
}

export type BiomeId = 'plains' | 'savanna' | 'desert' | 'snow';
export type ElevationTier = 'low' | 'normal' | 'high';

export interface TerrainHexPalette {
  base: string;
  sub: string;
  litPatch: string;
  dark: string;
  lit: string;
  lipDeep: string;
  earthLit: string;
  earthMid: string;
  earthDark: string;
}

export const TERRAIN_ELEVATION_HEX_PRESETS: Record<
  BiomeId,
  Record<ElevationTier, TerrainHexPalette>
> = {
  plains: {
    low: {
      base: '#7bc950',
      sub: '#71bd48',
      litPatch: '#87d65b',
      dark: '#5ba336',
      lit: '#9be66c',
      lipDeep: '#478528',
      earthLit: '#a67453',
      earthMid: '#80553a',
      earthDark: '#5e3c26',
    },
    normal: {
      base: '#64b53c',
      sub: '#5ca836',
      litPatch: '#6fc245',
      dark: '#488f28',
      lit: '#7fd44e',
      lipDeep: '#376e20',
      earthLit: '#8f6041',
      earthMid: '#69432a',
      earthDark: '#4a2d1b',
    },
    high: {
      base: '#4e992c',
      sub: '#468c26',
      litPatch: '#58a634',
      dark: '#35731a',
      lit: '#67b83f',
      lipDeep: '#265412',
      earthLit: '#754b30',
      earthMid: '#52321e',
      earthDark: '#361f12',
    },
  },
  savanna: {
    low: {
      base: '#cbce5c',
      sub: '#bfc252',
      litPatch: '#d8da68',
      dark: '#a1a43c',
      lit: '#e8ea7a',
      lipDeep: '#80822a',
      earthLit: '#bd8554',
      earthMid: '#99673c',
      earthDark: '#6e4724',
    },
    normal: {
      base: '#b5b846',
      sub: '#a9ad3d',
      litPatch: '#c2c450',
      dark: '#8a8d2c',
      lit: '#d4d660',
      lipDeep: '#696b1d',
      earthLit: '#a67042',
      earthMid: '#82542d',
      earthDark: '#593619',
    },
    high: {
      base: '#989b32',
      sub: '#8c8f2b',
      litPatch: '#a6a93c',
      dark: '#6e711d',
      lit: '#b5b847',
      lipDeep: '#505212',
      earthLit: '#8c5a30',
      earthMid: '#69401f',
      earthDark: '#452710',
    },
  },
  desert: {
    low: {
      base: '#f7e2a3',
      sub: '#edd692',
      litPatch: '#fcf0bf',
      dark: '#d9bc74',
      lit: '#fff7d6',
      lipDeep: '#b89752',
      earthLit: '#e3b771',
      earthMid: '#bf8e4b',
      earthDark: '#8c612d',
    },
    normal: {
      base: '#edd287',
      sub: '#e2c576',
      litPatch: '#f5dc96',
      dark: '#cca95c',
      lit: '#faeaaf',
      lipDeep: '#a8843f',
      earthLit: '#d4a45b',
      earthMid: '#ad7b39',
      earthDark: '#785020',
    },
    high: {
      base: '#d4b56a',
      sub: '#c7a75b',
      litPatch: '#dfc279',
      dark: '#ad8b42',
      lit: '#ebd18a',
      lipDeep: '#876628',
      earthLit: '#b88742',
      earthMid: '#8f6127',
      earthDark: '#5e3c14',
    },
  },
  snow: {
    low: {
      base: '#edf6ff',
      sub: '#dcebfb',
      litPatch: '#f7fbff',
      dark: '#c3dcf0',
      lit: '#fcfdff',
      lipDeep: '#9abdd9',
      earthLit: '#948c84',
      earthMid: '#756d67',
      earthDark: '#544e4a',
    },
    normal: {
      base: '#e4f0fa',
      sub: '#d3e5f5',
      litPatch: '#f5fbff',
      dark: '#aecbe3',
      lit: '#ffffff',
      lipDeep: '#82a6c7',
      earthLit: '#7d756d',
      earthMid: '#5e5752',
      earthDark: '#3e3936',
    },
    high: {
      base: '#c9dced',
      sub: '#b7cee3',
      litPatch: '#d8e7f5',
      dark: '#8fb0cf',
      lit: '#eaf3fc',
      lipDeep: '#6589ab',
      earthLit: '#665f58',
      earthMid: '#4a4440',
      earthDark: '#2e2a28',
    },
  },
};

function getGroundCorePalette(biome: BiomeId, elevation: ElevationTier = 'normal') {
  const src = TERRAIN_ELEVATION_HEX_PRESETS[biome][elevation];
  return {
    base: hex(src.base),
    sub: hex(src.sub),
    litPatch: hex(src.litPatch),
    dark: hex(src.dark),
    lit: hex(src.lit),
  };
}

type GroundCorePal = ReturnType<typeof getGroundCorePalette>;

function paintBiomeBase(
  g: PixelGrid,
  biome: BiomeId,
  idx: number,
  elevation: ElevationTier = 'normal'
) {
  const p = getGroundCorePalette(biome, elevation);
  g.fill(p.base);
  const biomeSalt = biome === 'plains' ? 11 : biome === 'savanna' ? 23 : biome === 'desert' ? 37 : 53;
  addSoftPatches(g, p.sub, p.litPatch, 1000 + idx * 73 + biomeSalt * 19);
}

function drawGroundSlopeShadow(
  g: PixelGrid,
  x0: number,
  y0: number,
  len: number,
  p: GroundCorePal,
  tilt: -1 | 0 | 1 = 0
) {
  // Subtle elevation drop shadow crease
  for (let i = 0; i < len; i++) {
    const x = x0 + i;
    const y = y0 + Math.round((i / Math.max(1, len - 1)) * tilt);
    const isEnd = i === 0 || i === len - 1;
    g.set(x, y, isEnd ? p.sub : p.dark);
    if (!isEnd) {
      g.set(x, y + 1, p.sub);
    }
  }
}

function paintGroundElevationShadows(
  g: PixelGrid,
  p: GroundCorePal,
  variant: number
) {
  switch (variant % 16) {
    // --- Subtle elevation shadows on select tiles; remaining tiles show clean ground texture ---
    case 2:
      drawGroundSlopeShadow(g, 5, 8, 4, p, 0);
      break;
    case 6:
      drawGroundSlopeShadow(g, 8, 6, 4, p, 1);
      break;
    case 7:
      drawGroundSlopeShadow(g, 4, 6, 4, p, 0);
      break;
    case 10:
      drawGroundSlopeShadow(g, 4, 10, 5, p, 0);
      break;
    case 13:
      drawGroundSlopeShadow(g, 6, 5, 4, p, -1);
      break;
    default:
      break;
  }
}

function drawBiomeGroundVariant(
  biome: BiomeId,
  idx: number,
  elevation: ElevationTier = 'normal'
): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const v = idx % 16;
  paintBiomeBase(g, biome, v, elevation);
  const p = getGroundCorePalette(biome, elevation);
  paintGroundElevationShadows(g, p, v);
  return g.toCanvas();
}

export const ROUNDED_EDGE_FRAME_LABELS: string[] = [
  '00 Isolated Island',
  '01 North Cap (Connect S)',
  '02 South Cap (Connect N)',
  '03 West Cap (Connect E)',
  '04 East Cap (Connect W)',
  '05 Horizontal Strip (W+E)',
  '06 Vertical Strip (N+S)',
  '07 Interior Ground (All)',
  '08 Outer Corner NW',
  '09 Outer Corner NE',
  '10 Outer Corner SW',
  '11 Outer Corner SE',
  '12 North Edge',
  '13 South Edge (Drop Rim)',
  '14 West Edge',
  '15 East Edge',
];

export const ROUNDED_EDGE_ROW_SUMMARY: string[] = [
  '00–03 Caps: Iso, N, S, W',
  '04–07 Strips: E, H, V, Full',
  '08–11 Corners: NW, NE, SW, SE',
  '12–15 Edges: N, S, W, E',
];

const ROUNDED_EDGE_CONNECTIONS: Array<{
  n?: boolean;
  e?: boolean;
  s?: boolean;
  w?: boolean;
}> = [
  {}, // 00 Isolated
  { s: true }, // 01 North Cap
  { n: true }, // 02 South Cap
  { e: true }, // 03 West Cap
  { w: true }, // 04 East Cap
  { w: true, e: true }, // 05 Horizontal Strip
  { n: true, s: true }, // 06 Vertical Strip
  { n: true, e: true, s: true, w: true }, // 07 Full Interior
  { s: true, e: true }, // 08 Outer NW
  { s: true, w: true }, // 09 Outer NE
  { n: true, e: true }, // 10 Outer SW
  { n: true, w: true }, // 11 Outer SE
  { s: true, e: true, w: true }, // 12 North Edge
  { n: true, e: true, w: true }, // 13 South Edge
  { n: true, s: true, e: true }, // 14 West Edge
  { n: true, s: true, w: true }, // 15 East Edge
];

function inRoundedGroundField(
  conn: { n?: boolean; e?: boolean; s?: boolean; w?: boolean },
  x: number,
  y: number
): boolean {
  const xMin = conn.w ? -16 : 2;
  const xMax = conn.e ? 31 : 13;
  const yMin = conn.n ? -16 : 2;
  const yMax = conn.s ? 31 : 13;
  if (x < xMin || x > xMax || y < yMin || y > yMax) return false;

  // 25% corner radius (4 px on 16x16 grid: 4-2-1-1 pixel curve) on exposed outer corners
  if (!conn.n && !conn.w) {
    const dx = x - xMin;
    const dy = y - yMin;
    if (dx < 4 && dy < 4 && (4 - dx) ** 2 + (4 - dy) ** 2 >= 17) return false;
  }
  if (!conn.n && !conn.e) {
    const dx = xMax - x;
    const dy = y - yMin;
    if (dx < 4 && dy < 4 && (4 - dx) ** 2 + (4 - dy) ** 2 >= 17) return false;
  }
  if (!conn.s && !conn.w) {
    const dx = x - xMin;
    const dy = yMax - y;
    if (dx < 4 && dy < 4 && (4 - dx) ** 2 + (4 - dy) ** 2 >= 17) return false;
  }
  if (!conn.s && !conn.e) {
    const dx = xMax - x;
    const dy = yMax - y;
    if (dx < 4 && dy < 4 && (4 - dx) ** 2 + (4 - dy) ** 2 >= 17) return false;
  }
  return true;
}

export function drawRoundedGroundEdgeTile(
  biome: BiomeId,
  idx: number,
  options?: { overWater?: boolean; elevation?: ElevationTier }
): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const elevation = options?.elevation ?? 'normal';
  const p = getGroundCorePalette(biome, elevation);
  const conn = ROUNDED_EDGE_CONNECTIONS[idx] ?? {};
  const overWater = Boolean(options?.overWater);

  // Generate the subtle soft-patch & micro-grain base texture for tile interiors
  const tex = new PixelGrid(16, 16);
  paintBiomeBase(tex, biome, idx, elevation);
  const readTex = (x: number, y: number): RGBA => {
    const k = (y * 16 + x) * 4;
    return [tex.data[k], tex.data[k + 1], tex.data[k + 2], tex.data[k + 3]];
  };

  // Darker extended cast shadows when rendered over water (matching shoreline drop-off)
  const castSouth1: RGBA = overWater ? [10, 18, 32, 168] : [12, 18, 10, 118];
  const castSouth2: RGBA = overWater ? [10, 18, 32, 92] : [12, 18, 10, 44];
  const castEast1: RGBA = overWater ? [10, 18, 32, 64] : [12, 18, 10, 32];
  const castEast2: RGBA = overWater ? [10, 18, 32, 22] : [12, 18, 10, 10];

  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      if (!inRoundedGroundField(conn, x, y)) {
        const above1 = inRoundedGroundField(conn, x, y - 1);
        const above2 = inRoundedGroundField(conn, x, y - 2);
        const left1 = inRoundedGroundField(conn, x - 1, y);
        const left2 = inRoundedGroundField(conn, x - 2, y);
        const diagNW = inRoundedGroundField(conn, x - 1, y - 1);
        const cornerSW =
          overWater &&
          inRoundedGroundField(conn, x + 1, y) &&
          !inRoundedGroundField(conn, x + 1, y + 1);

        if (above1 || cornerSW) {
          g.set(x, y, castSouth1);
        } else if (above2) {
          g.set(x, y, castSouth2);
        } else if (left1 || (overWater && diagNW)) {
          g.set(x, y, castEast1);
        } else if (left2) {
          g.set(x, y, castEast2);
        }
        continue;
      }

      const hasS1 = inRoundedGroundField(conn, x, y + 1);
      const hasS2 = inRoundedGroundField(conn, x, y + 2);
      const hasS3 = inRoundedGroundField(conn, x, y + 3);
      const hasN1 = inRoundedGroundField(conn, x, y - 1);
      const hasW1 = inRoundedGroundField(conn, x - 1, y);
      const hasE1 = inRoundedGroundField(conn, x + 1, y);

      const isCornerNW = !hasN1 && !hasW1;
      const isEastEdgeLine = !hasE1 && (hasN1 || x >= 13);

      if (!hasS1 || !hasS2) {
        // Bold 2px dark south ledge drop
        g.set(x, y, p.dark);
      } else if (isEastEdgeLine) {
        // Softened 1px shaded east edge (lighter than south ledge)
        g.set(x, y, p.sub);
      } else if (!hasN1 || !hasW1) {
        // Reduced 1px subtle top/west rim (blends into textured ground on NE transition)
        g.set(x, y, !hasE1 && !isCornerNW ? readTex(x, y) : p.litPatch);
      } else if (!hasS3) {
        // 1px shaded south transition bevel
        g.set(x, y, p.sub);
      } else {
        g.set(x, y, readTex(x, y));
      }
    }
  }

  // Subtle elevation shadow cue on full interior tile without height silhouettes
  if (idx === 7) {
    drawGroundSlopeShadow(g, 6, 8, 4, p, 0);
  }

  return g.toCanvas();
}

export function drawRoundedGroundNotchTile(
  biome: BiomeId,
  notch: 'nw' | 'ne' | 'sw' | 'se',
  varIdx: number,
  options?: { overWater?: boolean; elevation?: ElevationTier }
): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const elevation = options?.elevation ?? 'normal';
  const p = getGroundCorePalette(biome, elevation);
  const v = varIdx % 16;
  const overWater = Boolean(options?.overWater);
  paintBiomeBase(g, biome, v, elevation);
  paintGroundElevationShadows(g, p, v);

  const clear: RGBA = [0, 0, 0, 0];
  const castSouth1: RGBA = overWater ? [10, 18, 32, 168] : [12, 18, 10, 118];
  const castSouth2: RGBA = overWater ? [10, 18, 32, 92] : [12, 18, 10, 44];
  const castEast1: RGBA = overWater ? [10, 18, 32, 64] : [12, 18, 10, 32];
  const castEast2: RGBA = overWater ? [10, 18, 32, 22] : [12, 18, 10, 10];
  const crest = p.litPatch;

  if (notch === 'nw') {
    for (let y = 0; y <= 1; y++) {
      for (let x = 0; x <= 1; x++) g.set(x, y, clear);
    }
    g.set(2, 0, crest);
    g.set(2, 1, crest);
    g.set(0, 2, crest);
    g.set(1, 2, crest);
    g.set(2, 2, crest);
  } else if (notch === 'ne') {
    for (let y = 0; y <= 1; y++) {
      for (let x = 14; x <= 15; x++) g.set(x, y, clear);
    }
    g.set(14, 0, castEast1);
    g.set(14, 1, castEast1);
    g.set(15, 0, castEast2);
    g.set(15, 1, castEast2);
    g.set(13, 0, p.sub);
    g.set(13, 1, p.sub);
    g.set(13, 2, p.sub);
    g.set(14, 2, crest);
    g.set(15, 2, crest);
  } else if (notch === 'sw') {
    g.set(0, 15, castSouth2);
    g.set(1, 15, castSouth2);
    g.set(0, 14, castSouth1);
    g.set(1, 14, castSouth1);
    g.set(0, 13, p.dark);
    g.set(1, 13, p.dark);
    g.set(0, 12, p.dark);
    g.set(1, 12, p.dark);
    g.set(0, 11, p.sub);
    g.set(1, 11, p.sub);
    g.set(2, 13, p.sub);
    g.set(2, 14, crest);
    g.set(2, 15, crest);
    if (overWater) {
      g.set(1, 13, p.dark);
    }
  } else {
    g.set(14, 15, castSouth2);
    g.set(15, 15, castSouth2);
    g.set(14, 14, castSouth1);
    g.set(15, 14, castSouth1);
    g.set(14, 13, p.dark);
    g.set(15, 13, p.dark);
    g.set(14, 12, p.dark);
    g.set(15, 12, p.dark);
    g.set(14, 11, p.sub);
    g.set(15, 11, p.sub);
    g.set(13, 11, p.sub);
    g.set(13, 12, p.sub);
    g.set(13, 13, p.sub);
    g.set(13, 14, p.sub);
    g.set(13, 15, p.sub);
  }

  return g.toCanvas();
}

type WaterDepth = 'shallow' | 'deep' | 'veryDeep';

function paintStaticWaterPattern(
  g: PixelGrid,
  pal: typeof PAL.waterShallow,
  depth: WaterDepth
) {
  g.fill(pal.base);

  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      if (depth === 'shallow') {
        // Subtle staggered 4x4 2px horizontal shimmer flecks matching calm water family
        const xm = x % 4;
        const ym = y % 4;
        if (
          (ym === 1 && (xm === 1 || xm === 2)) ||
          (ym === 3 && (xm === 3 || xm === 0))
        ) {
          g.set(x, y, pal.swell);
        }
      } else if (depth === 'deep') {
        // Clean staggered 4x4 1px dot stipple matching reference deep water
        const xm = x % 4;
        const ym = y % 4;
        if ((xm === 1 && ym === 1) || (xm === 3 && ym === 3)) {
          g.set(x, y, pal.swell);
        }
      } else {
        // Calm deep-ocean surface with ultra-subtle 8x8 micro-stipple
        const xm = x % 8;
        const ym = y % 8;
        if ((xm === 2 && ym === 2) || (xm === 6 && ym === 6)) {
          g.set(x, y, pal.swell);
        }
      }
    }
  }
}

function drawStaticWaterTile(depth: WaterDepth): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const pal =
    depth === 'shallow'
      ? PAL.waterShallow
      : depth === 'deep'
      ? PAL.waterDeep
      : PAL.waterVeryDeep;
  paintStaticWaterPattern(g, pal, depth);
  return g.toCanvas();
}

function drawCrescentRipple(
  g: PixelGrid,
  x: number,
  y: number,
  life: number,
  pal: typeof PAL.waterShallow
) {
  if (life === 2 || life === 3) {
    g.setWrap(x + 1, y + 1, pal.wave);
    g.setWrap(x + 1, y + 2, pal.wave);
  } else if (life === 4 || life === 5) {
    g.setWrap(x, y, pal.wave);
    g.setWrap(x + 1, y + 1, pal.wave);
    g.setWrap(x + 1, y + 2, pal.glint);
    g.setWrap(x, y + 3, pal.wave);
  } else if (life >= 6 && life <= 8) {
    g.setWrap(x, y, pal.wave);
    g.setWrap(x + 1, y + 1, pal.glint);
    g.setWrap(x + 1, y + 2, pal.glint);
    g.setWrap(x, y + 3, pal.wave);
  } else if (life === 9 || life === 10) {
    g.setWrap(x + 1, y, pal.wave);
    g.setWrap(x + 2, y + 1, pal.wave);
    g.setWrap(x + 2, y + 2, pal.wave);
    g.setWrap(x + 1, y + 3, pal.wave);
  } else if (life === 11) {
    g.setWrap(x + 2, y + 1, pal.wave);
    g.setWrap(x + 2, y + 2, pal.wave);
  }
}

function drawWaterRipples(depth: WaterDepth, frame: number): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const pal =
    depth === 'shallow'
      ? PAL.waterShallow
      : depth === 'deep'
      ? PAL.waterDeep
      : PAL.waterVeryDeep;
  paintStaticWaterPattern(g, pal, depth);

  // Subtle staggered crescent ripples gently appearing, drifting 1px, and fading out
  if (depth === 'shallow') {
    drawCrescentRipple(g, 2, 4, (frame + 2) % 16, pal);
    drawCrescentRipple(g, 9, 10, (frame + 10) % 16, pal);
  } else if (depth === 'deep') {
    drawCrescentRipple(g, 3, 3, (frame + 0) % 16, pal);
    drawCrescentRipple(g, 10, 9, (frame + 8) % 16, pal);
  } else {
    drawCrescentRipple(g, 4, 2, (frame + 4) % 16, pal);
    drawCrescentRipple(g, 11, 10, (frame + 12) % 16, pal);
  }

  return g.toCanvas();
}

export const TERRACE_FRAME_LABELS: string[] = [
  '00 N Edge',
  '01 S Edge (3–4px Earth)',
  '02 W Edge',
  '03 E Edge',
  '04 Outer NW',
  '05 Outer NE',
  '06 Outer SW',
  '07 Outer SE',
  '08 Inner NW',
  '09 Inner NE',
  '10 Inner SW',
  '11 Inner SE',
  '12 Reserved',
  '13 Reserved',
  '14 Reserved',
  '15 Reserved',
];

function getTerracePalette(biome: BiomeId, elevation: ElevationTier = 'normal') {
  const src = TERRAIN_ELEVATION_HEX_PRESETS[biome][elevation];
  return {
    topBase: hex(src.base),
    topSub: hex(src.sub),
    topQuiet: hex(src.litPatch),
    lipLit: hex(src.lit),
    lipDark: hex(src.dark),
    lipDeep: hex(src.lipDeep),
    earthLit: hex(src.earthLit),
    earthMid: hex(src.earthMid),
    earthDark: hex(src.earthDark),
  };
}

function inTerraceMask(idx: number, x: number, y: number): boolean {
  // 0..3: Straight Edges (N, S, W, E)
  // 4..7: Outer Corners (NW, NE, SW, SE)
  // 8..11: Inner Corners (NW, NE, SW, SE notches)
  switch (idx) {
    case 0:
      return y >= 4;
    case 1:
      return y <= 8;
    case 2:
      return x >= 4;
    case 3:
      return x <= 11;
    case 4:
      return x >= 4 && y >= 4 && x + y > 9;
    case 5:
      return x <= 11 && y >= 4 && 15 - x + y > 9;
    case 6:
      return x >= 4 && y <= 8 && x + (12 - y) > 9;
    case 7:
      return x <= 11 && y <= 8 && 15 - x + (12 - y) > 9;
    case 8:
      return x >= 4 || y >= 4;
    case 9:
      return x <= 11 || y >= 4;
    case 10:
      return x >= 4 || y <= 8;
    case 11:
      return x <= 11 || y <= 8;
    default:
      return false;
  }
}

export function drawTerraceKitTile(
  biome: BiomeId,
  idx: number,
  options?: { overWater?: boolean; elevation?: ElevationTier }
): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  // Slots 12..15 reserved empty/transparent for future junctions or alternates
  if (idx < 0 || idx > 11) {
    return g.toCanvas();
  }

  const elevation = options?.elevation ?? 'normal';
  const pal = getTerracePalette(biome, elevation);
  const surfaceBase = pal.topBase;
  const surfaceAlt = pal.topSub;
  const surfaceHi = pal.topQuiet;
  const overWater = Boolean(options?.overWater);

  // Subtle soft-patch & micro-grain base texture matching ground & rounded-edge tiles
  const tex = new PixelGrid(16, 16);
  paintBiomeBase(tex, biome, idx, elevation);
  const readTex = (x: number, y: number): RGBA => {
    const k = (y * 16 + x) * 4;
    return [tex.data[k], tex.data[k + 1], tex.data[k + 2], tex.data[k + 3]];
  };

  const shadowMain: RGBA = overWater ? [10, 18, 32, 108] : [12, 18, 10, 42];
  const shadowSoft: RGBA = overWater ? [10, 18, 32, 48] : [12, 18, 10, 16];
  const softOuterRim: RGBA = [pal.lipDark[0], pal.lipDark[1], pal.lipDark[2], 140];

  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const p = inTerraceMask(idx, x, y);
      const pN = inTerraceMask(idx, x, y - 1);
      const pS = inTerraceMask(idx, x, y + 1);
      const pW = inTerraceMask(idx, x - 1, y);
      const pE = inTerraceMask(idx, x + 1, y);
      const pNW = inTerraceMask(idx, x - 1, y - 1);

      if (p) {
        if (!pS) {
          // Softened South-facing grass lip crest
          const breakLip = x % 5 === 2;
          g.set(x, y, breakLip ? surfaceBase : surfaceHi);
        } else if (!pN || !pW || (!pNW && idx === 8)) {
          // Reduced North & West grass rim highlight
          const breakRim = (x + y) % 5 === 2;
          g.set(x, y, breakRim ? surfaceBase : surfaceHi);
        } else if (!pE) {
          // Gentle shaded East grass bevel (no harsh outline)
          const breakEast = y % 5 === 2;
          g.set(x, y, breakEast ? surfaceBase : surfaceAlt);
        } else {
          // Textured plateau top matching ground tiles seamlessly at boundaries
          g.set(x, y, readTex(x, y));
        }
      } else {
        // Check if pixel lies beneath a South-facing plateau edge (dy = 1..6)
        let southDist = 0;
        for (let d = 1; d <= 6; d++) {
          if (inTerraceMask(idx, x, y - d) && !inTerraceMask(idx, x, y - d + 1)) {
            southDist = d;
            break;
          }
        }

        if (southDist > 0) {
          const isInnerCornerRecess =
            (idx === 10 && x === 3) || (idx === 11 && x === 12);
          const isGrassDip =
            !isInnerCornerRecess &&
            !(idx === 7 && (x === 10 || x === 11)) &&
            !(idx === 6 && (x === 4 || x === 5)) &&
            (x === 3 || x === 7 || x === 11);

          if (southDist === 1) {
            // Soft grass overhang lip directly under plateau crest
            g.set(x, y, x % 4 === 1 ? pal.lipDark : surfaceAlt);
          } else if (southDist === 2) {
            // Row 1 of 3–4px earth face (with subtle grass tuft overhang)
            if (isGrassDip) {
              g.set(x, y, pal.lipDark);
            } else if (isInnerCornerRecess) {
              g.set(x, y, pal.earthDark);
            } else {
              g.set(x, y, x % 3 === 1 ? pal.earthDark : pal.earthMid);
            }
          } else if (southDist === 3) {
            // Row 2 of earth face (warm mid-lit earth band)
            if (isInnerCornerRecess && idx === 11) {
              g.set(x, y, pal.earthMid);
            } else {
              g.set(x, y, x % 3 === 1 ? pal.earthMid : pal.earthLit);
            }
          } else if (southDist === 4) {
            // Row 3 of earth face (textured mid earth)
            if (isInnerCornerRecess && idx === 11) {
              g.set(x, y, pal.earthDark);
            } else if (x % 6 === 2) {
              g.set(x, y, pal.earthLit);
            } else if (x % 5 === 4) {
              g.set(x, y, pal.earthDark);
            } else {
              g.set(x, y, pal.earthMid);
            }
          } else if (southDist === 5) {
            // Row 4 of earth face (softened earth footing into lower ground)
            g.set(x, y, x % 3 === 0 ? pal.earthDark : pal.earthMid);
          } else if (southDist === 6) {
            // Connect inner corner side rims seamlessly at row 14
            if (idx === 10 && x === 3) {
              g.set(x, y, softOuterRim);
            } else if (idx === 11 && x === 12) {
              g.set(x, y, pal.lipDark);
            } else {
              // Subtle ground-contact shadow onto transparent lower ground
              g.set(x, y, shadowMain);
            }
          }
        } else {
          // Non-south soft outer rims & light East cast shadow
          const pN2 = inTerraceMask(idx, x - 2, y);
          const pN3 = inTerraceMask(idx, x - 3, y);
          if (pS || pE) {
            // Softened 1px outer rim on North & West edges
            g.set(x, y, softOuterRim);
          } else if (pW) {
            // Softened 1px shaded grass edge on East
            g.set(x, y, pal.lipDark);
          } else if (pN2) {
            g.set(x, y, shadowMain);
          } else if (pN3) {
            g.set(x, y, shadowSoft);
          } else if (idx === 7 && x === 12 && y >= 8 && y <= 11) {
            // Outer SE corner shadow rounding
            g.set(x, y, shadowMain);
          } else if (idx === 6 && x === 3 && y === 12) {
            g.set(x, y, shadowSoft);
          }
        }
      }
    }
  }

  return g.toCanvas();
}

export function drawBiomeGroundTile(
  biome: BiomeId,
  idx: number,
  elevation: ElevationTier = 'normal'
): HTMLCanvasElement {
  return drawBiomeGroundVariant(biome, idx, elevation);
}

export function drawShallowWaterTile(_idx: number): HTMLCanvasElement {
  return drawStaticWaterTile('shallow');
}

function drawOakTree(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const rng = mulberry32(2025);
  const t = (frame / 16) * Math.PI * 2;
  const swayTop = Math.round(Math.sin(t) * 1.4);
  const swayMid = Math.round(Math.sin(t - 0.5) * 0.9);
  const swayBob = Math.round(Math.cos(t * 2) * 0.5);

  out.ellipse(12, 20.5, 6.5, 2.3, [12, 20, 12, 95], true);

  for (let y = 13; y <= 19; y++) {
    const lean = y < 16 ? Math.round(swayMid * 0.4) : 0;
    fg.set(11 + lean, y, PAL.oak.barkHi);
    fg.set(12 + lean, y, PAL.oak.bark);
    fg.set(13 + lean, y, PAL.oak.barkDark);
  }
  fg.set(10, 19, PAL.oak.bark);
  fg.set(14, 19, PAL.oak.barkDark);

  fg.blob(12 + swayMid, 11 + swayBob, 6.5, 4.5, PAL.oak, rng);
  fg.blob(9 + swayMid, 9 + swayBob, 4.2, 3.5, PAL.oak, rng);
  fg.blob(15 + swayMid, 10 + swayBob, 4.0, 3.2, PAL.oak, rng);
  fg.blob(12 + swayTop, 7 + swayBob, 4.8, 3.8, PAL.oak, rng);

  fg.outline(PAL.oak.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawOakAncient(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const rng = mulberry32(4109);
  const t = (frame / 16) * Math.PI * 2;
  const swayTop = Math.round(Math.sin(t) * 0.9);
  const swayMid = Math.round(Math.sin(t - 0.6) * 0.7);
  const mossSway = Math.round(Math.sin(t - 1.3) * 0.8);

  const ancientPal = {
    outline: hex('#162113'),
    dark: hex('#22471e'),
    mid: hex('#346628'),
    lit: hex('#4c8a32'),
    hi: hex('#72ad42'),
    barkDark: hex('#3b2419'),
    bark: hex('#593826'),
    barkHi: hex('#784e36'),
    hollow: hex('#21130d'),
  };

  out.ellipse(12, 21, 7.4, 2.2, [10, 18, 12, 95], true);

  // Broad gnarled trunk + exposed roots
  for (let y = 12; y <= 19; y++) {
    const lean = y < 15 ? Math.round(swayMid * 0.3) : 0;
    fg.set(10 + lean, y, ancientPal.barkHi);
    fg.set(11 + lean, y, ancientPal.barkHi);
    fg.set(12 + lean, y, ancientPal.bark);
    fg.set(13 + lean, y, ancientPal.bark);
    fg.set(14 + lean, y, ancientPal.barkDark);
  }
  // Root flare
  fg.set(8, 20, ancientPal.barkHi);
  fg.set(9, 19, ancientPal.barkHi);
  fg.set(9, 20, ancientPal.bark);
  fg.set(10, 20, ancientPal.bark);
  fg.set(14, 20, ancientPal.barkDark);
  fg.set(15, 19, ancientPal.barkDark);
  fg.set(16, 20, ancientPal.barkDark);
  // Trunk hollow
  fg.set(12, 16, ancientPal.hollow);
  fg.set(12, 17, ancientPal.hollow);

  // Broad multi-lobed canopy
  fg.blob(12 + swayMid, 11, 7.6, 4.2, ancientPal, rng);
  fg.blob(7.5 + swayMid, 10, 4.2, 3.2, ancientPal, rng);
  fg.blob(16.5 + swayMid, 10, 4.2, 3.2, ancientPal, rng);
  fg.blob(10 + swayTop, 7, 4.5, 3.3, ancientPal, rng);
  fg.blob(14.5 + swayTop, 7.5, 4.2, 3.0, ancientPal, rng);

  // Hanging moss strands swaying gently
  fg.set(6 + mossSway, 13, ancientPal.lit);
  fg.set(6 + mossSway, 14, ancientPal.dark);
  fg.set(17 + mossSway, 13, ancientPal.mid);
  fg.set(17 + mossSway, 14, ancientPal.dark);

  fg.outline(ancientPal.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawOakSapling(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const rng = mulberry32(5203);
  const t = (frame / 16) * Math.PI * 2;
  const swayTop = Math.round(Math.sin(t) * 1.7);
  const swayMid = Math.round(Math.sin(t - 0.5) * 1.0);
  const tipWhip = Math.round(Math.sin(t - 1.1) * 1.9);

  const springPal = {
    outline: hex('#1b2914'),
    dark: hex('#377026'),
    mid: hex('#529c34'),
    lit: hex('#73c445'),
    hi: hex('#9ee35b'),
    bark: hex('#7d5238'),
    barkDark: hex('#593825'),
  };

  out.ellipse(12, 20.8, 4.2, 1.5, [12, 20, 12, 85], true);

  // Slender flexible trunk
  for (let y = 14; y <= 20; y++) {
    const p = (20 - y) / 6;
    const lean = Math.round(swayMid * p * 0.7);
    fg.set(11 + lean, y, springPal.bark);
    fg.set(12 + lean, y, springPal.barkDark);
  }
  fg.set(10, 20, springPal.bark);

  // Youthful vibrant crown
  fg.blob(12 + swayMid, 11.5, 4.3, 3.1, springPal, rng);
  fg.blob(10 + swayMid, 10, 2.8, 2.4, springPal, rng);
  fg.blob(14 + swayMid, 10.5, 2.8, 2.3, springPal, rng);
  fg.blob(12 + swayTop, 7.5, 3.2, 2.6, springPal, rng);

  // Bouncy top leaf shoot
  fg.set(12 + tipWhip, 4, springPal.hi);
  fg.set(13 + tipWhip, 4, springPal.lit);

  fg.outline(springPal.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawOakApple(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const rng = mulberry32(6317);
  const t = (frame / 16) * Math.PI * 2;
  const swayTop = Math.round(Math.sin(t) * 1.3);
  const swayMid = Math.round(Math.sin(t - 0.5) * 0.85);
  const swayBob = Math.round(Math.cos(t * 2) * 0.5);

  const appleRed = hex('#de3341');
  const appleHi = hex('#ff99a1');
  const appleDark = hex('#9e1f2b');

  out.ellipse(12, 20.5, 6.5, 2.2, [12, 20, 12, 95], true);

  for (let y = 13; y <= 19; y++) {
    const lean = y < 16 ? Math.round(swayMid * 0.4) : 0;
    fg.set(11 + lean, y, PAL.oak.barkHi);
    fg.set(12 + lean, y, PAL.oak.bark);
    fg.set(13 + lean, y, PAL.oak.barkDark);
  }
  fg.set(10, 19, PAL.oak.bark);
  fg.set(14, 19, PAL.oak.barkDark);

  fg.blob(12 + swayMid, 11 + swayBob, 6.4, 4.4, PAL.oak, rng);
  fg.blob(9 + swayMid, 9 + swayBob, 4.1, 3.4, PAL.oak, rng);
  fg.blob(15 + swayMid, 10 + swayBob, 4.0, 3.1, PAL.oak, rng);
  fg.blob(12 + swayTop, 7 + swayBob, 4.7, 3.6, PAL.oak, rng);

  // Ripe apples nestled in the swaying branches
  const apples = [
    { x: 8 + swayMid, y: 11 + swayBob },
    { x: 11 + swayTop, y: 7 + swayBob },
    { x: 15 + swayMid, y: 9 + swayBob },
    { x: 13 + swayMid, y: 12 + swayBob },
    { x: 9 + swayTop, y: 8 + swayBob },
  ];
  apples.forEach((ap, idx) => {
    const glint = frame % 8 === idx % 8;
    fg.set(ap.x, ap.y, glint ? appleHi : appleRed);
    fg.set(ap.x, ap.y + 1, appleDark);
  });

  fg.outline(PAL.oak.outline);

  // Drifting leaf fluttering gently to the ground
  const leafY = 13 + Math.floor((frame / 16) * 7);
  const leafX = 17 + Math.round(Math.sin(t * 2) * 1.4);
  fg.set(leafX, leafY, frame % 2 === 0 ? PAL.oak.hi : PAL.oak.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawPineTree(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const s1 = Math.round(Math.sin(t) * 0.6);
  const s2 = Math.round(Math.sin(t - 0.5) * 1.1);
  const s3 = Math.round(Math.sin(t - 1.0) * 1.6);

  out.ellipse(12, 21, 5.5, 2.0, [10, 18, 14, 95], true);

  for (let y = 17; y <= 20; y++) {
    fg.set(11, y, PAL.pine.bark);
    fg.set(12, y, PAL.pine.barkDark);
  }

  const tiers = [
    { topY: 11, h: 6, maxW: 6, sway: s1 },
    { topY: 7, h: 6, maxW: 5, sway: s2 },
    { topY: 3, h: 5, maxW: 3, sway: s3 },
  ];
  for (const tr of tiers) {
    for (let dy = 0; dy <= tr.h; dy++) {
      const w = Math.max(0, Math.round((dy / tr.h) * tr.maxW));
      const cx = 12 + Math.round(tr.sway * (1 - dy / tr.h));
      for (let dx = -w; dx <= w; dx++) {
        let col = PAL.pine.mid;
        if (dx < -w * 0.3 && dy < tr.h * 0.7) col = PAL.pine.hi;
        else if (dx < 0) col = PAL.pine.lit;
        else if (dx > w * 0.35 || dy === tr.h) col = PAL.pine.dark;
        fg.set(cx + dx, tr.topY + dy, col);
      }
    }
  }
  fg.outline(PAL.pine.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawPineSnow(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const s1 = Math.round(Math.sin(t) * 0.5);
  const s2 = Math.round(Math.sin(t - 0.5) * 0.9);
  const s3 = Math.round(Math.sin(t - 1.0) * 1.3);

  const snowPal = {
    outline: hex('#162329'),
    dark: hex('#1b3d3b'),
    mid: hex('#275952'),
    lit: hex('#397a6e'),
    hi: hex('#519c8b'),
    snowLit: hex('#eef7fc'),
    snowMid: hex('#cde2f2'),
    snowDark: hex('#9cb9d4'),
    bark: hex('#52372a'),
    barkDark: hex('#38241b'),
  };

  out.ellipse(12, 21, 5.6, 2.0, [14, 22, 30, 90], true);

  for (let y = 17; y <= 20; y++) {
    fg.set(11, y, snowPal.bark);
    fg.set(12, y, snowPal.barkDark);
  }

  const tiers = [
    { topY: 11, h: 6, maxW: 6, sway: s1 },
    { topY: 7, h: 6, maxW: 5, sway: s2 },
    { topY: 3, h: 5, maxW: 3, sway: s3 },
  ];
  for (const tr of tiers) {
    for (let dy = 0; dy <= tr.h; dy++) {
      const w = Math.max(0, Math.round((dy / tr.h) * tr.maxW));
      const cx = 12 + Math.round(tr.sway * (1 - dy / tr.h));
      for (let dx = -w; dx <= w; dx++) {
        // Snow cap along top slopes of each tier
        const isSnow = dy <= Math.floor(tr.h * 0.42) && dx <= Math.ceil(w * 0.5);
        let col = snowPal.mid;
        if (isSnow) {
          col = dx < 0 ? snowPal.snowLit : dy === Math.floor(tr.h * 0.42) ? snowPal.snowDark : snowPal.snowMid;
        } else if (dx < -w * 0.25) {
          col = snowPal.lit;
        } else if (dx > w * 0.35 || dy === tr.h) {
          col = snowPal.dark;
        }
        fg.set(cx + dx, tr.topY + dy, col);
      }
    }
  }

  fg.outline(snowPal.outline);

  // Two tiny drifting snowflakes
  const fy1 = 4 + ((frame + 2) % 16);
  const fx1 = 5 + Math.round(Math.sin(t + 1) * 1.2);
  const fy2 = 6 + ((frame + 10) % 16);
  const fx2 = 19 + Math.round(Math.cos(t) * 1.1);
  if (fy1 < 22) fg.blend(fx1, fy1, [238, 247, 255, 210]);
  if (fy2 < 22) fg.blend(fx2, fy2, [210, 232, 248, 185]);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawPineTall(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const s1 = Math.round(Math.sin(t) * 0.5);
  const s2 = Math.round(Math.sin(t - 0.4) * 0.9);
  const s3 = Math.round(Math.sin(t - 0.8) * 1.3);
  const s4 = Math.round(Math.sin(t - 1.2) * 1.7);

  const sprucePal = {
    outline: hex('#111f1a'),
    dark: hex('#16382b'),
    mid: hex('#204f3b'),
    lit: hex('#2e6e4f'),
    hi: hex('#439165'),
    bark: hex('#593b2c'),
    barkDark: hex('#3b251b'),
  };

  out.ellipse(12, 21.2, 4.6, 1.7, [10, 18, 14, 95], true);

  for (let y = 17; y <= 20; y++) {
    fg.set(11, y, sprucePal.bark);
    fg.set(12, y, sprucePal.barkDark);
  }

  const tiers = [
    { topY: 13, h: 5, maxW: 4.5, sway: s1 },
    { topY: 9, h: 5, maxW: 4.0, sway: s2 },
    { topY: 5, h: 5, maxW: 3.0, sway: s3 },
    { topY: 2, h: 4, maxW: 2.0, sway: s4 },
  ];
  for (const tr of tiers) {
    for (let dy = 0; dy <= tr.h; dy++) {
      const w = Math.max(0, Math.round((dy / tr.h) * tr.maxW));
      const cx = 12 + Math.round(tr.sway * (1 - dy / tr.h));
      for (let dx = -w; dx <= w; dx++) {
        let col = sprucePal.mid;
        if (dx < -w * 0.3 && dy < tr.h * 0.7) col = sprucePal.hi;
        else if (dx < 0) col = sprucePal.lit;
        else if (dx > w * 0.35 || dy === tr.h) col = sprucePal.dark;
        fg.set(cx + dx, tr.topY + dy, col);
      }
    }
  }
  // Slender spire tip
  fg.set(12 + s4, 1, sprucePal.hi);

  fg.outline(sprucePal.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawPineSapling(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const s1 = Math.round(Math.sin(t) * 1.1);
  const s2 = Math.round(Math.sin(t - 0.6) * 1.8);

  const sapPal = {
    outline: hex('#15261c'),
    dark: hex('#235436'),
    mid: hex('#34784a'),
    lit: hex('#4ba15f'),
    hi: hex('#71cc7c'),
    bark: hex('#6e4934'),
    barkDark: hex('#4a3022'),
  };

  out.ellipse(12, 21, 3.8, 1.3, [10, 18, 14, 85], true);

  for (let y = 17; y <= 20; y++) {
    const lean = y < 19 ? Math.round(s1 * 0.4) : 0;
    fg.set(11 + lean, y, sapPal.bark);
    fg.set(12 + lean, y, sapPal.barkDark);
  }

  const tiers = [
    { topY: 12, h: 5, maxW: 4, sway: s1 },
    { topY: 8, h: 5, maxW: 3, sway: s2 },
  ];
  for (const tr of tiers) {
    for (let dy = 0; dy <= tr.h; dy++) {
      const w = Math.max(0, Math.round((dy / tr.h) * tr.maxW));
      const cx = 12 + Math.round(tr.sway * (1 - dy / tr.h));
      for (let dx = -w; dx <= w; dx++) {
        let col = sapPal.mid;
        if (dx < -w * 0.25 && dy < tr.h * 0.7) col = sapPal.hi;
        else if (dx < 0) col = sapPal.lit;
        else if (dx > w * 0.35 || dy === tr.h) col = sapPal.dark;
        fg.set(cx + dx, tr.topY + dy, col);
      }
    }
  }
  fg.set(12 + s2, 7, sapPal.hi);

  fg.outline(sapPal.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawAutumnTree(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const rng = mulberry32(7711);
  const t = (frame / 16) * Math.PI * 2;
  const swayTop = Math.round(Math.sin(t) * 1.4);
  const swayMid = Math.round(Math.sin(t - 0.5) * 0.9);

  out.ellipse(12, 20.5, 6, 2.2, [22, 16, 12, 90], true);

  for (let y = 13; y <= 19; y++) {
    const lean = y < 16 ? Math.round(swayMid * 0.4) : 0;
    fg.set(11 + lean, y, PAL.autumn.birch);
    fg.set(12 + lean, y, y % 3 === 0 ? PAL.autumn.birchSpot : PAL.autumn.birch);
    fg.set(13 + lean, y, PAL.autumn.birchShade);
  }

  fg.blob(12 + swayMid, 11, 6, 4.2, PAL.autumn, rng);
  fg.blob(9 + swayMid, 9, 4, 3.2, PAL.autumn, rng);
  fg.blob(15 + swayMid, 9.5, 3.8, 3, PAL.autumn, rng);
  fg.blob(12 + swayTop, 7, 4.5, 3.4, PAL.autumn, rng);

  fg.outline(PAL.autumn.outline);

  const ly = 13 + Math.floor((frame / 16) * 7);
  const lx = 17 + Math.round(Math.sin(t * 2) * 1.5);
  fg.set(lx, ly, frame % 2 === 0 ? PAL.autumn.hi : PAL.autumn.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawAutumnGolden(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const rng = mulberry32(8123);
  const t = (frame / 16) * Math.PI * 2;
  const swayTop = Math.round(Math.sin(t) * 1.3);
  const swayMid = Math.round(Math.sin(t - 0.5) * 0.85);

  const goldPal = {
    outline: hex('#33210b'),
    dark: hex('#ad7213'),
    mid: hex('#d99b1e'),
    lit: hex('#f5c538'),
    hi: hex('#fff07a'),
  };

  out.ellipse(12, 20.8, 5.6, 2.0, [22, 18, 10, 90], true);

  // Tall slender birch trunk
  for (let y = 12; y <= 19; y++) {
    const lean = y < 16 ? Math.round(swayMid * 0.4) : 0;
    fg.set(11 + lean, y, PAL.autumn.birch);
    fg.set(12 + lean, y, y % 2 === 0 ? PAL.autumn.birchSpot : PAL.autumn.birch);
    fg.set(13 + lean, y, PAL.autumn.birchShade);
  }
  fg.set(10, 19, PAL.autumn.birch);

  // Airy tall golden-aspen crown
  fg.blob(12 + swayMid, 11.5, 5.2, 3.6, goldPal, rng);
  fg.blob(9.5 + swayMid, 9, 3.6, 3.2, goldPal, rng);
  fg.blob(14.5 + swayMid, 9.5, 3.5, 3.0, goldPal, rng);
  fg.blob(12 + swayTop, 6, 4.1, 3.4, goldPal, rng);

  fg.outline(goldPal.outline);

  // Two golden leaves fluttering down
  const ly1 = 12 + Math.floor((frame / 16) * 8);
  const lx1 = 7 + Math.round(Math.sin(t * 2 + 1) * 1.4);
  const ly2 = 13 + Math.floor(((frame + 8) % 16) / 16 * 7);
  const lx2 = 17 + Math.round(Math.cos(t * 2) * 1.3);
  fg.set(lx1, ly1, goldPal.hi);
  fg.set(lx2, ly2, goldPal.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawAutumnCrimson(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const rng = mulberry32(9047);
  const t = (frame / 16) * Math.PI * 2;
  const swayTop = Math.round(Math.sin(t) * 1.2);
  const swayMid = Math.round(Math.sin(t - 0.5) * 0.8);
  const bob = Math.round(Math.cos(t * 2) * 0.45);

  const crimsonPal = {
    outline: hex('#2e1013'),
    dark: hex('#731c22'),
    mid: hex('#a8292b'),
    lit: hex('#d94632'),
    hi: hex('#f77e45'),
  };

  out.ellipse(12, 20.5, 6.4, 2.2, [24, 14, 14, 92], true);

  for (let y = 13; y <= 19; y++) {
    const lean = y < 16 ? Math.round(swayMid * 0.35) : 0;
    fg.set(11 + lean, y, PAL.autumn.birch);
    fg.set(12 + lean, y, y % 3 === 1 ? PAL.autumn.birchSpot : PAL.autumn.birch);
    fg.set(13 + lean, y, PAL.autumn.birchShade);
  }
  fg.set(10, 19, PAL.autumn.birch);
  fg.set(14, 19, PAL.autumn.birchShade);

  fg.blob(12 + swayMid, 11 + bob, 6.6, 4.0, crimsonPal, rng);
  fg.blob(8.5 + swayMid, 9.5 + bob, 4.0, 3.2, crimsonPal, rng);
  fg.blob(15.5 + swayMid, 9.5 + bob, 4.0, 3.1, crimsonPal, rng);
  fg.blob(12 + swayTop, 7 + bob, 4.6, 3.4, crimsonPal, rng);

  fg.outline(crimsonPal.outline);

  const ly = 13 + Math.floor((frame / 16) * 7);
  const lx = 16 + Math.round(Math.sin(t * 2) * 1.5);
  fg.set(lx, ly, frame % 2 === 0 ? crimsonPal.hi : crimsonPal.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawAutumnTwin(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const rng = mulberry32(9511);
  const t = (frame / 16) * Math.PI * 2;
  const swayL = Math.round(Math.sin(t) * 1.3);
  const swayR = Math.round(Math.sin(t - 0.7) * 1.2);

  out.ellipse(12, 20.8, 7.0, 2.1, [22, 16, 12, 90], true);

  // Twin diverging white birch trunks
  for (let y = 13; y <= 19; y++) {
    const p = (19 - y) / 6;
    const lx = Math.round(11 - p * 2.2 + swayL * p * 0.4);
    const rx = Math.round(13 + p * 2.2 + swayR * p * 0.4);
    fg.set(lx, y, PAL.autumn.birch);
    fg.set(lx + 1, y, y % 3 === 0 ? PAL.autumn.birchSpot : PAL.autumn.birchShade);
    fg.set(rx - 1, y, PAL.autumn.birch);
    fg.set(rx, y, y % 3 === 1 ? PAL.autumn.birchSpot : PAL.autumn.birchShade);
  }
  fg.set(12, 19, PAL.autumn.birch);

  // Left amber-orange canopy & right golden-orange canopy
  fg.blob(8.5 + swayL, 9.5, 4.5, 3.6, PAL.autumn, rng);
  fg.blob(7 + swayL, 7.5, 3.2, 2.6, PAL.autumn, rng);
  fg.blob(15.5 + swayR, 10.5, 4.4, 3.5, PAL.autumn, rng);
  fg.blob(16.5 + swayR, 8, 3.2, 2.6, PAL.autumn, rng);
  fg.blob(12 + swayL, 8.5, 3.3, 2.7, PAL.autumn, rng);

  fg.outline(PAL.autumn.outline);

  const ly = 13 + Math.floor((frame / 16) * 7);
  const lx = 12 + Math.round(Math.sin(t * 2) * 1.6);
  fg.set(lx, ly, frame % 2 === 0 ? PAL.autumn.hi : PAL.autumn.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawPalmTree(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const sway = Math.sin(t) * 1.3;

  out.ellipse(11, 21, 5.5, 1.8, [25, 22, 12, 85], true);

  let topX = 12;
  let topY = 9;
  for (let i = 0; i <= 11; i++) {
    const p = i / 11;
    const x = Math.round(10 + Math.sin(p * 1.4) * 2.5 + sway * p * 0.8);
    const y = 20 - i;
    fg.set(x, y, i % 2 === 0 ? PAL.palm.barkHi : PAL.palm.bark);
    fg.set(x + 1, y, PAL.palm.barkDark);
    if (i === 11) {
      topX = x;
      topY = y;
    }
  }

  const fronds = [
    { ang: -2.6, len: 6.5, phase: 0.2 },
    { ang: -1.9, len: 5.5, phase: 0.6 },
    { ang: -0.4, len: 6.5, phase: 1.0 },
    { ang: 0.35, len: 6.0, phase: 1.4 },
    { ang: 1.2, len: 4.5, phase: 1.8 },
  ];
  for (const f of fronds) {
    const wave = Math.sin(t + f.phase) * 0.22;
    for (let s = 1; s <= f.len; s++) {
      const p = s / f.len;
      const a = f.ang + wave * p + p * 0.45;
      const fx = Math.round(topX + Math.cos(a) * s);
      const fy = Math.round(topY + Math.sin(a) * s * 0.8);
      const col = p < 0.35 ? PAL.palm.hi : p < 0.7 ? PAL.palm.lit : PAL.palm.mid;
      fg.set(fx, fy, col);
      fg.set(fx, fy + 1, PAL.palm.dark);
    }
  }
  fg.set(topX, topY, PAL.palm.barkDark);
  fg.set(topX + 1, topY + 1, PAL.palm.bark);

  fg.outline(PAL.palm.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawSavannaAcacia(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const rng = mulberry32(4103);
  const p = PAL.savannaTree;
  const t = (frame / 16) * Math.PI * 2;
  const swayTop = Math.round(Math.sin(t) * 1.1);
  const swayMid = Math.round(Math.sin(t - 0.5) * 0.7);
  const bob = Math.round(Math.cos(t * 2) * 0.35);

  out.ellipse(12, 20.8, 7.6, 2.0, [26, 20, 10, 88], true);

  // Curved savanna acacia trunk + spreading Y-branches
  for (let y = 12; y <= 20; y++) {
    const prog = (20 - y) / 8;
    const tx = Math.round(11 + Math.sin(prog * 1.4) * 1.4 + swayMid * prog * 0.35);
    fg.set(tx, y, p.barkHi);
    fg.set(tx + 1, y, p.bark);
    fg.set(tx + 2, y, p.barkDark);
  }
  fg.set(10, 20, p.bark);
  fg.set(14, 20, p.barkDark);
  fg.line(12 + swayMid, 12, 7 + swayMid, 9 + bob, p.bark);
  fg.line(13 + swayMid, 12, 17 + swayMid, 9 + bob, p.barkDark);

  // Broad flat-topped umbrella canopy
  fg.blob(12 + swayMid, 9 + bob, 8.6, 2.3, p, rng);
  fg.blob(7 + swayMid, 8.5 + bob, 4.4, 1.8, p, rng);
  fg.blob(17 + swayMid, 8.5 + bob, 4.4, 1.8, p, rng);
  fg.blob(12 + swayTop, 6.8 + bob, 5.8, 1.7, p, rng);

  fg.outline(p.outline);

  const ly = 11 + Math.floor((frame / 16) * 8);
  const lx = 18 + Math.round(Math.sin(t * 2) * 1.3);
  fg.set(lx, ly, frame % 2 === 0 ? p.hi : p.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawSavannaBaobab(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const rng = mulberry32(4421);
  const p = PAL.savannaTree;
  const t = (frame / 16) * Math.PI * 2;
  const swayL = Math.round(Math.sin(t) * 0.85);
  const swayR = Math.round(Math.sin(t - 0.7) * 0.85);
  const swayTop = Math.round(Math.sin(t - 0.35) * 0.9);

  out.ellipse(12, 21, 6.5, 2.0, [26, 20, 10, 92], true);

  // Iconic thick bottle-shaped baobab trunk
  for (let y = 10; y <= 20; y++) {
    const bulge = y >= 13 && y <= 18 ? 3 : y > 18 ? 3.5 : 2;
    for (let dx = -Math.round(bulge); dx <= Math.round(bulge); dx++) {
      let col = p.bark;
      if (dx <= -Math.round(bulge) + 1) col = p.barkHi;
      else if (dx >= Math.round(bulge) - 1) col = p.barkDark;
      fg.set(12 + dx, y, col);
    }
  }
  // Stubby radiating upper limbs
  fg.line(10, 11, 7, 8, p.bark);
  fg.line(11, 10, 12, 7, p.barkHi);
  fg.line(14, 11, 17, 8, p.barkDark);

  // Compact tuft canopies perched on branches
  fg.blob(7 + swayL, 7.8, 3.6, 2.2, p, rng);
  fg.blob(12 + swayTop, 5.8, 4.2, 2.4, p, rng);
  fg.blob(17 + swayR, 8.2, 3.5, 2.1, p, rng);

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawSavannaThorn(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const rng = mulberry32(4789);
  const p = PAL.savannaTree;
  const t = (frame / 16) * Math.PI * 2;
  const s1 = Math.round(Math.sin(t) * 0.8);
  const s2 = Math.round(Math.sin(t - 0.8) * 1.2);

  out.ellipse(12, 20.8, 6.2, 1.9, [26, 20, 10, 86], true);

  // Forked golden-bark fever/thorn trunk
  for (let y = 13; y <= 20; y++) {
    const lean = y < 16 ? Math.round(s1 * 0.35) : 0;
    fg.set(11 + lean, y, p.feverBark);
    fg.set(12 + lean, y, p.feverBarkDark);
  }
  fg.line(11 + Math.round(s1 * 0.35), 14, 8 + s1, 11, p.feverBark);
  fg.line(12 + Math.round(s1 * 0.35), 14, 15 + s1, 11, p.feverBarkDark);
  fg.line(12 + Math.round(s1 * 0.35), 13, 12 + s2, 7, p.feverBark);

  // Lower flat tier + upper crown tier
  fg.blob(8 + s1, 10.5, 3.8, 1.7, p, rng);
  fg.blob(15.5 + s1, 11, 3.8, 1.7, p, rng);
  fg.blob(12 + s2, 6.5, 5.4, 2.2, p, rng);

  // Tiny swaying acacia seed-pods beneath canopies
  const podSwing = Math.round(Math.sin(t * 2) * 0.7);
  fg.set(6 + s1 + podSwing, 13, p.barkDark);
  fg.set(17 + s1 + podSwing, 13, p.barkDark);
  fg.set(10 + s2 + podSwing, 9, p.barkDark);

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawDesertSaguaro(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const p = PAL.desertVeg;
  const t = (frame / 16) * Math.PI * 2;
  const sway = Math.round(Math.sin(t) * 0.65);
  const bloomPulse = frame >= 4 && frame <= 10;

  out.ellipse(12, 21, 4.8, 1.5, [28, 20, 10, 80], true);

  // Main ribbed saguaro trunk
  for (let y = 5; y <= 20; y++) {
    const lean = y < 12 ? sway : Math.round(sway * 0.4);
    fg.set(10 + lean, y, p.lit);
    fg.set(11 + lean, y, p.mid);
    fg.set(12 + lean, y, p.lit);
    fg.set(13 + lean, y, p.dark);
  }
  fg.set(11 + sway, 4, p.hi);
  fg.set(12 + sway, 4, p.lit);

  // Left raised arm
  const lLean = Math.round(sway * 0.5);
  fg.line(10 + lLean, 14, 7 + lLean, 14, p.mid);
  fg.line(10 + lLean, 13, 8 + lLean, 13, p.dark);
  for (let y = 8; y <= 14; y++) {
    fg.set(6 + lLean, y, p.lit);
    fg.set(7 + lLean, y, y % 2 === 0 ? p.mid : p.dark);
  }
  fg.set(6 + lLean, 7, p.hi);

  // Right raised arm
  fg.line(14 + lLean, 12, 16 + lLean, 12, p.mid);
  fg.line(14 + lLean, 13, 16 + lLean, 13, p.dark);
  for (let y = 7; y <= 12; y++) {
    fg.set(16 + lLean, y, p.lit);
    fg.set(17 + lLean, y, p.dark);
  }
  fg.set(16 + lLean, 6, p.hi);

  // Pale desert spines
  fg.set(9 + lLean, 9, p.spine);
  fg.set(14 + sway, 8, p.spine);
  fg.set(9 + lLean, 17, p.spine);
  fg.set(14 + lLean, 16, p.spine);
  fg.set(5 + lLean, 10, p.spine);
  fg.set(18 + lLean, 9, p.spine);

  // Blooming pink cactus crown flower
  fg.set(11 + sway, 3, p.bloom);
  fg.set(12 + sway, 3, bloomPulse ? p.bloomGold : p.bloomHi);
  if (bloomPulse) {
    fg.set(10 + sway, 3, p.bloomHi);
    fg.set(13 + sway, 3, p.bloom);
    fg.set(12 + sway, 2, p.bloomHi);
  }

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawDesertCactusCluster(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const p = PAL.desertVeg;
  const t = (frame / 16) * Math.PI * 2;
  const padSway = Math.round(Math.sin(t) * 0.55);
  const bloomPulse = frame % 8 < 4;

  out.ellipse(8, 13.2, 5.2, 1.5, [28, 20, 10, 80], true);

  // Left ribbed barrel cactus
  fg.ellipse(5.5, 10.5, 2.3, 2.6, p.mid);
  fg.line(4, 9, 4, 12, p.lit);
  fg.line(6, 8, 6, 13, p.dark);
  fg.set(5, 8, p.hi);
  // Golden barrel blossom
  fg.set(5, 7, bloomPulse ? p.bloomGold : p.bloom);
  fg.set(6, 7, p.bloomHi);

  // Right prickly pear cactus pads
  fg.ellipse(10.5, 11.2, 1.9, 1.8, p.mid);
  fg.set(9, 11, p.lit);
  fg.set(12, 12, p.dark);
  fg.ellipse(11 + padSway, 7.8, 1.8, 1.6, p.lit);
  fg.set(12 + padSway, 8, p.mid);
  fg.set(11 + padSway, 6, bloomPulse ? p.bloomHi : p.bloom);
  fg.set(10 + padSway, 6, p.bloom);

  // Tiny glinting needles
  fg.set(3, 10, p.spine);
  fg.set(13 + padSway, 7, p.spine);

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawDesertAgave(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const p = PAL.desertVeg;
  const t = (frame / 16) * Math.PI * 2;
  const stalkSway = Math.round(Math.sin(t) * 1.1);
  const bladeFlex = Math.round(Math.sin(t - 0.6) * 0.55);

  out.ellipse(8, 13.5, 5.0, 1.4, [26, 20, 12, 78], true);

  // Central swaying yucca flower stalk
  for (let y = 4; y <= 12; y++) {
    const prog = (12 - y) / 8;
    fg.set(8 + Math.round(stalkSway * prog), y, y < 7 ? p.bloomGold : p.agaveDark);
  }
  fg.set(7 + stalkSway, 3, p.bloomGold);
  fg.set(8 + stalkSway, 2, p.spine);
  fg.set(9 + stalkSway, 4, p.bloomGold);

  // Spiky radiating blue-teal agave blades
  fg.line(8, 13, 3 + bladeFlex, 9, p.agaveLit);
  fg.line(8, 13, 4 + bladeFlex, 11, p.agaveDark);
  fg.line(8, 13, 5 + bladeFlex, 7, p.agaveHi);
  fg.line(8, 13, 13 + bladeFlex, 9, p.agaveMid);
  fg.line(8, 13, 12 + bladeFlex, 11, p.agaveDark);
  fg.line(8, 13, 11 + bladeFlex, 7, p.agaveLit);
  fg.ellipse(8, 12, 1.8, 1.4, p.agaveMid);
  fg.set(8, 11, p.agaveHi);

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawDesertScrub(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const rng = mulberry32(5513);
  const p = PAL.desertVeg;
  const t = (frame / 16) * Math.PI * 2;
  const sway = Math.round(Math.sin(t) * 0.85);

  out.ellipse(8, 13, 4.6, 1.5, [28, 22, 12, 78], true);

  // Gnarled woody dry roots/branches
  fg.line(8, 13, 5 + Math.round(sway * 0.4), 9, p.scrubDark);
  fg.line(8, 13, 11 + Math.round(sway * 0.4), 9, p.scrubDark);
  fg.line(8, 13, 8 + sway, 8, p.scrubMid);

  // Dusty sage-olive tufts
  fg.blob(
    5.5 + sway,
    8.5,
    2.2,
    1.8,
    { dark: p.scrubDark, mid: p.scrubMid, lit: p.scrubLit, hi: p.lit },
    rng
  );
  fg.blob(
    10.5 + sway,
    8.8,
    2.2,
    1.8,
    { dark: p.scrubDark, mid: p.scrubMid, lit: p.scrubLit, hi: p.lit },
    rng
  );
  fg.blob(8 + sway, 6.8, 2.3, 1.9, { dark: p.scrubDark, mid: p.scrubMid, lit: p.lit, hi: p.hi }, rng);

  fg.outline(p.scrubOutline);

  // Tiny drifting sand motes at the roots
  const dx1 = 2 + ((frame + 3) % 12);
  const dx2 = 3 + ((frame + 9) % 10);
  out.blend(dx1, 13, [240, 210, 138, 175]);
  out.blend(dx2, 12, [214, 178, 102, 150]);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawBushSprite(type: string, frame = 0, seed = 900): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const rng = mulberry32(seed);
  const t = (frame / 16) * Math.PI * 2;
  const dx = Math.round(Math.sin(t) * 0.75);
  const dy = Math.round(Math.cos(t * 2) * 0.35);

  out.ellipse(8, 12.5, 5, 1.8, [14, 20, 14, 90], true);

  if (type === 'dry') {
    fg.blob(
      8 + dx,
      9 + dy,
      4.5,
      3.5,
      { dark: PAL.bush.dryDark, mid: PAL.bush.dryMid, lit: PAL.bush.dryLit, hi: PAL.bush.dryLit },
      rng
    );
    fg.set(5 + dx, 7 + dy, PAL.bush.dryDark);
    fg.set(11 + dx, 7 + dy, PAL.bush.dryDark);
  } else {
    fg.blob(8 + dx, 9.5 + dy, 5, 3.5, PAL.bush, rng);
    fg.blob(6.5 + dx, 8.5 + dy, 3, 2.5, PAL.bush, rng);
    fg.blob(9.5 + dx, 8.5 + dy, 3, 2.5, PAL.bush, rng);
  }

  if (type === 'flower') {
    fg.set(6 + dx, 8 + dy, PAL.grass.flower1);
    fg.set(10 + dx, 9 + dy, PAL.grass.flower2);
    fg.set(8 + dx, 7 + dy, PAL.grass.flower3);
  } else if (type === 'red' || type === 'blue' || type === 'gold') {
    const c = type === 'red' ? PAL.bush.red : type === 'blue' ? PAL.bush.blue : PAL.bush.gold;
    const hi = type === 'red' ? PAL.bush.redHi : type === 'blue' ? PAL.bush.blueHi : PAL.bush.goldHi;
    const glint = frame % 8 === 0 || frame % 8 === 1;
    const pts = [
      [5, 9],
      [8, 7],
      [10, 10],
      [7, 11],
      [11, 8],
    ];
    pts.forEach(([bx, by], i) => {
      fg.set(bx + dx, by + dy, glint && i === frame >> 2 ? hi : c);
    });
  } else if (type === 'rock') {
    fg.blob(10, 11, 2.5, 2, PAL.stone, rng);
  }

  fg.outline(PAL.bush.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawBiomeBush(biome: 'savanna' | 'desert' | 'snow' | 'autumn', frame: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const t = (frame / 16) * Math.PI * 2;
  const dx = Math.round(Math.sin(t) * 0.75);
  const dy = Math.round(Math.cos(t * 2) * 0.35);

  out.ellipse(8, 12.6, 5.0, 1.7, [16, 18, 14, 88], true);

  if (biome === 'savanna') {
    const p = PAL.biomeBush.savanna;
    const rng = mulberry32(6101);
    fg.line(7, 13, 6, 10, p.twig);
    fg.line(9, 13, 10, 10, p.twig);
    fg.blob(8 + dx, 9.2 + dy, 5.2, 2.5, p, rng);
    fg.blob(6 + dx, 8.6 + dy, 3.0, 2.0, p, rng);
    fg.blob(10 + dx, 8.8 + dy, 3.0, 2.0, p, rng);
    const glint = frame % 8 < 2;
    fg.set(5 + dx, 8 + dy, glint ? p.glint : p.hi);
    fg.set(10 + dx, 7 + dy, glint ? p.glint : p.hi);
    fg.outline(p.outline);
  } else if (biome === 'desert') {
    const p = PAL.biomeBush.desert;
    const rng = mulberry32(6203);
    fg.line(8, 13, 6, 10, p.wood);
    fg.line(8, 13, 10, 10, p.wood);
    fg.blob(8 + dx, 9.6 + dy, 4.6, 3.1, p, rng);
    fg.blob(6.5 + dx, 8.6 + dy, 2.7, 2.2, p, rng);
    fg.blob(9.5 + dx, 8.8 + dy, 2.7, 2.2, p, rng);
    const bloom = frame % 8 < 3;
    fg.set(6 + dx, 8 + dy, bloom ? p.flowerHi : p.flower);
    fg.set(9 + dx, 7 + dy, bloom ? p.flowerHi : p.flower);
    fg.set(11 + dx, 9 + dy, p.flower);
    fg.outline(p.outline);
  } else if (biome === 'snow') {
    const p = PAL.biomeBush.snow;
    const rng = mulberry32(6307);
    fg.blob(8 + dx, 9.8 + dy, 5.0, 3.4, p, rng);
    fg.blob(6.5 + dx, 8.8 + dy, 2.9, 2.3, p, rng);
    fg.blob(9.5 + dx, 8.8 + dy, 2.9, 2.3, p, rng);
    // Crisp snow cap clinging to top canopy
    fg.ellipse(8 + dx, 7.6 + dy, 3.8, 1.3, p.snowMid);
    fg.ellipse(7.3 + dx, 7.0 + dy, 2.7, 0.9, p.snowLit);
    fg.set(10 + dx, 8 + dy, p.snowDark);
    fg.outline(p.outline);
    // Shaken snowflake motes
    const fy1 = 8 + Math.floor((frame / 16) * 6);
    if (frame % 4 < 3) out.blend(4 + dx, fy1, [238, 247, 255, 195]);
    if (frame > 7) out.blend(12 + dx, 9 + Math.floor(((frame - 7) / 9) * 5), [205, 226, 242, 180]);
  } else {
    const p = PAL.biomeBush.autumn;
    const rng = mulberry32(6409);
    fg.blob(8 + dx, 9.5 + dy, 5.0, 3.4, p, rng);
    fg.blob(6.5 + dx, 8.5 + dy, 3.0, 2.4, p, rng);
    fg.blob(9.5 + dx, 8.5 + dy, 3.0, 2.4, p, rng);
    const glint = frame % 8 < 2;
    [
      [6, 9],
      [9, 7],
      [10, 10],
      [7, 11],
    ].forEach(([bx, by], i) => {
      fg.set(bx + dx, by + dy, glint && i === frame >> 2 ? p.berryHi : p.berry);
    });
    fg.outline(p.outline);
    const ly = 10 + Math.floor((frame / 16) * 4);
    fg.set(13 + dx, ly, frame % 2 === 0 ? p.hi : p.lit);
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawBiomeLeafPile(
  biome: 'plains' | 'savanna' | 'desert' | 'snow' | 'autumn',
  frame: number
): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const t = (frame / 16) * Math.PI * 2;
  const rustle = Math.round(Math.sin(t) * 0.75);
  const seedMap = { plains: 3411, savanna: 3523, desert: 3637, snow: 3749, autumn: 3853 };
  const rng = mulberry32(seedMap[biome]);

  const pal =
    biome === 'plains'
      ? PAL.oak
      : biome === 'savanna'
      ? PAL.savannaTree
      : biome === 'desert'
      ? {
          outline: PAL.desertVeg.scrubOutline,
          dark: PAL.desertVeg.scrubDark,
          mid: PAL.desertVeg.scrubMid,
          lit: PAL.desertVeg.scrubLit,
          hi: PAL.sand.lit,
        }
      : biome === 'snow'
      ? PAL.pine
      : PAL.autumn;

  out.ellipse(8, 12.4, 5.4, 1.9, [20, 18, 14, 82], true);

  fg.blob(8, 10.6, 4.9, 2.7, pal, rng, 0.94);
  fg.blob(7.2 + rustle, 9.3, 3.3, 1.9, pal, rng, 0.92);

  // Scattered edge leaves/twigs
  fg.set(3, 12, pal.mid);
  fg.set(13, 11, pal.lit);

  if (biome === 'plains') {
    // Meadow flower petal & fluttering green leaf
    fg.set(9 + rustle, 9, PAL.grass.flower1);
    const fy = 8 - Math.round(Math.abs(Math.sin(t)) * 2.2);
    fg.set(11 + rustle, fy, PAL.oak.hi);
  } else if (biome === 'savanna') {
    // Dry golden grass chaff drifting
    fg.set(6, 10, PAL.savanna.lit);
    const cx = 10 + Math.round(Math.sin(t) * 1.4);
    fg.set(cx, 7 + (frame % 2), PAL.savanna.lit);
  } else if (biome === 'desert') {
    // Windblown sand highlights along crest + drifting sand mote
    fg.set(6 + rustle, 9, PAL.sand.lit);
    fg.set(8 + rustle, 8, PAL.sand.base);
    const sx = 2 + ((frame + 4) % 12);
    out.blend(sx, 11 - (frame % 2), [250, 234, 175, 190]);
  } else if (biome === 'snow') {
    // Crisp frost cap on pine-needle mound + shaken snow motes
    fg.ellipse(7.5 + rustle, 8.6, 2.5, 0.9, PAL.snow.base);
    fg.set(6 + rustle, 8, PAL.snow.lit);
    fg.set(10, 10, PAL.snow.sub);
    const fy = 7 + Math.floor((frame / 16) * 6);
    out.blend(12 + rustle, fy, [245, 251, 255, 210]);
  } else {
    // Golden & crimson maple accent leaves fluttering upward
    fg.set(6, 10, PAL.autumn.hi);
    fg.set(10 + rustle, 9, hex('#ffe066'));
    const ly = 8 - Math.round(Math.abs(Math.sin(t)) * 2.4);
    fg.set(11 + rustle, ly, frame % 2 === 0 ? PAL.autumn.hi : PAL.autumn.lit);
  }

  fg.outline(pal.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function stampAscii16(
  rows: string[],
  legend: Record<string, RGBA>,
  bottomY = 14,
  startX = 2
): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const topY = bottomY - rows.length + 1;
  for (let ry = 0; ry < rows.length; ry++) {
    const row = rows[ry];
    for (let rx = 0; rx < row.length; rx++) {
      const ch = row[rx];
      if (ch === '.' || ch === ' ') continue;
      const col = legend[ch];
      if (col) g.set(startX + rx, topY + ry, col);
    }
  }
  return g.toCanvas();
}

// 1. veg_grass_plains_meadow_4x4 — Short, leaning, and split grass tufts (muted greens, heights 3–5px)
function drawPlainsMeadowGrass(variant: number): HTMLCanvasElement {
  const leg: Record<string, RGBA> = {
    d: hex('#3f7a29'),
    m: hex('#4e8f33'),
    l: hex('#63a641'),
    t: hex('#77b84f'),
  };
  const variants: string[][] = [
    // 0: compact split V-tuft
    [
      '....t..t....',
      '....l..m....',
      '.....dd.....',
    ],
    // 1: short leaning right
    [
      '.......t....',
      '.....l.m....',
      '....m.m.....',
      '....dd......',
    ],
    // 2: short leaning left
    [
      '...t........',
      '...m..l.....',
      '....m.m.....',
      '.....dd.....',
    ],
    // 3: wide split twin clump
    [
      '..t......l..',
      '...m.l..m...',
      '...d.m.dd...',
    ],
    // 4: tiny 2-blade sprout
    [
      '.....t......',
      '.....m.l....',
      '.....dd.....',
    ],
    // 5: asymmetric tall left + low right
    [
      '....t.......',
      '...l.m......',
      '....m..t....',
      '....m.ml....',
      '....ddd.....',
    ],
    // 6: asymmetric low left + tall right
    [
      '.......t....',
      '......m.l...',
      '...t..m.....',
      '...lm.m.....',
      '....ddd.....',
    ],
    // 7: broad 4-blade meadow patch
    [
      '..l..t...t..',
      '...m.l.m.m..',
      '...ddm.dd...',
    ],
    // 8: swept right tuft
    [
      '........t...',
      '......t.m...',
      '....l.m.m...',
      '....dddd....',
    ],
    // 9: swept left tuft
    [
      '...t........',
      '...m.t......',
      '...m.m.l....',
      '....dddd....',
    ],
    // 10: separated split pair
    [
      '..t.....l...',
      '...m...m.t..',
      '...d..ddd...',
    ],
    // 11: compact upright fan
    [
      '...t...t....',
      '....l.l.....',
      '....mmm.....',
      '.....d......',
    ],
    // 12: wide curling V-tuft
    [
      '..t......t..',
      '...l....l...',
      '....m..m....',
      '....dddd....',
    ],
    // 13: low cropped tuft
    [
      '....l.t.l...',
      '....m.m.m...',
      '....dddd....',
    ],
    // 14: wide low meadow splay
    [
      '.t...l....t.',
      '..m..m.l.m..',
      '...dddmdd...',
    ],
    // 15: staggered double-tuft leaning right
    [
      '.......t....',
      '....t..l....',
      '....l.mm.l..',
      '....ddddm...',
    ],
  ];
  return stampAscii16(variants[variant % variants.length], leg);
}

// 2. veg_grass_savanna_bunchgrass_4x4 — Taller upright straw & olive clumps, some with seed heads (5–8px)
function drawSavannaBunchgrass(variant: number): HTMLCanvasElement {
  const leg: Record<string, RGBA> = {
    r: hex('#6e6b29'),
    o: hex('#8c8834'),
    s: hex('#b8ab52'),
    h: hex('#d6c872'),
  };
  const variants: string[][] = [
    // 0: tall upright clump with twin seed heads
    [
      '....h..h....',
      '....s..s....',
      '....s.hs....',
      '....o.so....',
      '....o.oo....',
      '....rrr.....',
    ],
    // 1: slender tall straw tuft with single nodding head
    [
      '......hh....',
      '.....s......',
      '....hs......',
      '....so.s....',
      '....oo.o....',
      '.....rr.....',
    ],
    // 2: dense upright olive bunch (no seed heads)
    [
      '.....s......',
      '...s.s.s....',
      '...o.s.o....',
      '...o.o.o....',
      '....rrr.....',
    ],
    // 3: tall central culm + flanking seed stalks
    [
      '.....hh.....',
      '.....s......',
      '...h.s..h...',
      '...s.o..s...',
      '...o.o.oo...',
      '....rrrr....',
    ],
    // 4: windswept dry bunch with high plume
    [
      '.......hh...',
      '......s.....',
      '....h.s.....',
      '....s.o.s...',
      '....o.o.o...',
      '....rrrr....',
    ],
    // 5: compact spiky olive clump
    [
      '....s.s.....',
      '...s.o.s....',
      '...o.o.o....',
      '....rrr.....',
    ],
    // 6: tall asymmetrical savanna reed clump (height 8)
    [
      '.....hh.....',
      '.....s......',
      '....hs..h...',
      '....s...s...',
      '....o.s.o...',
      '....o.o.o...',
      '....rrrr....',
    ],
    // 7: wide spreading dry bunchgrass
    [
      '..h......h..',
      '..s..s...s..',
      '...s.s..o...',
      '...o.o..o...',
      '....rrrr....',
    ],
    // 8: triple-plume tall clump
    [
      '...h..h.....',
      '...s..s..h..',
      '....s.s..s..',
      '....o.o.oo..',
      '....o.o.o...',
      '....rrrr....',
    ],
    // 9: upright clipped straw bundle
    [
      '....s.s.....',
      '....s.o.s...',
      '....o.o.o...',
      '....o.o.o...',
      '....rrrr....',
    ],
    // 10: twin tall stalks leaning left with seed tips
    [
      '...hh.......',
      '....s..h....',
      '....s..s....',
      '....o.so....',
      '....o.oo....',
      '.....rrr....',
    ],
    // 11: broad olive base with tall straw spike
    [
      '.....h......',
      '.....s......',
      '...s.s.s....',
      '...o.o.o.s..',
      '...rrooror..',
    ],
    // 12: split V bunchgrass with dry seed heads
    [
      '...h....h...',
      '...s....s...',
      '....s..s....',
      '....o.oo....',
      '....rrrr....',
    ],
    // 13: mid-height dry clump
    [
      '....s..s....',
      '...s.oo.s...',
      '...o.oo.o...',
      '....rrrr....',
    ],
    // 14: tall fanned bunch with center seed head
    [
      '.....hh.....',
      '...h.s......',
      '...s.s..s...',
      '....oo..o...',
      '....o.o.o...',
      '....rrrr....',
    ],
    // 15: sparse tall pair with heavy top tufts
    [
      '....hh......',
      '.....s..hh..',
      '.....s..s...',
      '....so..o...',
      '....oo..o...',
      '.....rrr....',
    ],
  ];
  return stampAscii16(variants[variant % variants.length], leg);
}

// 3. veg_undergrowth_woodland_fern_4x4 — Low spreading ferns & broadleaf rosettes (plains & autumn woodland)
function drawWoodlandFern(variant: number): HTMLCanvasElement {
  const leg: Record<string, RGBA> = {
    d: hex('#395c2b'),
    m: hex('#4c7538'),
    l: hex('#658f49'),
    w: hex('#75663b'),
  };
  const variants: string[][] = [
    // 0: classic arching fern fan
    [
      '...l...l....',
      '..mlm.mlm...',
      '...mdmdm....',
      '..l.ddd.l...',
    ],
    // 1: flat broadleaf woodland rosette
    [
      '....l..l....',
      '..lmmddmml..',
      '...mddddm...',
      '..w..dd..w..',
    ],
    // 2: wide spreading bracken fern
    [
      '.l...l....l.',
      '..ml.m.l.m..',
      '...dmdmmd...',
      '..w.dddd.w..',
    ],
    // 3: compact 5-leaf woodland rosette
    [
      '....lm......',
      '..lmdml.....',
      '...dddml....',
      '..w.ddd.....',
    ],
    // 4: asymmetrical autumn-tinged fern
    [
      '...l....w...',
      '..mlm..ml...',
      '...ddmdm....',
      '..w.ddd.l...',
    ],
    // 5: low spreading double-frond
    [
      '..l......l..',
      '.mlm....mlm.',
      '..dmmdmdmd..',
      '....dddd....',
    ],
    // 6: broad heart-leaf rosette
    [
      '....l.l.....',
      '..mmddmm....',
      '.lmddddml...',
      '..wwddww....',
    ],
    // 7: feathery upright-arching fern
    [
      '....l..l....',
      '...ml..ml...',
      '..lmdmmdml..',
      '...dddddd...',
    ],
    // 8: low ground-hugging fern star
    [
      '.l...mm...l.',
      '..mlddddlm..',
      '...wddddw...',
    ],
    // 9: twin overlapping rosettes
    [
      '...l...l....',
      '..mmd.dmm...',
      '.lmdm.mdmw..',
      '..ddd.ddd...',
    ],
    // 10: broad shaded fern spray
    [
      '..l...l..w..',
      '...m.mlm.m..',
      '..lmddddd...',
      '...wdddd....',
    ],
    // 11: tidy symmetrical rosette
    [
      '....l..l....',
      '..lmmddmml..',
      '..mmddddmm..',
      '...wddddw...',
    ],
    // 12: ruffled woodland fern tuft
    [
      '...m..l.....',
      '..lmmdml.l..',
      '...ddddmm...',
      '..w.ddd..w..',
    ],
    // 13: flat wide autumn-edge rosette
    [
      '...w....w...',
      '..lmmddmml..',
      '..mddddddm..',
      '...dddddd...',
    ],
    // 14: airy 3-frond forest fern
    [
      '.....l......',
      '.l..mlm..l..',
      '..m.ddd.m...',
      '..wddddd....',
    ],
    // 15: low clustered broadleaf pad
    [
      '....l.m.....',
      '..lmmddml...',
      '..mddwddm...',
      '...dddddd...',
    ],
  ];
  return stampAscii16(variants[variant % variants.length], leg);
}

// 4. veg_flowers_plains_wildflower_4x4 — Small occasional clusters of cream or muted warm flowers (3–5px)
function drawPlainsWildflower(variant: number): HTMLCanvasElement {
  const leg: Record<string, RGBA> = {
    d: hex('#45782c'),
    s: hex('#5c913b'),
    c: hex('#ebe3c7'),
    w: hex('#deb478'),
    o: hex('#bd8742'),
  };
  const variants: string[][] = [
    // 0: single cream blossom with side leaf
    [
      '....cc......',
      '....os......',
      '....ds......',
    ],
    // 1: pair of tiny cream buds
    [
      '...c...c....',
      '...s...s....',
      '....d.d.....',
    ],
    // 2: muted warm bloom + small shoot
    [
      '.....w......',
      '....wos.....',
      '....dd......',
    ],
    // 3: small 3-bloom wildflower trio (cream & warm)
    [
      '..c.....c...',
      '..s..w..s...',
      '...d.s.d....',
    ],
    // 4: delicate twin cream & ochre pair
    [
      '....c..w....',
      '....s..s....',
      '...ds..d....',
    ],
    // 5: low cream clover head
    [
      '....cc......',
      '...sdds.....',
    ],
    // 6: leaning warm flower stem
    [
      '.......wo...',
      '......s.....',
      '....dsd.....',
    ],
    // 7: tiny off-center cream sprig
    [
      '...co.......',
      '....s..s....',
      '....ddd.....',
    ],
    // 8: low dual-tone warm cluster
    [
      '...w...w....',
      '...s.c.s....',
      '....ddd.....',
    ],
    // 9: single nodding cream wildflower
    [
      '....cc......',
      '....co......',
      '.....s......',
      '....ds......',
    ],
    // 10: sparse two-stem meadow accent
    [
      '..w......c..',
      '..s......s..',
      '...d....d...',
    ],
    // 11: tiny cream floret on muted tuft
    [
      '.....c......',
      '....soc.....',
      '....ddd.....',
    ],
    // 12: warm goldenrod speck + leaf
    [
      '....w.......',
      '....os..c...',
      '....dd.sd...',
    ],
    // 13: minimal 2-pixel cream flower
    [
      '.....cc.....',
      '.....s......',
      '....dd......',
    ],
    // 14: muted warm trio low to ground
    [
      '..w..o..w...',
      '..s..s..s...',
      '...ddddd....',
    ],
    // 15: tiny cream & warm side-by-side
    [
      '....c.w.....',
      '....s.s.....',
      '...ds.dd....',
    ],
  ];
  return stampAscii16(variants[variant % variants.length], leg);
}

// 5. veg_groundcover_desert_dry_stems_4x4 — Sparse dry stems distinct from cacti & scrub (3–5px)
function drawDesertDryStems(variant: number): HTMLCanvasElement {
  const leg: Record<string, RGBA> = {
    b: hex('#8a6b43'),
    m: hex('#ab8a5b'),
    t: hex('#ccb080'),
  };
  const variants: string[][] = [
    // 0: single forked dry twig
    [
      '....t..t....',
      '.....mm.....',
      '.....bb.....',
    ],
    // 1: sparse 2-reed angled wisp
    [
      '.......t....',
      '....t.m.....',
      '....m.b.....',
      '....bb......',
    ],
    // 2: bent desert grass stem
    [
      '....tm......',
      '....m.......',
      '.....b.m....',
      '.....bb.....',
    ],
    // 3: low V-shaped dry stalks
    [
      '...t....t...',
      '....m..m....',
      '....bbbb....',
    ],
    // 4: thin leaning dry reed
    [
      '...t........',
      '....m.......',
      '.....m.t....',
      '.....bb.....',
    ],
    // 5: broken dry stem pair
    [
      '.....t......',
      '.....m..t...',
      '....bb..b...',
    ],
    // 6: wispy desert trident twig
    [
      '...t.t......',
      '....m...t...',
      '....b.m.m...',
      '.....bbb....',
    ],
    // 7: very low dry stubble
    [
      '....t..m....',
      '....b..b....',
    ],
    // 8: curved wind-bent stalk
    [
      '......tm....',
      '.....m......',
      '....b..t....',
      '....b..b....',
    ],
    // 9: sparse triple dry bristles
    [
      '...t....t...',
      '....m.t.m...',
      '....b.b.b...',
    ],
    // 10: tiny angled desert twig
    [
      '.......t....',
      '.....mm.....',
      '....bb......',
    ],
    // 11: dual thin stalks with gap
    [
      '....t...t...',
      '....m...m...',
      '....b...b...',
    ],
    // 12: splayed dry reed cluster
    [
      '..t......t..',
      '...m.t..m...',
      '....bbbb....',
    ],
    // 13: short leaning twig left
    [
      '...tm.......',
      '.....m......',
      '.....bb.....',
    ],
    // 14: asymmetrical dry stem + low bristle
    [
      '......t.....',
      '.....m......',
      '...t.m..m...',
      '...bbb..b...',
    ],
    // 15: minimal two-sprig desert stalks
    [
      '....t.......',
      '....m..t....',
      '....b..b....',
    ],
  ];
  return stampAscii16(variants[variant % variants.length], leg);
}

// 6. veg_groundcover_tundra_tussock_4x4 — Snow-dusted spiky grass clumps in gray-green & cream (3–6px)
function drawTundraTussock(variant: number): HTMLCanvasElement {
  const leg: Record<string, RGBA> = {
    d: hex('#556961'),
    m: hex('#6f857b'),
    c: hex('#cfcbb4'),
    s: hex('#e6eff7'),
  };
  const variants: string[][] = [
    // 0: bristly tussock with frosted tips
    [
      '...s...s....',
      '...c.s.c....',
      '....mmm.....',
      '....ddd.....',
    ],
    // 1: snow-dusted leaning tuft
    [
      '......sc....',
      '...s..m.....',
      '...c.mm.c...',
      '....dddd....',
    ],
    // 2: spiky gray-green clump with snow fleck
    [
      '....s.c.....',
      '...cmmms....',
      '....dddd....',
    ],
    // 3: tall windswept tundra sedge
    [
      '.....s......',
      '....sc..s...',
      '....mm..c...',
      '...dmd.md...',
      '....dddd....',
    ],
    // 4: split snow-rimmed grass tuft
    [
      '..s......s..',
      '..c..c...c..',
      '...m.m..m...',
      '...dddddd...',
    ],
    // 5: compact cream & sage tussock
    [
      '....sc......',
      '...cmms.....',
      '...dddd.....',
    ],
    // 6: frosted twin-blade clump
    [
      '...s...s....',
      '...c.s.m....',
      '...m.c.m....',
      '....ddd.....',
    ],
    // 7: wide low snow-caught tuft
    [
      '..s..c...s..',
      '..cm.m.s.c..',
      '...dddddd...',
    ],
    // 8: bristly cream-heavy tussock
    [
      '....s..s....',
      '...cm..c....',
      '...cmmmc....',
      '....ddd.....',
    ],
    // 9: asymmetric tundra clump leaning left
    [
      '...sc.......',
      '....m..s....',
      '...cm.mc....',
      '....dddd....',
    ],
    // 10: tiny frost-tipped sedge
    [
      '....s..s....',
      '....c..m....',
      '....ddd.....',
    ],
    // 11: spiky crown with light frost cap
    [
      '....ss......',
      '...cmms.s...',
      '...ddddm....',
    ],
    // 12: split V-tuft with snow dust
    [
      '...s....s...',
      '...c....c...',
      '....m..m....',
      '....dddd....',
    ],
    // 13: dry cream tussock with sage base
    [
      '...c..s.c...',
      '...mc.mcm...',
      '....dddd....',
    ],
    // 14: splayed frost-flecked clump
    [
      '..s...s..c..',
      '...c.mm..m..',
      '...dddddd...',
    ],
    // 15: taller central sedge spike with snow tip
    [
      '.....s......',
      '....sc..s...',
      '...cmm..c...',
      '....dddd....',
    ],
  ];
  return stampAscii16(variants[variant % variants.length], leg);
}

// 1. food_forage_clover_4x4 — Wide, low clover cushions and tender meadow shoots (heights 3–4px, widths 8–11px)
function drawForageClover(variant: number): HTMLCanvasElement {
  const leg: Record<string, RGBA> = {
    d: hex('#386e26'),
    m: hex('#4c8c33'),
    l: hex('#65ab43'),
    t: hex('#7ec258'),
  };
  const variants: string[][] = [
    // 0: broad double-clover pad with twin shoots
    [
      '.......t....',
      '..lt..ll.t..',
      '.lmmdmmmmlm.',
      '..dddddddd..',
    ],
    // 1: sprawling three-cluster clover patch
    [
      '....t.......',
      '.ll.l..tl...',
      'dmmdmmmdmm..',
      '.dd.ddd.dd..',
    ],
    // 2: low wide cushion with center tender blade
    [
      '.....t......',
      '..ll.l.ll...',
      '.dmmdmdmmd..',
      '..ddddddd...',
    ],
    // 3: staggered left-leaning clover mat
    [
      '...t........',
      '.t.ll..ll...',
      'lmmdmmmddm..',
      '.dddddd.dd..',
    ],
    // 4: right-swept clover leaves + two shoots
    [
      '.....t..t...',
      '..ll.l..l...',
      '.dmmdmmmdm..',
      '..dddddddd..',
    ],
    // 5: split low trefoil clusters
    [
      '..t......t..',
      '.ll.ll..ll..',
      'dmmmdmdmmd..',
      '.ddd..dddd..',
    ],
    // 6: wide flat ground-hugging clover
    [
      '..lt...lt...',
      '.mmmd.mmml..',
      'dddddddddd..',
    ],
    // 7: cozy rounded clover patch with single high shoot
    [
      '......t.....',
      '..ll..l.ll..',
      '.dmmddmmmd..',
      '..ddddddd...',
    ],
    // 8: wide 4-leaf-group scatter
    [
      '...t........',
      '.l.l.ll..t..',
      'mmdmdmmdml..',
      '.dddddddd...',
    ],
    // 9: asymmetric left mound + trailing right leaf
    [
      '...t.t......',
      '..ll.l......',
      '.dmmmdm.ll..',
      '..dddd..dd..',
    ],
    // 10: asymmetric trailing left leaf + right mound
    [
      '......t.t...',
      '......l.ll..',
      '..ll.mdmmmd.',
      '..dd..dddd..',
    ],
    // 11: dense wide meadow clover carpet
    [
      '....t..t....',
      '.lt.l..l.l..',
      'dmmmddmmmmd.',
      '.ddddddddd..',
    ],
    // 12: low arched trefoil pair
    [
      '..ll...ll...',
      '.dmmd.dmmd..',
      '..ddddddd...',
    ],
    // 13: three separated clover sprigs with shoot
    [
      '.....t......',
      '.ll..l...ll.',
      'dmmd.m..dmmd',
      '.dd..d...dd.',
    ],
    // 14: broad crescent clover patch
    [
      '...t....t...',
      '.llml..ll...',
      'dmmmmddmmd..',
      '.dddddddd...',
    ],
    // 15: wide tender clover bed
    [
      '.......t....',
      '.tl..t.ll...',
      '.mmmdmmdmm..',
      '..ddddddd...',
    ],
  ];
  return stampAscii16(variants[variant % variants.length], leg);
}

// 2. food_forage_seeds_4x4 — Fallen golden wild seeds clustered near short dry stems
function drawForageSeeds(variant: number): HTMLCanvasElement {
  const leg: Record<string, RGBA> = {
    s: hex('#6b6332'),
    b: hex('#8f8041'),
    g: hex('#cca849'),
    h: hex('#ebd075'),
  };
  const variants: string[][] = [
    // 0: arching stem + scattered fallen grains
    [
      '....gh......',
      '...b..g.....',
      '...s...h....',
      '..ss.g..hg..',
    ],
    // 1: twin short seed stalks + base grains
    [
      '..hg....g...',
      '...b....b...',
      '..hs.g..s.h.',
      '...s.h..ss..',
    ],
    // 2: low dry stems leaning right + seed scatter
    [
      '.....hg.....',
      '....b..g....',
      '..g.s...h...',
      '..hss.gh.g..',
    ],
    // 3: splayed stalks + 4 distinct fallen grains
    [
      '...h....h...',
      '...g....g...',
      '...b.h..b...',
      '..ss.g.ss.hg',
    ],
    // 4: short drooping head + scattered seeds left/right
    [
      '......hg....',
      '.....b..g...',
      '..hg.s......',
      '..g..ss.h.g.',
    ],
    // 5: compact wild grass seed tuft
    [
      '....h..g....',
      '....b..b....',
      '..g.s..s.h..',
      '..h.ss.ssg..',
    ],
    // 6: bent dry reed + golden seed trail
    [
      '....ghg.....',
      '...b........',
      '...s..h..g..',
      '..ss.g..hg..',
    ],
    // 7: two crossed stems + fallen grains around roots
    [
      '...hg..gh...',
      '....b..b....',
      '..g..ss..h..',
      '..h..ss.g...',
    ],
    // 8: low dry straw cluster + crisp scattered grains
    [
      '..g....hg...',
      '..b...b.....',
      '..s.h.s..g..',
      '.hssg.ss.h..',
    ],
    // 9: asymmetric tall seed head + low fallen cluster
    [
      '.......hg...',
      '......b..g..',
      '...g..s.....',
      '..hs..ss.hg.',
    ],
    // 10: left-leaning seed stalk + right scatter
    [
      '..gh........',
      '...b........',
      '...s..g..h..',
      '..ss.hg..g..',
    ],
    // 11: twin dry heads + spaced ground seeds
    [
      '....gh..gh..',
      '....b...b...',
      '..h.s...s...',
      '..g.ss.gssh.',
    ],
    // 12: short stubby stems + crisp golden grains
    [
      '...hg.......',
      '...b...g....',
      '..gs..hb..g.',
      '..hs..ss..h.',
    ],
    // 13: nodding dry grass + fallen seed triangle
    [
      '.....gh.....',
      '....b..g....',
      '...s........',
      '.ghss.g..hg.',
    ],
    // 14: sparse wild oat stalks + scattered grains
    [
      '..h......h..',
      '...b....b...',
      '...s.hg.s...',
      '.g.ss...ssg.',
    ],
    // 15: low dry tuft + scattered golden seeds
    [
      '....g..h....',
      '....b..b.g..',
      '..h.s..s....',
      '..g.ss.ss.h.',
    ],
  ];
  return stampAscii16(variants[variant % variants.length], leg);
}

// 3. food_forage_roots_4x4 — Partly exposed knobby earth roots/tubers with low leaves
function drawForageRoots(variant: number): HTMLCanvasElement {
  const leg: Record<string, RGBA> = {
    e: hex('#5c4330'),
    r: hex('#856346'),
    t: hex('#ad8762'),
    d: hex('#426e2c'),
    l: hex('#5f943c'),
  };
  const variants: string[][] = [
    // 0: horizontal gnarled tuber + low left shoots
    [
      '..l.l.......',
      '..d.d.tr....',
      '...dtrrre...',
      '....eeee....',
    ],
    // 1: twin exposed wild tubers with center leaves
    [
      '.....l..l...',
      '...trd.dd...',
      '..errrtrr...',
      '..eee..eee..',
    ],
    // 2: knobby pale-crown root + splayed leaves right
    [
      '.......l.l..',
      '...tr..d.d..',
      '..errtddd...',
      '..eeee......',
    ],
    // 3: wide crooked earth root with 3 low shoots
    [
      '...l..l.....',
      '...d..d.l...',
      '..trrrd.d...',
      '.errrree....',
    ],
    // 4: partly exposed round tuber + side rootlet
    [
      '....l.......',
      '...ld...t...',
      '..trre.rre..',
      '..eeee.ee...',
    ],
    // 5: low branching wild root cluster
    [
      '......l.....',
      '...tr.dl....',
      '..errrddd...',
      '...eee.rr...',
    ],
    // 6: curved exposed root crown + leafy crown
    [
      '...l.l......',
      '...ddd..tr..',
      '..trrrtrre..',
      '..eee.eee...',
    ],
    // 7: pair of small uneven roots with low leaves
    [
      '..l.....l...',
      '..dl...dl...',
      '..trr..trr..',
      '..eee..eee..',
    ],
    // 8: thick knobby tuber resting shallowly
    [
      '.....ll.....',
      '....ddd.....',
      '..ttrrrre...',
      '..eeeeeee...',
    ],
    // 9: angled root spur + low side foliage
    [
      '..l.........',
      '..dl..tr....',
      '..dtrrrre...',
      '...eeeeee...',
    ],
    // 10: exposed double hump root + right shoots
    [
      '........l...',
      '..tr.tr.dl..',
      '.errrerrdd..',
      '..eee.eee...',
    ],
    // 11: compact wild tuber peeking under leaves
    [
      '...l..l.....',
      '...d.dd.....',
      '..trrrrre...',
      '..eeeeeee...',
    ],
    // 12: split gnarled roots with central shoot
    [
      '.....l......',
      '....ldl.....',
      '..trd.dtr...',
      '.erree.ere..',
    ],
    // 13: flat sprawling wild root + sparse leaves
    [
      '.......ll...',
      '...tr..d....',
      '..errtrrd...',
      '..eeeeeee...',
    ],
    // 14: asymmetrical root bulb + trailing shoot
    [
      '..ll........',
      '..dd..t.....',
      '..trrtrre...',
      '..eeeeeee...',
    ],
    // 15: low clustered wild tubers & leaves
    [
      '....l..l....',
      '..t.d..d....',
      '.errtrrre...',
      '..eeeeeee...',
    ],
  ];
  return stampAscii16(variants[variant % variants.length], leg);
}

// 4. food_forage_berries_4x4 — Low bramble sprigs and fallen muted red/purple berries
function drawForageBerries(variant: number): HTMLCanvasElement {
  const leg: Record<string, RGBA> = {
    w: hex('#594538'),
    d: hex('#386629'),
    l: hex('#538a3b'),
    r: hex('#9e3b42'),
    p: hex('#6b395c'),
    a: hex('#bd5959'),
  };
  const variants: string[][] = [
    // 0: low red berry sprig + 2 fallen berries
    [
      '...l.ar.....',
      '..lddrl.....',
      '..dwwwd..r..',
      '...w....pr..',
    ],
    // 1: dusky purple bramble sprig + fallen berries
    [
      '....l..lp...',
      '...ld.ppr...',
      '..dwwwd.....',
      '.p..w...r...',
    ],
    // 2: sprawling low twig with mixed muted berries
    [
      '..ar..l.....',
      '..rlddd.pl..',
      '...wwwr.rd..',
      '..p...w.....',
    ],
    // 3: compact berry patch with fallen trio
    [
      '.....l......',
      '...lddrl....',
      '..arwwwd.p..',
      '..r..w..pr..',
    ],
    // 4: right-arching sprig + scattered berries left
    [
      '......l.ar..',
      '.....lddrl..',
      '..p..dwww...',
      '.pr...w.....',
    ],
    // 5: left-arching purple sprig + fallen reds right
    [
      '..pl.l......',
      '..prddl.....',
      '...wwwd..a..',
      '....w...pr..',
    ],
    // 6: wide ground-hugging berry bramble
    [
      '...l...l....',
      '..ldarldp...',
      '..dwwwwd....',
      '.r..w..r....',
    ],
    // 7: two small bramble tufts with muted red berries
    [
      '..l.ar...l..',
      '..ldrl..pdl.',
      '..dww...ww..',
      '...r.....p..',
    ],
    // 8: low leafy cluster + dusky plum berries
    [
      '....ll.p....',
      '..plddrpl...',
      '..dwwwwd....',
      '...r...p....',
    ],
    // 9: drooping berry spray + fallen pair
    [
      '.....ar.....',
      '...l.rld....',
      '..ldwwd..p..',
      '..p.w...ar..',
    ],
    // 10: asymmetrical sprig + scattered ground berries
    [
      '..l.........',
      '..ldar..pl..',
      '..dwwwd.r...',
      '....w..p..r.',
    ],
    // 11: broad low berry bramble cushion
    [
      '....l..l....',
      '..ardddlp...',
      '..rwwwwdr...',
      '...p..w.....',
    ],
    // 12: sparse bramble twig + crimson & plum berries
    [
      '...ar.......',
      '...rld.l....',
      '...dwwwdl...',
      '.p..w..pr...',
    ],
    // 13: twin low berry clusters
    [
      '..l.....ar..',
      '.ldp...lrld.',
      '.dww...wwd..',
      '..r..p......',
    ],
    // 14: flat ground bramble with 4 fallen berries
    [
      '.....l.l....',
      '...plddrl...',
      '...wwwwd....',
      '.ar..w..pr..',
    ],
    // 15: gentle arching berry sprig + scattered accents
    [
      '....ar.l....',
      '...lrdldp...',
      '...dwwww....',
      '.p...w..r...',
    ],
  ];
  return stampAscii16(variants[variant % variants.length], leg);
}

function drawWindAnim(strong: boolean, frame: number): HTMLCanvasElement {
  const g = new PixelGrid(32, 32);
  const p = frame / 16;
  const streaks = strong
    ? [
        { y0: 7, len: 15, speed: 1, amp: 2.2, curl: true },
        { y0: 15, len: 18, speed: 1, amp: 1.8, curl: false },
        { y0: 23, len: 13, speed: 1, amp: 2.4, curl: true },
        { y0: 11, len: 10, speed: 2, amp: 1.2, curl: false },
      ]
    : [
        { y0: 10, len: 14, speed: 1, amp: 1.8, curl: true },
        { y0: 20, len: 12, speed: 1, amp: 1.5, curl: false },
      ];

  for (let sIdx = 0; sIdx < streaks.length; sIdx++) {
    const s = streaks[sIdx];
    const headX = ((p * s.speed + sIdx * 0.28) % 1) * 44 - 6;
    for (let i = 0; i < s.len; i++) {
      const x = Math.round(headX - i);
      if (x < 0 || x >= 32) continue;
      const frac = i / s.len;
      let y = s.y0 + Math.sin(x * 0.25 + p * Math.PI * 2) * s.amp;
      if (s.curl && i < 5) {
        const ca = (i / 5) * Math.PI * 1.4;
        y -= Math.sin(ca) * 2.5;
      }
      const alpha = Math.round((1 - frac) * (i === 0 ? 180 : 230));
      const col: RGBA = frac < 0.35 ? [235, 250, 255, alpha] : [180, 230, 255, alpha];
      g.blend(x, Math.round(y), col);
      if (strong && i > 2 && i < s.len - 4 && i % 3 === 0) {
        g.blend(x, Math.round(y) + 1, [160, 215, 250, Math.round(alpha * 0.55)]);
      }
    }
  }
  return g.toCanvas();
}

function drawFlyingLeaves(autumn: boolean, frame: number): HTMLCanvasElement {
  const g = new PixelGrid(32, 32);
  const p = frame / 16;
  const leafColors = autumn
    ? [PAL.autumn.hi, PAL.autumn.lit, PAL.autumn.mid, hex('#ffe066')]
    : [PAL.oak.hi, PAL.oak.lit, PAL.oak.mid, PAL.palm.lit];
  const outline = autumn ? PAL.autumn.outline : PAL.oak.outline;

  const leaves = [
    { x0: 2, y0: 7, vx: 1, vy: 0, amp: 3.0, phase: 0.0, col: 0 },
    { x0: 14, y0: 13, vx: 1, vy: 1, amp: 2.5, phase: 1.7, col: 1 },
    { x0: 24, y0: 20, vx: 1, vy: 0, amp: 3.2, phase: 3.1, col: 2 },
    { x0: 8, y0: 25, vx: 1, vy: 1, amp: 2.2, phase: 4.5, col: 3 },
    { x0: 20, y0: 4, vx: 2, vy: 0, amp: 2.0, phase: 2.3, col: 0 },
  ];

  for (let i = 0; i < leaves.length; i++) {
    const lf = leaves[i];
    const lx = Math.round(((lf.x0 + p * 32 * lf.vx) % 32 + 32) % 32);
    const ly = Math.round(
      ((lf.y0 + p * 32 * lf.vy + Math.sin(p * Math.PI * 2 + lf.phase) * lf.amp) % 32 + 32) % 32
    );
    const rot = (frame + i) % 4;
    const c = leafColors[lf.col];
    const cDark = autumn ? PAL.autumn.dark : PAL.oak.dark;

    if (rot === 0) {
      g.set(lx, ly, c);
      g.set(lx + 1, ly, c);
      g.set(lx + 1, ly + 1, cDark);
    } else if (rot === 1) {
      g.set(lx, ly, c);
      g.set(lx + 1, ly + 1, cDark);
    } else if (rot === 2) {
      g.set(lx, ly, c);
      g.set(lx, ly + 1, cDark);
    } else {
      g.set(lx + 1, ly, c);
      g.set(lx, ly + 1, cDark);
    }
    g.blend(lx - 1, ly, [outline[0], outline[1], outline[2], 90]);
  }
  return g.toCanvas();
}

function drawPlainsFireflies(frame: number): HTMLCanvasElement {
  const g = new PixelGrid(32, 32);
  const t = (frame / 16) * Math.PI * 2;
  const bugs = [
    { x: 7, y: 10, rx: 2.2, ry: 1.6, phase: 0.0 },
    { x: 21, y: 8, rx: 2.5, ry: 1.4, phase: 1.6 },
    { x: 14, y: 18, rx: 1.8, ry: 2.0, phase: 3.1 },
    { x: 25, y: 22, rx: 2.1, ry: 1.5, phase: 4.5 },
    { x: 8, y: 24, rx: 2.0, ry: 1.7, phase: 5.4 },
  ];

  for (const b of bugs) {
    const bx = Math.round(b.x + Math.sin(t + b.phase) * b.rx);
    const by = Math.round(b.y + Math.cos(t * 2 + b.phase) * b.ry);
    const glow = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2 + b.phase));
    const haloA = Math.round(glow * 120);
    g.blend(bx - 1, by, [205, 245, 95, haloA]);
    g.blend(bx + 1, by, [205, 245, 95, haloA]);
    g.blend(bx, by - 1, [205, 245, 95, haloA]);
    g.blend(bx, by + 1, [205, 245, 95, haloA]);
    g.blend(bx, by, [255, 250, 155, Math.round(140 + glow * 115)]);
  }

  // Gentle drifting meadow pollen motes
  for (let i = 0; i < 4; i++) {
    const px = Math.round(((i * 9 + (frame / 16) * 32) % 32 + 32) % 32);
    const py = Math.round(5 + i * 7 + Math.sin(t + i) * 1.4);
    g.blend(px, py, [247, 244, 210, 145]);
  }
  return g.toCanvas();
}

function drawSavannaDust(frame: number): HTMLCanvasElement {
  const g = new PixelGrid(32, 32);
  const p = frame / 16;
  const streaks = [
    { y0: 9, len: 12, amp: 1.6, phase: 0.0 },
    { y0: 19, len: 15, amp: 2.0, phase: 1.8 },
    { y0: 26, len: 10, amp: 1.4, phase: 3.4 },
  ];

  for (let sIdx = 0; sIdx < streaks.length; sIdx++) {
    const s = streaks[sIdx];
    const headX = ((p + sIdx * 0.34) % 1) * 42 - 5;
    for (let i = 0; i < s.len; i++) {
      const x = Math.round(headX - i);
      if (x < 0 || x >= 32) continue;
      const frac = i / s.len;
      const y = Math.round(s.y0 + Math.sin(x * 0.22 + p * Math.PI * 2 + s.phase) * s.amp);
      const alpha = Math.round((1 - frac) * 190);
      g.blend(x, y, frac < 0.4 ? [242, 212, 114, alpha] : [204, 158, 78, alpha]);
    }
  }

  // Drifting golden grass chaff / savanna seeds
  const motes = [
    { x0: 4, y0: 6, phase: 0.4 },
    { x0: 15, y0: 14, phase: 2.1 },
    { x0: 24, y0: 22, phase: 4.0 },
    { x0: 10, y0: 27, phase: 5.2 },
  ];
  motes.forEach((m, i) => {
    const mx = Math.round((m.x0 + p * 32) % 32);
    const my = Math.round(m.y0 + Math.sin(p * Math.PI * 2 + m.phase) * 2.0);
    g.set(mx, my, i % 2 === 0 ? PAL.savanna.lit : PAL.savanna.base);
    g.set(mx + ((frame + i) % 2), my + 1, PAL.savanna.dark);
  });

  return g.toCanvas();
}

function drawDesertTumbleweed(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const p = frame / 16;

  // Seamless left-to-right roll across 42px span (-5..37) so it enters/exits cleanly without splitting
  const cx = Math.round(((p * 42 + 12) % 42) - 5);
  const bounce = Math.round(Math.abs(Math.sin(p * Math.PI * 4)) * 4.8);
  const cy = 20 - bounce;
  const rot = frame % 4;

  const twigOutline = hex('#332312');
  const twigDark = hex('#75532b');
  const twigMid = hex('#9e743f');
  const twigLit = hex('#c99d59');

  // Ground shadow shrinking softly as tumbleweed bounces upward
  const shRx = Math.max(2.4, 4.4 - bounce * 0.35);
  out.ellipse(cx, 25, shRx, 1.3, [30, 22, 10, Math.round(90 - bounce * 7)], true);

  const plotClip = (lx: number, ly: number, col: RGBA) => {
    const wx = Math.round(cx + lx);
    const wy = Math.round(cy + ly);
    if (wx >= 0 && wx < 32 && wy >= 0 && wy < 32) fg.set(wx, wy, col);
  };

  for (let dy = -4; dy <= 4; dy++) {
    for (let dx = -4; dx <= 4; dx++) {
      const dist = Math.hypot(dx, dy);
      if (dist <= 4.3 && dist >= 1.2) {
        const hash = Math.abs((dx * 7 + dy * 13 + rot * 5) % 5);
        if (hash !== 0) {
          const col = dy < -1 || dx < -1 ? twigLit : hash === 1 ? twigDark : twigMid;
          plotClip(dx, dy, col);
        }
      }
    }
  }
  // Rotating interior spoke twigs so spin is clearly readable
  if (rot === 0 || rot === 2) {
    for (let k = -3; k <= 3; k++) {
      plotClip(k, 0, twigDark);
      plotClip(0, k, twigMid);
    }
    plotClip(-4, -2, twigLit);
    plotClip(4, 2, twigDark);
  } else {
    for (let k = -2; k <= 2; k++) {
      plotClip(k, k, twigDark);
      plotClip(k, -k, twigMid);
    }
    plotClip(-2, -4, twigLit);
    plotClip(2, 4, twigDark);
  }

  fg.outline(twigOutline);

  // Trailing kicked-up desert sand dust puffs
  for (let i = 1; i <= 3; i++) {
    const px = cx - 4 - i * 2;
    const py = 24 - (i % 2);
    if (px >= 0 && px < 32) {
      out.blend(px, py, [235, 200, 118, 180 - i * 40]);
    }
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawDesertSandstorm(frame: number): HTMLCanvasElement {
  const g = new PixelGrid(32, 32);
  const p = frame / 16;

  // Sweeping golden sand gusts
  const bands = [
    { y0: 6, len: 16, speed: 1, amp: 1.5 },
    { y0: 14, len: 20, speed: 2, amp: 1.8 },
    { y0: 21, len: 14, speed: 1, amp: 1.4 },
    { y0: 27, len: 18, speed: 1, amp: 1.2 },
  ];
  bands.forEach((b, idx) => {
    const headX = ((p * b.speed + idx * 0.25) % 1) * 44 - 6;
    for (let i = 0; i < b.len; i++) {
      const x = Math.round(headX - i);
      if (x < 0 || x >= 32) continue;
      const frac = i / b.len;
      const y = Math.round(b.y0 + Math.sin(x * 0.28 + p * Math.PI * 2) * b.amp);
      const alpha = Math.round((1 - frac) * 215);
      g.blend(x, y, frac < 0.35 ? [250, 234, 175, alpha] : [222, 185, 102, alpha]);
    }
  });

  // Fast-driving sand grains
  for (let i = 0; i < 10; i++) {
    const gx = Math.round((i * 7 + p * 64) % 32);
    const gy = Math.round((i * 5 + Math.sin(p * Math.PI * 2 + i) * 2 + 32) % 32);
    g.blend(gx, gy, i % 2 === 0 ? [250, 234, 175, 205] : [212, 168, 86, 185]);
  }
  return g.toCanvas();
}

function drawSnowFalling(frame: number): HTMLCanvasElement {
  const g = new PixelGrid(32, 32);
  const p = frame / 16;

  // Large 2px fluffy snowflakes with subtle horizontal wind sway
  const bigFlakes = [
    { x0: 5, y0: 2, speed: 1, phase: 0.0 },
    { x0: 19, y0: 8, speed: 1, phase: 1.8 },
    { x0: 11, y0: 18, speed: 1, phase: 3.4 },
    { x0: 26, y0: 25, speed: 1, phase: 4.9 },
  ];
  bigFlakes.forEach((f, idx) => {
    const fx = Math.round(((f.x0 + Math.sin(p * Math.PI * 2 + f.phase) * 2.2) % 32 + 32) % 32);
    const fy = Math.round((f.y0 + p * 32 * f.speed) % 32);
    const twinkle = (frame + idx) % 6 < 3;
    g.setWrap(fx, fy, [255, 255, 255, 240]);
    g.setWrap(fx + 1, fy, [211, 229, 245, twinkle ? 210 : 150]);
    g.setWrap(fx, fy + 1, [211, 229, 245, 190]);
  });

  // Fine distant snow motes
  for (let i = 0; i < 10; i++) {
    const sx = Math.round(((i * 6 + 3 + Math.cos(p * Math.PI * 2 + i) * 1.5) % 32 + 32) % 32);
    const sy = Math.round((i * 5 + p * 32) % 32);
    g.blend(sx, sy, i % 2 === 0 ? [245, 251, 255, 215] : [174, 203, 227, 175]);
  }
  return g.toCanvas();
}

function drawSnowBlizzard(frame: number): HTMLCanvasElement {
  const g = new PixelGrid(32, 32);
  const p = frame / 16;

  // Fast slanting icy wind gusts
  const gusts = [
    { x0: 0, y0: 6, len: 14 },
    { x0: 16, y0: 15, len: 16 },
    { x0: 8, y0: 24, len: 13 },
  ];
  gusts.forEach((gs, idx) => {
    const hx = ((p + idx * 0.3) % 1) * 44 - 4;
    for (let i = 0; i < gs.len; i++) {
      const x = Math.round(hx - i);
      const y = Math.round((gs.y0 + i * 0.32) % 32);
      if (x >= 0 && x < 32) {
        const a = Math.round((1 - i / gs.len) * 210);
        g.blend(x, y, i < 5 ? [255, 255, 255, a] : [182, 220, 245, a]);
      }
    }
  });

  // Slanting driving snow pellets
  for (let i = 0; i < 14; i++) {
    const sx = Math.round((i * 5 + p * 64) % 32);
    const sy = Math.round((i * 7 + p * 32) % 32);
    g.setWrap(sx, sy, [245, 251, 255, 235]);
    g.setWrap(sx - 1, sy, [174, 203, 227, 145]);
  }
  return g.toCanvas();
}

function drawWeatherCloud(variant: 'cumulus' | 'nimbus', frame: number): HTMLCanvasElement {
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const p = frame / 16;
  const t = p * Math.PI * 2;
  const driftX = p * 32;
  const bobY = Math.round(Math.sin(t) * 0.8);

  const pal =
    variant === 'nimbus'
      ? {
          outline: hex('#1e2638'),
          dark: hex('#333f59'),
          mid: hex('#4e5e7d'),
          lit: hex('#7283a3'),
          hi: hex('#9aaac4'),
        }
      : {
          outline: hex('#4a6280'),
          dark: hex('#849fbd'),
          mid: hex('#b6cde3'),
          lit: hex('#e3eef7'),
          hi: hex('#ffffff'),
        };

  const paintPuff = (cx: number, cy: number, rx: number, ry: number) => {
    const x0 = Math.floor(cx - rx - 1);
    const x1 = Math.ceil(cx + rx + 1);
    const y0 = Math.floor(cy - ry - 1);
    const y1 = Math.ceil(cy + ry + 1);
    for (let y = y0; y <= y1; y++) {
      if (y < 1 || y >= 31) continue;
      for (let x = x0; x <= x1; x++) {
        const dx = (x - cx) / rx;
        const dy = (y - cy) / ry;
        if (dx * dx + dy * dy <= 1.0) {
          const wx = ((Math.round(x) % 32) + 32) % 32;
          let col = pal.mid;
          if (dy < -0.35) col = pal.hi;
          else if (dy < 0.05) col = pal.lit;
          else if (dy > 0.45) col = pal.dark;
          fg.set(wx, y, col);
        }
      }
    }
  };

  // Soft translucent ground/air shadow beneath cloud
  for (let i = -7; i <= 7; i++) {
    const sx = ((Math.round(16 + driftX + i) % 32) + 32) % 32;
    out.blend(sx, 25, [15, 22, 36, variant === 'nimbus' ? 95 : 65]);
    if (Math.abs(i) <= 4) {
      out.blend(sx, 26, [15, 22, 36, variant === 'nimbus' ? 65 : 40]);
    }
  }

  // Main drifting cloud cluster (seamless wrap across 32px)
  const baseX = 16 + driftX;
  const baseY = 13 + bobY;
  const puffBreath = Math.sin(t) * 0.4;
  paintPuff(baseX - 6, baseY + 1, 4.4, 3.0);
  paintPuff(baseX + 6, baseY + 1, 4.4, 3.0);
  paintPuff(baseX - 1, baseY - 2, 5.2 + puffBreath, 4.0);
  paintPuff(baseX + 3, baseY - 1, 4.2, 3.4);
  paintPuff(baseX, baseY + 2, 8.2, 2.5);

  // Secondary wispy trailing puff
  paintPuff(baseX - 14, 7 - bobY, 3.2, 2.0);
  paintPuff(baseX - 12, 8 - bobY, 2.6, 1.7);

  fg.outline(pal.outline);

  // Subtle storm lightning glow & spark inside nimbus clouds
  if (variant === 'nimbus' && (frame === 5 || frame === 6 || frame === 12 || frame === 13)) {
    const flashCol = frame === 5 || frame === 12 ? hex('#fff6ba') : hex('#ffd86b');
    const boltX = ((Math.round(baseX) % 32) + 32) % 32;
    fg.set(boltX, baseY + 1, flashCol);
    fg.set((boltX + 1) % 32, baseY + 2, flashCol);
    if (frame === 6 || frame === 13) {
      fg.set(boltX, baseY + 4, hex('#fff6ba'));
      fg.set((boltX + 1) % 32, baseY + 5, hex('#ffd86b'));
      fg.set(boltX, baseY + 6, hex('#fff6ba'));
    }
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawBiomeRainOverlay(
  biome: 'plains' | 'savanna' | 'desert' | 'snow',
  frame: number
): HTMLCanvasElement {
  const out = new PixelGrid(32, 32);
  const clouds = new PixelGrid(32, 32);
  const p = frame / 16;
  const t = p * Math.PI * 2;

  // Storm buildup phase: nimbus clouds appear/swell overhead then pour rain across the biome
  const rainReach = frame === 0 ? 0.35 : frame === 1 ? 0.65 : frame >= 14 ? 0.8 : 1.0;
  const cloudGather = frame <= 2 ? 0.72 + frame * 0.14 : 1.0;

  const pal =
    biome === 'plains'
      ? {
          outline: hex('#1b2436'),
          dark: hex('#2e3c57'),
          mid: hex('#485c80'),
          lit: hex('#6c82a8'),
          hi: hex('#93a8cc'),
          dropHi: [176, 228, 255, 225] as RGBA,
          dropMid: [92, 165, 232, 200] as RGBA,
          dropLow: [54, 114, 184, 155] as RGBA,
          splashHi: [214, 244, 255, 220] as RGBA,
          splashMid: [118, 192, 245, 175] as RGBA,
        }
      : biome === 'savanna'
      ? {
          outline: hex('#24212e'),
          dark: hex('#3b374a'),
          mid: hex('#5a546e'),
          lit: hex('#7e7894'),
          hi: hex('#a29cb8'),
          dropHi: [194, 232, 247, 225] as RGBA,
          dropMid: [120, 180, 214, 195] as RGBA,
          dropLow: [82, 134, 171, 145] as RGBA,
          splashHi: [227, 192, 120, 195] as RGBA,
          splashMid: [152, 190, 219, 165] as RGBA,
        }
      : biome === 'desert'
      ? {
          outline: hex('#2b2229'),
          dark: hex('#4a3d47'),
          mid: hex('#6b5a66'),
          lit: hex('#8f7b88'),
          hi: hex('#b5a0ad'),
          dropHi: [194, 234, 255, 205] as RGBA,
          dropMid: [125, 188, 224, 165] as RGBA,
          dropLow: [92, 148, 184, 115] as RGBA,
          splashHi: [247, 230, 190, 195] as RGBA,
          splashMid: [219, 192, 138, 145] as RGBA,
        }
      : {
          outline: hex('#273445'),
          dark: hex('#42566e'),
          mid: hex('#607894'),
          lit: hex('#87a1bd'),
          hi: hex('#b2c8de'),
          dropHi: [255, 255, 255, 235] as RGBA,
          dropMid: [176, 228, 250, 210] as RGBA,
          dropLow: [118, 182, 222, 165] as RGBA,
          splashHi: [255, 255, 255, 230] as RGBA,
          splashMid: [186, 232, 255, 185] as RGBA,
        };

  // 1. Falling rain / sleet curtain beneath nimbus clouds
  const windSlant = biome === 'savanna' ? -0.45 : biome === 'snow' ? -0.35 : -0.25;
  const dropCount = biome === 'desert' ? 9 : 13;
  const maxGroundY = Math.round(10 + rainReach * 19);

  for (let i = 0; i < dropCount; i++) {
    const colSeed = (i * 11 + 3) % 30;
    const speed = i % 3 === 0 ? 2 : 1;
    const progress = (p * speed + i * 0.19) % 1;
    const headY = Math.round(8 + progress * 22);
    const headX = Math.round(((colSeed + headY * windSlant) % 32 + 32) % 32);

    if (headY <= maxGroundY) {
      const len = biome === 'desert' ? 2 : 3;
      for (let k = 0; k < len; k++) {
        const dy = headY - k;
        const dx = Math.round(((headX - k * windSlant) % 32 + 32) % 32);
        if (dy < 8 || dy > 29) continue;
        // Desert rain evaporates partway down into warm air
        if (biome === 'desert' && dy > 24) continue;
        const col = k === 0 ? pal.dropHi : k === 1 ? pal.dropMid : pal.dropLow;
        out.blend(dx, dy, col);
      }
    }

    // Snow biome mixes bright sleet pellets alongside freezing rain needles
    if (biome === 'snow' && i % 2 === 0) {
      const sx = Math.round(((i * 7 + p * 16) % 32 + 32) % 32);
      const sy = Math.round(9 + ((p * 24 + i * 5) % 20));
      if (sy <= maxGroundY) {
        out.blend(sx, sy, pal.splashHi);
      }
    }
  }

  // 2. Ground impacts (only once rain reaches the bottom biome zone)
  if (rainReach >= 0.85) {
    const impactSpots = [5, 13, 21, 27];
    impactSpots.forEach((ix, idx) => {
      const phase = (frame + idx * 4) % 4;
      const iy = 26 + (idx % 2) * 2;
      if (biome === 'plains' || biome === 'savanna') {
        if (phase === 0) {
          out.blend(ix, iy, pal.splashHi);
          out.blend(ix - 1, iy - 1, pal.splashMid);
          out.blend(ix + 1, iy - 1, pal.splashMid);
        } else if (phase === 1) {
          out.blend(ix - 1, iy, pal.splashHi);
          out.blend(ix + 1, iy, pal.splashHi);
          out.blend(ix, iy + 1, pal.splashMid);
        } else if (phase === 2) {
          out.blend(ix - 2, iy, pal.splashMid);
          out.blend(ix + 2, iy, pal.splashMid);
        }
      } else if (biome === 'desert') {
        // Rising heat-steam wisps as rain hits scorching desert sand
        const steamY = iy - phase;
        const drift = phase % 2 === 0 ? 0 : 1;
        out.blend(ix + drift, steamY, pal.splashHi);
        if (phase >= 1) {
          out.blend(ix, steamY + 1, pal.splashMid);
        }
      } else {
        // Sparkling ice crystal glints on frozen ground
        if (phase < 2) {
          out.blend(ix, iy, pal.splashHi);
          out.blend(ix - 1, iy, pal.splashMid);
          out.blend(ix + 1, iy, pal.splashMid);
          if (phase === 0) out.blend(ix, iy - 1, pal.splashHi);
        }
      }
    });
  }

  // 3. Heavy nimbus cloud canopy hovering on top of the biome (y = 1..10)
  const cloudDrift = p * 32;
  const paintNimbus = (cx: number, cy: number, rx: number, ry: number) => {
    const x0 = Math.floor(cx - rx - 1);
    const x1 = Math.ceil(cx + rx + 1);
    const y0 = Math.floor(cy - ry - 1);
    const y1 = Math.ceil(cy + ry + 1);
    for (let y = y0; y <= y1; y++) {
      if (y < 1 || y > 10) continue;
      for (let x = x0; x <= x1; x++) {
        const dx = (x - cx) / rx;
        const dy = (y - cy) / ry;
        if (dx * dx + dy * dy <= 1.0) {
          const wx = ((Math.round(x) % 32) + 32) % 32;
          let col = pal.mid;
          if (dy < -0.35) col = pal.hi;
          else if (dy < 0.0) col = pal.lit;
          else if (dy > 0.35) col = pal.dark;
          clouds.set(wx, y, col);
        }
      }
    }
  };

  const bob = Math.sin(t) * 0.4;
  paintNimbus(6 + cloudDrift, 5 + bob, 6.2 * cloudGather, 3.2 * cloudGather);
  paintNimbus(15 + cloudDrift, 4 - bob, 7.0 * cloudGather, 3.5 * cloudGather);
  paintNimbus(24 + cloudDrift, 5 + bob, 6.4 * cloudGather, 3.3 * cloudGather);
  paintNimbus(31 + cloudDrift, 6, 5.5 * cloudGather, 2.8 * cloudGather);
  clouds.outline(pal.outline);

  // Savanna monsoon internal lightning flash inside the gathering nimbus canopy
  if (biome === 'savanna' && (frame === 6 || frame === 12)) {
    const fx = ((Math.round(15 + cloudDrift) % 32) + 32) % 32;
    clouds.set(fx, 5, hex('#fff6bd'));
    clouds.set((fx + 1) % 32, 6, hex('#ffd55e'));
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(clouds.toCanvas(), 0, 0);
  return res;
}

function drawDroughtOverlay(variant: 'heat' | 'cracks', frame: number): HTMLCanvasElement {
  const g = new PixelGrid(32, 32);
  const p = frame / 16;
  const t = p * Math.PI * 2;

  if (variant === 'heat') {
    // Blazing solar glare in top-right corner pulsing with heat waves
    const pulse = 0.5 + 0.5 * Math.sin(t);
    const sunR = 5.0 + pulse * 0.9;
    for (let y = 0; y < 14; y++) {
      for (let x = 18; x < 32; x++) {
        const d = Math.hypot(30 - x, 1 - y);
        if (d <= sunR * 0.55) {
          g.blend(x, y, [255, 248, 196, 235]);
        } else if (d <= sunR) {
          g.blend(x, y, [255, 214, 92, 185]);
        } else if (d <= sunR + 3.2) {
          const a = Math.round((1 - (d - sunR) / 3.2) * (95 + pulse * 45));
          g.blend(x, y, [242, 152, 51, a]);
        }
      }
    }

    // Radiating diagonal heat sunbeams
    for (let b = 0; b < 3; b++) {
      const len = 10 + Math.round(pulse * 2);
      for (let k = 2; k < len; k++) {
        const bx = 29 - k - b * 3;
        const by = 2 + Math.round(k * (0.65 + b * 0.25));
        if (bx >= 0 && by < 32) {
          g.blend(bx, by, [255, 232, 148, Math.round((1 - k / len) * (85 + pulse * 35))]);
        }
      }
    }

    // Rising shimmering mirage heat waves undulating upward
    const waves = [
      { x0: 6, len: 8, phase: 0.0 },
      { x0: 15, len: 9, phase: 1.9 },
      { x0: 24, len: 7, phase: 3.6 },
      { x0: 11, len: 7, phase: 5.0 },
    ];
    waves.forEach((w, idx) => {
      const baseY = ((28 - p * 32 - idx * 7) % 32 + 32) % 32;
      for (let i = 0; i < w.len; i++) {
        const y = Math.round(((baseY - i) % 32 + 32) % 32);
        const x = Math.round(w.x0 + Math.sin(t + i * 0.9 + w.phase) * 1.4);
        const frac = i / w.len;
        const a = Math.round(Math.sin(frac * Math.PI) * 185);
        const col: RGBA = frac < 0.5 ? [255, 224, 130, a] : [235, 134, 45, Math.round(a * 0.85)];
        g.blend(x, y, col);
      }
    });

    // Parched floating heat embers / dust motes
    for (let i = 0; i < 6; i++) {
      const mx = Math.round(((i * 6 + 3 + Math.sin(t + i) * 1.6) % 32 + 32) % 32);
      const my = Math.round(((30 - p * 32 - i * 5) % 32 + 32) % 32);
      g.blend(mx, my, [255, 240, 170, 185]);
    }
    return g.toCanvas();
  }

  // 'cracks' variant: Parched cracked earth overlay + rising evaporation steam curlicues
  const pulse = 0.5 + 0.5 * Math.sin(t);
  const fissureDark: RGBA = [66, 38, 18, Math.round(185 + pulse * 45)];
  const fissureMid: RGBA = [110, 66, 33, Math.round(150 + pulse * 40)];
  const rimLit: RGBA = [235, 191, 118, Math.round(125 + pulse * 55)];

  // Branching drought fissure network across the tile
  const segments: Array<[number, number, number, number]> = [
    [4, 24, 11, 20],
    [11, 20, 17, 23],
    [11, 20, 13, 14],
    [17, 23, 24, 19],
    [24, 19, 29, 22],
    [24, 19, 25, 12],
    [17, 23, 19, 29],
    [6, 13, 13, 14],
    [13, 14, 18, 9],
  ];

  segments.forEach(([x0, y0, x1, y1]) => {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let s = 0; s <= steps; s++) {
      const fx = Math.round(x0 + ((x1 - x0) * s) / steps);
      const fy = Math.round(y0 + ((y1 - y0) * s) / steps);
      g.blend(fx, fy - 1, rimLit);
      g.blend(fx, fy, fissureDark);
      if (pulse > 0.55 && s % 2 === 0) {
        g.blend(fx, fy + 1, fissureMid);
      }
    }
  });

  // Rising thin moisture-evaporation wisps curling up from dry cracks
  const wisps = [
    { x: 11, y0: 19, phase: 0.0 },
    { x: 24, y0: 18, phase: 2.2 },
    { x: 16, y0: 22, phase: 4.3 },
  ];
  wisps.forEach((wp) => {
    for (let k = 0; k < 7; k++) {
      const lift = (p * 16 + k) % 10;
      const wy = Math.round(wp.y0 - lift);
      const wx = Math.round(wp.x + Math.sin(t + lift * 0.7 + wp.phase) * 1.1);
      if (wy >= 1 && wy < 31) {
        const a = Math.round((1 - lift / 10) * 175);
        g.blend(wx, wy, [255, 238, 178, a]);
      }
    }
  });

  return g.toCanvas();
}

function drawSongbirdPerchedPose(
  fg: PixelGrid,
  p: typeof WPAL.bluebird,
  opts: {
    bx?: number;
    by?: number;
    hx?: number;
    hy?: number;
    tailY?: number;
    wing?: 'folded' | 'loosen' | 'ruffle' | 'tuck';
    feetMode?: 'planted' | 'push' | 'tucked';
    squashY?: number;
    blink?: boolean;
    peckBeak?: boolean;
    beakDx?: number;
    beakDy?: number;
  } = {}
): void {
  const bx = opts.bx ?? 8;
  const by = opts.by ?? 9;
  const hx = opts.hx ?? bx + 2;
  const hy = opts.hy ?? by - 2;
  const tailY = opts.tailY ?? by;
  const wing = opts.wing ?? 'folded';
  const feetMode = opts.feetMode ?? 'planted';
  const squashY = opts.squashY ?? 0;

  // Feet anchored at y = 12 across all perched poses
  if (feetMode === 'planted') {
    fg.set(bx - 1, 12, p.beak);
    fg.set(bx + 1, 12, p.beak);
  } else if (feetMode === 'push') {
    fg.line(bx - 1, by + 2, bx - 2, 12, p.beak);
    fg.set(bx + 1, Math.min(12, by + 3), p.beak);
  }

  // Compact tail
  fg.set(bx - 4, tailY, p.dark);
  fg.set(bx - 3, tailY + 1, p.dark);

  // Body & pale cream belly
  fg.ellipse(bx, by, 2.5, 1.85 + squashY * 0.25, p.mid);
  fg.set(bx - 1, by - 1, p.lit);
  fg.set(bx, by - 1, p.lit);
  fg.set(bx - 1, by + 1, p.belly);
  fg.set(bx, by + 1, p.belly);
  fg.set(bx + 1, by + 1, p.belly);

  // Folded / loosened wing
  if (wing === 'folded') {
    fg.set(bx - 1, by, p.dark);
    fg.set(bx - 2, by + 1, p.dark);
  } else if (wing === 'ruffle') {
    fg.set(bx - 1, by - 1, p.dark);
    fg.set(bx - 2, by, p.lit);
    fg.set(bx - 1, by + 1, p.dark);
  } else if (wing === 'loosen') {
    fg.set(bx - 1, by - 1, p.dark);
    fg.set(bx - 2, by, p.lit);
    fg.set(bx - 1, by, p.dark);
  } else {
    fg.set(bx - 1, by - 1, p.dark);
    fg.set(bx - 2, by, p.dark);
    fg.set(bx - 1, by, p.lit);
  }

  // Head + eye + crisp beak
  fg.ellipse(hx, hy, 1.7, 1.5, p.mid);
  fg.set(hx, hy - 1, p.lit);
  if (!opts.blink) fg.set(hx + 1, hy, p.eye);
  if (opts.peckBeak) {
    fg.set(hx + 1, 12, p.beak);
    fg.set(hx + 2, 12, p.beak);
  } else {
    fg.set(hx + 2 + (opts.beakDx ?? 0), hy + (opts.beakDy ?? 0), p.beak);
  }
}

function drawSongbirdAirPose(
  fg: PixelGrid,
  p: typeof WPAL.bluebird,
  bx: number,
  by: number,
  wingPose: 'up' | 'mid' | 'down' | 'recovery' | 'flare',
  legsMode: 'tucked' | 'reach' | 'planted' = 'tucked',
  tailDy = 0,
  headDy = 0
): void {
  if (legsMode === 'planted') {
    fg.set(bx - 1, 12, p.beak);
    fg.set(bx + 1, 12, p.beak);
  } else if (legsMode === 'reach') {
    fg.set(bx - 1, Math.min(12, by + 3), p.beak);
    fg.set(bx + 1, Math.min(12, by + 3), p.beak);
  }

  // Far wing
  if (wingPose === 'up') {
    fg.line(bx - 1, by - 1, bx - 3, by - 4, p.dark);
    fg.line(bx, by - 1, bx - 2, by - 4, p.mid);
  } else if (wingPose === 'flare') {
    fg.line(bx - 1, by - 1, bx - 4, by - 3, p.dark);
    fg.line(bx, by - 1, bx - 2, by - 4, p.mid);
  } else if (wingPose === 'mid') {
    fg.line(bx - 1, by - 1, bx - 4, by - 2, p.dark);
  } else if (wingPose === 'recovery') {
    fg.line(bx - 1, by - 1, bx - 3, by - 2, p.dark);
  }

  // Compact streamlined tail
  fg.set(bx - 4, by + 1 + tailDy, p.dark);
  fg.set(bx - 3, by + 1 + tailDy, p.dark);
  fg.set(bx - 3, by + tailDy, p.mid);

  // Body & cream belly
  fg.ellipse(bx, by, 2.5, 1.7, p.mid);
  fg.set(bx - 1, by - 1, p.lit);
  fg.set(bx, by - 1, p.lit);
  fg.set(bx - 1, by + 1, p.belly);
  fg.set(bx, by + 1, p.belly);
  fg.set(bx + 1, by + 1, p.belly);

  // Head & extended beak
  const hx = bx + 2;
  const hy = by - 1.5 + headDy;
  fg.ellipse(hx, hy, 1.7, 1.5, p.mid);
  fg.set(hx, hy - 1, p.lit);
  fg.set(hx + 1, hy - 0.5, p.eye);
  fg.set(hx + 2, hy + 0.5, p.beak);
  fg.set(hx + 3, hy + 0.5, p.beak);

  // Near wing (quick compact strokes)
  if (wingPose === 'up') {
    fg.line(bx - 1, by, bx + 1, by - 4, p.lit);
    fg.line(bx, by, bx + 2, by - 3, p.mid);
  } else if (wingPose === 'flare') {
    fg.line(bx - 1, by, bx - 2, by - 4, p.lit);
    fg.line(bx, by, bx + 1, by - 3, p.mid);
  } else if (wingPose === 'mid') {
    fg.line(bx - 1, by, bx + 3, by - 1, p.lit);
    fg.line(bx - 2, by, bx + 2, by, p.mid);
  } else if (wingPose === 'down') {
    fg.line(bx - 1, by, bx - 2, by + 3, p.lit);
    fg.line(bx, by, bx - 1, by + 3, p.dark);
  } else {
    fg.line(bx - 2, by, bx + 1, by + 1, p.lit);
    fg.set(bx - 1, by + 1, p.dark);
  }
}

function drawAnimalSongbirdIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.bluebird;

  // Neutral upright perch pose at frame 0 (matched by takeoff[0] and land[15]).
  // Light quick head tilt, brief blinks, subtle tail flick & wing ruffle; frame 15 blinks into frame 0.
  const blink = frame === 3 || frame === 15;
  const headTilt = frame >= 6 && frame <= 8;
  const tailFlick = frame === 10 || frame === 11;
  const wingRuffle = frame === 11 || frame === 12 ? 'ruffle' : 'folded';

  drawSongbirdPerchedPose(fg, p, {
    bx: 8,
    by: 9,
    hx: 10,
    hy: headTilt ? 6 : 7,
    tailY: tailFlick ? 8 : 9,
    wing: wingRuffle,
    feetMode: 'planted',
    blink,
    beakDy: headTilt ? -0.5 : 0,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSongbirdFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.bluebird;

  // Light, precise feeding loop with planted feet at y = 12:
  // 0: neutral -> 1: quick lean -> 2: peck 1 -> 3: snap up -> 4: peck 2 -> 5: head lift ->
  // 6..15: upright pause with quick look/blink/ruffle -> flows smoothly into 0.
  let by = 9;
  let hx = 10;
  let hy = 7;
  let tailY = 9;
  let peckBeak = false;
  let beakDy = 0;
  let wing: 'folded' | 'ruffle' = 'folded';
  const blink = frame === 9 || frame === 13 || frame === 15;

  if (frame === 0) {
    hx = 10; hy = 7;
  } else if (frame === 1) {
    hx = 11; hy = 8; tailY = 8; beakDy = 1;
  } else if (frame === 2) {
    by = 9.5; hx = 11; hy = 10; tailY = 7; peckBeak = true;
  } else if (frame === 3) {
    hx = 11; hy = 8.5; tailY = 8; beakDy = 1;
  } else if (frame === 4) {
    by = 9.5; hx = 12; hy = 10; tailY = 7; peckBeak = true;
  } else if (frame === 5) {
    hx = 11; hy = 7.5; tailY = 8;
  } else if (frame === 6) {
    hx = 10; hy = 6;
  } else if (frame === 7) {
    hx = 10; hy = 6; tailY = 8;
  } else if (frame === 8) {
    hx = 10; hy = 7;
  } else if (frame === 10) {
    wing = 'ruffle';
  } else if (frame === 11) {
    tailY = 8;
  } else if (frame === 12 || frame === 13) {
    hx = 11; hy = 7;
  } else if (frame === 14) {
    hx = 10; hy = 6;
  }

  drawSongbirdPerchedPose(fg, p, {
    bx: 8,
    by,
    hx,
    hy,
    tailY,
    wing,
    feetMode: 'planted',
    blink,
    peckBeak,
    beakDy,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSongbirdRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.bluebird;

  // Settled, visibly lower and calmer puffed pose anchored on ground line y = 12 (outline y = 13).
  // Subtle breathing only; frame 15 blinks smoothly into frame 0.
  const inhale = frame >= 3 && frame <= 10;
  const peak = frame >= 5 && frame <= 8;
  const blink = frame === 6 || frame === 7 || frame === 15;
  const fluff = frame === 12;

  // Lowered tail
  fg.set(4, 10, p.dark);
  fg.set(5, 11, p.dark);

  // Puffed settled body resting cleanly at y = 12
  fg.ellipse(8, 10.7, 2.8, 1.7, p.mid);
  fg.set(7, 9, p.lit);
  fg.set(8, 9, p.lit);
  if (inhale) {
    fg.set(6, 9, p.lit);
    if (peak) fg.set(7, 8, p.lit);
  }
  fg.set(7, 12, p.belly);
  fg.set(8, 12, p.belly);
  fg.set(9, 12, p.belly);

  // Folded wing resting quietly
  fg.set(6, fluff ? 10 : 11, p.dark);
  fg.set(7, peak ? 10 : 11, p.dark);

  // Tucked low head (hy = 9 vs idle hy = 7)
  const hx = 10;
  const hy = 9;
  fg.ellipse(hx, hy, 1.7, 1.4, p.mid);
  fg.set(hx, hy - 1, p.lit);
  if (!blink) fg.set(hx + 1, hy, p.eye);
  fg.set(hx + 2, hy, p.beak);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSongbirdFly(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.bluebird;

  // Quick, compact wingbeat in place.
  // Frame 0 starts at (bx=8, by=8, up); frame 15 ends at (bx=8, by=8, recovery).
  const t = (frame / 16) * Math.PI * 2;
  const bob = Math.round(Math.sin(t) * 1.0);
  const by = 8 + bob;
  const flap = frame % 4;
  const wingPose: 'up' | 'mid' | 'down' | 'recovery' =
    flap === 0 ? 'up' : flap === 1 ? 'mid' : flap === 2 ? 'down' : 'recovery';

  drawSongbirdAirPose(fg, p, 8, by, wingPose, 'tucked');

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSongbirdTakeoff(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.bluebird;

  // Play-once takeoff: starts on exact idle[0] (frame 0), quick crouch, crisp push-off,
  // rapid flutter climb, and levels out at (bx=8, by=8, recovery) on frame 15 into fly[0].
  if (frame === 0) {
    drawSongbirdPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, wing: 'folded', feetMode: 'planted' });
  } else if (frame === 1) {
    drawSongbirdPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 6, tailY: 8, wing: 'loosen', feetMode: 'planted' });
  } else if (frame === 2) {
    drawSongbirdPerchedPose(fg, p, { bx: 8, by: 10, hx: 11, hy: 8, tailY: 10, wing: 'loosen', feetMode: 'planted', squashY: 1 });
  } else if (frame === 3) {
    // Quick light spring push-off
    fg.line(7, 10, 6, 12, p.beak);
    fg.set(9, 12, p.beak);
    drawSongbirdAirPose(fg, p, 8, 8, 'up', 'tucked', 0, -0.5);
  } else if (frame === 4) {
    fg.set(6, 10, p.beak);
    drawSongbirdAirPose(fg, p, 8, 7, 'down', 'tucked', 0, -0.5);
  } else if (frame === 5) {
    drawSongbirdAirPose(fg, p, 8, 6, 'mid', 'tucked', 0, -0.5);
  } else if (frame === 6) {
    drawSongbirdAirPose(fg, p, 8, 5, 'up', 'tucked', 0, -0.5);
  } else if (frame === 7) {
    drawSongbirdAirPose(fg, p, 8, 5, 'down', 'tucked', 0, 0);
  } else if (frame === 8) {
    drawSongbirdAirPose(fg, p, 8, 6, 'recovery', 'tucked', 0, 0);
  } else if (frame === 9) {
    drawSongbirdAirPose(fg, p, 8, 6, 'up', 'tucked', 0, 0);
  } else if (frame === 10) {
    drawSongbirdAirPose(fg, p, 8, 7, 'mid', 'tucked', 0, 0);
  } else if (frame === 11) {
    drawSongbirdAirPose(fg, p, 8, 7, 'down', 'tucked', 0, 0);
  } else if (frame === 12) {
    drawSongbirdAirPose(fg, p, 8, 8, 'up', 'tucked', 0, 0);
  } else if (frame === 13) {
    drawSongbirdAirPose(fg, p, 8, 8, 'mid', 'tucked', 0, 0);
  } else if (frame === 14) {
    drawSongbirdAirPose(fg, p, 8, 8, 'down', 'tucked', 0, 0);
  } else {
    // Frame 15: exact level flight pose matching fly[15] right before fly[0] upstroke
    drawSongbirdAirPose(fg, p, 8, 8, 'recovery', 'tucked', 0, 0);
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSongbirdLand(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.bluebird;

  // Play-once landing: starts on exact fly[15] (bx=8, by=8, recovery), flares wings,
  // extends feet, touches down cleanly at y=12, folds wings, and ends on exact idle[0].
  if (frame === 0) {
    drawSongbirdAirPose(fg, p, 8, 8, 'recovery', 'tucked', 0, 0);
  } else if (frame === 1) {
    drawSongbirdAirPose(fg, p, 8, 8, 'flare', 'tucked', 0, 0);
  } else if (frame === 2) {
    drawSongbirdAirPose(fg, p, 8, 9, 'flare', 'reach', 1, 0);
  } else if (frame === 3) {
    drawSongbirdAirPose(fg, p, 8, 9, 'mid', 'reach', 1, 0);
  } else if (frame === 4) {
    drawSongbirdAirPose(fg, p, 8, 9, 'down', 'reach', 0, 0);
  } else if (frame === 5) {
    // Light touchdown squash with planted feet at y = 12
    drawSongbirdAirPose(fg, p, 8, 10, 'flare', 'planted', -1, 0.5);
  } else if (frame === 6) {
    // Quick rebound
    drawSongbirdAirPose(fg, p, 8, 9, 'down', 'planted', -1, 0);
  } else if (frame === 7) {
    drawSongbirdPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, tailY: 8, wing: 'loosen', feetMode: 'planted' });
  } else if (frame === 8) {
    drawSongbirdPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, tailY: 9, wing: 'ruffle', feetMode: 'planted' });
  } else if (frame === 9) {
    drawSongbirdPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, tailY: 9, wing: 'tuck', feetMode: 'planted' });
  } else if (frame === 10) {
    drawSongbirdPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, tailY: 9, wing: 'folded', feetMode: 'planted', beakDy: -0.5 });
  } else if (frame === 11) {
    drawSongbirdPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 6, tailY: 9, wing: 'folded', feetMode: 'planted' });
  } else if (frame === 12) {
    drawSongbirdPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, tailY: 9, wing: 'folded', feetMode: 'planted', blink: true });
  } else if (frame === 13) {
    drawSongbirdPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, tailY: 8, wing: 'folded', feetMode: 'planted' });
  } else if (frame === 14) {
    drawSongbirdPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, tailY: 9, wing: 'folded', feetMode: 'planted', blink: true });
  } else {
    // Frame 15: exact neutral idle[0] pose
    drawSongbirdPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, tailY: 9, wing: 'folded', feetMode: 'planted' });
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawRobinPerchedPose(
  fg: PixelGrid,
  p: typeof WPAL.robin,
  opts: {
    bx?: number;
    by?: number;
    hx?: number;
    hy?: number;
    tailY?: number;
    wing?: 'folded' | 'loosen' | 'ruffle' | 'tuck';
    feetMode?: 'planted' | 'push' | 'tucked';
    squashY?: number;
    blink?: boolean;
    peckBeak?: boolean;
    beakDx?: number;
    beakDy?: number;
  } = {}
): void {
  const bx = opts.bx ?? 8;
  const by = opts.by ?? 9;
  const hx = opts.hx ?? bx + 2;
  const hy = opts.hy ?? by - 2;
  const tailY = opts.tailY ?? by;
  const wing = opts.wing ?? 'folded';
  const feetMode = opts.feetMode ?? 'planted';
  const squashY = opts.squashY ?? 0;

  // Feet anchored at y = 12 across all perched poses
  if (feetMode === 'planted') {
    fg.set(bx - 1, 12, p.feet);
    fg.set(bx + 1, 12, p.feet);
  } else if (feetMode === 'push') {
    fg.line(bx - 1, by + 2, bx - 2, 12, p.feet);
    fg.set(bx + 1, Math.min(12, by + 3), p.feet);
  }

  // Tail
  fg.set(bx - 4, tailY, p.dark);
  fg.set(bx - 3, tailY + 1, p.dark);

  // Body & signature red breast
  fg.ellipse(bx, by, 2.5, 1.85 + squashY * 0.25, p.mid);
  fg.set(bx - 1, by - 1, p.lit);
  fg.set(bx, by - 1, p.lit);
  fg.set(bx + 1, by, p.breast);
  fg.set(bx + 1, by + 1, p.breast);
  fg.set(bx + 2, by, p.breast);

  // Wing detail
  if (wing === 'folded') {
    fg.set(bx - 1, by, p.dark);
    fg.set(bx - 2, by + 1, p.dark);
  } else if (wing === 'ruffle') {
    fg.set(bx - 1, by - 1, p.dark);
    fg.set(bx - 2, by, p.lit);
    fg.set(bx - 1, by + 1, p.dark);
  } else if (wing === 'loosen') {
    fg.set(bx - 1, by - 1, p.dark);
    fg.set(bx - 2, by, p.lit);
    fg.set(bx - 1, by, p.dark);
  } else {
    fg.set(bx - 1, by - 1, p.dark);
    fg.set(bx - 2, by, p.dark);
    fg.set(bx - 1, by, p.lit);
  }

  // Head + eye + beak
  fg.ellipse(hx, hy, 1.7, 1.5, p.mid);
  fg.set(hx, hy - 1, p.lit);
  if (!opts.blink) fg.set(hx + 1, hy, p.eye);
  if (opts.peckBeak) {
    fg.set(hx + 1, 12, p.beak);
    fg.set(hx + 2, 12, p.beak);
  } else {
    fg.set(hx + 2 + (opts.beakDx ?? 0), hy + (opts.beakDy ?? 0), p.beak);
  }
}

function drawRobinAirPose(
  fg: PixelGrid,
  p: typeof WPAL.robin,
  bx: number,
  by: number,
  wingPose: 'up' | 'mid' | 'down' | 'recovery' | 'flare',
  legsMode: 'tucked' | 'reach' | 'planted' = 'tucked',
  tailDy = 0,
  headDy = 0
): void {
  if (legsMode === 'planted') {
    fg.set(bx - 1, 12, p.feet);
    fg.set(bx + 1, 12, p.feet);
  } else if (legsMode === 'reach') {
    fg.set(bx - 1, Math.min(12, by + 3), p.feet);
    fg.set(bx + 1, Math.min(12, by + 3), p.feet);
  }

  // Far wing
  if (wingPose === 'up') {
    fg.line(bx - 1, by - 1, bx - 3, by - 4, p.dark);
    fg.line(bx, by - 1, bx - 2, by - 4, p.mid);
  } else if (wingPose === 'flare') {
    fg.line(bx - 1, by - 1, bx - 4, by - 3, p.dark);
    fg.line(bx, by - 1, bx - 2, by - 4, p.mid);
  } else if (wingPose === 'mid') {
    fg.line(bx - 1, by - 1, bx - 4, by - 2, p.dark);
  } else if (wingPose === 'recovery') {
    fg.line(bx - 1, by - 1, bx - 3, by - 2, p.dark);
  }

  // Streamlined flight tail
  fg.set(bx - 4, by + 1 + tailDy, p.dark);
  fg.set(bx - 3, by + 1 + tailDy, p.dark);
  fg.set(bx - 3, by + tailDy, p.mid);

  // Body & breast
  fg.ellipse(bx, by, 2.5, 1.7, p.mid);
  fg.set(bx - 1, by - 1, p.lit);
  fg.set(bx, by - 1, p.lit);
  fg.set(bx, by + 1, p.breast);
  fg.set(bx + 1, by + 1, p.breast);
  fg.set(bx + 2, by, p.breast);

  // Head & extended flight beak
  const hx = bx + 2;
  const hy = by - 1.5 + headDy;
  fg.ellipse(hx, hy, 1.7, 1.5, p.mid);
  fg.set(hx, hy - 1, p.lit);
  fg.set(hx + 1, hy - 0.5, p.eye);
  fg.set(hx + 2, hy + 0.5, p.beak);
  fg.set(hx + 3, hy + 0.5, p.beak);

  // Near wing
  if (wingPose === 'up') {
    fg.line(bx - 1, by, bx + 1, by - 4, p.lit);
    fg.line(bx, by, bx + 2, by - 3, p.mid);
  } else if (wingPose === 'flare') {
    fg.line(bx - 1, by, bx - 2, by - 4, p.lit);
    fg.line(bx, by, bx + 1, by - 3, p.mid);
  } else if (wingPose === 'mid') {
    fg.line(bx - 1, by, bx + 3, by - 1, p.lit);
    fg.line(bx - 2, by, bx + 2, by, p.mid);
  } else if (wingPose === 'down') {
    fg.line(bx - 1, by, bx - 2, by + 3, p.lit);
    fg.line(bx, by, bx - 1, by + 3, p.dark);
  } else {
    fg.line(bx - 2, by, bx + 1, by + 1, p.lit);
    fg.set(bx - 1, by + 1, p.dark);
  }
}

function drawAnimalRobinIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.robin;

  // Frame 0 is the exact neutral pose that takeoff starts from and landing ends on.
  // Upright, alert, planted feet at y = 12, calm blink / head perk / tail flick, and frame 15 blink.
  const blink = frame === 3 || frame === 15;
  const headPerk = frame >= 6 && frame <= 8;
  const tailFlick = frame === 2 || frame === 13;
  const wingRuffle = frame === 10 ? 'ruffle' : 'folded';

  drawRobinPerchedPose(fg, p, {
    bx: 8,
    by: 9,
    hx: headPerk ? 10 : 10,
    hy: headPerk ? 6 : 7,
    tailY: tailFlick ? 8 : 9,
    wing: wingRuffle,
    feetMode: 'planted',
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalRobinFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.robin;

  // Feet stay planted at y = 12 across all 16 frames:
  // 0: neutral -> 1: lean forward -> 2: peck 1 -> 3: lift -> 4: peck 2 -> 5: lift ->
  // 6..7: raise head -> 8..15: pause upright (swallow, blink, alert) -> loops smoothly to 0.
  let by = 9;
  let hx = 10;
  let hy = 7;
  let tailY = 9;
  let peckBeak = false;
  let beakDy = 0;
  let wing: 'folded' | 'ruffle' = 'folded';
  const blink = frame === 9 || frame === 13 || frame === 15;

  if (frame === 0) {
    hx = 10; hy = 7;
  } else if (frame === 1) {
    hx = 11; hy = 8; tailY = 8; beakDy = 1;
  } else if (frame === 2) {
    by = 9.5; hx = 11; hy = 10; tailY = 7; peckBeak = true;
  } else if (frame === 3) {
    hx = 11; hy = 8.5; tailY = 8; beakDy = 1;
  } else if (frame === 4) {
    by = 9.5; hx = 12; hy = 10; tailY = 7; peckBeak = true;
  } else if (frame === 5) {
    hx = 11; hy = 8.5; tailY = 8; beakDy = 1;
  } else if (frame === 6) {
    hx = 11; hy = 7.5; tailY = 9;
  } else if (frame === 7) {
    hx = 10; hy = 7;
  } else if (frame === 8) {
    hx = 10; hy = 6;
  } else if (frame === 10) {
    wing = 'ruffle';
  } else if (frame === 11) {
    tailY = 8;
  } else if (frame === 12 || frame === 13) {
    hx = 11; hy = 7;
  } else if (frame === 14) {
    wing = 'ruffle';
  }

  drawRobinPerchedPose(fg, p, {
    bx: 8,
    by,
    hx,
    hy,
    tailY,
    wing,
    feetMode: 'planted',
    blink,
    peckBeak,
    beakDy,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalRobinRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.robin;

  // Settled, visibly lower puffed pose anchored on ground line y = 12 (outline y = 13).
  // Subtle breathing only; no sitting-down or standing-up transitions.
  const inhale = frame >= 3 && frame <= 10;
  const peak = frame >= 5 && frame <= 8;
  const blink = frame === 6 || frame === 7 || frame === 15;
  const fluff = frame === 12;

  // Lowered tail
  fg.set(4, 10, p.dark);
  fg.set(5, 11, p.dark);

  // Puffed settled body resting on ground line y = 12 (outline y = 13)
  fg.ellipse(8, 10.7, 2.8, 1.7, p.mid);
  fg.set(7, 9, p.lit);
  fg.set(8, 9, p.lit);
  if (inhale) {
    fg.set(6, 9, p.lit);
    if (peak) fg.set(7, 8, p.lit);
  }
  fg.set(9, 10, p.breast);
  fg.set(9, 11, p.breast);
  fg.set(10, 10, p.breast);
  // Tucked underside plumage at y = 12
  fg.line(7, 12, 9, 12, p.dark);

  // Relaxed low wing
  fg.set(6, fluff ? 10 : 11, p.dark);
  fg.set(7, peak ? 10 : 11, p.dark);

  // Lower tucked head (hy = 9 vs idle hy = 7)
  const hx = 10;
  const hy = 9;
  fg.ellipse(hx, hy, 1.7, 1.4, p.mid);
  fg.set(hx, hy - 1, p.lit);
  if (!blink) fg.set(hx + 1, hy, p.eye);
  fg.set(hx + 2, hy, p.beak);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalRobinFly(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.robin;

  // Steady airborne wingbeat in place.
  // Frame 0 starts at (bx=8, by=8, up); frame 15 ends at (bx=8, by=8, recovery).
  const t = (frame / 16) * Math.PI * 2;
  const bob = Math.round(Math.sin(t) * 1.0);
  const by = 8 + bob;
  const flap = frame % 4;
  const wingPose: 'up' | 'mid' | 'down' | 'recovery' =
    flap === 0 ? 'up' : flap === 1 ? 'mid' : flap === 2 ? 'down' : 'recovery';

  drawRobinAirPose(fg, p, 8, by, wingPose, 'tucked');

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalRobinTakeoff(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.robin;

  // Play-once takeoff: starts on exact idle[0] (frame 0), crouches, pushes off, climbs,
  // and levels out at (bx=8, by=8, recovery) on frame 15 so fly[0] (upstroke) follows seamlessly.
  if (frame === 0) {
    drawRobinPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, wing: 'folded', feetMode: 'planted' });
  } else if (frame === 1) {
    drawRobinPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 6, tailY: 8, wing: 'loosen', feetMode: 'planted' });
  } else if (frame === 2) {
    drawRobinPerchedPose(fg, p, { bx: 8, by: 10, hx: 11, hy: 8, tailY: 10, wing: 'loosen', feetMode: 'planted', squashY: 1 });
  } else if (frame === 3) {
    drawRobinPerchedPose(fg, p, { bx: 8, by: 10, hx: 11, hy: 8, tailY: 10, wing: 'ruffle', feetMode: 'planted', squashY: 1 });
  } else if (frame === 4) {
    // Push off perch & sweep wings up
    fg.line(7, 10, 6, 12, p.feet);
    fg.set(9, 12, p.feet);
    drawRobinAirPose(fg, p, 8, 8, 'up', 'tucked', 0, -0.5);
  } else if (frame === 5) {
    fg.set(6, 10, p.feet);
    drawRobinAirPose(fg, p, 8, 7, 'down', 'tucked', 0, -0.5);
  } else if (frame === 6) {
    drawRobinAirPose(fg, p, 8, 6, 'mid', 'tucked', 0, -0.5);
  } else if (frame === 7) {
    drawRobinAirPose(fg, p, 8, 5, 'up', 'tucked', 0, -0.5);
  } else if (frame === 8) {
    drawRobinAirPose(fg, p, 8, 5, 'down', 'tucked', 0, 0);
  } else if (frame === 9) {
    drawRobinAirPose(fg, p, 8, 6, 'mid', 'tucked', 0, 0);
  } else if (frame === 10) {
    drawRobinAirPose(fg, p, 8, 7, 'recovery', 'tucked', 0, 0);
  } else if (frame === 11) {
    drawRobinAirPose(fg, p, 8, 7, 'up', 'tucked', 0, 0);
  } else if (frame === 12) {
    drawRobinAirPose(fg, p, 8, 8, 'mid', 'tucked', 0, 0);
  } else if (frame === 13) {
    drawRobinAirPose(fg, p, 8, 8, 'down', 'tucked', 0, 0);
  } else if (frame === 14) {
    drawRobinAirPose(fg, p, 8, 8, 'up', 'tucked', 0, 0);
  } else {
    // Frame 15: exact level flight pose matching end-of-recovery right before fly[0] upstroke
    drawRobinAirPose(fg, p, 8, 8, 'recovery', 'tucked', 0, 0);
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalRobinLand(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.robin;

  // Play-once landing: starts in exact end-of-flight pose (bx=8, by=8, recovery),
  // flares wings, extends feet, touches down at y=12, folds wings, and ends on exact idle[0].
  if (frame === 0) {
    // Matches fly[15] exactly
    drawRobinAirPose(fg, p, 8, 8, 'recovery', 'tucked', 0, 0);
  } else if (frame === 1) {
    drawRobinAirPose(fg, p, 8, 8, 'flare', 'tucked', 0, 0);
  } else if (frame === 2) {
    drawRobinAirPose(fg, p, 8, 9, 'flare', 'reach', 1, 0);
  } else if (frame === 3) {
    drawRobinAirPose(fg, p, 8, 9, 'mid', 'reach', 1, 0);
  } else if (frame === 4) {
    drawRobinAirPose(fg, p, 8, 9, 'down', 'reach', 0, 0);
  } else if (frame === 5) {
    // Touchdown squash with feet planted at y = 12 and flaring balance wings
    drawRobinAirPose(fg, p, 8, 10, 'flare', 'planted', -1, 0.5);
  } else if (frame === 6) {
    // Rebound from touchdown
    drawRobinAirPose(fg, p, 8, 9, 'down', 'planted', -1, 0);
  } else if (frame === 7) {
    drawRobinPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, tailY: 8, wing: 'loosen', feetMode: 'planted' });
  } else if (frame === 8) {
    drawRobinPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, tailY: 9, wing: 'ruffle', feetMode: 'planted' });
  } else if (frame === 9) {
    drawRobinPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, tailY: 9, wing: 'tuck', feetMode: 'planted' });
  } else if (frame === 10) {
    drawRobinPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, tailY: 9, wing: 'folded', feetMode: 'planted', beakDy: -0.5 });
  } else if (frame === 11) {
    drawRobinPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 6, tailY: 9, wing: 'folded', feetMode: 'planted' });
  } else if (frame === 12) {
    drawRobinPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, tailY: 9, wing: 'folded', feetMode: 'planted', blink: true });
  } else if (frame === 13) {
    drawRobinPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, tailY: 8, wing: 'folded', feetMode: 'planted' });
  } else if (frame === 14) {
    drawRobinPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, tailY: 9, wing: 'folded', feetMode: 'planted', blink: true });
  } else {
    // Frame 15: exact neutral idle[0] pose
    drawRobinPerchedPose(fg, p, { bx: 8, by: 9, hx: 10, hy: 7, tailY: 9, wing: 'folded', feetMode: 'planted' });
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}



function drawBunnyEars(
  fg: PixelGrid,
  pal: typeof WPAL.bunnyWhite,
  hx: number,
  hy: number,
  backDx: number,
  backDy: number,
  frontDx: number,
  frontDy: number,
  showPink = true
) {
  const bx = Math.round(hx - 1 + backDx);
  const by = Math.max(1, Math.round(hy + backDy));
  fg.line(Math.round(hx - 1), Math.round(hy - 1), bx, by, pal.mid);
  if (showPink) {
    fg.set(
      Math.round((hx - 1 + bx) / 2),
      Math.max(1, Math.round((hy - 1 + by) / 2)),
      pal.pink
    );
  }

  const fx = Math.round(hx + frontDx);
  const fy = Math.max(1, Math.round(hy + frontDy));
  fg.line(Math.round(hx), Math.round(hy - 1), fx, fy, pal.lit);
  if (showPink) {
    fg.set(
      Math.round((hx + fx) / 2),
      Math.max(1, Math.round((hy - 1 + fy) / 2)),
      pal.pink
    );
  }
}

function drawAnimalBunnyRoam(frame: number): HTMLCanvasElement {
  const pal = WPAL.bunnyWhite;
  const fg = new PixelGrid(16, 16);

  // Two relaxed short hops across 16 frames (8 frames per hop) with subtle secondary ear/nose variation
  const sub = frame % 8;
  const secondHop = frame >= 8;

  let jumpY = 0;
  let rx = 2.9;
  let ry = 2.3;
  let headDx = 0;
  let headDy = 0;
  let backEarDx = 0;
  let backEarDy = -5;
  let frontEarDx = 0;
  let frontEarDy = -5;
  let airborne = false;
  let pushing = false;

  if (sub === 0) {
    // Relaxed neutral settle
    if (secondHop) headDy = 0.2;
  } else if (sub === 1) {
    // Small crouch to load hind legs
    jumpY = 0.6;
    rx = 3.2;
    ry = 1.9;
    headDy = 0.6;
    backEarDx = -0.5;
    backEarDy = -4.2;
    frontEarDy = -4.2;
  } else if (sub === 2) {
    // Gentle hind-leg push-off
    jumpY = -0.9;
    rx = 3.1;
    ry = 2.1;
    headDx = 0.5;
    headDy = -0.2;
    backEarDx = -1;
    backEarDy = -4.2;
    frontEarDx = -1;
    frontEarDy = -4.2;
    pushing = true;
  } else if (sub === 3) {
    // Soft low hop apex
    jumpY = -2.0;
    rx = 3.1;
    ry = 2.0;
    headDx = 0.6;
    headDy = 0.2;
    backEarDx = -1;
    backEarDy = -4;
    frontEarDx = -1;
    frontEarDy = -4;
    airborne = true;
  } else if (sub === 4) {
    // Gentle descent
    jumpY = -1.1;
    rx = 3.0;
    ry = 2.1;
    headDx = 0.4;
    headDy = 0.2;
    backEarDx = -0.5;
    backEarDy = -4.3;
    frontEarDx = -0.5;
    frontEarDy = -4.3;
    airborne = true;
  } else if (sub === 5) {
    // Soft landing squash
    jumpY = 0.7;
    rx = 3.3;
    ry = 1.8;
    headDy = 0.5;
    backEarDx = 0.6;
    backEarDy = -4.2;
    frontEarDx = 0.5;
    frontEarDy = -4.2;
  } else if (sub === 6) {
    // Rebound recovery
    jumpY = 0;
    rx = 2.9;
    ry = 2.3;
    backEarDx = secondHop ? 0 : 0.4;
    backEarDy = -4.7;
    frontEarDy = -4.8;
  } else {
    // Calm pause before next hop
    backEarDx = secondHop ? 0 : 1;
    backEarDy = -5;
    frontEarDy = -5;
  }

  const by = 10 + jumpY;
  const tailX = airborne || pushing ? 3.2 : 4;
  fg.ellipse(tailX, by + 0.5, 1.2, 1.2, pal.lit);

  fg.ellipse(7.5, by, rx, ry, pal.mid);
  fg.ellipse(7.2, by - 0.5, rx * 0.75, ry * 0.65, pal.lit);
  fg.set(6, by + 1.4, pal.dark);

  if (airborne) {
    fg.set(4, by + 2, pal.dark);
    fg.set(5, by + 2, pal.mid);
    fg.set(10, by + 2, pal.lit);
  } else if (pushing) {
    fg.set(5, 12, pal.dark);
    fg.set(6, 11, pal.mid);
    fg.set(10, 10, pal.lit);
  } else {
    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(10, 12, pal.lit);
  }

  const hx = 10 + headDx;
  const hy = by - 2.6 + headDy;
  fg.ellipse(hx, hy, 2.1, 1.9, pal.lit);
  fg.set(hx - 1, hy + 1, pal.mid);

  drawBunnyEars(fg, pal, hx, hy, backEarDx, backEarDy, frontEarDx, frontEarDy);

  fg.set(hx + 1, hy - 0.5, pal.eye);
  const noseDy = secondHop && sub === 7 ? -0.5 : 0.5;
  fg.set(hx + 2, hy + noseDy, pal.pink);

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnyGraze(frame: number): HTMLCanvasElement {
  const pal = WPAL.bunnyWhite;
  const fg = new PixelGrid(16, 16);

  // Feet stay planted at y=12 across all 16 frames:
  // 0: upright -> 1..2: lower head -> 3..5: two nibbles at ground -> 6..8: lift slightly & chew
  // -> 9: quick third nibble -> 10..11: chew -> 12..15: lift upright, ear/nose check, settle
  let hx = 10;
  let hy = 7.4;
  let by = 10;
  let rx = 2.9;
  let ry = 2.3;
  let earAngle = 0; // positive leans ears forward with lowered head
  let chew = false;
  let blink = false;
  let noseSniff = 0;

  if (frame === 0) {
    hx = 10;
    hy = 7.4;
  } else if (frame === 1) {
    hx = 10.4;
    hy = 8.4;
    by = 10.2;
    earAngle = 0.6;
  } else if (frame === 2) {
    hx = 10.8;
    hy = 9.7;
    by = 10.4;
    rx = 3.0;
    ry = 2.1;
    earAngle = 1.2;
  } else if (frame === 3) {
    // Nibble 1
    hx = 11.1;
    hy = 10.6;
    by = 10.5;
    rx = 3.1;
    ry = 2.0;
    earAngle = 1.5;
  } else if (frame === 4) {
    // Small bite lift
    hx = 11.0;
    hy = 10.0;
    by = 10.4;
    rx = 3.0;
    ry = 2.1;
    earAngle = 1.2;
  } else if (frame === 5) {
    // Nibble 2
    hx = 11.2;
    hy = 10.7;
    by = 10.5;
    rx = 3.1;
    ry = 2.0;
    earAngle = 1.5;
  } else if (frame === 6) {
    // Raise slightly to chew
    hx = 10.7;
    hy = 9.3;
    by = 10.3;
    rx = 3.0;
    ry = 2.2;
    earAngle = 0.8;
    chew = true;
  } else if (frame === 7) {
    // Chew beat 1
    hx = 10.6;
    hy = 9.0;
    by = 10.2;
    earAngle = 0.6;
  } else if (frame === 8) {
    // Chew beat 2 + blink
    hx = 10.6;
    hy = 9.2;
    by = 10.2;
    earAngle = 0.6;
    chew = true;
    blink = true;
  } else if (frame === 9) {
    // Quick nibble 3
    hx = 11.1;
    hy = 10.5;
    by = 10.5;
    rx = 3.1;
    ry = 2.0;
    earAngle = 1.4;
  } else if (frame === 10) {
    // Lift & chew
    hx = 10.7;
    hy = 9.4;
    by = 10.3;
    earAngle = 0.8;
    chew = true;
  } else if (frame === 11) {
    // Chew & start lifting
    hx = 10.4;
    hy = 8.8;
    by = 10.2;
    earAngle = 0.4;
  } else if (frame === 12) {
    // Lift head upright
    hx = 10.1;
    hy = 8.0;
    by = 10.1;
    earAngle = 0.2;
    chew = true;
  } else if (frame === 13) {
    // Alert check
    hx = 10;
    hy = 7.4;
    noseSniff = -1;
  } else if (frame === 14) {
    // Ear flick
    hx = 10;
    hy = 7.4;
    earAngle = -0.5;
  } else {
    // Calm settle ready to dip again
    hx = 10;
    hy = 7.6;
    earAngle = 0.2;
  }

  fg.ellipse(4, by + 0.5, 1.2, 1.2, pal.lit);
  fg.ellipse(7.5, by, rx, ry, pal.mid);
  fg.ellipse(7.2, by - 0.6, rx * 0.75, ry * 0.65, pal.lit);
  fg.set(6, by + 1.5, pal.dark);

  // Planted feet across all 16 frames
  fg.set(6, 12, pal.dark);
  fg.set(7, 12, pal.mid);
  fg.set(10, 12, pal.lit);

  fg.ellipse(hx, hy, 1.9, 1.7, pal.lit);
  fg.set(hx - 1, hy + 1, chew ? pal.lit : pal.mid);

  const bDx = earAngle > 0 ? Math.round(earAngle * 0.4) : earAngle < 0 ? 1 : 0;
  const fDx = earAngle > 0 ? Math.round(earAngle * 0.6) : 0;
  const eDy = -5 + Math.round(earAngle * 0.9);
  drawBunnyEars(fg, pal, hx, hy, bDx, eDy, fDx, eDy);

  if (!blink) fg.set(hx + 1, hy - 0.5, pal.eye);
  const noseX = Math.min(13, Math.round(hx + 2));
  const noseY = Math.min(12, Math.round(hy + 0.5 + noseSniff + (chew ? 0.5 : 0)));
  fg.set(noseX, noseY, pal.pink);

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnyRest(frame: number): HTMLCanvasElement {
  const pal = WPAL.bunnyWhite;
  const fg = new PixelGrid(16, 16);

  // Settled loaf only: no lying-down or standing-up transitions.
  // Visibly lower silhouette than idle (head low, ears laid softly back, paws tucked).
  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.2;
  else if (frame >= 5 && frame <= 8) breath = 0.35;
  else if (frame >= 9 && frame <= 11) breath = 0.2;

  const blink = frame === 6 || frame === 7 || frame === 14;
  const earRelax = frame === 5 || frame === 6 || frame === 13 ? 0.9 : 0;

  const by = 10.8;
  // Tucked cotton tail
  fg.ellipse(4, 11, 1.1, 1.0, pal.lit);

  // Wide low loaf torso resting cleanly on ground line y=12
  fg.ellipse(7.5, by, 3.2, 1.7 + breath, pal.mid);
  fg.ellipse(7.3, by - 0.5 - breath * 0.4, 2.4, 1.1 + breath * 0.5, pal.lit);
  fg.set(6, 12, pal.dark);
  fg.set(7, 12, pal.mid);
  fg.set(9, 12, pal.mid);
  fg.set(10, 12, pal.lit);

  // Low nestled head
  const hx = 10.1;
  const hy = 9.0 + (breath > 0.25 ? -0.15 : 0);
  fg.ellipse(hx, hy, 2.0, 1.7, pal.lit);
  fg.set(hx - 1, hy + 1, pal.mid);

  // Ears relaxed and laid back low along shoulders (outline y <= 5, far lower than idle)
  drawBunnyEars(
    fg,
    pal,
    hx - 0.4,
    hy - 0.2,
    -2.6,
    -2.4 + earRelax,
    -2.2,
    -2.1 + earRelax,
    false
  );
  fg.set(Math.round(hx - 2), Math.round(hy - 1.5 + earRelax), pal.pink);

  if (!blink) {
    fg.set(Math.round(hx + 1), Math.round(hy - 0.4), pal.eye);
  }
  fg.set(Math.round(hx + 2), Math.round(hy + 0.5), pal.pink);

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnyFlee(frame: number): HTMLCanvasElement {
  const pal = WPAL.bunnyWhite;
  const fg = new PixelGrid(16, 16);

  // Two distinct explosive bounds per 16 frames (8 frames each), animated in place.
  // Poses: deep crouch -> hind push -> early stretch -> peak stretched airborne ->
  // descending tuck -> front-paw catch landing -> tight coil -> spring load.
  const sub = frame % 8;
  const second = frame >= 8;

  if (sub === 0) {
    // Deep coiled crouch leaning forward
    const by = 10.8;
    fg.ellipse(4, by + 0.4, 1.2, 1.1, pal.lit);
    fg.ellipse(7.5, by, 3.0, 1.8, pal.mid);
    fg.ellipse(7.3, by - 0.4, 2.2, 1.1, pal.lit);
    fg.set(5, 12, pal.dark);
    fg.set(6, 12, pal.mid);
    fg.set(10, 12, pal.lit);

    const hx = 10.4;
    const hy = 8.4;
    fg.ellipse(hx, hy, 2.0, 1.8, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawBunnyEars(fg, pal, hx, hy, -3, -2.5, -2.5, -2.2);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.5, pal.pink);
  } else if (sub === 1) {
    // Explosive hind-leg push
    const by = 9.2;
    fg.ellipse(3.6, by + 0.4, 1.2, 1.1, pal.lit);
    fg.ellipse(7.4, by, 3.2, 1.8, pal.mid);
    fg.ellipse(7.4, by - 0.4, 2.3, 1.1, pal.lit);
    // Hind leg kicking off ground, front paws lunging forward
    fg.set(4, 12, pal.dark);
    fg.set(5, 11, pal.mid);
    fg.set(11, 10, pal.lit);

    const hx = 10.9;
    const hy = 6.7;
    fg.ellipse(hx, hy, 2.0, 1.7, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawBunnyEars(fg, pal, hx, hy, -3.2, -2.2, -2.8, -2.0);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else if (sub === 2) {
    // Early airborne stretch
    const by = 7.6;
    fg.ellipse(3.0, by + 0.2, 1.1, 1.1, pal.lit);
    fg.ellipse(7.3, by, 3.4, 1.6, pal.mid);
    fg.ellipse(7.3, by - 0.4, 2.5, 1.0, pal.lit);
    // Trailing hind legs, reaching forepaws
    fg.set(3, 10, pal.dark);
    fg.set(4, 9, pal.mid);
    fg.set(11, 9, pal.lit);

    const hx = 11.1;
    const hy = 5.6;
    fg.ellipse(hx, hy, 2.0, 1.7, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawBunnyEars(fg, pal, hx, hy, -3.5, -2.0, -3.0, -1.8);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else if (sub === 3) {
    // Peak stretched horizontal airborne bound
    const by = 7.0;
    fg.ellipse(2.4, by + 0.2, 1.1, 1.0, pal.lit);
    fg.ellipse(7.2, by, 3.6, 1.5, pal.mid);
    fg.ellipse(7.3, by - 0.4, 2.7, 0.9, pal.lit);
    // Extended hind legs + stretched forelegs
    fg.set(2, 9, pal.dark);
    fg.set(3, 9, pal.mid);
    fg.set(11, 8, pal.lit);
    fg.set(12, 8, pal.lit);

    const hx = 11.2;
    const hy = 5.3;
    fg.ellipse(hx, hy, 1.9, 1.6, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawBunnyEars(fg, pal, hx, hy, -3.6, second ? -1.6 : -2.0, -3.1, -1.5);
    fg.set(hx + 1, hy - 0.3, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else if (sub === 4) {
    // Descending tuck for landing
    const by = 8.2;
    fg.ellipse(3.3, by + 0.4, 1.1, 1.1, pal.lit);
    fg.ellipse(7.2, by, 3.1, 1.8, pal.mid);
    fg.ellipse(7.2, by - 0.4, 2.2, 1.1, pal.lit);
    fg.set(5, 10, pal.dark);
    fg.set(6, 10, pal.mid);
    fg.set(10, 10, pal.lit);
    fg.set(11, 11, pal.lit);

    const hx = 10.7;
    const hy = 6.2;
    fg.ellipse(hx, hy, 2.0, 1.7, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawBunnyEars(fg, pal, hx, hy, -3.2, -2.4, -2.7, -2.1);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else if (sub === 5) {
    // Compact front-paw landing catch
    const by = 10.2;
    fg.ellipse(4.2, by + 0.4, 1.2, 1.1, pal.lit);
    fg.ellipse(7.5, by, 2.8, 2.1, pal.mid);
    fg.ellipse(7.4, by - 0.4, 2.0, 1.3, pal.lit);
    fg.set(5, 11, pal.dark);
    fg.set(6, 12, pal.mid);
    fg.set(10, 12, pal.lit);
    fg.set(11, 12, pal.lit);

    const hx = 10.3;
    const hy = 7.7;
    fg.ellipse(hx, hy, 2.0, 1.8, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawBunnyEars(fg, pal, hx, hy, -2.6, -2.9, -2.1, -2.6);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else if (sub === 6) {
    // Tight coiled gather under chest
    const by = 10.6;
    fg.ellipse(4.5, by + 0.4, 1.2, 1.1, pal.lit);
    fg.ellipse(7.6, by, 2.7, 2.1, pal.mid);
    fg.ellipse(7.4, by - 0.5, 1.9, 1.3, pal.lit);
    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(9, 12, pal.lit);

    const hx = 10.1;
    const hy = 8.0;
    fg.ellipse(hx, hy, 2.0, 1.8, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawBunnyEars(fg, pal, hx, hy, -2.7, -2.8, -2.2, -2.5);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else {
    // Spring load into next bound
    const by = 10.9;
    fg.ellipse(4.1, by + 0.4, 1.2, 1.1, pal.lit);
    fg.ellipse(7.5, by, 2.9, 1.8, pal.mid);
    fg.ellipse(7.3, by - 0.4, 2.1, 1.1, pal.lit);
    fg.set(5, 12, pal.dark);
    fg.set(6, 12, pal.mid);
    fg.set(10, 12, pal.lit);

    const hx = 10.3;
    const hy = 8.3;
    fg.ellipse(hx, hy, 2.0, 1.8, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawBunnyEars(fg, pal, hx, hy, -2.9, -2.6, -2.4, -2.3);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.5, pal.pink);
  }

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnyIdle(frame: number): HTMLCanvasElement {
  const pal = WPAL.bunnyWhite;
  const fg = new PixelGrid(16, 16);

  // Alert upright seated pose with nose twitches, ear flicks, and a smooth brief look-around
  // borrowing from the periscope pose mid-cycle before returning cleanly to neutral.
  // 0..3: seated alert/sniff/ear flick -> 4: rise -> 5..9: periscope look-around -> 10: lower -> 11..15: seated settle
  const isPeriscope = frame >= 5 && frame <= 9;
  const isTransition = frame === 4 || frame === 10;

  if (isPeriscope) {
    const stretch = frame === 5 || frame === 9 ? 0.5 : 0;
    const noseSniff = frame === 6 || frame === 8 ? -0.7 : 0;
    const earFlick = frame === 6 || frame === 7 ? 1 : 0;
    const blink = frame === 7;

    fg.ellipse(5, 11.5, 1.1, 1.1, pal.lit);
    fg.ellipse(7.5, 9.5 + stretch * 0.5, 2.2, 2.8, pal.mid);
    fg.ellipse(7.8, 9.0 + stretch * 0.5, 1.5, 2.0, pal.lit);
    fg.set(6, 11, pal.dark);

    // Planted hind feet + tucked front paws
    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(9, 12, pal.lit);
    fg.set(9.5, 9 + stretch, pal.lit);

    const hx = 9;
    const hy = 6 + stretch + (noseSniff < 0 ? -0.3 : 0);
    fg.ellipse(hx, hy, 2.0, 1.9, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);

    drawBunnyEars(fg, pal, hx, hy, earFlick, -4, 0, -4);

    if (!blink) fg.set(hx + 1, hy - 0.5, pal.eye);
    fg.set(hx + 2, hy + 0.5 + noseSniff, pal.pink);
  } else if (isTransition) {
    // Smooth mid-rise/lower pose bridging seated neutral and upright periscope
    const by = 9.5;
    fg.ellipse(4.5, 11, 1.1, 1.1, pal.lit);
    fg.ellipse(7.5, by, 2.6, 2.5, pal.mid);
    fg.ellipse(7.5, by - 0.5, 1.9, 1.8, pal.lit);
    fg.set(6, 11.4, pal.dark);

    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(10, 12, pal.lit);
    fg.set(9.5, 10, pal.lit);

    const hx = 9.5;
    const hy = 6.7;
    fg.ellipse(hx, hy, 2.1, 1.9, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);

    drawBunnyEars(fg, pal, hx, hy, 0, -4.5, 0, -4.5);
    fg.set(hx + 1, hy - 0.5, pal.eye);
    fg.set(hx + 2, hy + 0.5, pal.pink);
  } else {
    // Upright seated neutral pose with subtle breathing, nose twitch, ear flick, and blink
    const breath = frame === 11 || frame === 15 ? 0.15 : 0;
    const earFlick = frame === 2 || frame === 3 || frame === 14 ? 1 : 0;
    const noseSniff = frame === 1 || frame === 3 || frame === 13 ? -0.8 : 0;
    const blink = frame === 12;

    const by = 10;
    fg.ellipse(4, by + 0.5, 1.2, 1.2, pal.lit);
    fg.ellipse(7.5, by, 2.9, 2.3 + breath, pal.mid);
    fg.ellipse(7.2, by - 0.6, 2.2, 1.5, pal.lit);
    fg.set(6, by + 1.5, pal.dark);

    // Planted feet
    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(10, 12, pal.lit);

    const hx = 10;
    const hy = by - 2.6 + (noseSniff < 0 ? -0.3 : 0);
    fg.ellipse(hx, hy, 2.2, 2.0, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);

    drawBunnyEars(fg, pal, hx, hy, earFlick, -5, 0, -5);

    if (!blink) fg.set(hx + 1, hy - 0.5, pal.eye);
    fg.set(hx + 2, hy + 0.5 + noseSniff, pal.pink);
  }

  fg.outline(pal.outline);
  return fg.toCanvas();
}

// =============================================================================
// MEADOW BUNNY (Warm brown, cream belly, pale tail)
// =============================================================================

function drawAnimalBunnyMeadowRoam(frame: number): HTMLCanvasElement {
  const pal = WPAL.bunnyMeadow;
  const fg = new PixelGrid(16, 16);

  const sub = frame % 8;
  const secondHop = frame >= 8;

  let jumpY = 0;
  let rx = 2.9;
  let ry = 2.3;
  let headDx = 0;
  let headDy = 0;
  let backEarDx = 0;
  let backEarDy = -5;
  let frontEarDx = 0;
  let frontEarDy = -5;
  let airborne = false;
  let pushing = false;

  if (sub === 0) {
    if (secondHop) headDy = 0.2;
  } else if (sub === 1) {
    jumpY = 0.6;
    rx = 3.2;
    ry = 1.9;
    headDy = 0.6;
    backEarDx = -0.5;
    backEarDy = -4.2;
    frontEarDy = -4.2;
  } else if (sub === 2) {
    jumpY = -0.9;
    rx = 3.1;
    ry = 2.1;
    headDx = 0.5;
    headDy = -0.2;
    backEarDx = -1;
    backEarDy = -4.2;
    frontEarDx = -1;
    frontEarDy = -4.2;
    pushing = true;
  } else if (sub === 3) {
    jumpY = -2.0;
    rx = 3.1;
    ry = 2.0;
    headDx = 0.6;
    headDy = 0.2;
    backEarDx = -1;
    backEarDy = -4;
    frontEarDx = -1;
    frontEarDy = -4;
    airborne = true;
  } else if (sub === 4) {
    jumpY = -1.1;
    rx = 3.0;
    ry = 2.1;
    headDx = 0.4;
    headDy = 0.2;
    backEarDx = -0.5;
    backEarDy = -4.3;
    frontEarDx = -0.5;
    frontEarDy = -4.3;
    airborne = true;
  } else if (sub === 5) {
    jumpY = 0.7;
    rx = 3.3;
    ry = 1.8;
    headDy = 0.5;
    backEarDx = 0.6;
    backEarDy = -4.2;
    frontEarDx = 0.5;
    frontEarDy = -4.2;
  } else if (sub === 6) {
    jumpY = 0;
    rx = 2.9;
    ry = 2.3;
    backEarDx = secondHop ? 0 : 0.4;
    backEarDy = -4.7;
    frontEarDy = -4.8;
  } else {
    backEarDx = secondHop ? 0 : 1;
    backEarDy = -5;
    frontEarDy = -5;
  }

  const by = 10 + jumpY;
  const tailX = airborne || pushing ? 3.2 : 4;
  // Pale tail
  fg.ellipse(tailX, by + 0.5, 1.2, 1.2, pal.cream);

  // Warm brown torso + cream belly underside/chest
  fg.ellipse(7.5, by, rx, ry, pal.mid);
  fg.ellipse(7.2, by - 0.5, rx * 0.75, ry * 0.65, pal.lit);
  fg.line(Math.round(7), Math.round(by + ry - 0.7), Math.round(9.2), Math.round(by + ry - 0.7), pal.cream);
  fg.set(Math.round(9.4), Math.round(by + 0.2), pal.cream);
  fg.set(6, by + 1.4, pal.dark);

  if (airborne) {
    fg.set(4, by + 2, pal.dark);
    fg.set(5, by + 2, pal.mid);
    fg.set(10, by + 2, pal.cream);
  } else if (pushing) {
    fg.set(5, 12, pal.dark);
    fg.set(6, 11, pal.mid);
    fg.set(10, 10, pal.cream);
  } else {
    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(10, 12, pal.cream);
  }

  const hx = 10 + headDx;
  const hy = by - 2.6 + headDy;
  fg.ellipse(hx, hy, 2.1, 1.9, pal.lit);
  fg.set(hx - 1, hy + 1, pal.mid);
  fg.set(Math.round(hx + 0.5), Math.round(hy + 1.2), pal.cream);

  drawBunnyEars(fg, pal, hx, hy, backEarDx, backEarDy, frontEarDx, frontEarDy);

  fg.set(hx + 1, hy - 0.5, pal.eye);
  const noseDy = secondHop && sub === 7 ? -0.5 : 0.5;
  fg.set(hx + 2, hy + noseDy, pal.pink);

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnyMeadowGraze(frame: number): HTMLCanvasElement {
  const pal = WPAL.bunnyMeadow;
  const fg = new PixelGrid(16, 16);

  let hx = 10;
  let hy = 7.4;
  let by = 10;
  let rx = 2.9;
  let ry = 2.3;
  let earAngle = 0;
  let chew = false;
  let blink = false;
  let noseSniff = 0;

  if (frame === 0) {
    hx = 10;
    hy = 7.4;
  } else if (frame === 1) {
    hx = 10.4;
    hy = 8.4;
    by = 10.2;
    earAngle = 0.6;
  } else if (frame === 2) {
    hx = 10.8;
    hy = 9.7;
    by = 10.4;
    rx = 3.0;
    ry = 2.1;
    earAngle = 1.2;
  } else if (frame === 3) {
    hx = 11.1;
    hy = 10.6;
    by = 10.5;
    rx = 3.1;
    ry = 2.0;
    earAngle = 1.5;
  } else if (frame === 4) {
    hx = 11.0;
    hy = 10.0;
    by = 10.4;
    rx = 3.0;
    ry = 2.1;
    earAngle = 1.2;
  } else if (frame === 5) {
    hx = 11.2;
    hy = 10.7;
    by = 10.5;
    rx = 3.1;
    ry = 2.0;
    earAngle = 1.5;
  } else if (frame === 6) {
    hx = 10.7;
    hy = 9.3;
    by = 10.3;
    rx = 3.0;
    ry = 2.2;
    earAngle = 0.8;
    chew = true;
  } else if (frame === 7) {
    hx = 10.6;
    hy = 9.0;
    by = 10.2;
    earAngle = 0.6;
  } else if (frame === 8) {
    hx = 10.6;
    hy = 9.2;
    by = 10.2;
    earAngle = 0.6;
    chew = true;
    blink = true;
  } else if (frame === 9) {
    hx = 11.1;
    hy = 10.5;
    by = 10.5;
    rx = 3.1;
    ry = 2.0;
    earAngle = 1.4;
  } else if (frame === 10) {
    hx = 10.7;
    hy = 9.4;
    by = 10.3;
    earAngle = 0.8;
    chew = true;
  } else if (frame === 11) {
    hx = 10.4;
    hy = 8.8;
    by = 10.2;
    earAngle = 0.4;
  } else if (frame === 12) {
    hx = 10.1;
    hy = 8.0;
    by = 10.1;
    earAngle = 0.2;
    chew = true;
  } else if (frame === 13) {
    hx = 10;
    hy = 7.4;
    noseSniff = -1;
  } else if (frame === 14) {
    hx = 10;
    hy = 7.4;
    earAngle = -0.5;
  } else {
    hx = 10;
    hy = 7.6;
    earAngle = 0.2;
  }

  fg.ellipse(4, by + 0.5, 1.2, 1.2, pal.cream);
  fg.ellipse(7.5, by, rx, ry, pal.mid);
  fg.ellipse(7.2, by - 0.6, rx * 0.75, ry * 0.65, pal.lit);
  fg.line(7, Math.round(by + ry - 0.7), 9, Math.round(by + ry - 0.7), pal.cream);
  fg.set(6, by + 1.5, pal.dark);

  fg.set(6, 12, pal.dark);
  fg.set(7, 12, pal.mid);
  fg.set(10, 12, pal.cream);

  fg.ellipse(hx, hy, 1.9, 1.7, pal.lit);
  fg.set(hx - 1, hy + 1, chew ? pal.cream : pal.mid);

  const bDx = earAngle > 0 ? Math.round(earAngle * 0.4) : earAngle < 0 ? 1 : 0;
  const fDx = earAngle > 0 ? Math.round(earAngle * 0.6) : 0;
  const eDy = -5 + Math.round(earAngle * 0.9);
  drawBunnyEars(fg, pal, hx, hy, bDx, eDy, fDx, eDy);

  if (!blink) fg.set(hx + 1, hy - 0.5, pal.eye);
  const noseX = Math.min(13, Math.round(hx + 2));
  const noseY = Math.min(12, Math.round(hy + 0.5 + noseSniff + (chew ? 0.5 : 0)));
  fg.set(noseX, noseY, pal.pink);

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnyMeadowRest(frame: number): HTMLCanvasElement {
  const pal = WPAL.bunnyMeadow;
  const fg = new PixelGrid(16, 16);

  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.2;
  else if (frame >= 5 && frame <= 8) breath = 0.35;
  else if (frame >= 9 && frame <= 11) breath = 0.2;
  else if (frame === 15) breath = 0.1;

  const blink = frame === 6 || frame === 7 || frame === 14;
  const earRelax = frame === 5 || frame === 6 || frame === 13 || frame === 15 ? 0.9 : 0;

  const by = 10.8;
  fg.ellipse(4, 11, 1.1, 1.0, pal.cream);

  fg.ellipse(7.5, by, 3.2, 1.7 + breath, pal.mid);
  fg.ellipse(7.3, by - 0.5 - breath * 0.4, 2.4, 1.1 + breath * 0.5, pal.lit);
  fg.set(6, 12, pal.dark);
  fg.set(7, 12, pal.cream);
  fg.set(8, 12, pal.cream);
  fg.set(9, 12, pal.cream);
  fg.set(10, 12, pal.cream);

  const hx = 10.1;
  const hy = 9.0 + (breath > 0.25 ? -0.15 : 0);
  fg.ellipse(hx, hy, 2.0, 1.7, pal.lit);
  fg.set(hx - 1, hy + 1, pal.mid);
  fg.set(Math.round(hx + 0.5), Math.round(hy + 1.2), pal.cream);

  drawBunnyEars(
    fg,
    pal,
    hx - 0.4,
    hy - 0.2,
    -2.6,
    -2.4 + earRelax,
    -2.2,
    -2.1 + earRelax,
    false
  );
  fg.set(Math.round(hx - 2), Math.round(hy - 1.5 + earRelax), pal.pink);

  if (!blink) {
    fg.set(Math.round(hx + 1), Math.round(hy - 0.4), pal.eye);
  }
  fg.set(Math.round(hx + 2), Math.round(hy + 0.5), pal.pink);

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnyMeadowFlee(frame: number): HTMLCanvasElement {
  const pal = WPAL.bunnyMeadow;
  const fg = new PixelGrid(16, 16);

  const sub = frame % 8;
  const second = frame >= 8;

  if (sub === 0) {
    const by = 10.8;
    fg.ellipse(4, by + 0.4, 1.2, 1.1, pal.cream);
    fg.ellipse(7.5, by, 3.0, 1.8, pal.mid);
    fg.ellipse(7.3, by - 0.4, 2.2, 1.1, pal.lit);
    fg.line(7, 12, 9, 12, pal.cream);
    fg.set(5, 12, pal.dark);
    fg.set(6, 12, pal.mid);
    fg.set(10, 12, pal.cream);

    const hx = 10.4;
    const hy = 8.4;
    fg.ellipse(hx, hy, 2.0, 1.8, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawBunnyEars(fg, pal, hx, hy, -3, -2.5, -2.5, -2.2);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.5, pal.pink);
  } else if (sub === 1) {
    const by = 9.2;
    fg.ellipse(3.6, by + 0.4, 1.2, 1.1, pal.cream);
    fg.ellipse(7.4, by, 3.2, 1.8, pal.mid);
    fg.ellipse(7.4, by - 0.4, 2.3, 1.1, pal.lit);
    fg.line(6, Math.round(by + 1.4), 9, Math.round(by + 1.2), pal.cream);
    fg.set(4, 12, pal.dark);
    fg.set(5, 11, pal.mid);
    fg.set(11, 10, pal.cream);

    const hx = 10.9;
    const hy = 6.7;
    fg.ellipse(hx, hy, 2.0, 1.7, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawBunnyEars(fg, pal, hx, hy, -3.2, -2.2, -2.8, -2.0);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else if (sub === 2) {
    const by = 7.6;
    fg.ellipse(3.0, by + 0.2, 1.1, 1.1, pal.cream);
    fg.ellipse(7.3, by, 3.4, 1.6, pal.mid);
    fg.ellipse(7.3, by - 0.4, 2.5, 1.0, pal.lit);
    fg.line(6, Math.round(by + 1.2), 9, Math.round(by + 1.0), pal.cream);
    fg.set(3, 10, pal.dark);
    fg.set(4, 9, pal.mid);
    fg.set(11, 9, pal.cream);

    const hx = 11.1;
    const hy = 5.6;
    fg.ellipse(hx, hy, 2.0, 1.7, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawBunnyEars(fg, pal, hx, hy, -3.5, -2.0, -3.0, -1.8);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else if (sub === 3) {
    const by = 7.0;
    fg.ellipse(2.4, by + 0.2, 1.1, 1.0, pal.cream);
    fg.ellipse(7.2, by, 3.6, 1.5, pal.mid);
    fg.ellipse(7.3, by - 0.4, 2.7, 0.9, pal.lit);
    fg.line(6, Math.round(by + 1.0), 10, Math.round(by + 1.0), pal.cream);
    fg.set(2, 9, pal.dark);
    fg.set(3, 9, pal.mid);
    fg.set(11, 8, pal.cream);
    fg.set(12, 8, pal.cream);

    const hx = 11.2;
    const hy = 5.3;
    fg.ellipse(hx, hy, 1.9, 1.6, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawBunnyEars(fg, pal, hx, hy, -3.6, second ? -1.6 : -2.0, -3.1, -1.5);
    fg.set(hx + 1, hy - 0.3, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else if (sub === 4) {
    const by = 8.2;
    fg.ellipse(3.3, by + 0.4, 1.1, 1.1, pal.cream);
    fg.ellipse(7.2, by, 3.1, 1.8, pal.mid);
    fg.ellipse(7.2, by - 0.4, 2.2, 1.1, pal.lit);
    fg.line(6, Math.round(by + 1.3), 9, Math.round(by + 1.2), pal.cream);
    fg.set(5, 10, pal.dark);
    fg.set(6, 10, pal.mid);
    fg.set(10, 10, pal.cream);
    fg.set(11, 11, pal.cream);

    const hx = 10.7;
    const hy = 6.2;
    fg.ellipse(hx, hy, 2.0, 1.7, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawBunnyEars(fg, pal, hx, hy, -3.2, -2.4, -2.7, -2.1);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else if (sub === 5) {
    const by = 10.2;
    fg.ellipse(4.2, by + 0.4, 1.2, 1.1, pal.cream);
    fg.ellipse(7.5, by, 2.8, 2.1, pal.mid);
    fg.ellipse(7.4, by - 0.4, 2.0, 1.3, pal.lit);
    fg.line(7, 11, 9, 11, pal.cream);
    fg.set(5, 11, pal.dark);
    fg.set(6, 12, pal.mid);
    fg.set(10, 12, pal.cream);
    fg.set(11, 12, pal.cream);

    const hx = 10.3;
    const hy = 7.7;
    fg.ellipse(hx, hy, 2.0, 1.8, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawBunnyEars(fg, pal, hx, hy, -2.6, -2.9, -2.1, -2.6);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else if (sub === 6) {
    const by = 10.6;
    fg.ellipse(4.5, by + 0.4, 1.2, 1.1, pal.cream);
    fg.ellipse(7.6, by, 2.7, 2.1, pal.mid);
    fg.ellipse(7.4, by - 0.5, 1.9, 1.3, pal.lit);
    fg.set(8, 11, pal.cream);
    fg.set(8, 12, pal.cream);
    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(9, 12, pal.cream);

    const hx = 10.1;
    const hy = 8.0;
    fg.ellipse(hx, hy, 2.0, 1.8, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawBunnyEars(fg, pal, hx, hy, -2.7, -2.8, -2.2, -2.5);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else {
    const by = 10.9;
    fg.ellipse(4.1, by + 0.4, 1.2, 1.1, pal.cream);
    fg.ellipse(7.5, by, 2.9, 1.8, pal.mid);
    fg.ellipse(7.3, by - 0.4, 2.1, 1.1, pal.lit);
    fg.line(7, 12, 9, 12, pal.cream);
    fg.set(5, 12, pal.dark);
    fg.set(6, 12, pal.mid);
    fg.set(10, 12, pal.cream);

    const hx = 10.3;
    const hy = 8.3;
    fg.ellipse(hx, hy, 2.0, 1.8, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawBunnyEars(fg, pal, hx, hy, -2.9, -2.6, -2.4, -2.3);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.5, pal.pink);
  }

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnyMeadowIdle(frame: number): HTMLCanvasElement {
  const pal = WPAL.bunnyMeadow;
  const fg = new PixelGrid(16, 16);

  const isPeriscope = frame >= 5 && frame <= 9;
  const isTransition = frame === 4 || frame === 10;

  if (isPeriscope) {
    const stretch = frame === 5 || frame === 9 ? 0.5 : 0;
    const noseSniff = frame === 6 || frame === 8 ? -0.7 : 0;
    const earFlick = frame === 6 || frame === 7 ? 1 : 0;
    const blink = frame === 7;

    fg.ellipse(5, 11.5, 1.1, 1.1, pal.cream);
    fg.ellipse(7.5, 9.5 + stretch * 0.5, 2.2, 2.8, pal.mid);
    fg.ellipse(7.5, 8.8 + stretch * 0.5, 1.4, 1.6, pal.lit);
    // Distinct cream chest/belly on upright periscope
    fg.ellipse(8.7, 9.6 + stretch * 0.5, 0.9, 1.8, pal.cream);
    fg.set(6, 11, pal.dark);

    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(9, 12, pal.cream);
    fg.set(9.5, 9 + stretch, pal.cream);

    const hx = 9;
    const hy = 6 + stretch + (noseSniff < 0 ? -0.3 : 0);
    fg.ellipse(hx, hy, 2.0, 1.9, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);

    drawBunnyEars(fg, pal, hx, hy, earFlick, -4, 0, -4);

    if (!blink) fg.set(hx + 1, hy - 0.5, pal.eye);
    fg.set(hx + 2, hy + 0.5 + noseSniff, pal.pink);
  } else if (isTransition) {
    const by = 9.5;
    fg.ellipse(4.5, 11, 1.1, 1.1, pal.cream);
    fg.ellipse(7.5, by, 2.6, 2.5, pal.mid);
    fg.ellipse(7.3, by - 0.5, 1.7, 1.5, pal.lit);
    fg.ellipse(8.8, by + 0.4, 1.0, 1.3, pal.cream);
    fg.set(6, 11.4, pal.dark);

    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(10, 12, pal.cream);
    fg.set(9.5, 10, pal.cream);

    const hx = 9.5;
    const hy = 6.7;
    fg.ellipse(hx, hy, 2.1, 1.9, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);

    drawBunnyEars(fg, pal, hx, hy, 0, -4.5, 0, -4.5);
    fg.set(hx + 1, hy - 0.5, pal.eye);
    fg.set(hx + 2, hy + 0.5, pal.pink);
  } else {
    const breath = frame === 11 || frame === 15 ? 0.45 : 0;
    const earFlick = frame === 2 || frame === 3 || frame === 14 ? 1 : 0;
    const noseSniff = frame === 1 || frame === 3 || frame === 13 ? -0.8 : 0;
    const blink = frame === 12;

    const by = 10;
    fg.ellipse(4, by + 0.5, 1.2, 1.2, pal.cream);
    fg.ellipse(7.5, by, 2.9, 2.3 + breath, pal.mid);
    fg.ellipse(7.0, by - 0.6, 2.0, 1.3, pal.lit);
    // Cream chest and lower belly
    fg.set(8, 11, pal.cream);
    fg.set(9, 10, pal.cream);
    fg.set(9, 11, pal.cream);
    fg.set(6, by + 1.5, pal.dark);

    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(10, 12, pal.cream);

    const hx = 10;
    const hy = by - 2.6 + (noseSniff < 0 ? -0.3 : 0);
    fg.ellipse(hx, hy, 2.2, 2.0, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);

    drawBunnyEars(fg, pal, hx, hy, earFlick, -5, 0, -5);

    if (!blink) fg.set(hx + 1, hy - 0.5, pal.eye);
    fg.set(hx + 2, hy + 0.5 + noseSniff, pal.pink);
  }

  fg.outline(pal.outline);
  return fg.toCanvas();
}

// =============================================================================
// SAND BUNNY (Sandy beige, slim silhouette, longer ears with darker ear tips)
// =============================================================================

function drawSandBunnyEars(
  fg: PixelGrid,
  pal: typeof WPAL.bunnySand,
  hx: number,
  hy: number,
  backDx: number,
  backDy: number,
  frontDx: number,
  frontDy: number,
  showPink = true
) {
  const bx = Math.max(1, Math.min(14, Math.round(hx - 1 + backDx)));
  const by = Math.max(1, Math.round(hy + backDy));
  fg.line(Math.round(hx - 1), Math.round(hy - 1), bx, by, pal.mid);
  if (showPink) {
    fg.set(
      Math.round((hx - 1 + bx) / 2),
      Math.max(1, Math.round((hy - 1 + by) / 2)),
      pal.pink
    );
  }
  // Darker ear tip
  fg.set(bx, by, pal.earTip);

  const fx = Math.max(1, Math.min(14, Math.round(hx + frontDx)));
  const fy = Math.max(1, Math.round(hy + frontDy));
  fg.line(Math.round(hx), Math.round(hy - 1), fx, fy, pal.lit);
  if (showPink) {
    fg.set(
      Math.round((hx + fx) / 2),
      Math.max(1, Math.round((hy - 1 + fy) / 2)),
      pal.pink
    );
  }
  // Darker ear tip
  fg.set(fx, fy, pal.earTip);
}

function drawAnimalBunnySandRoam(frame: number): HTMLCanvasElement {
  const pal = WPAL.bunnySand;
  const fg = new PixelGrid(16, 16);

  const sub = frame % 8;
  const secondHop = frame >= 8;

  let jumpY = 0;
  let rx = 2.7;
  let ry = 1.8;
  let headDx = 0;
  let headDy = 0;
  let backEarDx = -0.3;
  let backEarDy = -6.5;
  let frontEarDx = 0;
  let frontEarDy = -6.5;
  let airborne = false;
  let pushing = false;

  if (sub === 0) {
    if (secondHop) headDy = 0.2;
  } else if (sub === 1) {
    jumpY = 0.5;
    rx = 3.0;
    ry = 1.6;
    headDy = 0.5;
    backEarDx = -0.8;
    backEarDy = -5.6;
    frontEarDy = -5.6;
  } else if (sub === 2) {
    jumpY = -0.9;
    rx = 3.0;
    ry = 1.7;
    headDx = 0.5;
    headDy = -0.2;
    backEarDx = -1.4;
    backEarDy = -5.5;
    frontEarDx = -1.2;
    frontEarDy = -5.5;
    pushing = true;
  } else if (sub === 3) {
    jumpY = -2.0;
    rx = 3.1;
    ry = 1.6;
    headDx = 0.6;
    headDy = 0.2;
    backEarDx = -1.6;
    backEarDy = -5.0;
    frontEarDx = -1.3;
    frontEarDy = -5.0;
    airborne = true;
  } else if (sub === 4) {
    jumpY = -1.1;
    rx = 2.9;
    ry = 1.7;
    headDx = 0.4;
    headDy = 0.2;
    backEarDx = -0.8;
    backEarDy = -5.4;
    frontEarDx = -0.6;
    frontEarDy = -5.4;
    airborne = true;
  } else if (sub === 5) {
    jumpY = 0.6;
    rx = 3.1;
    ry = 1.5;
    headDy = 0.5;
    backEarDx = 0.5;
    backEarDy = -5.6;
    frontEarDx = 0.5;
    frontEarDy = -5.6;
  } else if (sub === 6) {
    jumpY = 0;
    rx = 2.7;
    ry = 1.8;
    backEarDx = secondHop ? -0.2 : 0.3;
    backEarDy = -6.2;
    frontEarDy = -6.2;
  } else {
    backEarDx = secondHop ? -0.2 : 0.8;
    backEarDy = -6.5;
    frontEarDy = -6.5;
  }

  // Slimmer body & compact tail anchored at ground y=12
  const by = 10.3 + jumpY;
  const tailX = airborne || pushing ? 3.4 : 4.2;
  fg.ellipse(tailX, by + 0.2, 0.9, 0.9, pal.cream);

  fg.ellipse(7.5, by, rx, ry, pal.mid);
  fg.ellipse(7.3, by - 0.4, rx * 0.72, ry * 0.6, pal.lit);
  fg.set(8, Math.round(by + 1.0), pal.cream);
  fg.set(6, by + 1.1, pal.dark);

  if (airborne) {
    fg.set(4, by + 1.8, pal.dark);
    fg.set(5, by + 1.8, pal.mid);
    fg.set(10, by + 1.8, pal.lit);
  } else if (pushing) {
    fg.set(5, 12, pal.dark);
    fg.set(6, 11, pal.mid);
    fg.set(10, 10, pal.lit);
  } else {
    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(10, 12, pal.lit);
  }

  const hx = 10 + headDx;
  const hy = by - 2.6 + headDy;
  fg.ellipse(hx, hy, 1.9, 1.6, pal.lit);
  fg.set(hx - 1, hy + 1, pal.mid);

  drawSandBunnyEars(fg, pal, hx, hy, backEarDx, backEarDy, frontEarDx, frontEarDy);

  fg.set(hx + 1, hy - 0.5, pal.eye);
  const noseDy = secondHop && sub === 7 ? -0.5 : 0.5;
  fg.set(Math.min(13, Math.round(hx + 2)), Math.round(hy + noseDy), pal.pink);

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnySandGraze(frame: number): HTMLCanvasElement {
  const pal = WPAL.bunnySand;
  const fg = new PixelGrid(16, 16);

  let hx = 10;
  let hy = 7.7;
  let by = 10.3;
  let rx = 2.7;
  let ry = 1.8;
  let earAngle = 0;
  let chew = false;
  let blink = false;
  let noseSniff = 0;

  if (frame === 0) {
    hx = 10;
    hy = 7.7;
  } else if (frame === 1) {
    hx = 10.4;
    hy = 8.6;
    by = 10.4;
    earAngle = 0.6;
  } else if (frame === 2) {
    hx = 10.8;
    hy = 9.8;
    by = 10.5;
    rx = 2.8;
    ry = 1.7;
    earAngle = 1.2;
  } else if (frame === 3) {
    hx = 11.1;
    hy = 10.7;
    by = 10.6;
    rx = 2.9;
    ry = 1.6;
    earAngle = 1.5;
  } else if (frame === 4) {
    hx = 11.0;
    hy = 10.1;
    by = 10.5;
    rx = 2.8;
    ry = 1.7;
    earAngle = 1.2;
  } else if (frame === 5) {
    hx = 11.2;
    hy = 10.8;
    by = 10.6;
    rx = 2.9;
    ry = 1.6;
    earAngle = 1.5;
  } else if (frame === 6) {
    hx = 10.7;
    hy = 9.5;
    by = 10.4;
    rx = 2.8;
    ry = 1.7;
    earAngle = 0.8;
    chew = true;
  } else if (frame === 7) {
    hx = 10.6;
    hy = 9.2;
    by = 10.4;
    earAngle = 0.6;
  } else if (frame === 8) {
    hx = 10.6;
    hy = 9.4;
    by = 10.4;
    earAngle = 0.6;
    chew = true;
    blink = true;
  } else if (frame === 9) {
    hx = 11.1;
    hy = 10.6;
    by = 10.6;
    rx = 2.9;
    ry = 1.6;
    earAngle = 1.4;
  } else if (frame === 10) {
    hx = 10.7;
    hy = 9.6;
    by = 10.4;
    earAngle = 0.8;
    chew = true;
  } else if (frame === 11) {
    hx = 10.4;
    hy = 9.0;
    by = 10.4;
    earAngle = 0.4;
  } else if (frame === 12) {
    hx = 10.1;
    hy = 8.2;
    by = 10.3;
    earAngle = 0.2;
    chew = true;
  } else if (frame === 13) {
    hx = 10;
    hy = 7.7;
    noseSniff = -1;
  } else if (frame === 14) {
    hx = 10;
    hy = 7.7;
    earAngle = -0.5;
  } else {
    hx = 10;
    hy = 7.9;
    earAngle = 0.2;
  }

  fg.ellipse(4.2, by + 0.2, 0.9, 0.9, pal.cream);
  fg.ellipse(7.5, by, rx, ry, pal.mid);
  fg.ellipse(7.3, by - 0.5, rx * 0.72, ry * 0.6, pal.lit);
  fg.set(8, Math.round(by + 1.0), pal.cream);
  fg.set(6, by + 1.2, pal.dark);

  // Planted feet at y=12
  fg.set(6, 12, pal.dark);
  fg.set(7, 12, pal.mid);
  fg.set(10, 12, pal.lit);

  fg.ellipse(hx, hy, 1.8, 1.5, pal.lit);
  fg.set(hx - 1, hy + 1, chew ? pal.cream : pal.mid);

  const bDx = earAngle > 0 ? Math.round(earAngle * 0.4) : earAngle < 0 ? 1 : -0.3;
  const fDx = earAngle > 0 ? Math.round(earAngle * 0.6) : 0;
  const eDy = -6.5 + Math.round(earAngle * 0.9);
  drawSandBunnyEars(fg, pal, hx, hy, bDx, eDy, fDx, eDy);

  if (!blink) fg.set(hx + 1, hy - 0.5, pal.eye);
  const noseX = Math.min(13, Math.round(hx + 2));
  const noseY = Math.min(12, Math.round(hy + 0.5 + noseSniff + (chew ? 0.5 : 0)));
  fg.set(noseX, noseY, pal.pink);

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnySandRest(frame: number): HTMLCanvasElement {
  const pal = WPAL.bunnySand;
  const fg = new PixelGrid(16, 16);

  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.18;
  else if (frame >= 5 && frame <= 8) breath = 0.3;
  else if (frame >= 9 && frame <= 11) breath = 0.18;
  else if (frame === 15) breath = 0.1;

  const blink = frame === 6 || frame === 7 || frame === 14;
  const earRelax = frame === 5 || frame === 6 || frame === 13 || frame === 15 ? 0.9 : 0;

  const by = 11.0;
  fg.ellipse(4.2, 11.1, 0.9, 0.8, pal.cream);

  // Slimmer low loaf resting on ground y=12
  fg.ellipse(7.5, by, 3.0, 1.4 + breath, pal.mid);
  fg.ellipse(7.3, by - 0.4 - breath * 0.4, 2.2, 0.9 + breath * 0.4, pal.lit);
  fg.set(6, 12, pal.dark);
  fg.set(7, 12, pal.mid);
  fg.set(9, 12, pal.cream);
  fg.set(10, 12, pal.lit);

  const hx = 10.1;
  const hy = 9.3 + (breath > 0.22 ? -0.15 : 0);
  fg.ellipse(hx, hy, 1.8, 1.5, pal.lit);
  fg.set(hx - 1, hy + 1, pal.mid);

  // Longer swept-back ears with dark tips laid along slim shoulders
  drawSandBunnyEars(
    fg,
    pal,
    hx - 0.4,
    hy - 0.2,
    -3.3,
    -2.7 + earRelax,
    -2.9,
    -2.3 + earRelax,
    false
  );
  fg.set(Math.round(hx - 2.3), Math.round(hy - 1.7 + earRelax), pal.pink);

  if (!blink) {
    fg.set(Math.round(hx + 1), Math.round(hy - 0.4), pal.eye);
  }
  fg.set(Math.round(hx + 2), Math.round(hy + 0.5), pal.pink);

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnySandFlee(frame: number): HTMLCanvasElement {
  const pal = WPAL.bunnySand;
  const fg = new PixelGrid(16, 16);

  const sub = frame % 8;
  const second = frame >= 8;

  if (sub === 0) {
    const by = 10.9;
    fg.ellipse(4.2, by + 0.2, 0.9, 0.9, pal.cream);
    fg.ellipse(7.5, by, 2.8, 1.5, pal.mid);
    fg.ellipse(7.3, by - 0.3, 2.0, 0.9, pal.lit);
    fg.set(5, 12, pal.dark);
    fg.set(6, 12, pal.mid);
    fg.set(10, 12, pal.lit);

    const hx = 10.4;
    const hy = 8.7;
    fg.ellipse(hx, hy, 1.8, 1.5, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawSandBunnyEars(fg, pal, hx, hy, -3.7, -2.7, -3.1, -2.4);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.5, pal.pink);
  } else if (sub === 1) {
    const by = 9.2;
    fg.ellipse(3.7, by + 0.3, 0.9, 0.9, pal.cream);
    fg.ellipse(7.4, by, 3.1, 1.5, pal.mid);
    fg.ellipse(7.4, by - 0.3, 2.2, 0.9, pal.lit);
    fg.set(4, 12, pal.dark);
    fg.set(5, 11, pal.mid);
    fg.set(11, 10, pal.lit);

    const hx = 10.9;
    const hy = 6.9;
    fg.ellipse(hx, hy, 1.8, 1.5, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawSandBunnyEars(fg, pal, hx, hy, -3.9, -2.4, -3.4, -2.1);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else if (sub === 2) {
    const by = 7.6;
    fg.ellipse(3.1, by + 0.2, 0.9, 0.9, pal.cream);
    fg.ellipse(7.3, by, 3.3, 1.3, pal.mid);
    fg.ellipse(7.3, by - 0.3, 2.4, 0.8, pal.lit);
    fg.set(3, 10, pal.dark);
    fg.set(4, 9, pal.mid);
    fg.set(11, 9, pal.lit);

    const hx = 11.1;
    const hy = 5.8;
    fg.ellipse(hx, hy, 1.8, 1.5, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawSandBunnyEars(fg, pal, hx, hy, -4.1, -2.2, -3.5, -1.9);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else if (sub === 3) {
    const by = 7.0;
    fg.ellipse(2.5, by + 0.2, 0.9, 0.8, pal.cream);
    fg.ellipse(7.2, by, 3.5, 1.2, pal.mid);
    fg.ellipse(7.3, by - 0.3, 2.6, 0.8, pal.lit);
    fg.set(2, 9, pal.dark);
    fg.set(3, 9, pal.mid);
    fg.set(11, 8, pal.lit);
    fg.set(12, 8, pal.lit);

    const hx = 11.2;
    const hy = 5.5;
    fg.ellipse(hx, hy, 1.8, 1.4, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawSandBunnyEars(fg, pal, hx, hy, -4.2, second ? -1.8 : -2.2, -3.6, -1.7);
    fg.set(hx + 1, hy - 0.3, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else if (sub === 4) {
    const by = 8.2;
    fg.ellipse(3.4, by + 0.3, 0.9, 0.9, pal.cream);
    fg.ellipse(7.2, by, 3.0, 1.5, pal.mid);
    fg.ellipse(7.2, by - 0.3, 2.1, 0.9, pal.lit);
    fg.set(5, 10, pal.dark);
    fg.set(6, 10, pal.mid);
    fg.set(10, 10, pal.lit);
    fg.set(11, 11, pal.lit);

    const hx = 10.7;
    const hy = 6.4;
    fg.ellipse(hx, hy, 1.8, 1.5, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawSandBunnyEars(fg, pal, hx, hy, -3.8, -2.5, -3.2, -2.2);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else if (sub === 5) {
    const by = 10.3;
    fg.ellipse(4.3, by + 0.3, 0.9, 0.9, pal.cream);
    fg.ellipse(7.5, by, 2.7, 1.7, pal.mid);
    fg.ellipse(7.4, by - 0.3, 1.9, 1.1, pal.lit);
    fg.set(5, 11, pal.dark);
    fg.set(6, 12, pal.mid);
    fg.set(10, 12, pal.lit);
    fg.set(11, 12, pal.lit);

    const hx = 10.3;
    const hy = 8.0;
    fg.ellipse(hx, hy, 1.8, 1.5, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawSandBunnyEars(fg, pal, hx, hy, -3.3, -3.1, -2.7, -2.8);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else if (sub === 6) {
    const by = 10.7;
    fg.ellipse(4.6, by + 0.3, 0.9, 0.9, pal.cream);
    fg.ellipse(7.6, by, 2.6, 1.7, pal.mid);
    fg.ellipse(7.4, by - 0.4, 1.8, 1.1, pal.lit);
    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(9, 12, pal.lit);

    const hx = 10.1;
    const hy = 8.3;
    fg.ellipse(hx, hy, 1.8, 1.5, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawSandBunnyEars(fg, pal, hx, hy, -3.4, -3.0, -2.8, -2.7);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.4, pal.pink);
  } else {
    const by = 11.0;
    fg.ellipse(4.2, by + 0.2, 0.9, 0.9, pal.cream);
    fg.ellipse(7.5, by, 2.8, 1.5, pal.mid);
    fg.ellipse(7.3, by - 0.3, 2.0, 0.9, pal.lit);
    fg.set(5, 12, pal.dark);
    fg.set(6, 12, pal.mid);
    fg.set(10, 12, pal.lit);

    const hx = 10.3;
    const hy = 8.6;
    fg.ellipse(hx, hy, 1.8, 1.5, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);
    drawSandBunnyEars(fg, pal, hx, hy, -3.6, -2.8, -3.0, -2.5);
    fg.set(hx + 1, hy - 0.4, pal.eye);
    fg.set(hx + 2, hy + 0.5, pal.pink);
  }

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnySandIdle(frame: number): HTMLCanvasElement {
  const pal = WPAL.bunnySand;
  const fg = new PixelGrid(16, 16);

  const isPeriscope = frame >= 5 && frame <= 9;
  const isTransition = frame === 4 || frame === 10;

  if (isPeriscope) {
    const stretch = frame === 5 || frame === 9 ? 0.5 : 0;
    const noseSniff = frame === 6 || frame === 8 ? -0.7 : 0;
    const earFlick = frame === 6 || frame === 7 ? 1 : 0;
    const blink = frame === 7;

    fg.ellipse(5, 11.5, 0.9, 0.9, pal.cream);
    fg.ellipse(7.5, 9.6 + stretch * 0.5, 1.9, 2.6, pal.mid);
    fg.ellipse(7.7, 9.1 + stretch * 0.5, 1.3, 1.8, pal.lit);
    fg.set(8.5, 10, pal.cream);
    fg.set(6, 11, pal.dark);

    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(9, 12, pal.lit);
    fg.set(9.5, 9 + stretch, pal.lit);

    const hx = 9;
    const hy = 6.2 + stretch + (noseSniff < 0 ? -0.3 : 0);
    fg.ellipse(hx, hy, 1.8, 1.6, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);

    drawSandBunnyEars(fg, pal, hx, hy, earFlick, -5.2, 0, -5.2);

    if (!blink) fg.set(hx + 1, hy - 0.5, pal.eye);
    fg.set(hx + 2, hy + 0.5 + noseSniff, pal.pink);
  } else if (isTransition) {
    const by = 9.7;
    fg.ellipse(4.6, 11.1, 0.9, 0.9, pal.cream);
    fg.ellipse(7.5, by, 2.3, 2.3, pal.mid);
    fg.ellipse(7.5, by - 0.4, 1.6, 1.6, pal.lit);
    fg.set(6, 11.4, pal.dark);

    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(10, 12, pal.lit);
    fg.set(9.5, 10, pal.lit);

    const hx = 9.5;
    const hy = 7.0;
    fg.ellipse(hx, hy, 1.9, 1.6, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);

    drawSandBunnyEars(fg, pal, hx, hy, -0.3, -6, 0, -6);
    fg.set(hx + 1, hy - 0.5, pal.eye);
    fg.set(hx + 2, hy + 0.5, pal.pink);
  } else {
    const breath = frame === 11 || frame === 15 ? 0.45 : 0;
    const earFlick = frame === 2 || frame === 3 || frame === 14 ? 1 : -0.3;
    const noseSniff = frame === 1 || frame === 3 || frame === 13 ? -0.8 : 0;
    const blink = frame === 12;

    const by = 10.3;
    fg.ellipse(4.2, by + 0.2, 0.9, 0.9, pal.cream);
    fg.ellipse(7.5, by, 2.7, 1.8 + breath, pal.mid);
    fg.ellipse(7.3, by - 0.4, 2.0, 1.2, pal.lit);
    fg.set(8, 11, pal.cream);
    fg.set(6, by + 1.2, pal.dark);

    // Planted feet at ground y=12
    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(10, 12, pal.lit);

    const hx = 10;
    const hy = by - 2.6 + (noseSniff < 0 ? -0.3 : 0);
    fg.ellipse(hx, hy, 1.9, 1.6, pal.lit);
    fg.set(hx - 1, hy + 1, pal.mid);

    drawSandBunnyEars(fg, pal, hx, hy, earFlick, -6.5, 0, -6.5);

    if (!blink) fg.set(hx + 1, hy - 0.5, pal.eye);
    fg.set(hx + 2, hy + 0.5 + noseSniff, pal.pink);
  }

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawStagHeadAndAntlers(
  fg: PixelGrid,
  p: typeof WPAL.deerStag,
  hx: number,
  hy: number,
  opts?: {
    tilted?: boolean;
    blink?: boolean;
    earDy?: number;
    muzzleDx?: number;
    muzzleDy?: number;
    eyeDx?: number;
  }
) {
  const tilted = opts?.tilted ?? false;
  const blink = opts?.blink ?? false;
  const earDy = opts?.earDy ?? 0;
  const muzzleDx = opts?.muzzleDx ?? 2;
  const muzzleDy = opts?.muzzleDy ?? 0;
  const eyeDx = opts?.eyeDx ?? 0;

  fg.ellipse(hx, hy, 2.2, 1.5, p.lit);
  fg.set(hx + muzzleDx, hy + muzzleDy, p.mid);
  fg.set(hx + muzzleDx, hy + 1 + muzzleDy, p.dark);
  if (!blink) fg.set(hx + eyeDx, hy, p.eye);
  fg.set(hx - 2, hy - 2 + earDy, p.mid);

  if (tilted) {
    // Reference antler silhouette tilted naturally with lowered grazing head
    fg.line(hx - 1, hy - 2, hx + 1, hy - 4, p.antler);
    fg.set(hx - 1, hy - 4, p.antler);
    fg.set(hx + 1, hy - 3, p.antler);
    fg.set(hx + 2, hy - 4, p.antler);
  } else {
    // Exact reference upright antler silhouette anchored to (hx, hy)
    fg.line(hx - 1, hy - 2, hx - 2, hy - 5, p.antler);
    fg.set(hx - 3, hy - 4, p.antler);
    fg.set(hx - 1, hy - 4, p.antler);
    fg.set(hx, hy - 5, p.antler);
  }
}

function drawAnimalDeerStagRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.deerStag;

  // Two calm, deliberate 8-frame walk cycles across 16 frames
  const stride = ((frame % 8) / 8) * Math.PI * 2;
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.8);
  const headBob = Math.round(Math.max(0, Math.sin(stride + 0.5)) * 0.8);
  const tailSway = frame === 4 ? -1 : 0;
  const blink = frame === 11;
  const by = 13 - bob;

  function drawLeg(hipX: number, hipY: number, phaseOffset: number, far: boolean) {
    const swing = Math.sin(stride + phaseOffset) * 2.1;
    const lift = Math.max(0, Math.cos(stride + phaseOffset)) * 1.5;
    const footX = Math.round(hipX + swing);
    const footY = Math.round(20 - lift);
    const col = far ? p.dark : p.mid;
    fg.line(hipX, hipY, footX, footY - 1, col);
    fg.set(footX, footY, p.hoof);
    if (!far) fg.set(hipX, hipY + 1, p.lit);
  }

  // Far legs (4-beat deliberate walk)
  drawLeg(9, by + 2, Math.PI, true);
  drawLeg(15, by + 2, Math.PI * 1.65, true);

  // Tail & torso with reference coat markings
  fg.set(6, by - 1 + tailSway, p.cream);
  fg.set(6, by + tailSway, p.dark);

  fg.ellipse(11.5, by, 4.6, 2.4, p.mid);
  fg.ellipse(11.5, by - 0.8, 3.6, 1.2, p.lit);
  fg.line(9, by + 2, 14, by + 2, p.cream);

  // Near legs
  drawLeg(8, by + 2, 0, false);
  drawLeg(14, by + 2, Math.PI * 0.65, false);

  const hx = 17;
  const hy = Math.round(by - 5 + headBob * 0.5);
  fg.line(15, by, 16, hy + 1, p.mid);
  fg.line(14, by, 15, hy + 2, p.lit);
  fg.set(15, by + 1, p.cream);

  drawStagHeadAndAntlers(fg, p, hx, hy, { blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDeerStagGraze(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.deerStag;

  // Planted hooves at y=20 across all 16 frames:
  // 0: upright -> 1..3: lower head -> 4..8: small browsing bites -> 9..11: chew & lift -> 12..15: upright check & settle
  const by = 13;
  const legs = [
    { x: 9, far: true },
    { x: 15, far: true },
    { x: 8, far: false },
    { x: 14, far: false },
  ];
  for (const lg of legs) {
    fg.line(lg.x, by + 2, lg.x, 19, lg.far ? p.dark : p.mid);
    fg.set(lg.x, 20, p.hoof);
    if (!lg.far) fg.set(lg.x, by + 3, p.lit);
  }

  const tailUp = frame === 2 || frame === 9 ? -1 : 0;
  fg.set(6, by - 1 + tailUp, p.cream);
  fg.set(6, by + tailUp, p.dark);

  fg.ellipse(11.5, by, 4.6, 2.4, p.mid);
  fg.ellipse(11.5, by - 0.8, 3.6, 1.2, p.lit);
  fg.line(9, by + 2, 14, by + 2, p.cream);

  let hx = 17;
  let hy = 8;
  let tilted = false;
  let muzzleDy = 0;
  let earDy = 0;
  let blink = false;

  if (frame === 0) {
    hx = 17;
    hy = 8;
  } else if (frame === 1) {
    hx = 17;
    hy = 10;
  } else if (frame === 2) {
    hx = 18;
    hy = 13;
    tilted = true;
    muzzleDy = 1;
  } else if (frame === 3) {
    hx = 19;
    hy = 16;
    tilted = true;
    muzzleDy = 1;
  } else if (frame === 4 || frame === 6 || frame === 8) {
    // Small browsing bites near ground
    hx = 19;
    hy = 18;
    tilted = true;
    muzzleDy = 1;
  } else if (frame === 5 || frame === 7) {
    // Slight nibble lift between bites
    hx = 19;
    hy = 17;
    tilted = true;
    muzzleDy = 1;
  } else if (frame === 9) {
    // Lift slightly to chew
    hx = 18;
    hy = 14;
    tilted = true;
    muzzleDy = 1;
  } else if (frame === 10) {
    hx = 18;
    hy = 12;
    tilted = true;
  } else if (frame === 11) {
    hx = 17;
    hy = 11;
    tilted = true;
  } else if (frame === 12) {
    hx = 17;
    hy = 9;
  } else if (frame === 13) {
    hx = 17;
    hy = 8;
  } else if (frame === 14) {
    hx = 17;
    hy = 7;
    earDy = -1;
  } else {
    // Frame 15: calm blink settle leading cleanly back into frame 0
    hx = 17;
    hy = 8;
    blink = true;
  }

  fg.line(15, by, hx - 1, hy + 1, p.mid);
  fg.line(14, by, hx - 2, hy + 1, p.lit);
  fg.set(15, by + 1, p.cream);

  drawStagHeadAndAntlers(fg, p, hx, hy, { tilted, blink, earDy, muzzleDy });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDeerStagRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.deerStag;

  // Settled resting pose only (no lying-down or standing-up transitions).
  // Body sits low on the same y=20 ground anchor; antlers remain upright.
  let breath = 0;
  if (frame >= 1 && frame <= 2) breath = 0.2;
  else if (frame >= 3 && frame <= 8) breath = 0.35;
  else if (frame >= 9 && frame <= 11) breath = 0.2;

  const blink = frame === 5 || frame === 6 || frame === 13;
  const earFlick = frame === 10 || frame === 15 ? -1 : 0;

  const by = 17.4;

  // Relaxed tail
  fg.set(6, 17, p.cream);
  fg.set(6, 18, p.dark);

  // Lowered torso resting along ground anchor y=20
  fg.ellipse(11.5, by, 4.7, 2.3 + breath, p.mid);
  fg.ellipse(11.5, by - 0.8 - breath * 0.4, 3.7, 1.2 + breath * 0.4, p.lit);
  fg.line(9, 19, 14, 19, p.cream);

  // Folded hind leg & foreleg tucked neatly underneath on y=20
  fg.line(8, 19, 10, 20, p.dark);
  fg.set(9, 18, p.lit);
  fg.set(10, 20, p.hoof);

  fg.line(15, 18, 14, 20, p.mid);
  fg.line(14, 20, 16, 20, p.dark);
  fg.set(15, 19, p.lit);
  fg.set(16, 20, p.hoof);

  // Relaxed neck & head visibly lower than idle, with upright antlers
  const hx = 17;
  const hy = frame === 14 ? 14 : 13;
  fg.line(15, 17, 16, hy + 1, p.mid);
  fg.line(14, 17, 15, hy + 2, p.lit);
  fg.set(15, 18, p.cream);

  drawStagHeadAndAntlers(fg, p, hx, hy, { blink, earDy: earFlick });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDeerStagFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.deerStag;

  // Two bounding gallop cycles across 16 frames (8 frames per bound), animated in place.
  const sub = frame % 8;
  const second = frame >= 8;

  if (sub === 0) {
    // Deep coiled hind-gather / spring launch prep
    const by = 14;
    fg.set(6, by - 2, p.cream);
    fg.set(6, by - 1, p.dark);
    fg.ellipse(11.5, by, 4.4, 2.3, p.mid);
    fg.ellipse(11.5, by - 0.8, 3.4, 1.2, p.lit);
    fg.line(9, by + 2, 14, by + 2, p.cream);

    // Hind legs tucked forward under belly on ground; forelegs lifting
    fg.line(10, by + 2, 11, 19, p.dark);
    fg.set(11, 20, p.hoof);
    fg.line(9, by + 2, 10, 19, p.mid);
    fg.set(10, 20, p.hoof);
    fg.set(9, by + 3, p.lit);

    fg.line(15, by + 2, 17, 18, p.dark);
    fg.set(17, 18, p.hoof);
    fg.line(14, by + 2, 16, 17, p.mid);
    fg.set(16, 18, p.hoof);
    fg.set(14, by + 3, p.lit);

    const hx = 17;
    const hy = 8;
    fg.line(15, by, 16, hy + 1, p.mid);
    fg.line(14, by, 15, hy + 2, p.lit);
    fg.set(15, by + 1, p.cream);
    drawStagHeadAndAntlers(fg, p, hx, hy, { earDy: 1 });
  } else if (sub === 1) {
    // Hind legs driving powerfully off the ground, forelegs reaching forward
    const by = 12;
    fg.set(5, by - 2, p.cream);
    fg.set(6, by - 1, p.dark);
    fg.ellipse(11.5, by, 4.7, 2.2, p.mid);
    fg.ellipse(11.5, by - 0.8, 3.6, 1.1, p.lit);
    fg.line(9, by + 2, 14, by + 2, p.cream);

    // Driving hind legs pushing back on ground line y=20
    fg.line(8, by + 2, 6, 19, p.dark);
    fg.set(6, 20, p.hoof);
    fg.line(8, by + 2, 7, 19, p.mid);
    fg.set(7, 20, p.hoof);
    fg.set(8, by + 3, p.lit);

    // Forelegs reaching forward
    fg.line(15, by + 1, 19, 15, p.dark);
    fg.set(19, 15, p.hoof);
    fg.line(14, by + 2, 18, 16, p.mid);
    fg.set(18, 16, p.hoof);
    fg.set(14, by + 2, p.lit);

    const hx = 18;
    const hy = 7;
    fg.line(15, by, 17, hy + 1, p.mid);
    fg.line(14, by, 16, hy + 2, p.lit);
    fg.set(15, by + 1, p.cream);
    drawStagHeadAndAntlers(fg, p, hx, hy, { earDy: 1 });
  } else if (sub === 2) {
    // Early airborne stretch
    const by = 11;
    fg.set(4, by - 2, p.cream);
    fg.set(5, by - 1, p.dark);
    fg.ellipse(11.5, by, 4.9, 2.1, p.mid);
    fg.ellipse(11.5, by - 0.7, 3.8, 1.0, p.lit);
    fg.line(9, by + 2, 14, by + 2, p.cream);

    // Trailing hind legs in air
    fg.line(8, by + 1, 4, 15, p.dark);
    fg.set(4, 15, p.hoof);
    fg.line(7, by + 1, 5, 16, p.mid);
    fg.set(5, 16, p.hoof);

    // Reaching forelegs
    fg.line(15, by + 1, 20, 14, p.dark);
    fg.set(20, 14, p.hoof);
    fg.line(15, by + 2, 19, 15, p.mid);
    fg.set(19, 15, p.hoof);

    const hx = 18;
    const hy = 7;
    fg.line(15, by, 17, hy + 1, p.mid);
    fg.line(14, by, 16, hy + 2, p.lit);
    fg.set(15, by + 1, p.cream);
    drawStagHeadAndAntlers(fg, p, hx, hy, { earDy: 1 });
  } else if (sub === 3) {
    // Peak stretched airborne bound
    const by = 11;
    fg.set(4, by - 2 - (second ? 1 : 0), p.cream);
    fg.set(5, by - 1, p.dark);
    fg.ellipse(11.5, by, 5.0, 2.0, p.mid);
    fg.ellipse(11.5, by - 0.7, 3.9, 1.0, p.lit);
    fg.line(9, by + 2, 14, by + 2, p.cream);

    // Full hind extension & full forward foreleg reach
    fg.line(7, by + 1, 3, 14, p.dark);
    fg.set(3, 14, p.hoof);
    fg.line(7, by + 1, 4, 15, p.mid);
    fg.set(4, 15, p.hoof);

    fg.line(15, by + 1, 21, 14, p.dark);
    fg.set(21, 14, p.hoof);
    fg.line(15, by + 2, 20, 15, p.mid);
    fg.set(20, 15, p.hoof);

    const hx = 18;
    const hy = 7;
    fg.line(15, by, 17, hy + 1, p.mid);
    fg.line(14, by, 16, hy + 2, p.lit);
    fg.set(15, by + 1, p.cream);
    drawStagHeadAndAntlers(fg, p, hx, hy, { earDy: 1 });
  } else if (sub === 4) {
    // Descending reach toward landing
    const by = 12;
    fg.set(5, by - 2, p.cream);
    fg.set(6, by - 1, p.dark);
    fg.ellipse(11.5, by, 4.7, 2.2, p.mid);
    fg.ellipse(11.5, by - 0.8, 3.6, 1.1, p.lit);
    fg.line(9, by + 2, 14, by + 2, p.cream);

    // Hind legs swinging forward underneath
    fg.line(8, by + 2, 6, 17, p.dark);
    fg.set(6, 17, p.hoof);
    fg.line(8, by + 2, 7, 17, p.mid);
    fg.set(7, 17, p.hoof);

    // Forelegs dropping down to catch ground
    fg.line(15, by + 2, 18, 19, p.dark);
    fg.set(18, 19, p.hoof);
    fg.line(14, by + 2, 17, 19, p.mid);
    fg.set(17, 20, p.hoof);
    fg.set(14, by + 3, p.lit);

    const hx = 18;
    const hy = 8;
    fg.line(15, by, 17, hy + 1, p.mid);
    fg.line(14, by, 16, hy + 2, p.lit);
    fg.set(15, by + 1, p.cream);
    drawStagHeadAndAntlers(fg, p, hx, hy, { earDy: 1 });
  } else if (sub === 5) {
    // Front-hoof landing catch
    const by = 13;
    fg.set(6, by - 2, p.cream);
    fg.set(6, by - 1, p.dark);
    fg.ellipse(11.5, by, 4.5, 2.3, p.mid);
    fg.ellipse(11.5, by - 0.8, 3.5, 1.2, p.lit);
    fg.line(9, by + 2, 14, by + 2, p.cream);

    // Hind legs swinging under belly
    fg.line(9, by + 2, 9, 18, p.dark);
    fg.set(9, 18, p.hoof);
    fg.line(8, by + 2, 9, 19, p.mid);
    fg.set(9, 19, p.hoof);

    // Forelegs planted catching landing
    fg.line(15, by + 2, 17, 19, p.dark);
    fg.set(17, 20, p.hoof);
    fg.line(14, by + 2, 16, 19, p.mid);
    fg.set(16, 20, p.hoof);
    fg.set(14, by + 3, p.lit);

    const hx = 17;
    const hy = 9;
    fg.line(15, by, 16, hy + 1, p.mid);
    fg.line(14, by, 15, hy + 2, p.lit);
    fg.set(15, by + 1, p.cream);
    drawStagHeadAndAntlers(fg, p, hx, hy);
  } else if (sub === 6) {
    // Compact mid-gather (hind hooves sweeping forward under chest)
    const by = 14;
    fg.set(6, by - 2, p.cream);
    fg.set(6, by - 1, p.dark);
    fg.ellipse(11.5, by, 4.3, 2.4, p.mid);
    fg.ellipse(11.5, by - 0.8, 3.3, 1.2, p.lit);
    fg.line(9, by + 2, 14, by + 2, p.cream);

    fg.line(9, by + 2, 12, 19, p.dark);
    fg.set(12, 20, p.hoof);
    fg.line(8, by + 2, 11, 19, p.mid);
    fg.set(11, 20, p.hoof);

    fg.line(15, by + 2, 14, 19, p.dark);
    fg.set(14, 20, p.hoof);
    fg.line(14, by + 2, 13, 19, p.mid);
    fg.set(13, 20, p.hoof);

    const hx = 17;
    const hy = 9;
    fg.line(15, by, 16, hy + 1, p.mid);
    fg.line(14, by, 15, hy + 2, p.lit);
    fg.set(15, by + 1, p.cream);
    drawStagHeadAndAntlers(fg, p, hx, hy);
  } else {
    // Transition coil into next bound
    const by = 14;
    fg.set(6, by - 2, p.cream);
    fg.set(6, by - 1, p.dark);
    fg.ellipse(11.5, by, 4.4, 2.3, p.mid);
    fg.ellipse(11.5, by - 0.8, 3.4, 1.2, p.lit);
    fg.line(9, by + 2, 14, by + 2, p.cream);

    fg.line(9, by + 2, 11, 19, p.dark);
    fg.set(11, 20, p.hoof);
    fg.line(8, by + 2, 10, 19, p.mid);
    fg.set(10, 20, p.hoof);

    fg.line(15, by + 2, 16, 18, p.dark);
    fg.set(16, 19, p.hoof);
    fg.line(14, by + 2, 15, 18, p.mid);
    fg.set(15, 19, p.hoof);

    const hx = 17;
    const hy = 8;
    fg.line(15, by, 16, hy + 1, p.mid);
    fg.line(14, by, 15, hy + 2, p.lit);
    fg.set(15, by + 1, p.cream);
    drawStagHeadAndAntlers(fg, p, hx, hy, { earDy: second ? 0 : 1 });
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDeerStagIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.deerStag;

  // Upright, alert stag with planted hooves, small ear flick, subtle breathing,
  // and a brief look-around mid-cycle (frames 7..11) before returning cleanly to neutral.
  const breath = frame >= 3 && frame <= 6 ? 1 : 0;
  const blink = frame === 5 || frame === 14;
  const earTwitch = frame === 2 || frame === 10 || frame === 13 ? -1 : 0;
  const tailUp = frame === 6 || frame === 7 ? -1 : 0;
  const lookScan = frame >= 8 && frame <= 10;
  const alertLift = frame >= 7 && frame <= 11;

  const by = 13;
  const legs = [
    { x: 9, far: true },
    { x: 15, far: true },
    { x: 8, far: false },
    { x: 14, far: false },
  ];
  for (const lg of legs) {
    fg.line(lg.x, by + 2, lg.x, 19, lg.far ? p.dark : p.mid);
    fg.set(lg.x, 20, p.hoof);
    if (!lg.far) fg.set(lg.x, by + 3, p.lit);
  }

  fg.set(6, by - 1 + tailUp, p.cream);
  fg.set(6, by + tailUp, p.dark);

  fg.ellipse(11.5, by, 4.6, 2.4 + (breath ? 0.2 : 0), p.mid);
  fg.ellipse(11.5, by - 0.8, 3.6, 1.2, p.lit);
  fg.line(9, by + 2 + (breath ? 0.3 : 0), 14, by + 2 + (breath ? 0.3 : 0), p.cream);

  const hx = lookScan ? 16 : 17;
  const hy = alertLift ? 7 : 8;
  fg.line(15, by, hx - 1, hy + 1, p.mid);
  fg.line(14, by, hx - 2, hy + 2, p.lit);
  fg.set(15, by + 1, p.cream);

  drawStagHeadAndAntlers(fg, p, hx, hy, {
    blink,
    earDy: earTwitch,
    muzzleDx: lookScan ? 2 : 2,
    eyeDx: lookScan ? 1 : 0,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawDoeHead(
  fg: PixelGrid,
  p: typeof WPAL.deerDoe,
  hx: number,
  hy: number,
  opts?: {
    tiltedEar?: boolean;
    blink?: boolean;
    earDy?: number;
    muzzleDy?: number;
    eyeDx?: number;
  }
) {
  const tiltedEar = opts?.tiltedEar ?? false;
  const blink = opts?.blink ?? false;
  const earDy = opts?.earDy ?? 0;
  const muzzleDy = opts?.muzzleDy ?? 0;
  const eyeDx = opts?.eyeDx ?? 0;

  fg.ellipse(hx - 0.2, hy, 2.0, 1.4, p.lit);
  fg.set(hx + 2, hy + muzzleDy, p.mid);
  fg.set(hx + 2, hy + 1 + muzzleDy, p.dark);
  if (!blink) fg.set(hx + eyeDx, hy, p.eye);

  if (tiltedEar) {
    // Forward-angled ear when lowering head to graze
    fg.line(hx - 1, hy - 1, hx - 2, hy - 3 + earDy, p.mid);
    fg.set(hx - 1, hy - 2 + earDy, p.cream);
  } else {
    // Exact reference upright doe ear
    fg.line(hx - 2, hy - 1, hx - 3, hy - 3 + earDy, p.mid);
    fg.set(hx - 2, hy - 2 + earDy, p.cream);
  }
}

function drawDoeSpots(fg: PixelGrid, p: typeof WPAL.deerDoe, by: number) {
  fg.set(9, by - 1, p.spot);
  fg.set(11, by, p.spot);
  fg.set(13, by - 1, p.spot);
}

function drawAnimalDeerDoeRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.deerDoe;

  // Two unhurried 8-frame walk cycles across 16 frames
  const stride = ((frame % 8) / 8) * Math.PI * 2;
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.8);
  const headBob = Math.round(Math.max(0, Math.sin(stride + 0.5)) * 0.8);
  const shoulderLift = Math.cos(stride + Math.PI * 0.65) > 0.2 ? -1 : 0;
  const earOff = frame === 3 || frame === 11 ? -1 : 0;
  const blink = frame === 10;
  const by = 13 - bob;

  function drawLeg(hipX: number, hipY: number, phaseOffset: number, far: boolean) {
    const swing = Math.sin(stride + phaseOffset) * 2.1;
    const lift = Math.max(0, Math.cos(stride + phaseOffset)) * 1.4;
    const footX = Math.round(hipX + swing);
    const footY = Math.round(20 - lift);
    const col = far ? p.dark : p.mid;
    fg.line(hipX, hipY, footX, footY - 1, col);
    fg.set(footX, footY, p.hoof);
    if (!far) fg.set(hipX, hipY + 1, p.lit);
  }

  // Far legs (4-beat unhurried walk)
  drawLeg(9, by + 2, Math.PI, true);
  drawLeg(15, by + 2, Math.PI * 1.65, true);

  // Tail & spotted torso
  fg.set(6, by - 1, p.cream);
  fg.set(6, by, p.dark);

  fg.ellipse(11.5, by, 4.5, 2.4, p.mid);
  fg.ellipse(11.5, by - 0.8, 3.6, 1.2, p.lit);
  fg.line(9, by + 2, 14, by + 2, p.cream);
  drawDoeSpots(fg, p, by);

  // Subtle shoulder movement highlight
  fg.set(14, by + shoulderLift, p.lit);

  // Near legs
  drawLeg(8, by + 2, 0, false);
  drawLeg(14, by + 2, Math.PI * 0.65, false);

  const hx = 17;
  const hy = Math.round(by - 5 + headBob * 0.5);
  fg.line(15, by, 16, hy + 1, p.mid);
  fg.line(14, by, 15, hy + 2, p.lit);
  fg.set(15, by + 1, p.cream);

  drawDoeHead(fg, p, hx, hy, { blink, earDy: earOff });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDeerDoeGraze(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.deerDoe;

  // Planted hooves at y=20 across all 16 frames:
  // 0: upright -> 1..3: lower head -> 4..8: small bites -> 9..12: chew & lift -> 13..15: brief upright check & settle
  const by = 13;
  const legs = [
    { x: 9, far: true },
    { x: 15, far: true },
    { x: 8, far: false },
    { x: 14, far: false },
  ];
  for (const lg of legs) {
    fg.line(lg.x, by + 2, lg.x, 19, lg.far ? p.dark : p.mid);
    fg.set(lg.x, 20, p.hoof);
    if (!lg.far) fg.set(lg.x, by + 3, p.lit);
  }

  const tailUp = frame === 2 || frame === 9 ? -1 : 0;
  fg.set(6, by - 1 + tailUp, p.cream);
  fg.set(6, by + tailUp, p.dark);

  fg.ellipse(11.5, by, 4.5, 2.4, p.mid);
  fg.ellipse(11.5, by - 0.8, 3.6, 1.2, p.lit);
  fg.line(9, by + 2, 14, by + 2, p.cream);
  drawDoeSpots(fg, p, by);

  let hx = 17;
  let hy = 8;
  let tiltedEar = false;
  let muzzleDy = 0;
  let earDy = 0;
  let blink = false;

  if (frame === 0) {
    hx = 17;
    hy = 8;
  } else if (frame === 1) {
    hx = 17;
    hy = 10;
  } else if (frame === 2) {
    hx = 18;
    hy = 13;
    tiltedEar = true;
    muzzleDy = 1;
  } else if (frame === 3) {
    hx = 19;
    hy = 16;
    tiltedEar = true;
    muzzleDy = 1;
  } else if (frame === 4 || frame === 6 || frame === 8) {
    // Small bites at browse level
    hx = 19;
    hy = 18;
    tiltedEar = true;
    muzzleDy = 1;
  } else if (frame === 5 || frame === 7) {
    // Nibble lift between bites
    hx = 19;
    hy = 17;
    tiltedEar = true;
    muzzleDy = 1;
  } else if (frame === 9) {
    // Lift slightly to chew
    hx = 18;
    hy = 14;
    tiltedEar = true;
    muzzleDy = 1;
  } else if (frame === 10) {
    hx = 18;
    hy = 12;
    tiltedEar = true;
  } else if (frame === 11) {
    hx = 17;
    hy = 11;
    tiltedEar = true;
  } else if (frame === 12) {
    hx = 17;
    hy = 9;
  } else if (frame === 13) {
    hx = 17;
    hy = 8;
  } else if (frame === 14) {
    hx = 17;
    hy = 7;
    earDy = -1;
  } else {
    // Frame 15: calm blink settle leading cleanly into frame 0
    hx = 17;
    hy = 8;
    blink = true;
  }

  fg.line(15, by, hx - 1, hy + 1, p.mid);
  fg.line(14, by, hx - 2, hy + 1, p.lit);
  fg.set(15, by + 1, p.cream);

  drawDoeHead(fg, p, hx, hy, { tiltedEar, blink, earDy, muzzleDy });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDeerDoeRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.deerDoe;

  // Settled resting pose only (no lying-down or standing-up transitions).
  // Distinctly lower silhouette than idle on the same y=20 ground anchor.
  let breath = 0;
  if (frame >= 1 && frame <= 2) breath = 0.2;
  else if (frame >= 3 && frame <= 8) breath = 0.35;
  else if (frame >= 9 && frame <= 11) breath = 0.2;

  const blink = frame === 5 || frame === 6 || frame === 13;
  const earFlick = frame === 10 || frame === 15 ? -1 : 0;

  const by = 17.4;

  // Relaxed tail
  fg.set(6, 17, p.cream);
  fg.set(6, 18, p.dark);

  // Lowered torso resting along y=20 with doe markings
  fg.ellipse(11.5, by, 4.6, 2.3 + breath, p.mid);
  fg.ellipse(11.5, by - 0.8 - breath * 0.4, 3.6, 1.2 + breath * 0.4, p.lit);
  fg.line(9, 19, 14, 19, p.cream);
  drawDoeSpots(fg, p, Math.round(by));

  // Folded legs tucked cleanly beneath body on y=20
  fg.line(8, 19, 10, 20, p.dark);
  fg.set(9, 18, p.lit);
  fg.set(10, 20, p.hoof);

  fg.line(15, 18, 14, 20, p.mid);
  fg.line(14, 20, 16, 20, p.dark);
  fg.set(15, 19, p.lit);
  fg.set(16, 20, p.hoof);

  // Relaxed neck & antlerless head
  const hx = 17;
  const hy = frame === 14 ? 14 : 13;
  fg.line(15, 17, 16, hy + 1, p.mid);
  fg.line(14, 17, 15, hy + 2, p.lit);
  fg.set(15, 18, p.cream);

  drawDoeHead(fg, p, hx, hy, { blink, earDy: earFlick });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDeerDoeFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.deerDoe;

  // Two springing escape gallop cycles across 16 frames (8 frames per bound), animated in place.
  const sub = frame % 8;
  const second = frame >= 8;

  if (sub === 0) {
    // Deep coiled hind-gather / launch prep
    const by = 14;
    fg.set(6, by - 2, p.cream);
    fg.set(6, by - 1, p.dark);
    fg.ellipse(11.5, by, 4.3, 2.3, p.mid);
    fg.ellipse(11.5, by - 0.8, 3.4, 1.2, p.lit);
    fg.line(9, by + 2, 14, by + 2, p.cream);
    drawDoeSpots(fg, p, by);

    fg.line(10, by + 2, 11, 19, p.dark);
    fg.set(11, 20, p.hoof);
    fg.line(9, by + 2, 10, 19, p.mid);
    fg.set(10, 20, p.hoof);
    fg.set(9, by + 3, p.lit);

    fg.line(15, by + 2, 17, 18, p.dark);
    fg.set(17, 18, p.hoof);
    fg.line(14, by + 2, 16, 17, p.mid);
    fg.set(16, 18, p.hoof);
    fg.set(14, by + 3, p.lit);

    const hx = 17;
    const hy = 8;
    fg.line(15, by, 16, hy + 1, p.mid);
    fg.line(14, by, 15, hy + 2, p.lit);
    fg.set(15, by + 1, p.cream);
    drawDoeHead(fg, p, hx, hy, { earDy: 1 });
  } else if (sub === 1) {
    // Strong hind-leg push off ground, forelegs reaching forward
    const by = 12;
    fg.set(5, by - 2, p.cream);
    fg.set(6, by - 1, p.dark);
    fg.ellipse(11.5, by, 4.6, 2.2, p.mid);
    fg.ellipse(11.5, by - 0.8, 3.6, 1.1, p.lit);
    fg.line(9, by + 2, 14, by + 2, p.cream);
    drawDoeSpots(fg, p, by);

    fg.line(8, by + 2, 6, 19, p.dark);
    fg.set(6, 20, p.hoof);
    fg.line(8, by + 2, 7, 19, p.mid);
    fg.set(7, 20, p.hoof);
    fg.set(8, by + 3, p.lit);

    fg.line(15, by + 1, 19, 15, p.dark);
    fg.set(19, 15, p.hoof);
    fg.line(14, by + 2, 18, 16, p.mid);
    fg.set(18, 16, p.hoof);
    fg.set(14, by + 2, p.lit);

    const hx = 18;
    const hy = 7;
    fg.line(15, by, 17, hy + 1, p.mid);
    fg.line(14, by, 16, hy + 2, p.lit);
    fg.set(15, by + 1, p.cream);
    drawDoeHead(fg, p, hx, hy, { earDy: 1 });
  } else if (sub === 2) {
    // Early springing airborne rise
    const by = 10.6;
    fg.set(4, Math.round(by - 2), p.cream);
    fg.set(5, Math.round(by - 1), p.dark);
    fg.ellipse(11.5, by, 4.8, 2.1, p.mid);
    fg.ellipse(11.5, by - 0.7, 3.7, 1.0, p.lit);
    fg.line(9, Math.round(by + 2), 14, Math.round(by + 2), p.cream);
    drawDoeSpots(fg, p, Math.round(by));

    fg.line(8, Math.round(by + 1), 4, 15, p.dark);
    fg.set(4, 15, p.hoof);
    fg.line(7, Math.round(by + 1), 5, 16, p.mid);
    fg.set(5, 16, p.hoof);

    fg.line(15, Math.round(by + 1), 20, 14, p.dark);
    fg.set(20, 14, p.hoof);
    fg.line(15, Math.round(by + 2), 19, 15, p.mid);
    fg.set(19, 15, p.hoof);

    const hx = 18;
    const hy = 6.5;
    fg.line(15, Math.round(by), 17, Math.round(hy + 1), p.mid);
    fg.line(14, Math.round(by), 16, Math.round(hy + 2), p.lit);
    fg.set(15, Math.round(by + 1), p.cream);
    drawDoeHead(fg, p, hx, Math.round(hy), { earDy: 1 });
  } else if (sub === 3) {
    // Peak stretched airborne suspension
    const by = 10;
    fg.set(4, by - 2 - (second ? 1 : 0), p.cream);
    fg.set(5, by - 1, p.dark);
    fg.ellipse(11.5, by, 4.9, 2.0, p.mid);
    fg.ellipse(11.5, by - 0.7, 3.8, 1.0, p.lit);
    fg.line(9, by + 2, 14, by + 2, p.cream);
    drawDoeSpots(fg, p, by);

    fg.line(7, by + 1, 3, 14, p.dark);
    fg.set(3, 14, p.hoof);
    fg.line(7, by + 1, 4, 15, p.mid);
    fg.set(4, 15, p.hoof);

    fg.line(15, by + 1, 21, 14, p.dark);
    fg.set(21, 14, p.hoof);
    fg.line(15, by + 2, 20, 15, p.mid);
    fg.set(20, 15, p.hoof);

    const hx = 18;
    const hy = 6;
    fg.line(15, by, 17, hy + 1, p.mid);
    fg.line(14, by, 16, hy + 2, p.lit);
    fg.set(15, by + 1, p.cream);
    drawDoeHead(fg, p, hx, hy, { earDy: 1 });
  } else if (sub === 4) {
    // Descending reach toward catch
    const by = 11.6;
    fg.set(5, Math.round(by - 2), p.cream);
    fg.set(6, Math.round(by - 1), p.dark);
    fg.ellipse(11.5, by, 4.6, 2.2, p.mid);
    fg.ellipse(11.5, by - 0.8, 3.6, 1.1, p.lit);
    fg.line(9, Math.round(by + 2), 14, Math.round(by + 2), p.cream);
    drawDoeSpots(fg, p, Math.round(by));

    fg.line(8, Math.round(by + 2), 6, 17, p.dark);
    fg.set(6, 17, p.hoof);
    fg.line(8, Math.round(by + 2), 7, 17, p.mid);
    fg.set(7, 17, p.hoof);

    fg.line(15, Math.round(by + 2), 18, 19, p.dark);
    fg.set(18, 19, p.hoof);
    fg.line(14, Math.round(by + 2), 17, 19, p.mid);
    fg.set(17, 20, p.hoof);
    fg.set(14, Math.round(by + 3), p.lit);

    const hx = 18;
    const hy = 7.5;
    fg.line(15, Math.round(by), 17, Math.round(hy + 1), p.mid);
    fg.line(14, Math.round(by), 16, Math.round(hy + 2), p.lit);
    fg.set(15, Math.round(by + 1), p.cream);
    drawDoeHead(fg, p, hx, Math.round(hy), { earDy: 1 });
  } else if (sub === 5) {
    // Front-hoof landing catch
    const by = 13;
    fg.set(6, by - 2, p.cream);
    fg.set(6, by - 1, p.dark);
    fg.ellipse(11.5, by, 4.4, 2.3, p.mid);
    fg.ellipse(11.5, by - 0.8, 3.4, 1.2, p.lit);
    fg.line(9, by + 2, 14, by + 2, p.cream);
    drawDoeSpots(fg, p, by);

    fg.line(9, by + 2, 9, 18, p.dark);
    fg.set(9, 18, p.hoof);
    fg.line(8, by + 2, 9, 19, p.mid);
    fg.set(9, 19, p.hoof);

    fg.line(15, by + 2, 17, 19, p.dark);
    fg.set(17, 20, p.hoof);
    fg.line(14, by + 2, 16, 19, p.mid);
    fg.set(16, 20, p.hoof);
    fg.set(14, by + 3, p.lit);

    const hx = 17;
    const hy = 9;
    fg.line(15, by, 16, hy + 1, p.mid);
    fg.line(14, by, 15, hy + 2, p.lit);
    fg.set(15, by + 1, p.cream);
    drawDoeHead(fg, p, hx, hy);
  } else if (sub === 6) {
    // Tight mid-gather (hind legs sweeping under chest)
    const by = 14;
    fg.set(6, by - 2, p.cream);
    fg.set(6, by - 1, p.dark);
    fg.ellipse(11.5, by, 4.2, 2.4, p.mid);
    fg.ellipse(11.5, by - 0.8, 3.3, 1.2, p.lit);
    fg.line(9, by + 2, 14, by + 2, p.cream);
    drawDoeSpots(fg, p, by);

    fg.line(9, by + 2, 12, 19, p.dark);
    fg.set(12, 20, p.hoof);
    fg.line(8, by + 2, 11, 19, p.mid);
    fg.set(11, 20, p.hoof);

    fg.line(15, by + 2, 14, 19, p.dark);
    fg.set(14, 20, p.hoof);
    fg.line(14, by + 2, 13, 19, p.mid);
    fg.set(13, 20, p.hoof);

    const hx = 17;
    const hy = 9;
    fg.line(15, by, 16, hy + 1, p.mid);
    fg.line(14, by, 15, hy + 2, p.lit);
    fg.set(15, by + 1, p.cream);
    drawDoeHead(fg, p, hx, hy);
  } else {
    // Transition coil into next springing bound
    const by = 14;
    fg.set(6, by - 2, p.cream);
    fg.set(6, by - 1, p.dark);
    fg.ellipse(11.5, by, 4.3, 2.3, p.mid);
    fg.ellipse(11.5, by - 0.8, 3.4, 1.2, p.lit);
    fg.line(9, by + 2, 14, by + 2, p.cream);
    drawDoeSpots(fg, p, by);

    fg.line(9, by + 2, 11, 19, p.dark);
    fg.set(11, 20, p.hoof);
    fg.line(8, by + 2, 10, 19, p.mid);
    fg.set(10, 20, p.hoof);

    fg.line(15, by + 2, 16, 18, p.dark);
    fg.set(16, 19, p.hoof);
    fg.line(14, by + 2, 15, 18, p.mid);
    fg.set(15, 19, p.hoof);

    const hx = 17;
    const hy = 8;
    fg.line(15, by, 16, hy + 1, p.mid);
    fg.line(14, by, 15, hy + 2, p.lit);
    fg.set(15, by + 1, p.cream);
    drawDoeHead(fg, p, hx, hy, { earDy: second ? 0 : 1 });
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDeerDoeIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.deerDoe;

  // Upright, alert doe with planted hooves, small ear flick, subtle breathing,
  // and a brief look-around mid-cycle (frames 7..11) before returning cleanly to neutral.
  const breath = frame >= 3 && frame <= 6 ? 1 : 0;
  const blink = frame === 5 || frame === 14;
  const earTwitch = frame === 2 || frame === 10 || frame === 13 ? -1 : 0;
  const tailUp = frame === 6 || frame === 7 ? -1 : 0;
  const lookScan = frame >= 8 && frame <= 10;
  const alertLift = frame >= 7 && frame <= 11;

  const by = 13;
  const legs = [
    { x: 9, far: true },
    { x: 15, far: true },
    { x: 8, far: false },
    { x: 14, far: false },
  ];
  for (const lg of legs) {
    fg.line(lg.x, by + 2, lg.x, 19, lg.far ? p.dark : p.mid);
    fg.set(lg.x, 20, p.hoof);
    if (!lg.far) fg.set(lg.x, by + 3, p.lit);
  }

  fg.set(6, by - 1 + tailUp, p.cream);
  fg.set(6, by + tailUp, p.dark);

  fg.ellipse(11.5, by, 4.5, 2.4 + (breath ? 0.2 : 0), p.mid);
  fg.ellipse(11.5, by - 0.8, 3.6, 1.2, p.lit);
  fg.line(9, by + 2 + (breath ? 0.3 : 0), 14, by + 2 + (breath ? 0.3 : 0), p.cream);
  drawDoeSpots(fg, p, by);

  const hx = lookScan ? 16 : 17;
  const hy = alertLift ? 7 : 8;
  fg.line(15, by, hx - 1, hy + 1, p.mid);
  fg.line(14, by, hx - 2, hy + 2, p.lit);
  fg.set(15, by + 1, p.cream);

  drawDoeHead(fg, p, hx, hy, {
    blink,
    earDy: earTwitch,
    eyeDx: lookScan ? 1 : 0,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function clipGridToWaterline(fg: PixelGrid, maxContentY = 10) {
  for (let y = maxContentY + 1; y < fg.h; y++) {
    for (let x = 0; x < fg.w; x++) {
      const i = (y * fg.w + x) * 4;
      fg.data[i] = 0;
      fg.data[i + 1] = 0;
      fg.data[i + 2] = 0;
      fg.data[i + 3] = 0;
    }
  }
}

function drawMallardBodyAndHead(
  fg: PixelGrid,
  p: typeof WPAL.mallard,
  opts: {
    bx?: number;
    by: number;
    ry?: number;
    tailX?: number;
    tailY?: number;
    wingDy?: number;
    hx?: number;
    hy?: number;
    billOpen?: boolean;
    blink?: boolean;
    headTurn?: boolean;
  }
) {
  const bx = opts.bx ?? 7.5;
  const by = opts.by;
  const ry = opts.ry ?? 1.8;
  const tailX = opts.tailX ?? 3;
  const tailY = opts.tailY ?? Math.round(by - 1);
  const wingDy = opts.wingDy ?? 0;
  const hx = opts.hx ?? 10.5;
  const hy = opts.hy ?? by - 3;

  // Tail feathers
  fg.set(tailX, tailY, p.bodyDark);
  fg.set(tailX + 1, tailY + 1, p.bodyMid);

  // Body, folded wing, and chestnut breast markings
  fg.ellipse(bx, by, 3.2, ry, p.bodyMid);
  fg.ellipse(bx - 0.5, by - 0.8 + wingDy, 2.2, 0.9, p.bodyLit);
  fg.set(Math.round(bx - 1.5), Math.round(by + 1 + wingDy * 0.5), p.bodyDark);
  fg.set(Math.round(bx + 1.5), Math.round(by + 1), p.chest);
  fg.set(Math.round(bx + 2.5), Math.round(by), p.chest);
  fg.set(Math.round(bx + 2.5), Math.round(by + 1), p.chest);

  // White neck ring
  const ringX = Math.round(hx - 1.5);
  fg.set(ringX, Math.round(by - 1), p.ring);
  fg.set(ringX + 1, Math.round(by - 1), p.ring);

  // Green head, eye, and yellow bill
  fg.ellipse(hx, hy, 1.6, 1.5, p.headMid);
  fg.set(hx - 0.5, hy - 1, p.headLit);
  if (opts.headTurn) {
    fg.set(hx + 0.5, hy, p.headDark);
    if (!opts.blink) fg.set(hx, hy, p.eye);
    fg.set(Math.round(hx + 1), Math.round(hy), p.bill);
    fg.set(Math.round(hx + 2), Math.round(hy), p.bill);
  } else {
    if (!opts.blink) fg.set(hx + 0.5, hy, p.eye);
    fg.set(Math.round(hx + 1.5), Math.round(hy), p.bill);
    fg.set(Math.round(hx + 2.5), Math.round(hy), p.bill);
    if (opts.billOpen) {
      fg.set(Math.round(hx + 2.5), Math.round(hy + 1), p.bill);
    }
  }
}

function drawAnimalDuckMallardIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.mallard;

  // Alert on the bank with planted feet at y=13, folded wings, blink & brief head turn. No steps.
  const breath = frame >= 4 && frame <= 7 ? 0.15 : frame === 15 ? 0.08 : 0;
  const blink = frame === 3 || frame === 13;
  const tailWag = frame === 6 || frame === 14 ? -1 : 0;
  const headTurn = frame >= 8 && frame <= 10;

  fg.set(7, 13, p.bill);
  fg.set(9, 13, p.bill);

  const by = 10;
  drawMallardBodyAndHead(fg, p, {
    by,
    ry: 2.0 + breath,
    tailY: by - 1 + tailWag,
    hx: headTurn ? 10 : 10.5,
    hy: by - 3,
    blink,
    headTurn,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckMallardWalk(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.mallard;

  // Relaxed waddle with alternating webbed feet on ground anchor y=13 and gentle wing/body roll.
  // Horizontal body center stays aligned at bx=7.5 to prevent shore snap when entering swim.
  const step = frame % 8;
  const second = frame >= 8;

  let leftX = 7;
  let rightX = 9;
  let leftY = 13;
  let rightY = 13;
  let bob = 0;
  let wingRoll = 0;
  let tailUp = 0;

  if (step === 0) {
    leftX = 7;
    rightX = 9;
  } else if (step === 1) {
    leftX = 8;
    leftY = 12;
    rightX = 9;
    bob = 0.5;
    wingRoll = -0.3;
  } else if (step === 2) {
    leftX = 8;
    leftY = 12;
    rightX = 8;
    bob = 1;
    tailUp = -1;
  } else if (step === 3) {
    leftX = 8;
    rightX = 7;
    bob = 0;
    wingRoll = 0.2;
  } else if (step === 4) {
    leftX = 7;
    rightX = 9;
    bob = 0;
  } else if (step === 5) {
    leftX = 6;
    rightX = 9;
    rightY = 12;
    bob = 0.5;
    wingRoll = 0.4;
  } else if (step === 6) {
    leftX = 6;
    rightX = 10;
    rightY = 12;
    bob = 1;
    tailUp = -1;
  } else {
    leftX = 7;
    rightX = 10;
    bob = 0;
    wingRoll = -0.2;
  }

  fg.set(leftX, leftY, p.bill);
  fg.set(rightX, rightY, p.bill);

  const by = 10 - bob;
  drawMallardBodyAndHead(fg, p, {
    by,
    ry: 2.0,
    tailY: Math.round(by - 1 + tailUp),
    wingDy: wingRoll,
    hx: 10.5,
    hy: by - 3,
    blink: frame === 11,
    billOpen: second && step === 4,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckMallardFloat(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.mallard;

  // Calm upright water rest with folded wings and gentle buoyancy bob; waterline fixed at y=10.
  let bob = 0;
  if (frame >= 3 && frame <= 5) bob = 0.5;
  else if (frame >= 9 && frame <= 11) bob = -0.35;
  else if (frame === 12 || frame === 13) bob = 0.5;
  else if (frame === 14) bob = 0.35;

  const by = 9 + bob;
  const blink = frame === 6 || frame === 15;
  const tailMotion = frame === 10 ? -1 : 0;

  drawMallardBodyAndHead(fg, p, {
    by,
    ry: 1.8,
    tailY: Math.round(by - 1 + tailMotion),
    hx: 10.5,
    hy: by - 3,
    blink,
  });

  clipGridToWaterline(fg, 10);
  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckMallardSwim(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.mallard;

  // Steady paddle with level body at waterline y=10, subtle head bob, and small tail motion.
  // Feet stay submerged; no baked wake or ripples.
  const sub = frame % 8;
  const headBobY = sub === 2 || sub === 3 ? 0.5 : 0;
  const headReachX = sub === 1 || sub === 2 ? 0.3 : 0;
  const tailMotion = sub === 4 || sub === 5 ? -1 : 0;
  const blink = frame === 12;
  const billOpen = frame === 11;

  const by = 9;
  drawMallardBodyAndHead(fg, p, {
    by,
    ry: 1.8,
    tailY: by - 1 + tailMotion,
    hx: 10.5 + headReachX,
    hy: by - 3 + headBobY,
    blink,
    billOpen,
  });

  clipGridToWaterline(fg, 10);
  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckMallardFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.mallard;

  // On-water dabbling loop aligned to waterline y=10 and bx=7.5:
  // 0: float -> 1..2: lower bill to water -> 3..4: dip head & tip tail up ->
  // 5..7: dabble upended -> 8..10: lift head out -> 11..15: swallow & settle to float.
  if (frame >= 5 && frame <= 7) {
    // Upended dabble pose: tail tipped high, head submerged below waterline y=10
    const wiggle = frame === 6 ? -0.4 : 0;
    const rearY = 8.4 + wiggle;
    fg.set(3, Math.round(rearY - 4), p.bodyDark);
    fg.set(4, Math.round(rearY - 3), p.bodyMid);

    fg.ellipse(6.8, rearY, 2.5, 2.0, p.bodyMid);
    fg.ellipse(6.5, rearY - 0.8, 1.7, 1.0, p.bodyLit);
    fg.set(6, Math.round(rearY + 1), p.bodyDark);
    fg.set(8, Math.round(rearY + 1), p.chest);
    fg.set(9, Math.round(rearY + 1), p.chest);
    fg.set(9, Math.round(rearY + 2), p.ring);
  } else if (frame === 4 || frame === 8) {
    // Tipping into / emerging from upended dabble
    const emerging = frame === 8;
    const by = 8.8;
    fg.set(3, 6, p.bodyDark);
    fg.set(4, 7, p.bodyMid);

    fg.ellipse(7.2, by, 2.9, 1.9, p.bodyMid);
    fg.ellipse(6.9, by - 0.8, 2.0, 0.9, p.bodyLit);
    fg.set(6, 10, p.bodyDark);
    fg.set(9, 10, p.chest);
    fg.set(10, 9, p.chest);
    fg.set(10, 10, p.chest);

    fg.set(9, 9, p.ring);
    fg.set(10, 8, p.ring);
    fg.ellipse(10.8, emerging ? 8.8 : 9.4, 1.5, 1.4, p.headMid);
    fg.set(10, emerging ? 8 : 9, p.headLit);
  } else if (frame === 3) {
    // Dipping head into water surface
    const by = 9.2;
    fg.set(3, 7, p.bodyDark);
    fg.set(4, 8, p.bodyMid);

    fg.ellipse(7.4, by, 3.1, 1.8, p.bodyMid);
    fg.ellipse(7.0, by - 0.8, 2.1, 0.9, p.bodyLit);
    fg.set(6, 10, p.bodyDark);
    fg.set(9, 10, p.chest);
    fg.set(10, 9, p.chest);
    fg.set(10, 10, p.chest);

    fg.set(9, 8, p.ring);
    fg.set(10, 8, p.ring);
    fg.ellipse(11, 8.8, 1.6, 1.4, p.headMid);
    fg.set(10.5, 8, p.headLit);
    fg.set(11.5, 9, p.eye);
    fg.set(12.5, 10, p.bill);
  } else if (frame === 2 || frame === 9) {
    // Bill touching surface level
    const by = 9;
    drawMallardBodyAndHead(fg, p, {
      by,
      ry: 1.8,
      tailY: by - 1,
      hx: 11,
      hy: 7.5,
    });
    fg.set(12, 9, p.bill);
    fg.set(13, 10, p.bill);
  } else if (frame === 1 || frame === 10) {
    // Lowering / raising head
    const by = 9;
    drawMallardBodyAndHead(fg, p, {
      by,
      ry: 1.8,
      tailY: by - 1,
      hx: 10.8,
      hy: 6.7,
    });
  } else {
    // Frames 0, 11..15: upright floating pose with swallow/blink before looping to 0
    const bob = frame === 12 || frame === 13 ? 0.5 : 0;
    const by = 9 + bob;
    drawMallardBodyAndHead(fg, p, {
      by,
      ry: 1.8,
      tailY: Math.round(by - 1 + (frame === 13 ? -1 : 0)),
      hx: 10.5,
      hy: by - 3,
      billOpen: frame === 11,
      blink: frame === 14 || frame === 15,
    });
  }

  clipGridToWaterline(fg, 10);
  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckMallardRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.mallard;

  // Settled resting pose on the bank (ground anchor y=13, visibly lower than land idle).
  // Feet tucked underneath belly; head nestled low toward folded wing with subtle breathing.
  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.25;
  else if (frame >= 5 && frame <= 8) breath = 0.55;
  else if (frame >= 9 && frame <= 11) breath = 0.25;

  const blink = frame === 5 || frame === 6 || frame === 13;
  const headSettle = (frame >= 5 && frame <= 8) || frame === 15 ? 0.25 : 0;

  const by = 11.3;
  // Tucked underside feathers along ground line y=13
  fg.set(6, 13, p.bodyDark);
  fg.set(7, 13, p.bodyDark);
  fg.set(8, 13, p.bodyDark);

  // Tail resting low
  fg.set(3, 11, p.bodyDark);
  fg.set(4, 11, p.bodyMid);

  // Settled body & folded wing
  fg.ellipse(7.5, by, 3.3, 1.8 + breath, p.bodyMid);
  fg.ellipse(6.9, by - 0.7 - breath * 0.4, 2.2, 0.9, p.bodyLit);
  fg.set(6, 12, p.bodyDark);
  fg.set(9, 12, p.chest);
  fg.set(10, 11, p.chest);
  fg.set(10, 12, p.chest);

  // Low nestled white ring & head pulled back toward folded wing
  fg.set(9, 10, p.ring);
  fg.set(10, 10, p.ring);

  const hx = 9.5;
  const hy = 8.9 + headSettle;
  fg.ellipse(hx, hy, 1.6, 1.4, p.headMid);
  fg.set(hx - 0.5, hy - 1, p.headLit);
  if (!blink) fg.set(hx + 0.5, hy, p.eye);

  // Bill tucked neatly along chest/shoulder line
  fg.set(11, Math.round(hy + 0.5), p.bill);
  fg.set(12, Math.round(hy + 1), p.bill);

  // Ensure bottom stays cleanly on y=13 ground anchor
  clipGridToWaterline(fg, 13);
  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckMallardFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.mallard;

  // Fast water escape: forward lean & rapid 4-frame paddling surge (4 strokes per 16 frames).
  // Stays on water surface (waterline y=10), no takeoff/flight, no baked wake.
  const sub = frame % 4;
  const by = sub === 2 ? 8.4 : sub === 1 ? 8.7 : sub === 3 ? 8.8 : 9.1;
  const tailLift = sub === 2 ? -2 : sub === 0 ? 0 : -1;
  const tailX = sub === 1 || sub === 2 ? 2 : 3;

  // Tail tilted up from rapid paddling drive
  fg.set(tailX, Math.round(by + tailLift), p.bodyDark);
  fg.set(tailX + 1, Math.round(by + tailLift + 1), p.bodyMid);

  // Forward-leaning body & braced wing
  fg.ellipse(7.5, by, 3.3, 1.7, p.bodyMid);
  fg.ellipse(7.1, by - 0.9, 2.3, 0.9, p.bodyLit);
  fg.set(6, Math.round(by + 0.5), p.bodyDark);
  fg.set(9, Math.round(by + 1), p.chest);
  fg.set(10, Math.round(by), p.chest);
  fg.set(10, Math.round(by + 1), p.chest);
  fg.set(11, Math.round(by), p.chest);

  // Forward-pitched neck ring & low sprinting head
  const hx = sub === 1 || sub === 2 ? 11.2 : 11.0;
  const hy = sub === 2 ? 6.4 : 7.0;
  fg.set(10, Math.round(by - 1), p.ring);
  fg.set(11, Math.round(by - 1), p.ring);

  fg.ellipse(hx, hy, 1.6, 1.4, p.headMid);
  fg.set(hx - 0.5, hy - 1, p.headLit);
  fg.set(hx + 0.5, hy, p.eye);

  // Alert forward bill (occasional alarm quack pulse)
  fg.set(Math.round(hx + 1.5), Math.round(hy), p.bill);
  fg.set(Math.round(hx + 2.5), Math.round(hy), p.bill);
  if (frame === 5 || frame === 6 || frame === 13) {
    fg.set(Math.round(hx + 2.5), Math.round(hy + 1), p.bill);
  }

  clipGridToWaterline(fg, 10);
  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawWhiteDuckBodyAndHead(
  fg: PixelGrid,
  p: typeof WPAL.pekin,
  opts: {
    bx?: number;
    by: number;
    ry?: number;
    tailX?: number;
    tailY?: number;
    wingDy?: number;
    hx?: number;
    hy?: number;
    billOpen?: boolean;
    blink?: boolean;
    headTurn?: boolean;
  }
) {
  const bx = opts.bx ?? 7.5;
  const by = opts.by;
  const ry = opts.ry ?? 1.8;
  const tailX = opts.tailX ?? 3;
  const tailY = opts.tailY ?? Math.round(by - 1);
  const wingDy = opts.wingDy ?? 0;
  const hx = opts.hx ?? 10.0;
  const hy = opts.hy ?? by - 3;

  // Tail feathers
  fg.set(tailX, tailY, p.mid);
  fg.set(tailX + 1, tailY + 1, p.lit);

  // Body & folded white wing (preserving Pekin plumage, no mallard markings)
  fg.ellipse(bx, by, 3.1, ry, p.mid);
  fg.ellipse(bx - 0.3, by - 0.7 + wingDy, 2.3, 1.0, p.lit);
  fg.set(Math.round(bx - 1.5), Math.round(by + 1 + wingDy * 0.5), p.dark);
  fg.set(Math.round(bx - 0.5), Math.round(by + 1), p.dark);

  // Neck shading & white head with orange bill
  fg.set(Math.round(hx - 1), Math.round(by - 1.5), p.mid);
  fg.ellipse(hx, hy, 1.7, 1.6, p.lit);

  if (opts.headTurn) {
    fg.set(Math.round(hx - 1), Math.round(hy), p.mid);
    if (!opts.blink) fg.set(Math.round(hx + 0.5), Math.round(hy), p.eye);
    fg.set(Math.round(hx + 1.5), Math.round(hy), p.bill);
    fg.set(Math.round(hx + 2.5), Math.round(hy), p.bill);
  } else {
    if (!opts.blink) fg.set(Math.round(hx + 1), Math.round(hy), p.eye);
    fg.set(Math.round(hx + 2), Math.round(hy), p.bill);
    fg.set(Math.round(hx + 3), Math.round(hy), p.bill);
    if (opts.billOpen) {
      fg.set(Math.round(hx + 3), Math.round(hy + 1), p.bill);
    }
  }
}

function drawAnimalDuckWhiteIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.pekin;

  // Upright alert on bank matching mallard idle timing & y=13 foot anchor. No steps.
  const breath = frame >= 4 && frame <= 7 ? 0.15 : frame === 15 ? 0.08 : 0;
  const blink = frame === 3 || frame === 13;
  const tailWag = frame === 6 || frame === 14 ? -1 : 0;
  const headTurn = frame >= 8 && frame <= 10;

  fg.set(7, 13, p.bill);
  fg.set(9, 13, p.bill);

  const by = 10;
  drawWhiteDuckBodyAndHead(fg, p, {
    by,
    ry: 2.0 + breath,
    tailY: by - 1 + tailWag,
    hx: headTurn ? 9.5 : 10,
    hy: by - 3,
    blink,
    headTurn,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckWhiteWalk(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.pekin;

  // Relaxed waddle matching mallard walk timing, y=13 ground anchor, and bx=7.5 center.
  const step = frame % 8;
  const second = frame >= 8;

  let leftX = 7;
  let rightX = 9;
  let leftY = 13;
  let rightY = 13;
  let bob = 0;
  let wingRoll = 0;
  let tailUp = 0;

  if (step === 0) {
    leftX = 7;
    rightX = 9;
  } else if (step === 1) {
    leftX = 8;
    leftY = 12;
    rightX = 9;
    bob = 0.5;
    wingRoll = -0.3;
  } else if (step === 2) {
    leftX = 8;
    leftY = 12;
    rightX = 8;
    bob = 1;
    tailUp = -1;
  } else if (step === 3) {
    leftX = 8;
    rightX = 7;
    bob = 0;
    wingRoll = 0.2;
  } else if (step === 4) {
    leftX = 7;
    rightX = 9;
    bob = 0;
  } else if (step === 5) {
    leftX = 6;
    rightX = 9;
    rightY = 12;
    bob = 0.5;
    wingRoll = 0.4;
  } else if (step === 6) {
    leftX = 6;
    rightX = 10;
    rightY = 12;
    bob = 1;
    tailUp = -1;
  } else {
    leftX = 7;
    rightX = 10;
    bob = 0;
    wingRoll = -0.2;
  }

  fg.set(leftX, leftY, p.bill);
  fg.set(rightX, rightY, p.bill);

  const by = 10 - bob;
  drawWhiteDuckBodyAndHead(fg, p, {
    by,
    ry: 2.0,
    tailY: Math.round(by - 1 + tailUp),
    wingDy: wingRoll,
    hx: 10,
    hy: by - 3,
    blink: frame === 11,
    billOpen: second && step === 4,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckWhiteFloat(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.pekin;

  // Calm upright water float matching mallard float waterline (y=10) & timing.
  let bob = 0;
  if (frame >= 3 && frame <= 5) bob = 0.5;
  else if (frame >= 9 && frame <= 11) bob = -0.35;
  else if (frame === 12 || frame === 13) bob = 0.5;
  else if (frame === 14) bob = 0.35;

  const by = 9 + bob;
  const blink = frame === 6 || frame === 15;
  const tailMotion = frame === 10 ? -1 : 0;

  drawWhiteDuckBodyAndHead(fg, p, {
    by,
    ry: 1.8,
    tailY: Math.round(by - 1 + tailMotion),
    hx: 10,
    hy: by - 3,
    blink,
  });

  clipGridToWaterline(fg, 10);
  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckWhiteSwim(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.pekin;

  // Steady surface paddle matching mallard swim waterline (y=10) & 8-frame stroke timing.
  const sub = frame % 8;
  const headBobY = sub === 2 || sub === 3 ? 0.5 : 0;
  const headReachX = sub === 1 || sub === 2 ? 0.3 : 0;
  const tailMotion = sub === 4 || sub === 5 ? -1 : 0;
  const blink = frame === 12;
  const billOpen = frame === 11;

  const by = 9;
  drawWhiteDuckBodyAndHead(fg, p, {
    by,
    ry: 1.8,
    tailY: by - 1 + tailMotion,
    hx: 10 + headReachX,
    hy: by - 3 + headBobY,
    blink,
    billOpen,
  });

  clipGridToWaterline(fg, 10);
  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckWhiteFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.pekin;

  // On-water dabbling loop matching mallard feed timing, waterline y=10, and bx=7.5.
  if (frame >= 5 && frame <= 7) {
    const wiggle = frame === 6 ? -0.4 : 0;
    const rearY = 8.4 + wiggle;
    fg.set(3, Math.round(rearY - 4), p.mid);
    fg.set(4, Math.round(rearY - 3), p.lit);

    fg.ellipse(6.8, rearY, 2.5, 2.0, p.mid);
    fg.ellipse(6.5, rearY - 0.8, 1.8, 1.0, p.lit);
    fg.set(6, Math.round(rearY + 1), p.dark);
    fg.set(8, Math.round(rearY + 1), p.mid);
    fg.set(9, Math.round(rearY + 1), p.lit);
  } else if (frame === 4 || frame === 8) {
    const emerging = frame === 8;
    const by = 8.8;
    fg.set(3, 6, p.mid);
    fg.set(4, 7, p.lit);

    fg.ellipse(7.2, by, 2.9, 1.9, p.mid);
    fg.ellipse(6.9, by - 0.8, 2.0, 0.9, p.lit);
    fg.set(6, 10, p.dark);
    fg.set(9, 10, p.mid);

    fg.ellipse(10.3, emerging ? 8.8 : 9.4, 1.6, 1.4, p.lit);
  } else if (frame === 3) {
    const by = 9.2;
    fg.set(3, 7, p.mid);
    fg.set(4, 8, p.lit);

    fg.ellipse(7.4, by, 3.0, 1.8, p.mid);
    fg.ellipse(7.1, by - 0.8, 2.1, 0.9, p.lit);
    fg.set(6, 10, p.dark);
    fg.set(9, 9, p.mid);

    fg.ellipse(10.5, 8.8, 1.6, 1.4, p.lit);
    fg.set(11.5, 9, p.eye);
    fg.set(12.5, 10, p.bill);
  } else if (frame === 2 || frame === 9) {
    const by = 9;
    drawWhiteDuckBodyAndHead(fg, p, {
      by,
      ry: 1.8,
      tailY: by - 1,
      hx: 10.5,
      hy: 7.5,
    });
    fg.set(12, 9, p.bill);
    fg.set(13, 10, p.bill);
  } else if (frame === 1 || frame === 10) {
    const by = 9;
    drawWhiteDuckBodyAndHead(fg, p, {
      by,
      ry: 1.8,
      tailY: by - 1,
      hx: 10.3,
      hy: 6.7,
    });
  } else {
    const bob = frame === 12 || frame === 13 ? 0.5 : 0;
    const by = 9 + bob;
    drawWhiteDuckBodyAndHead(fg, p, {
      by,
      ry: 1.8,
      tailY: Math.round(by - 1 + (frame === 13 ? -1 : 0)),
      hx: 10,
      hy: by - 3,
      billOpen: frame === 11,
      blink: frame === 14 || frame === 15,
    });
  }

  clipGridToWaterline(fg, 10);
  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckWhiteRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.pekin;

  // Settled low resting pose on bank (ground anchor y=13), matching mallard rest timing.
  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.25;
  else if (frame >= 5 && frame <= 8) breath = 0.55;
  else if (frame >= 9 && frame <= 11) breath = 0.25;

  const blink = frame === 5 || frame === 6 || frame === 13;
  const headSettle = (frame >= 5 && frame <= 8) || frame === 15 ? 0.25 : 0;

  const by = 11.3;
  // Tucked underside plumage along y=13
  fg.set(6, 13, p.dark);
  fg.set(7, 13, p.dark);
  fg.set(8, 13, p.dark);

  // Tail resting low
  fg.set(3, 11, p.mid);
  fg.set(4, 11, p.lit);

  // Settled white body & folded wing
  fg.ellipse(7.5, by, 3.2, 1.8 + breath, p.mid);
  fg.ellipse(7.0, by - 0.7 - breath * 0.4, 2.3, 0.9, p.lit);
  fg.set(6, 12, p.dark);
  fg.set(7, 12, p.dark);
  fg.set(9, 10, p.mid);

  // Head pulled low & nestled toward folded wing
  const hx = 9.2;
  const hy = 8.9 + headSettle;
  fg.ellipse(hx, hy, 1.7, 1.4, p.lit);
  if (!blink) fg.set(hx + 0.8, hy, p.eye);

  // Orange bill tucked neatly along shoulder/chest
  fg.set(11, Math.round(hy + 0.5), p.bill);
  fg.set(12, Math.round(hy + 1), p.bill);

  clipGridToWaterline(fg, 13);
  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckWhiteFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.pekin;

  // Fast surface swim escape matching mallard flee 4-frame stroke timing & waterline y=10.
  const sub = frame % 4;
  const by = sub === 2 ? 8.4 : sub === 1 ? 8.7 : sub === 3 ? 8.8 : 9.1;
  const tailLift = sub === 2 ? -2 : sub === 0 ? 0 : -1;
  const tailX = sub === 1 || sub === 2 ? 2 : 3;

  fg.set(tailX, Math.round(by + tailLift), p.mid);
  fg.set(tailX + 1, Math.round(by + tailLift + 1), p.lit);

  fg.ellipse(7.5, by, 3.2, 1.7, p.mid);
  fg.ellipse(7.1, by - 0.9, 2.3, 0.9, p.lit);
  fg.set(6, Math.round(by + 0.5), p.dark);

  // Forward-pitched neck & sprinting head
  const hx = sub === 1 || sub === 2 ? 10.8 : 10.6;
  const hy = sub === 2 ? 6.4 : 7.0;
  fg.set(10, Math.round(by - 1.5), p.mid);
  fg.ellipse(hx, hy, 1.6, 1.4, p.lit);
  fg.set(hx + 0.8, hy, p.eye);

  fg.set(Math.round(hx + 1.8), Math.round(hy), p.bill);
  fg.set(Math.round(hx + 2.8), Math.round(hy), p.bill);
  if (frame === 5 || frame === 6 || frame === 13) {
    fg.set(Math.round(hx + 2.8), Math.round(hy + 1), p.bill);
  }

  clipGridToWaterline(fg, 10);
  fg.outline(p.outline);
  return fg.toCanvas();
}

type WolfEarPose = 'alert' | 'flick' | 'forward' | 'relaxed' | 'pinned' | 'howl';
type WolfTailPose = 'low' | 'sway' | 'steady' | 'rest' | 'tucked';

function drawWolfLeg(
  fg: PixelGrid,
  p: typeof WPAL.wolf,
  hipX: number,
  hipY: number,
  footX: number,
  footY: number,
  far: boolean,
  isRear: boolean
) {
  const col = far ? p.dark : p.mid;
  const x0 = Math.round(hipX);
  const y0 = Math.round(hipY);
  const fx = Math.round(footX);
  const fy = Math.round(footY);
  const kneeX = isRear
    ? Math.round((x0 + fx) * 0.5 - 0.8)
    : Math.round((x0 + fx) * 0.5 + 0.3);
  const kneeY = Math.round((y0 + fy) * 0.5);

  // Thick upper thigh/shoulder segment tapering into sturdy lower leg & 2px paw
  fg.line(x0, y0, kneeX, kneeY, col);
  fg.line(x0 + 1, y0, kneeX + (isRear ? 0 : 1), kneeY, col);
  fg.line(kneeX, kneeY, fx, fy, col);
  if (!far) {
    fg.set(x0, y0 + 1, p.lit);
  }
  // Readable 2px wolf paw
  fg.set(fx, fy, col);
  fg.set(fx + 1, fy, far ? p.dark : p.lit);
}

function drawWolfTail(
  fg: PixelGrid,
  p: typeof WPAL.wolf,
  rumpX: number,
  rumpY: number,
  pose: WolfTailPose,
  dy = 0
) {
  const rx = Math.round(rumpX);
  const ry = Math.round(rumpY);
  if (pose === 'tucked') {
    // Fearful tucked tail curving tightly between hind legs
    fg.line(rx, ry + 1, rx - 2, ry + 3, p.dark);
    fg.line(rx - 2, ry + 3, rx, ry + 5, p.dark);
    fg.set(rx - 1, ry + 2, p.mid);
    return;
  }
  if (pose === 'rest') {
    // Low resting brush laid smoothly along the ground
    fg.line(rx, ry + 1, rx - 3, ry + 2, p.dark);
    fg.line(rx - 1, ry + 1, rx - 4, ry + 2, p.mid);
    fg.set(rx - 2, ry + 1, p.lit);
    fg.set(rx - 4, ry + 2, p.dark);
    return;
  }
  if (pose === 'steady') {
    // Low steady chase brush trailing cleanly behind
    fg.line(rx, ry, rx - 4, ry + 1 + dy, p.dark);
    fg.line(rx, ry + 1, rx - 3, ry + 2 + dy, p.mid);
    fg.set(rx - 2, ry + 1 + dy, p.lit);
    fg.set(rx - 4, ry + 1 + dy, p.dark);
    return;
  }
  // Low bushy wolf tail carried naturally down behind haunches
  fg.line(rx, ry, rx - 3, ry + 3 + dy, p.dark);
  fg.line(rx, ry + 1, rx - 3, ry + 4 + dy, p.mid);
  fg.line(rx - 1, ry + 1, rx - 2, ry + 3 + dy, p.lit);
  fg.set(rx - 4, ry + 4 + dy, p.dark);
}

function drawWolfTorsoAndRuff(
  fg: PixelGrid,
  p: typeof WPAL.wolf,
  bx: number,
  by: number,
  opts?: {
    breath?: number;
    crouch?: number;
    stretch?: number;
    saddleDy?: number;
  }
) {
  const breath = opts?.breath ?? 0;
  const crouch = opts?.crouch ?? 0;
  const stretch = opts?.stretch ?? 0;
  const saddleDy = opts?.saddleDy ?? 0;

  // Hindquarters (narrower waist -> broad deep chest silhouette)
  fg.ellipse(bx - 2.5 - stretch * 0.5, by + 0.2, 2.5 + stretch * 0.3, 2.0 - crouch * 0.2, p.mid);
  // Tucked waist bridge
  fg.ellipse(bx - 0.3, by - 0.1, 2.3 + stretch * 0.4, 1.8 - crouch * 0.2, p.mid);
  // Deep broad chest
  fg.ellipse(bx + 2.3 + stretch * 0.4, by + 0.3, 2.7, 2.5 + breath - crouch * 0.3, p.mid);

  // Darker dorsal saddle along upper back
  fg.ellipse(bx - 0.5, by - 1.3 + saddleDy, 3.3 + stretch * 0.5, 0.9, p.dark);
  fg.set(Math.round(bx - 3), Math.round(by - 1 + saddleDy), p.dark);

  // Pale underside along tucked belly & deep chest
  fg.line(Math.round(bx - 1), Math.round(by + 2 - crouch * 0.2), Math.round(bx + 3), Math.round(by + 2 + breath), p.belly);
  fg.set(Math.round(bx + 4), Math.round(by + 2 + breath), p.belly);

  // Thick gray wolf neck ruff
  fg.ellipse(bx + 3.6 + stretch * 0.4, by - 0.6, 2.1, 2.2 + breath * 0.5, p.lit);
  fg.set(Math.round(bx + 4 + stretch * 0.4), Math.round(by + 1), p.belly);
}

function drawWolfHead(
  fg: PixelGrid,
  p: typeof WPAL.wolf,
  hx: number,
  hy: number,
  opts?: {
    ear?: WolfEarPose;
    blink?: boolean;
    biteOpen?: number; // 0 = closed, 1 = snap/open
    howlTilt?: number; // 0 = level, 1 = skyward howl
  }
) {
  const ear = opts?.ear ?? 'alert';
  const blink = opts?.blink ?? false;
  const biteOpen = opts?.biteOpen ?? 0;
  const howlTilt = opts?.howlTilt ?? 0;

  const rx = Math.round(hx);
  const ry = Math.round(hy);

  if (howlTilt >= 0.7) {
    // Broad skull tilted back & distinct muzzle raised skyward
    fg.ellipse(rx - 0.5, ry, 2.2, 1.9, p.mid);
    fg.set(rx - 1, ry - 1, p.lit);
    fg.set(rx - 1, ry + 1, p.belly);
    // Raised muzzle
    fg.line(rx + 1, ry - 1, rx + 2, ry - 3, p.mid);
    fg.set(rx + 2, ry - 2, p.lit);
    fg.set(rx + 2, ry - 1, p.belly);
    fg.set(rx + 2, ry - 4, p.nose);
    if (biteOpen > 0) {
      fg.set(rx + 1, ry - 2, p.outline);
    }
    if (!blink) fg.set(rx, ry - 1, p.eye);
    // Ears swept back on neck during howl
    fg.line(rx - 2, ry - 1, rx - 3, ry - 2, p.dark);
    fg.set(rx - 2, ry - 2, p.mid);
    return;
  }

  // Broad wolf head tapering into boxy snout with pale cheeks & underside
  fg.ellipse(rx - 0.5, ry, 2.2, 1.9, p.mid);
  fg.set(rx - 1, ry - 1, p.lit);
  fg.set(rx - 1, ry + 1, p.belly);
  fg.set(rx, ry + 1, p.belly);

  // Distinct canine muzzle
  fg.set(rx + 2, ry, p.mid);
  fg.set(rx + 3, ry, p.nose);
  if (biteOpen > 0) {
    fg.set(rx + 2, ry + 1, p.outline);
    fg.set(rx + 2, ry + 2, p.belly);
    fg.set(rx + 3, ry + 2, p.mid);
  } else {
    fg.set(rx + 2, ry + 1, p.belly);
  }

  if (!blink) {
    fg.set(rx + 1, ry - 1, p.eye);
  }

  // Short triangular wolf ears (broad base, 2px tall max — never bunny/fox ears)
  if (ear === 'pinned') {
    // Fearful ears flattened straight back
    fg.line(rx - 1, ry - 2, rx - 3, ry - 2, p.dark);
    fg.set(rx - 2, ry - 2, p.mid);
  } else if (ear === 'relaxed') {
    // Settled resting ears angled softly back/low
    fg.set(rx - 2, ry - 2, p.dark);
    fg.set(rx - 1, ry - 2, p.mid);
  } else if (ear === 'forward') {
    // Alert predator chase/stalk ears pitched slightly forward
    fg.set(rx - 2, ry - 2, p.dark);
    fg.set(rx - 1, ry - 2, p.mid);
    fg.set(rx - 1, ry - 3, p.mid);
    fg.set(rx, ry - 2, p.dark);
  } else if (ear === 'flick') {
    // Small idle ear flick (near ear tip tilts back 1px)
    fg.set(rx - 2, ry - 2, p.dark);
    fg.set(rx - 2, ry - 3, p.mid);
    fg.set(rx - 1, ry - 2, p.mid);
    fg.set(rx, ry - 2, p.dark);
  } else {
    // Standard short triangular wolf ears
    fg.set(rx - 2, ry - 2, p.dark);
    fg.set(rx - 1, ry - 2, p.mid);
    fg.set(rx - 2, ry - 3, p.dark);
    fg.set(rx - 1, ry - 3, p.mid);
    fg.set(rx, ry - 2, p.dark);
  }
}

function drawAnimalWolfGrayIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.wolf;

  // Alert standing pose, planted paws at y=20, subtle breathing, and small ear flick.
  const breath = frame >= 3 && frame <= 8 ? 0.25 : 0;
  const ear: WolfEarPose = frame === 2 || frame === 3 || frame === 11 || frame === 15 ? 'flick' : 'alert';
  const blink = frame === 6 || frame === 14;
  const tailDy = frame === 9 || frame === 10 ? 1 : 0;

  const by = 13.4;

  // Far legs planted
  drawWolfLeg(fg, p, 9, by + 1, 8, 20, true, true);
  drawWolfLeg(fg, p, 15, by + 1, 15, 20, true, false);

  drawWolfTail(fg, p, 7, by, 'low', tailDy);
  drawWolfTorsoAndRuff(fg, p, 11.2, by, { breath });

  // Near legs planted
  drawWolfLeg(fg, p, 8, by + 1, 7, 20, false, true);
  drawWolfLeg(fg, p, 14, by + 1, 14, 20, false, false);

  drawWolfHead(fg, p, 17, 10.2, { ear, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.wolf;

  // Measured 4-beat walk (two 8-frame strides across 16 frames), calm & unhurried.
  const stride = ((frame % 8) / 8) * Math.PI * 2;
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.6);
  const shoulderRoll = Math.round(Math.cos(stride + Math.PI * 0.65) * 0.5);
  const by = 13.4 - bob;

  const legPos = (hipX: number, phase: number) => ({
    x: hipX + Math.sin(stride + phase) * 2.1,
    y: 20 - Math.max(0, Math.cos(stride + phase)) * 1.3,
  });

  const farRear = legPos(9, Math.PI);
  const farFront = legPos(15, Math.PI * 1.65);
  const nearRear = legPos(8, 0);
  const nearFront = legPos(14, Math.PI * 0.65);

  drawWolfLeg(fg, p, 9, by + 1, farRear.x, farRear.y, true, true);
  drawWolfLeg(fg, p, 15, by + 1, farFront.x, farFront.y, true, false);

  const tailDy = frame === 4 || frame === 5 || frame === 12 ? 1 : 0;
  drawWolfTail(fg, p, 7, by, 'low', tailDy);
  drawWolfTorsoAndRuff(fg, p, 11.2, by, { saddleDy: shoulderRoll * 0.3 });

  drawWolfLeg(fg, p, 8, by + 1, nearRear.x, nearRear.y, false, true);
  drawWolfLeg(fg, p, 14, by + 1, nearFront.x, nearFront.y, false, false);

  drawWolfHead(fg, p, 17, by - 3.2 + shoulderRoll * 0.3, {
    ear: 'alert',
    blink: frame === 11,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayStalk(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.wolf;

  // Deliberate, slow 16-frame 4-beat crouch: head & shoulders lowered, muzzle forward, tail quiet.
  const stride = (frame / 16) * Math.PI * 2;
  const by = 15.1;

  const creepPos = (hipX: number, phase: number) => ({
    x: hipX + Math.sin(stride + phase) * 2.0,
    y: 20 - Math.max(0, Math.cos(stride + phase)) * 0.9,
  });

  const farRear = creepPos(9, Math.PI);
  const farFront = creepPos(15, Math.PI * 1.5);
  const nearRear = creepPos(8, 0);
  const nearFront = creepPos(14, Math.PI * 0.5);

  drawWolfLeg(fg, p, 9, by + 1, farRear.x, farRear.y, true, true);
  drawWolfLeg(fg, p, 15, by + 1, farFront.x, farFront.y, true, false);

  // Quiet steady low tail
  drawWolfTail(fg, p, 7, by, 'steady', 1);
  drawWolfTorsoAndRuff(fg, p, 11.2, by, { crouch: 1 });

  drawWolfLeg(fg, p, 8, by + 1, nearRear.x, nearRear.y, false, true);
  drawWolfLeg(fg, p, 14, by + 1, nearFront.x, nearFront.y, false, false);

  // Lowered head & shoulders inline with back, muzzle locked straight forward
  drawWolfHead(fg, p, 17.5, 13.4, { ear: 'forward' });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayChase(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.wolf;

  // Focused predator gallop: two 8-frame cycles across 16 frames with readable gathered & extended poses,
  // ears forward, and low steady tail. Animated in place.
  const sub = frame % 8;
  const second = frame >= 8;

  if (sub === 0) {
    // Tight coiled gather
    const by = 14.0;
    drawWolfLeg(fg, p, 9, by + 1, 10, 20, true, true);
    drawWolfLeg(fg, p, 14, by + 1, 13, 19, true, false);
    drawWolfTail(fg, p, 7, by, 'steady', 0);
    drawWolfTorsoAndRuff(fg, p, 11.2, by);
    drawWolfLeg(fg, p, 8, by + 1, 9, 20, false, true);
    drawWolfLeg(fg, p, 13.5, by + 1, 14, 19, false, false);
    drawWolfHead(fg, p, 17.2, 10.6, { ear: 'forward' });
  } else if (sub === 1) {
    // Hind drive push-off
    const by = 12.8;
    drawWolfLeg(fg, p, 8.5, by + 1, 5, 20, true, true);
    drawWolfLeg(fg, p, 15, by + 1, 18, 16, true, false);
    drawWolfTail(fg, p, 6.5, by, 'steady', 0);
    drawWolfTorsoAndRuff(fg, p, 11.2, by, { stretch: 0.5 });
    drawWolfLeg(fg, p, 8, by + 1, 6, 20, false, true);
    drawWolfLeg(fg, p, 14, by + 1, 17, 17, false, false);
    drawWolfHead(fg, p, 17.8, 9.6, { ear: 'forward' });
  } else if (sub === 2) {
    // Early airborne reach
    const by = 11.8;
    drawWolfLeg(fg, p, 8, by + 1, 4, 16, true, true);
    drawWolfLeg(fg, p, 15.5, by + 1, 19, 15, true, false);
    drawWolfTail(fg, p, 6, by, 'steady', second ? 1 : 0);
    drawWolfTorsoAndRuff(fg, p, 11.2, by, { stretch: 0.9 });
    drawWolfLeg(fg, p, 7.5, by + 1, 5, 17, false, true);
    drawWolfLeg(fg, p, 14.5, by + 1, 18, 16, false, false);
    drawWolfHead(fg, p, 18.0, 9.0, { ear: 'forward' });
  } else if (sub === 3) {
    // Full extended airborne bound
    const by = 11.4;
    drawWolfLeg(fg, p, 7.5, by + 1, 3, 15, true, true);
    drawWolfLeg(fg, p, 16, by + 1, 20, 15, true, false);
    drawWolfTail(fg, p, 5.5, by, 'steady', second ? 1 : 0);
    drawWolfTorsoAndRuff(fg, p, 11.2, by, { stretch: 1.1 });
    drawWolfLeg(fg, p, 7, by + 1, 4, 16, false, true);
    drawWolfLeg(fg, p, 15, by + 1, 19, 16, false, false);
    drawWolfHead(fg, p, 18.2, 8.8, { ear: 'forward', blink: second });
  } else if (sub === 4) {
    // Descending reach to catch
    const by = 12.2;
    drawWolfLeg(fg, p, 8, by + 1, 6, 17, true, true);
    drawWolfLeg(fg, p, 15, by + 1, 18, 19, true, false);
    drawWolfTail(fg, p, 6.5, by, 'steady', 0);
    drawWolfTorsoAndRuff(fg, p, 11.2, by, { stretch: 0.6 });
    drawWolfLeg(fg, p, 7.5, by + 1, 7, 18, false, true);
    drawWolfLeg(fg, p, 14.5, by + 1, 17, 20, false, false);
    drawWolfHead(fg, p, 17.8, 9.6, { ear: 'forward' });
  } else if (sub === 5) {
    // Forepaw landing catch
    const by = 13.4;
    drawWolfLeg(fg, p, 9, by + 1, 9, 18, true, true);
    drawWolfLeg(fg, p, 15, by + 1, 17, 20, true, false);
    drawWolfTail(fg, p, 7, by, 'steady', 0);
    drawWolfTorsoAndRuff(fg, p, 11.2, by);
    drawWolfLeg(fg, p, 8, by + 1, 9, 19, false, true);
    drawWolfLeg(fg, p, 14, by + 1, 16, 20, false, false);
    drawWolfHead(fg, p, 17.4, 10.6, { ear: 'forward' });
  } else if (sub === 6) {
    // Deep gathered pass underneath belly
    const by = 14.0;
    drawWolfLeg(fg, p, 9, by + 1, 12, 20, true, true);
    drawWolfLeg(fg, p, 15, by + 1, 13, 20, true, false);
    drawWolfTail(fg, p, 7, by, 'steady', 1);
    drawWolfTorsoAndRuff(fg, p, 11.2, by, { crouch: 0.5 });
    drawWolfLeg(fg, p, 8, by + 1, 11, 20, false, true);
    drawWolfLeg(fg, p, 14, by + 1, 12, 20, false, false);
    drawWolfHead(fg, p, 17.0, 11.0, { ear: 'forward' });
  } else {
    // Spring load into next stride
    const by = 14.2;
    drawWolfLeg(fg, p, 9, by + 1, 10, 20, true, true);
    drawWolfLeg(fg, p, 15, by + 1, 16, 18, true, false);
    drawWolfTail(fg, p, 7, by, 'steady', 1);
    drawWolfTorsoAndRuff(fg, p, 11.2, by, { crouch: 0.5 });
    drawWolfLeg(fg, p, 8, by + 1, 9, 20, false, true);
    drawWolfLeg(fg, p, 14, by + 1, 15, 19, false, false);
    drawWolfHead(fg, p, 17.2, 10.8, { ear: 'forward' });
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayAttack(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.wolf;

  // One-shot 16-frame action + recovery:
  // 0..1: ready -> 2..3: coil -> 4..5: lunge & jaw open -> 6..7: bite snap ->
  // 8..9: hold -> 10..12: recoil -> 13..15: stable alert recovery.
  let bx = 11.2;
  let by = 13.4;
  let stretch = 0;
  let crouch = 0;
  let rearFar = 8;
  let rearNear = 7;
  let frontFar = 15;
  let frontNear = 14;
  let frontY = 20;
  let hx = 17;
  let hy = 10.2;
  let biteOpen = 0;
  let ear: WolfEarPose = 'forward';

  if (frame === 0) {
    ear = 'alert';
  } else if (frame === 1) {
    bx = 10.6;
    by = 14.0;
    crouch = 0.5;
    hx = 16.5;
    hy = 11.0;
  } else if (frame === 2 || frame === 3) {
    bx = 10.0;
    by = 14.8;
    crouch = 1;
    rearFar = 7;
    rearNear = 6;
    frontFar = 13;
    frontNear = 12;
    hx = 16.0;
    hy = 11.8;
  } else if (frame === 4 || frame === 5) {
    // Short forward lunge + jaws opening
    bx = 12.2;
    by = 13.2;
    stretch = 0.8;
    rearFar = 6;
    rearNear = 5;
    frontFar = 18;
    frontNear = 17;
    frontY = 19;
    hx = 18.5;
    hy = 10.4;
    biteOpen = 1;
  } else if (frame === 6 || frame === 7) {
    // Quick bite snap shut
    bx = 12.4;
    by = 13.6;
    stretch = 0.6;
    rearFar = 6;
    rearNear = 6;
    frontFar = 18;
    frontNear = 17;
    frontY = 20;
    hx = 18.8;
    hy = 11.0;
    biteOpen = 0;
  } else if (frame === 8 || frame === 9) {
    // Brief bite follow-through
    bx = 12.0;
    by = 13.8;
    stretch = 0.4;
    rearFar = 7;
    rearNear = 6;
    frontFar = 17;
    frontNear = 16;
    hx = 18.3;
    hy = 11.2;
  } else if (frame === 10 || frame === 11) {
    // Recoil back toward stance
    bx = 11.5;
    by = 13.7;
    rearFar = 8;
    rearNear = 7;
    frontFar = 16;
    frontNear = 15;
    frontY = frame === 10 ? 19 : 20;
    hx = 17.5;
    hy = 10.6;
  } else if (frame === 12 || frame === 13) {
    bx = 11.2;
    by = 13.5;
    hx = 17.1;
    hy = 10.3;
    ear = 'forward';
  } else {
    // Frames 14..15: stable alert recovery stance
    bx = 11.2;
    by = 13.4;
    hx = 17.0;
    hy = 10.2;
    ear = 'alert';
  }

  drawWolfLeg(fg, p, bx - 2.2, by + 1, rearFar, 20, true, true);
  drawWolfLeg(fg, p, bx + 3.8, by + 1, frontFar, frontY, true, false);

  drawWolfTail(fg, p, bx - 4.2, by, 'steady', crouch > 0 ? 1 : 0);
  drawWolfTorsoAndRuff(fg, p, bx, by, { crouch, stretch });

  drawWolfLeg(fg, p, bx - 3.2, by + 1, rearNear, 20, false, true);
  drawWolfLeg(fg, p, bx + 2.8, by + 1, frontNear, frontY, false, false);

  drawWolfHead(fg, p, hx, hy, { ear, biteOpen });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.wolf;

  // All 4 paws planted at y=20; slower, smaller feeding motion (lower muzzle, bite, chew briefly).
  const by = 13.6;

  drawWolfLeg(fg, p, 9, by + 1, 8, 20, true, true);
  drawWolfLeg(fg, p, 15, by + 1, 15, 20, true, false);

  drawWolfTail(fg, p, 7, by, 'low', frame === 6 || frame === 12 ? 1 : 0);
  drawWolfTorsoAndRuff(fg, p, 11.2, by, { breath: frame >= 8 && frame <= 10 ? 0.2 : 0 });

  drawWolfLeg(fg, p, 8, by + 1, 7, 20, false, true);
  drawWolfLeg(fg, p, 14, by + 1, 14, 20, false, false);

  let hx = 17;
  let hy = 10.6;
  let biteOpen = 0;
  let blink = false;

  if (frame === 0) {
    hx = 17;
    hy = 10.6;
  } else if (frame === 1) {
    hx = 17.2;
    hy = 12.2;
  } else if (frame === 2) {
    hx = 17.6;
    hy = 14.2;
  } else if (frame === 3) {
    hx = 18.0;
    hy = 16.0;
  } else if (frame === 4) {
    // Open slightly to take a bite
    hx = 18.2;
    hy = 16.8;
    biteOpen = 1;
  } else if (frame === 5) {
    // Bite down
    hx = 18.2;
    hy = 17.2;
  } else if (frame === 6) {
    // Gentle pull up
    hx = 18.0;
    hy = 15.8;
  } else if (frame === 7 || frame === 9) {
    // Brief chew beat 1 & 2
    hx = 17.6;
    hy = 14.2;
    biteOpen = 1;
  } else if (frame === 8 || frame === 10) {
    hx = 17.6;
    hy = 13.8;
    blink = frame === 8;
  } else if (frame === 11 || frame === 12) {
    // Small second nibble
    hx = 18.0;
    hy = frame === 11 ? 16.4 : 16.8;
    biteOpen = frame === 11 ? 1 : 0;
  } else if (frame === 13) {
    // Chew & start lifting
    hx = 17.6;
    hy = 14.8;
  } else if (frame === 14) {
    hx = 17.3;
    hy = 12.8;
  } else {
    // Frame 15: calm mid-lift leading cleanly into frame 0
    hx = 17.1;
    hy = 11.4;
    blink = true;
  }

  // Lowered neck bridge into head
  fg.line(15, by, Math.round(hx - 1), Math.round(hy), p.lit);
  fg.line(15, by + 1, Math.round(hx - 1), Math.round(hy + 1), p.mid);

  drawWolfHead(fg, p, hx, hy, {
    ear: hy > 14 ? 'relaxed' : 'alert',
    biteOpen,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.wolf;

  // Settled resting pose only (no lying-down or standing-up transitions).
  // Low along ground anchor y=20 with folded forelegs, relaxed ears, and gently breathing chest.
  let breath = 0;
  if (frame >= 1 && frame <= 3) breath = 0.3;
  else if (frame >= 4 && frame <= 7) breath = 0.65;
  else if (frame >= 8 && frame <= 11) breath = 0.3;

  const blink = frame === 5 || frame === 6 || frame === 14 || frame === 15;
  const headRelax = frame >= 4 && frame <= 7 ? 0.6 : 0;

  const by = 17.3;

  // Resting low brush tail laid along ground
  drawWolfTail(fg, p, 7, 17, 'rest');

  // Lowered torso resting along y=20
  fg.ellipse(8.8, by + 0.3, 2.6, 2.0, p.mid);
  fg.ellipse(11.0, by, 2.5, 1.9 + breath * 0.4, p.mid);
  fg.ellipse(13.5, by + 0.2, 2.8, 2.2 + breath, p.mid);

  // Dark saddle & pale underside
  fg.ellipse(10.6, by - 1.3 - breath * 0.4, 3.2, 0.9, p.dark);
  fg.line(9, 19, 15, 19, p.belly);
  fg.ellipse(14.5, by - 0.5, 2.0, 1.9 + breath * 0.5, p.lit);

  // Folded hind thigh & forelegs tucked smoothly on y=20
  fg.line(8, 18, 10, 20, p.dark);
  fg.set(10, 20, p.mid);
  fg.set(9, 18, p.lit);

  fg.line(15, 18, 17, 20, p.mid);
  fg.line(16, 19, 18, 20, p.lit);
  fg.set(17, 20, p.belly);
  fg.set(18, 20, p.lit);

  // Lowered relaxed wolf head & relaxed ears
  drawWolfHead(fg, p, 16.8, 15.0 + headRelax, {
    ear: 'relaxed',
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.wolf;

  // Urgent fearful retreat run: ears pinned flat back, body hunched low, tail tucked tightly underneath.
  // Distinguishable from chase by posture rather than speed; animated forward in facing direction.
  const sub = frame % 8;
  const second = frame >= 8;

  // Rapid low scramble across 8 frames
  const by = sub === 2 || sub === 3 ? 13.6 : sub === 1 || sub === 4 ? 14.3 : 15.0;
  const crouch = sub === 0 || sub === 6 || sub === 7 ? 0.8 : 0.4;
  const stretch = sub === 2 || sub === 3 ? 0.8 : 0;

  let frX = 8;
  let frY = 20;
  let ffX = 16;
  let ffY = 20;
  let nrX = 7;
  let nrY = 20;
  let nfX = 15;
  let nfY = 20;

  if (sub === 0) {
    frX = 10;
    nrX = 9;
    ffX = 15;
    nfX = 14;
  } else if (sub === 1) {
    frX = 5;
    nrX = 6;
    ffX = 18;
    ffY = 18;
    nfX = 17;
    nfY = 19;
  } else if (sub === 2) {
    frX = 4;
    frY = 18;
    nrX = 5;
    nrY = 19;
    ffX = 19;
    ffY = 18;
    nfX = 18;
    nfY = 19;
  } else if (sub === 3) {
    frX = 4;
    frY = 17;
    nrX = 5;
    nrY = 18;
    ffX = 20;
    ffY = 17;
    nfX = 19;
    nfY = 18;
  } else if (sub === 4) {
    frX = 6;
    frY = 19;
    nrX = 7;
    nrY = 19;
    ffX = 18;
    ffY = 20;
    nfX = 17;
    nfY = 20;
  } else if (sub === 5) {
    frX = 9;
    frY = 19;
    nrX = 8;
    nrY = 19;
    ffX = 16;
    ffY = 20;
    nfX = 15;
    nfY = 20;
  } else if (sub === 6) {
    frX = 11;
    nrX = 10;
    ffX = 14;
    nfX = 13;
  } else {
    frX = 10;
    nrX = 9;
    ffX = 16;
    ffY = 19;
    nfX = 15;
    nfY = 19;
  }

  drawWolfLeg(fg, p, 8.5, by + 1, frX, frY, true, true);
  drawWolfLeg(fg, p, 14.5, by + 1, ffX, ffY, true, false);

  // Tucked fearful tail under rump
  drawWolfTail(fg, p, 7, by, 'tucked');
  drawWolfTorsoAndRuff(fg, p, 11.2, by, { crouch, stretch });

  drawWolfLeg(fg, p, 7.8, by + 1, nrX, nrY, false, true);
  drawWolfLeg(fg, p, 13.8, by + 1, nfX, nfY, false, false);

  // Hunched low head with pinned ears
  drawWolfHead(fg, p, 17.5, by - 1.6, {
    ear: 'pinned',
    blink: second && sub === 3,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayHowl(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.wolf;

  // One-shot 16-frame howl: all 4 paws planted at y=20, raise muzzle, hold howl, return to idle stance.
  // No sound-wave graphics.
  let tilt = 0;
  if (frame === 1) tilt = 0.15;
  else if (frame === 2) tilt = 0.45;
  else if (frame === 3) tilt = 0.75;
  else if (frame >= 4 && frame <= 10) tilt = 1.0;
  else if (frame === 11) tilt = 0.75;
  else if (frame === 12) tilt = 0.45;
  else if (frame === 13 || frame === 14) tilt = 0.2;

  const by = 13.4;

  // All 4 paws planted steadily throughout
  drawWolfLeg(fg, p, 9, by + 1, 8, 20, true, true);
  drawWolfLeg(fg, p, 15, by + 1, 15, 20, true, false);

  drawWolfTail(fg, p, 7, by, 'low', tilt > 0.5 ? 1 : 0);
  drawWolfTorsoAndRuff(fg, p, 11.2, by, { breath: tilt >= 0.7 ? 0.35 : 0 });

  drawWolfLeg(fg, p, 8, by + 1, 7, 20, false, true);
  drawWolfLeg(fg, p, 14, by + 1, 14, 20, false, false);

  const hx = 17 - tilt * 1.2;
  const hy = 10.2 - tilt * 2.4;

  if (tilt >= 0.7) {
    const mouthPulse = frame >= 5 && frame <= 9 && frame % 2 === 1 ? 1 : 0;
    const eyesShut = frame >= 5 && frame <= 9;
    drawWolfHead(fg, p, hx, hy, {
      howlTilt: 1,
      biteOpen: mouthPulse,
      blink: eyesShut,
    });
  } else if (tilt >= 0.3) {
    // Mid-lift / lowering transition angling muzzle upward cleanly
    fg.ellipse(Math.round(hx - 0.5), Math.round(hy), 2.2, 1.9, p.mid);
    fg.set(Math.round(hx - 1), Math.round(hy - 1), p.lit);
    fg.set(Math.round(hx - 1), Math.round(hy + 1), p.belly);
    fg.set(Math.round(hx + 2), Math.round(hy - 1), p.mid);
    fg.set(Math.round(hx + 2), Math.round(hy), p.belly);
    fg.set(Math.round(hx + 3), Math.round(hy - 1), p.nose);
    fg.set(Math.round(hx + 1), Math.round(hy - 1), p.eye);
    fg.set(Math.round(hx - 2), Math.round(hy - 2), p.dark);
    fg.set(Math.round(hx - 1), Math.round(hy - 2), p.mid);
  } else {
    // Idle start/end stance
    drawWolfHead(fg, p, 17, frame === 1 ? 10.6 : 10.2, { ear: 'alert' });
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

type BearEarPose = 'normal' | 'flick' | 'back' | 'forward';

function drawBearLeg(
  fg: PixelGrid,
  p: typeof WPAL.bear,
  hipX: number,
  hipY: number,
  footX: number,
  footY: number,
  far: boolean,
  widePaw = true
) {
  const col = far ? p.dark : p.mid;
  const x0 = Math.round(hipX);
  const y0 = Math.round(hipY);
  const fx = Math.round(footX);
  const fy = Math.round(footY);

  // Heavy cylindrical bear limb
  fg.line(x0, y0, fx, fy, col);
  fg.line(x0 + 1, y0, fx + 1, fy, col);
  if (!far) {
    fg.set(x0, y0 + 1, p.lit);
    fg.set(x0 + 1, y0 + 1, p.lit);
  }

  // Wide bear paw
  fg.set(fx, fy, col);
  fg.set(fx + 1, fy, col);
  if (widePaw && !far) {
    fg.set(fx + 2, fy, p.lit);
  }
}

function drawBearBody(
  fg: PixelGrid,
  p: typeof WPAL.bear,
  bx: number,
  by: number,
  opts?: {
    breath?: number;
    humpDx?: number;
    humpDy?: number;
    stretch?: number;
    low?: number;
  }
) {
  const breath = opts?.breath ?? 0;
  const humpDx = opts?.humpDx ?? 0;
  const humpDy = opts?.humpDy ?? 0;
  const stretch = opts?.stretch ?? 0;
  const low = opts?.low ?? 0;

  // Short rounded bear tail
  fg.set(Math.round(bx - 6 - stretch * 0.4), Math.round(by - 1 + low * 0.4), p.dark);
  fg.set(Math.round(bx - 6 - stretch * 0.4), Math.round(by + low * 0.4), p.mid);

  // Heavy barrel body
  fg.ellipse(bx, by, 5.6 + stretch * 0.5, 3.4 + breath * 0.25 - low * 0.25, p.mid);

  // Prominent brown bear shoulder hump
  fg.ellipse(
    bx + 2.3 + humpDx + stretch * 0.3,
    by - 2.3 + humpDy - breath * 0.45,
    2.9,
    2.2 + breath * 0.35,
    p.mid
  );
  fg.ellipse(
    bx + 2.3 + humpDx + stretch * 0.3,
    by - 2.6 + humpDy - breath * 0.5,
    2.2,
    1.5,
    p.lit
  );

  // Rump fur highlight & dark underbelly
  fg.ellipse(bx - 1.5 - stretch * 0.3, by - 1.6, 2.8, 1.4, p.lit);
  fg.ellipse(bx, by + 2.3 + breath * 0.25 - low * 0.2, 4.4 + stretch * 0.3, 1.1, p.dark);
}

function drawBearHead(
  fg: PixelGrid,
  p: typeof WPAL.bear,
  hx: number,
  hy: number,
  opts?: {
    ear?: BearEarPose;
    blink?: boolean;
    biteOpen?: number;
  }
) {
  const ear = opts?.ear ?? 'normal';
  const blink = opts?.blink ?? false;
  const biteOpen = opts?.biteOpen ?? 0;

  const rx = Math.round(hx);
  const ry = Math.round(hy);

  // Broad bear head
  fg.ellipse(rx, ry, 2.7, 2.3, p.mid);
  fg.set(rx - 1, ry - 1, p.lit);

  // Broad boxy muzzle & dark nose
  fg.set(rx + 2, ry, p.muzzle);
  fg.set(rx + 2, ry + 1, p.muzzle);
  fg.set(rx + 3, ry, p.darkFeature);
  if (biteOpen > 0) {
    fg.set(rx + 2, ry + 2, p.outline);
    fg.set(rx + 3, ry + 2, p.muzzle);
  } else {
    fg.set(rx + 3, ry + 1, p.muzzle);
  }

  // Eye
  if (!blink) {
    fg.set(rx + 1, ry - 1, p.darkFeature);
  }

  // Small rounded ears
  if (ear === 'back') {
    // Angled back during urgent flee bound
    fg.set(rx - 3, ry - 2, p.dark);
    fg.set(rx - 2, ry - 3, p.dark);
    fg.set(rx - 1, ry - 2, p.mid);
    fg.set(rx, ry - 3, p.lit);
  } else if (ear === 'forward') {
    // Directed forward during charge
    fg.set(rx - 1, ry - 3, p.dark);
    fg.set(rx, ry - 3, p.mid);
    fg.set(rx + 1, ry - 3, p.lit);
  } else if (ear === 'flick') {
    // Subtle idle ear flick
    fg.set(rx - 2, ry - 4, p.dark);
    fg.set(rx - 1, ry - 3, p.mid);
    fg.set(rx + 1, ry - 3, p.lit);
  } else {
    fg.set(rx - 2, ry - 3, p.dark);
    fg.set(rx - 1, ry - 3, p.mid);
    fg.set(rx + 1, ry - 3, p.lit);
  }
}

function drawAnimalBearBrownIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bear;

  // Standing idle on all fours with planted wide paws at y=20, subtle breathing, and a small ear flick.
  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.45;
  else if (frame >= 5 && frame <= 8) breath = 0.9;
  else if (frame >= 9 && frame <= 11) breath = 0.45;

  const ear: BearEarPose = frame === 2 || frame === 3 || frame === 12 ? 'flick' : 'normal';
  const blink = frame === 7 || frame === 15;
  const by = 13.0 - (breath >= 0.8 ? 0.35 : 0);

  drawBearLeg(fg, p, 8.5, by + 2, 9, 20, true);
  drawBearLeg(fg, p, 14.5, by + 2, 15, 20, true);

  drawBearBody(fg, p, 11, by, { breath });

  drawBearLeg(fg, p, 7, by + 2, 7, 20, false);
  drawBearLeg(fg, p, 13, by + 2, 13, 20, false);

  drawBearHead(fg, p, 17, by - 1, { ear, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearBrownRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bear;

  // Slow, heavy 16-frame 4-beat walk in place with deliberate paw placements and gentle shoulder roll.
  const stride = (frame / 16) * Math.PI * 2;
  const shoulderRoll = Math.sin(stride * 2);
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.7);
  const by = 13.0 + bob * 0.5;

  const stepPos = (hipX: number, phase: number) => {
    const s = Math.sin(stride + phase);
    const liftRaw = Math.cos(stride + phase);
    return {
      x: Math.round(hipX + s * 1.6),
      y: Math.round(20 - (liftRaw > 0.2 ? (liftRaw - 0.2) * 1.6 : 0)),
    };
  };

  const farRear = stepPos(9, 0);
  const farFront = stepPos(15, Math.PI * 0.5);
  const nearRear = stepPos(7, Math.PI);
  const nearFront = stepPos(13, Math.PI * 1.5);

  drawBearLeg(fg, p, 8.5, by + 2, farRear.x, farRear.y, true);
  drawBearLeg(fg, p, 14.5, by + 2, farFront.x, farFront.y, true);

  drawBearBody(fg, p, 11, by, {
    humpDx: shoulderRoll * 0.35,
    humpDy: shoulderRoll * 0.25,
  });

  drawBearLeg(fg, p, 7, by + 2, nearRear.x, nearRear.y, false);
  drawBearLeg(fg, p, 13, by + 2, nearFront.x, nearFront.y, false);

  drawBearHead(fg, p, 17, by - 1 + shoulderRoll * 0.25, {
    ear: 'normal',
    blink: frame === 11,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearBrownFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bear;

  // Omnivore foraging loop: lower snout to sniff, paw briefly at the ground, take a bite, chew, recover.
  // No food drawn; rear & far forepaws stay planted at y=20.
  let by = 13.2;
  let hx = 17.0;
  let hy = 12.2;
  let nearFrontX = 13;
  let nearFrontY = 20;
  let biteOpen = 0;
  let blink = false;

  if (frame === 0) {
    hy = 12.4;
  } else if (frame === 1) {
    by = 13.6;
    hx = 17.3;
    hy = 14.2;
  } else if (frame === 2) {
    by = 14.0;
    hx = 17.6;
    hy = 15.8;
  } else if (frame === 3) {
    // Lift near forepaw to paw/scrape ground while sniffing
    by = 14.0;
    hx = 17.5;
    hy = 16.0;
    nearFrontX = 15;
    nearFrontY = 18;
  } else if (frame === 4) {
    // Extended paw reach to ground
    by = 14.1;
    hx = 17.5;
    hy = 16.0;
    nearFrontX = 16;
    nearFrontY = 20;
  } else if (frame === 5) {
    // Pull paw back toward chest
    by = 14.0;
    hx = 17.6;
    hy = 16.2;
    nearFrontX = 14;
    nearFrontY = 19;
  } else if (frame === 6) {
    // Open muzzle to take bite near ground
    by = 14.0;
    hx = 17.8;
    hy = 16.8;
    biteOpen = 1;
  } else if (frame === 7) {
    // Bite shut
    by = 14.1;
    hx = 17.8;
    hy = 17.0;
  } else if (frame === 8) {
    // Lift slightly to chew
    by = 13.8;
    hx = 17.4;
    hy = 14.8;
  } else if (frame === 9 || frame === 11) {
    // Chew beat 1 & 2
    by = 13.6;
    hx = 17.2;
    hy = 14.0;
    biteOpen = 1;
  } else if (frame === 10 || frame === 12) {
    by = 13.5;
    hx = 17.2;
    hy = 13.6;
    blink = frame === 10;
  } else if (frame === 13) {
    by = 13.4;
    hx = 17.1;
    hy = 13.2;
  } else if (frame === 14) {
    by = 13.3;
    hx = 17.0;
    hy = 12.8;
  } else {
    // Frame 15 flows smoothly into frame 0
    by = 13.2;
    hx = 17.0;
    hy = 12.5;
    blink = true;
  }

  drawBearLeg(fg, p, 8.5, by + 2, 9, 20, true);
  drawBearLeg(fg, p, 14.5, by + 2, 15, 20, true);

  drawBearBody(fg, p, 11, by, {
    humpDy: frame >= 2 && frame <= 7 ? 0.5 : 0,
  });

  drawBearLeg(fg, p, 7, by + 2, 7, 20, false);
  drawBearLeg(fg, p, 13, by + 2, nearFrontX, nearFrontY, false);

  // Lowered neck bridge when feeding low
  if (hy > 13.2) {
    fg.line(15, Math.round(by), Math.round(hx - 1), Math.round(hy), p.lit);
    fg.line(15, Math.round(by + 1), Math.round(hx - 1), Math.round(hy + 1), p.mid);
  }

  drawBearHead(fg, p, hx, hy, {
    ear: 'normal',
    biteOpen,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearBrownRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bear;

  // Settled relaxed sit pose only (no sitting down or getting up):
  // rump resting down on ground, rear paws tucked forward, forepaws planted at y=20, subtle chest breathing.
  let breath = 0;
  if (frame >= 1 && frame <= 3) breath = 0.35;
  else if (frame >= 4 && frame <= 7) breath = 0.75;
  else if (frame >= 8 && frame <= 11) breath = 0.35;

  const blink = frame === 5 || frame === 6 || frame === 14 || frame === 15;
  const headRelax = frame >= 4 && frame <= 7 ? 0.55 : 0;

  // Short tail & heavy seated haunches resting firmly on ground y=20
  fg.set(4, 18, p.dark);
  fg.set(4, 19, p.mid);
  fg.ellipse(9.2, 16.5, 4.4, 3.6, p.mid);
  fg.ellipse(10.0, 16.4, 2.7, 2.5, p.lit);
  fg.ellipse(8.8, 19.0, 3.6, 1.2, p.dark);

  // Rear paws resting forward on ground
  fg.line(10, 19, 13, 20, p.mid);
  fg.line(10, 18, 12, 19, p.dark);
  fg.set(13, 20, p.lit);

  // Upper chest & prominent shoulder hump leaning comfortably onto planted forelegs
  fg.ellipse(12.2, 12.6 - breath * 0.3, 3.4, 3.0 + breath * 0.4, p.mid);
  fg.ellipse(12.5, 10.6 - breath * 0.45, 2.4, 1.8, p.lit);

  // Forepaws planted steadily at y=20
  drawBearLeg(fg, p, 14, 14, 16, 20, true);
  drawBearLeg(fg, p, 12.5, 14, 15, 20, false);

  // Relaxed head with slight breathing settle
  drawBearHead(fg, p, 15.6, 9.8 + headRelax, {
    ear: 'normal',
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearBrownFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bear;

  // Urgent, heavy fleeing bound (8-frame cycle x2): head held low, ears angled back, compressed heavy gallop.
  const sub = frame % 8;
  const second = frame >= 8;

  let by = 13.8;
  let stretch = 0;
  let low = 0.6;
  let frX = 8;
  let frY = 20;
  let ffX = 15;
  let ffY = 20;
  let nrX = 7;
  let nrY = 20;
  let nfX = 14;
  let nfY = 20;

  if (sub === 0) {
    // Compressed gather
    by = 14.3;
    low = 0.9;
    frX = 10;
    nrX = 9;
    ffX = 14;
    nfX = 13;
  } else if (sub === 1) {
    // Heavy hind push
    by = 13.2;
    stretch = 0.4;
    frX = 6;
    nrX = 5;
    ffX = 17;
    ffY = 18;
    nfX = 16;
    nfY = 19;
  } else if (sub === 2) {
    // Low airborne bound
    by = 12.2;
    stretch = 0.8;
    frX = 5;
    frY = 18;
    nrX = 4;
    nrY = 18;
    ffX = 18;
    ffY = 18;
    nfX = 17;
    nfY = 18;
  } else if (sub === 3) {
    // Peak heavy bound
    by = 12.0;
    stretch = 0.9;
    frX = 4;
    frY = 17;
    nrX = 5;
    nrY = 18;
    ffX = 18;
    ffY = 18;
    nfX = 17;
    nfY = 19;
  } else if (sub === 4) {
    // Descending front brace
    by = 13.0;
    stretch = 0.4;
    frX = 6;
    frY = 19;
    nrX = 7;
    nrY = 19;
    ffX = 17;
    ffY = 20;
    nfX = 16;
    nfY = 20;
  } else if (sub === 5) {
    // Heavy forepaw catch
    by = 14.0;
    low = 0.7;
    frX = 9;
    frY = 19;
    nrX = 8;
    nrY = 19;
    ffX = 16;
    ffY = 20;
    nfX = 15;
    nfY = 20;
  } else if (sub === 6) {
    // Deep tucked pass
    by = 14.4;
    low = 0.9;
    frX = 11;
    nrX = 10;
    ffX = 14;
    nfX = 13;
  } else {
    // Spring load into next bound
    by = 14.4;
    low = 0.8;
    frX = 10;
    nrX = 9;
    ffX = 15;
    ffY = 19;
    nfX = 14;
    nfY = 19;
  }

  drawBearLeg(fg, p, 8.5, by + 2, frX, frY, true);
  drawBearLeg(fg, p, 14.5, by + 2, ffX, ffY, true);

  drawBearBody(fg, p, 11, by, { stretch, low, humpDy: 0.4 });

  drawBearLeg(fg, p, 7, by + 2, nrX, nrY, false);
  drawBearLeg(fg, p, 13, by + 2, nfX, nfY, false);

  // Head held low with ears angled back
  drawBearHead(fg, p, 17.3, by + 0.5, {
    ear: 'back',
    blink: second && sub === 3,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearBrownCharge(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bear;

  // Purposeful forward run: head level, eyes locked ahead, ears forward, powerful foreleg reach.
  const sub = frame % 8;
  const second = frame >= 8;

  let by = 13.0;
  let stretch = 0;
  let frX = 8;
  let frY = 20;
  let ffX = 15;
  let ffY = 20;
  let nrX = 7;
  let nrY = 20;
  let nfX = 14;
  let nfY = 20;

  if (sub === 0) {
    // Heavy forward coil
    by = 13.6;
    frX = 10;
    nrX = 9;
    ffX = 14;
    nfX = 13;
  } else if (sub === 1) {
    // Hind drive with strong foreleg lift
    by = 12.6;
    stretch = 0.5;
    frX = 5;
    nrX = 6;
    ffX = 17;
    ffY = 17;
    nfX = 16;
    nfY = 18;
  } else if (sub === 2) {
    // Powerful foreleg reach out front
    by = 11.8;
    stretch = 1.0;
    frX = 4;
    frY = 18;
    nrX = 5;
    nrY = 19;
    ffX = 19;
    ffY = 17;
    nfX = 18;
    nfY = 18;
  } else if (sub === 3) {
    // Full charging stride
    by = 11.6;
    stretch = 1.1;
    frX = 4;
    frY = 17;
    nrX = 5;
    nrY = 18;
    ffX = 19;
    ffY = 18;
    nfX = 18;
    nfY = 19;
  } else if (sub === 4) {
    // Heavy forepaw slam reach
    by = 12.4;
    stretch = 0.7;
    frX = 6;
    frY = 18;
    nrX = 7;
    nrY = 19;
    ffX = 18;
    ffY = 20;
    nfX = 17;
    nfY = 20;
  } else if (sub === 5) {
    // Weight transfer over planted foreleg
    by = 13.2;
    stretch = 0.2;
    frX = 8;
    frY = 19;
    nrX = 9;
    nrY = 19;
    ffX = 16;
    ffY = 20;
    nfX = 15;
    nfY = 20;
  } else if (sub === 6) {
    // Gathered pass underneath
    by = 13.7;
    frX = 11;
    nrX = 10;
    ffX = 14;
    nfX = 13;
  } else {
    // Driving load into next charge stride
    by = 13.6;
    frX = 10;
    nrX = 9;
    ffX = 15;
    ffY = 19;
    nfX = 14;
    nfY = 19;
  }

  drawBearLeg(fg, p, 8.5, by + 2, frX, frY, true);
  drawBearLeg(fg, p, 14.5, by + 2, ffX, ffY, true);

  drawBearBody(fg, p, 11 + (stretch > 0.6 ? 0.3 : 0), by, {
    stretch,
    humpDx: 0.4,
    humpDy: second && sub === 2 ? -0.3 : 0,
  });

  drawBearLeg(fg, p, 7, by + 2, nrX, nrY, false);
  drawBearLeg(fg, p, 13, by + 2, nfX, nfY, false);

  // Level head locked forward with eyes ahead
  drawBearHead(fg, p, 17.5 + stretch * 0.2, by - 1.1, {
    ear: 'forward',
    blink: false,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearBrownAttack(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bear;

  // One-shot 16-frame attack: shift weight back, cock forepaw, execute one broad forepaw swipe, recover to idle.
  // No target, blood, or effects.
  let bx = 11.0;
  let by = 13.0;
  let stretch = 0;
  let farFrontX = 15;
  let farFrontY = 20;
  let nearFrontX = 13;
  let nearFrontY = 20;
  let rearFarX = 9;
  let rearNearX = 7;
  let hx = 17.0;
  let hy = 12.0;
  let ear: BearEarPose = 'normal';
  let biteOpen = 0;

  if (frame === 0) {
    // Neutral idle stance
  } else if (frame === 1) {
    // Begin shifting weight back
    bx = 10.4;
    by = 13.2;
    hx = 16.5;
    hy = 11.6;
    ear = 'forward';
  } else if (frame === 2 || frame === 3) {
    // Shift weight onto haunches and raise near forepaw
    bx = 9.7;
    by = 12.7;
    rearFarX = 8;
    rearNearX = 7;
    farFrontX = 14;
    nearFrontX = 14;
    nearFrontY = frame === 2 ? 15 : 13;
    hx = 16.0;
    hy = 10.6;
    ear = 'forward';
  } else if (frame === 4 || frame === 5) {
    // Peak wind-up with heavy forepaw cocked high
    bx = 9.8;
    by = 12.5;
    rearFarX = 8;
    rearNearX = 7;
    farFrontX = 15;
    nearFrontX = frame === 4 ? 14 : 15;
    nearFrontY = 11;
    hx = 16.3;
    hy = 10.4;
    ear = 'forward';
    biteOpen = 1;
  } else if (frame === 6) {
    // Broad forward swipe extension
    bx = 11.8;
    by = 13.1;
    stretch = 0.7;
    farFrontX = 16;
    nearFrontX = 19;
    nearFrontY = 13;
    hx = 17.6;
    hy = 11.6;
    ear = 'forward';
    biteOpen = 1;
  } else if (frame === 7) {
    // Broad downward forepaw strike arc
    bx = 12.1;
    by = 13.5;
    stretch = 0.8;
    farFrontX = 16;
    nearFrontX = 19;
    nearFrontY = 17;
    hx = 17.8;
    hy = 12.2;
    ear = 'forward';
  } else if (frame === 8 || frame === 9) {
    // Follow-through weight braced forward
    bx = 11.9;
    by = 13.6;
    stretch = 0.4;
    farFrontX = 16;
    nearFrontX = frame === 8 ? 18 : 17;
    nearFrontY = 20;
    hx = 17.6;
    hy = 12.4;
    ear = 'forward';
  } else if (frame === 10 || frame === 11) {
    // Step back and begin recovering neutral stance
    bx = 11.4;
    by = 13.3;
    farFrontX = 15;
    nearFrontX = frame === 10 ? 15 : 14;
    nearFrontY = frame === 10 ? 19 : 20;
    hx = 17.3;
    hy = 12.2;
    ear = 'forward';
  } else if (frame === 12 || frame === 13) {
    bx = 11.1;
    by = 13.1;
    farFrontX = 15;
    nearFrontX = 13;
    hx = 17.1;
    hy = 12.0;
    ear = 'normal';
  } else {
    // Frames 14..15: settled neutral standing recovery
    bx = 11.0;
    by = 13.0;
    farFrontX = 15;
    nearFrontX = 13;
    hx = 17.0;
    hy = 12.0;
    ear = 'normal';
  }

  drawBearLeg(fg, p, bx - 2.5, by + 2, rearFarX, 20, true);
  drawBearLeg(fg, p, bx + 3.5, by + 2, farFrontX, farFrontY, true);

  drawBearBody(fg, p, bx, by, { stretch });

  drawBearLeg(fg, p, bx - 4.0, by + 2, rearNearX, 20, false);
  drawBearLeg(fg, p, bx + 2.0, by + 2, nearFrontX, nearFrontY, false);

  drawBearHead(fg, p, hx, hy, { ear, biteOpen });

  fg.outline(p.outline);
  return fg.toCanvas();
}

// =============================================================================
// POLAR BEAR (Long neck, narrower head, small ears, broad paws, long heavy body)
// =============================================================================

function drawPolarBearLeg(
  fg: PixelGrid,
  p: typeof WPAL.bearPolar,
  hipX: number,
  hipY: number,
  footX: number,
  footY: number,
  far: boolean
) {
  const col = far ? p.dark : p.mid;
  const x0 = Math.round(hipX);
  const y0 = Math.round(hipY);
  const fx = Math.round(footX);
  const fy = Math.round(footY);

  fg.line(x0, y0, fx, fy, col);
  fg.line(x0 + 1, y0, fx + 1, fy, col);
  if (!far) {
    fg.set(x0, y0 + 1, p.lit);
    fg.set(x0 + 1, y0 + 1, p.lit);
  }

  // Broad snowshoe polar bear paw
  fg.set(fx, fy, col);
  fg.set(fx + 1, fy, col);
  fg.set(fx + 2, fy, far ? p.dark : p.lit);
  if (!far) {
    fg.set(fx - 1, fy, p.dark);
    fg.set(fx + 1, fy - 1, p.lit);
  }
}

function drawPolarBearBodyAndNeck(
  fg: PixelGrid,
  p: typeof WPAL.bearPolar,
  bx: number,
  by: number,
  hx: number,
  hy: number,
  opts?: {
    breath?: number;
    rollDx?: number;
    rollDy?: number;
    stretch?: number;
    low?: number;
  }
) {
  const breath = opts?.breath ?? 0;
  const rollDx = opts?.rollDx ?? 0;
  const rollDy = opts?.rollDy ?? 0;
  const stretch = opts?.stretch ?? 0;
  const low = opts?.low ?? 0;

  // Short tail
  fg.set(Math.round(bx - 6.2 - stretch * 0.4), Math.round(by - 0.8 + low * 0.4), p.dark);
  fg.set(Math.round(bx - 6.2 - stretch * 0.4), Math.round(by + 0.2 + low * 0.4), p.mid);

  // Long heavy polar bear barrel (sleeker sloping back, no tall grizzly hump)
  fg.ellipse(bx, by, 6.2 + stretch * 0.5, 3.1 + breath * 0.25 - low * 0.25, p.mid);
  fg.ellipse(bx - 1.2 - stretch * 0.2, by - 1.5 - breath * 0.25, 3.8 + stretch * 0.3, 1.3, p.lit);

  // Sloping front shoulder mass
  fg.ellipse(
    bx + 3.2 + rollDx + stretch * 0.3,
    by - 1.1 + rollDy - breath * 0.3,
    2.5,
    2.0 + breath * 0.2,
    p.mid
  );
  fg.ellipse(
    bx + 3.0 + rollDx + stretch * 0.3,
    by - 1.7 + rollDy - breath * 0.35,
    1.9,
    1.2,
    p.lit
  );

  // Cool blue-gray underbelly shadow
  fg.ellipse(bx, by + 2.1 + breath * 0.25 - low * 0.2, 4.9 + stretch * 0.3, 1.0, p.dark);

  // Articulated long neck bridge connecting shoulders to narrower head
  const neckStartX = Math.round(bx + 3.8 + stretch * 0.3);
  const neckStartY = Math.round(by - 0.6);
  const nx1 = Math.round(hx - 1.4);
  const ny1 = Math.round(hy + 0.2);
  fg.line(neckStartX, neckStartY - 1, nx1, ny1 - 1, p.lit);
  fg.line(neckStartX, neckStartY, nx1, ny1, p.mid);
  fg.line(neckStartX, neckStartY + 1, nx1, ny1 + 1, p.mid);
  fg.line(neckStartX, neckStartY + 2, nx1, ny1 + 2, p.dark);
}

function drawPolarBearHead(
  fg: PixelGrid,
  p: typeof WPAL.bearPolar,
  hx: number,
  hy: number,
  opts?: {
    ear?: BearEarPose;
    blink?: boolean;
    biteOpen?: number;
  }
) {
  const ear = opts?.ear ?? 'normal';
  const blink = opts?.blink ?? false;
  const biteOpen = opts?.biteOpen ?? 0;

  const rx = Math.round(hx);
  const ry = Math.round(hy);

  // Narrower, tapered polar bear skull & Roman-nosed snout
  fg.ellipse(rx, ry, 2.2, 1.6, p.mid);
  fg.set(rx - 1, ry - 1, p.lit);
  fg.set(rx, ry - 1, p.lit);

  // Extended tapered ivory muzzle + crisp dark nose
  const snoutX = Math.min(22, rx + 3);
  fg.set(rx + 2, ry, p.muzzle);
  fg.set(rx + 2, ry + 1, p.muzzle);
  fg.set(snoutX, ry, p.darkFeature);
  if (biteOpen > 0) {
    fg.set(rx + 2, ry + 2, p.outline);
    fg.set(snoutX, ry + 2, p.muzzle);
  } else {
    fg.set(snoutX, ry + 1, p.muzzle);
  }

  // Dark eye
  if (!blink) {
    fg.set(rx + 1, ry - 1, p.darkFeature);
  }

  // Small rounded polar ears (lower/smaller than Black Bear)
  if (ear === 'back') {
    fg.set(rx - 2, ry - 2, p.dark);
    fg.set(rx - 1, ry - 2, p.mid);
  } else if (ear === 'forward') {
    fg.set(rx - 1, ry - 2, p.dark);
    fg.set(rx, ry - 2, p.lit);
  } else if (ear === 'flick') {
    fg.set(rx - 2, ry - 3, p.dark);
    fg.set(rx - 1, ry - 2, p.lit);
  } else {
    fg.set(rx - 2, ry - 2, p.dark);
    fg.set(rx, ry - 2, p.lit);
  }
}

function drawAnimalBearPolarIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bearPolar;

  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.45;
  else if (frame >= 5 && frame <= 8) breath = 0.9;
  else if (frame >= 9 && frame <= 11) breath = 0.45;

  const ear: BearEarPose = frame === 2 || frame === 3 || frame === 12 ? 'flick' : 'normal';
  const blink = frame === 7 || frame === 15;
  const by = 13.0 - (breath >= 0.8 ? 0.35 : 0);
  const bx = 9.8;
  const hx = 17.6;
  const hy = by - 0.8;

  drawPolarBearLeg(fg, p, bx - 2.6, by + 2, 7, 20, true);
  drawPolarBearLeg(fg, p, bx + 3.6, by + 2, 14, 20, true);

  drawPolarBearBodyAndNeck(fg, p, bx, by, hx, hy, { breath });

  drawPolarBearLeg(fg, p, bx - 4.0, by + 2, 6, 20, false);
  drawPolarBearLeg(fg, p, bx + 2.2, by + 2, 12, 20, false);

  drawPolarBearHead(fg, p, hx, hy, { ear, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearPolarRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bearPolar;

  // Measured polar bear walk with longer strides & gentle shoulder roll
  const stride = (frame / 16) * Math.PI * 2;
  const shoulderRoll = Math.sin(stride * 2);
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.7);
  const by = 13.0 + bob * 0.5;
  const bx = 9.8;

  const stepPos = (hipX: number, phase: number) => {
    const s = Math.sin(stride + phase);
    const liftRaw = Math.cos(stride + phase);
    return {
      x: Math.round(hipX + s * 2.2),
      y: Math.round(20 - (liftRaw > 0.2 ? (liftRaw - 0.2) * 1.7 : 0)),
    };
  };

  const farRear = stepPos(7, 0);
  const farFront = stepPos(14, Math.PI * 0.5);
  const nearRear = stepPos(6, Math.PI);
  const nearFront = stepPos(12, Math.PI * 1.5);

  const hx = 17.6;
  const hy = by - 0.8 + shoulderRoll * 0.3;

  drawPolarBearLeg(fg, p, bx - 2.6, by + 2, farRear.x, farRear.y, true);
  drawPolarBearLeg(fg, p, bx + 3.6, by + 2, farFront.x, farFront.y, true);

  drawPolarBearBodyAndNeck(fg, p, bx, by, hx, hy, {
    rollDx: shoulderRoll * 0.35,
    rollDy: shoulderRoll * 0.25,
  });

  drawPolarBearLeg(fg, p, bx - 4.0, by + 2, nearRear.x, nearRear.y, false);
  drawPolarBearLeg(fg, p, bx + 2.2, by + 2, nearFront.x, nearFront.y, false);

  drawPolarBearHead(fg, p, hx, hy, {
    ear: 'normal',
    blink: frame === 11,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearPolarFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bearPolar;

  // Lower long neck & muzzle toward ground, take a bite, chew briefly, paws planted at y=20.
  const bx = 9.8;
  let by = 13.2;
  let hx = 17.6;
  let hy = 12.6;
  let biteOpen = 0;
  let blink = false;

  if (frame === 0) {
    hy = 12.6;
  } else if (frame === 1) {
    by = 13.5;
    hx = 17.8;
    hy = 14.5;
  } else if (frame === 2) {
    by = 13.8;
    hx = 18.0;
    hy = 16.4;
  } else if (frame === 3 || frame === 4) {
    by = 14.0;
    hx = 18.2;
    hy = frame === 3 ? 17.6 : 18.0;
    biteOpen = frame === 3 ? 1 : 0;
  } else if (frame === 5 || frame === 6) {
    // Open muzzle to take decisive bite near ground
    by = 14.0;
    hx = 18.2;
    hy = 18.2;
    biteOpen = frame === 5 ? 1 : 0;
  } else if (frame === 7) {
    by = 13.9;
    hx = 18.0;
    hy = 16.6;
  } else if (frame === 8 || frame === 10) {
    // Chew beat 1 & 2
    by = 13.6;
    hx = 17.8;
    hy = 14.8;
    biteOpen = 1;
  } else if (frame === 9 || frame === 11) {
    by = 13.5;
    hx = 17.8;
    hy = 14.4;
    blink = frame === 9;
  } else if (frame === 12) {
    by = 13.4;
    hx = 17.7;
    hy = 13.8;
  } else if (frame === 13) {
    by = 13.3;
    hx = 17.6;
    hy = 13.3;
  } else if (frame === 14) {
    by = 13.2;
    hx = 17.6;
    hy = 12.9;
  } else {
    by = 13.2;
    hx = 17.6;
    hy = 12.7;
    blink = true;
  }

  drawPolarBearLeg(fg, p, bx - 2.6, by + 2, 7, 20, true);
  drawPolarBearLeg(fg, p, bx + 3.6, by + 2, 14, 20, true);

  drawPolarBearBodyAndNeck(fg, p, bx, by, hx, hy, {
    low: frame >= 2 && frame <= 7 ? 0.45 : 0,
  });

  drawPolarBearLeg(fg, p, bx - 4.0, by + 2, 6, 20, false);
  drawPolarBearLeg(fg, p, bx + 2.2, by + 2, 12, 20, false);

  drawPolarBearHead(fg, p, hx, hy, {
    ear: 'normal',
    biteOpen,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearPolarRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bearPolar;

  // Settled low lying pose only: belly on ground, forepaws stretched forward at y=20,
  // long neck lowered so chin rests near forepaws, subtle breathing.
  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.3;
  else if (frame >= 5 && frame <= 8) breath = 0.65;
  else if (frame >= 9 && frame <= 11) breath = 0.3;
  else if (frame === 15) breath = 0.15;

  const blink = frame === 6 || frame === 7 || frame === 14 || frame === 15;
  const chinSettle = frame >= 5 && frame <= 8 ? 0.25 : 0;

  // Tail & tucked hind leg resting flat on ground y=20
  fg.set(3, 18, p.dark);
  fg.set(3, 19, p.mid);
  fg.set(4, 18, p.mid);
  fg.set(4, 19, p.dark);

  // Far stretched forepaw on ground y=20
  fg.line(13, 19, 18, 20, p.dark);
  fg.set(19, 20, p.dark);

  // Long low torso lying along ground
  const by = 17.6 - breath * 0.2;
  fg.ellipse(9.5, by, 6.2, 2.3 + breath * 0.4, p.mid);
  fg.ellipse(8.8, by - 1.2 - breath * 0.35, 4.4, 1.1, p.lit);
  fg.ellipse(9.5, 19.3, 5.2, 0.9, p.dark);

  // Hind flank & tucked rear paw resting on ground y=20
  fg.ellipse(6.5, 18.4, 2.4, 1.6, p.mid);
  fg.line(6, 19, 9, 20, p.dark);
  fg.set(10, 20, p.lit);

  // Near broad foreleg & paw stretched ahead on ground y=20
  fg.line(12, 18, 16, 20, p.mid);
  fg.line(13, 18, 17, 20, p.lit);
  fg.set(15, 20, p.mid);
  fg.set(16, 20, p.mid);
  fg.set(17, 20, p.lit);
  fg.set(18, 20, p.lit);

  // Lowered neck leading to head with chin near forepaws
  const hx = 16.5;
  const hy = 16.5 + chinSettle;
  fg.line(13, Math.round(by - 1), hx - 1, Math.round(hy), p.lit);
  fg.line(13, Math.round(by), hx - 1, Math.round(hy + 1), p.mid);

  drawPolarBearHead(fg, p, hx, hy, {
    ear: 'normal',
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearPolarFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bearPolar;

  // Urgent retreat run: head held low on extended neck, small ears angled back, long fleeing bound
  const sub = frame % 8;
  const second = frame >= 8;

  const bx = 9.8;
  let by = 13.8;
  let stretch = 0;
  let low = 0.6;
  let frX = 7;
  let frY = 20;
  let ffX = 14;
  let ffY = 20;
  let nrX = 6;
  let nrY = 20;
  let nfX = 13;
  let nfY = 20;

  if (sub === 0) {
    by = 14.3;
    low = 0.85;
    frX = 9;
    nrX = 8;
    ffX = 13;
    nfX = 12;
  } else if (sub === 1) {
    by = 13.2;
    stretch = 0.5;
    frX = 5;
    nrX = 4;
    ffX = 16;
    ffY = 18;
    nfX = 15;
    nfY = 19;
  } else if (sub === 2) {
    by = 12.2;
    stretch = 0.9;
    frX = 4;
    frY = 18;
    nrX = 3;
    nrY = 18;
    ffX = 17;
    ffY = 18;
    nfX = 16;
    nfY = 18;
  } else if (sub === 3) {
    by = 12.0;
    stretch = 1.0;
    frX = 3;
    frY = 17;
    nrX = 4;
    nrY = 18;
    ffX = 17;
    ffY = 18;
    nfX = 16;
    nfY = 19;
  } else if (sub === 4) {
    by = 13.0;
    stretch = 0.4;
    frX = 5;
    frY = 19;
    nrX = 6;
    nrY = 19;
    ffX = 16;
    ffY = 20;
    nfX = 15;
    nfY = 20;
  } else if (sub === 5) {
    by = 14.0;
    low = 0.7;
    frX = 8;
    frY = 19;
    nrX = 7;
    nrY = 19;
    ffX = 15;
    ffY = 20;
    nfX = 14;
    nfY = 20;
  } else if (sub === 6) {
    by = 14.4;
    low = 0.85;
    frX = 10;
    nrX = 9;
    ffX = 13;
    nfX = 12;
  } else {
    by = 14.4;
    low = 0.75;
    frX = 9;
    nrX = 8;
    ffX = 14;
    ffY = 19;
    nfX = 13;
    nfY = 19;
  }

  const hx = 17.8;
  const hy = by + 0.7;

  drawPolarBearLeg(fg, p, bx - 2.6, by + 2, frX, frY, true);
  drawPolarBearLeg(fg, p, bx + 3.6, by + 2, ffX, ffY, true);

  drawPolarBearBodyAndNeck(fg, p, bx, by, hx, hy, { stretch, low });

  drawPolarBearLeg(fg, p, bx - 4.0, by + 2, nrX, nrY, false);
  drawPolarBearLeg(fg, p, bx + 2.2, by + 2, nfX, nfY, false);

  drawPolarBearHead(fg, p, hx, hy, {
    ear: 'back',
    blink: second && sub === 3,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearPolarCharge(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bearPolar;

  // Focused forward charge: long neck & narrower head aimed ahead, ears forward, powerful broad foreleg reach
  const sub = frame % 8;
  const second = frame >= 8;

  const bxBase = 9.8;
  let by = 13.0;
  let stretch = 0;
  let frX = 7;
  let frY = 20;
  let ffX = 14;
  let ffY = 20;
  let nrX = 6;
  let nrY = 20;
  let nfX = 13;
  let nfY = 20;

  if (sub === 0) {
    by = 13.6;
    frX = 9;
    nrX = 8;
    ffX = 13;
    nfX = 12;
  } else if (sub === 1) {
    by = 12.6;
    stretch = 0.5;
    frX = 4;
    nrX = 5;
    ffX = 17;
    ffY = 17;
    nfX = 16;
    nfY = 18;
  } else if (sub === 2) {
    by = 11.8;
    stretch = 1.0;
    frX = 3;
    frY = 18;
    nrX = 4;
    nrY = 19;
    ffX = 19;
    ffY = 17;
    nfX = 18;
    nfY = 18;
  } else if (sub === 3) {
    by = 11.6;
    stretch = 1.1;
    frX = 3;
    frY = 17;
    nrX = 4;
    nrY = 18;
    ffX = 19;
    ffY = 18;
    nfX = 18;
    nfY = 19;
  } else if (sub === 4) {
    by = 12.4;
    stretch = 0.7;
    frX = 5;
    frY = 18;
    nrX = 6;
    nrY = 19;
    ffX = 18;
    ffY = 20;
    nfX = 17;
    nfY = 20;
  } else if (sub === 5) {
    by = 13.2;
    stretch = 0.2;
    frX = 7;
    frY = 19;
    nrX = 8;
    nrY = 19;
    ffX = 16;
    ffY = 20;
    nfX = 15;
    nfY = 20;
  } else if (sub === 6) {
    by = 13.7;
    frX = 10;
    nrX = 9;
    ffX = 13;
    nfX = 12;
  } else {
    by = 13.6;
    frX = 9;
    nrX = 8;
    ffX = 14;
    ffY = 19;
    nfX = 13;
    nfY = 19;
  }

  const bx = bxBase + (stretch > 0.6 ? 0.3 : 0);
  const hx = 17.9 + stretch * 0.2;
  const hy = by - 0.9;

  drawPolarBearLeg(fg, p, bx - 2.6, by + 2, frX, frY, true);
  drawPolarBearLeg(fg, p, bx + 3.6, by + 2, ffX, ffY, true);

  drawPolarBearBodyAndNeck(fg, p, bx, by, hx, hy, {
    stretch,
    rollDx: 0.35,
    rollDy: second && sub === 2 ? -0.25 : 0,
  });

  drawPolarBearLeg(fg, p, bx - 4.0, by + 2, nrX, nrY, false);
  drawPolarBearLeg(fg, p, bx + 2.2, by + 2, nfX, nfY, false);

  drawPolarBearHead(fg, p, hx, hy, {
    ear: 'forward',
    blink: false,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearPolarAttack(frame: number): HTMLCanvasElement {
  if (frame === 0 || frame === 15) return drawAnimalBearPolarIdle(0);

  const fg = new PixelGrid(24, 24);
  const p = WPAL.bearPolar;

  // One-shot: frame 0 neutral idle -> weight back -> broad forepaw swipe -> recover to frame 0 neutral idle.
  let bx = 9.8;
  let by = 13.0;
  let stretch = 0;
  let farFrontX = 14;
  let farFrontY = 20;
  let nearFrontX = 12;
  let nearFrontY = 20;
  let rearFarX = 7;
  let rearNearX = 6;
  let hx = 17.6;
  let hy = 12.2;
  let ear: BearEarPose = 'normal';
  let biteOpen = 0;

  if (frame === 1) {
    bx = 9.2;
    by = 13.2;
    hx = 17.0;
    hy = 11.8;
    ear = 'forward';
  } else if (frame === 2 || frame === 3) {
    bx = 8.6;
    by = 12.7;
    rearFarX = 7;
    rearNearX = 6;
    farFrontX = 13;
    nearFrontX = 16;
    nearFrontY = frame === 2 ? 17 : 15;
    hx = 16.5;
    hy = 10.8;
    ear = 'forward';
  } else if (frame === 4 || frame === 5) {
    bx = 8.8;
    by = 12.5;
    rearFarX = 7;
    rearNearX = 6;
    farFrontX = 14;
    nearFrontX = frame === 4 ? 16 : 17;
    nearFrontY = 14;
    hx = 16.8;
    hy = 10.6;
    ear = 'forward';
    biteOpen = 1;
  } else if (frame === 6) {
    bx = 10.6;
    by = 13.1;
    stretch = 0.7;
    farFrontX = 15;
    nearFrontX = 20;
    nearFrontY = 15;
    hx = 18.2;
    hy = 11.8;
    ear = 'forward';
    biteOpen = 1;
  } else if (frame === 7) {
    bx = 10.8;
    by = 13.5;
    stretch = 0.8;
    farFrontX = 15;
    nearFrontX = 19;
    nearFrontY = 17;
    hx = 18.4;
    hy = 12.4;
    ear = 'forward';
  } else if (frame === 8 || frame === 9) {
    bx = 10.6;
    by = 13.6;
    stretch = 0.4;
    farFrontX = 15;
    nearFrontX = frame === 8 ? 17 : 16;
    nearFrontY = 20;
    hx = 18.1;
    hy = 12.6;
    ear = 'forward';
  } else if (frame === 10 || frame === 11) {
    bx = 10.1;
    by = 13.3;
    farFrontX = 14;
    nearFrontX = frame === 10 ? 14 : 13;
    nearFrontY = frame === 10 ? 19 : 20;
    hx = 17.8;
    hy = 12.4;
    ear = 'forward';
  } else if (frame === 12 || frame === 13) {
    bx = 9.9;
    by = 13.1;
    farFrontX = 14;
    nearFrontX = 12;
    hx = 17.7;
    hy = 12.2;
    ear = 'normal';
  } else {
    bx = 9.8;
    by = 13.0;
    farFrontX = 14;
    nearFrontX = 12;
    hx = 17.6;
    hy = 12.2;
    ear = 'normal';
  }

  drawPolarBearLeg(fg, p, bx - 2.6, by + 2, rearFarX, 20, true);
  drawPolarBearLeg(fg, p, bx + 3.6, by + 2, farFrontX, farFrontY, true);

  drawPolarBearBodyAndNeck(fg, p, bx, by, hx, hy, { stretch });

  drawPolarBearLeg(fg, p, bx - 4.0, by + 2, rearNearX, 20, false);
  drawPolarBearLeg(fg, p, bx + 2.2, by + 2, nearFrontX, nearFrontY, false);

  drawPolarBearHead(fg, p, hx, hy, { ear, biteOpen });

  fg.outline(p.outline);
  return fg.toCanvas();
}

// =============================================================================
// BLACK BEAR (Compact body, shorter neck, prominent rounded ears, warm brown muzzle)
// =============================================================================

function drawBlackBearLeg(
  fg: PixelGrid,
  p: typeof WPAL.bearBlack,
  hipX: number,
  hipY: number,
  footX: number,
  footY: number,
  far: boolean
) {
  const col = far ? p.dark : p.mid;
  const x0 = Math.round(hipX);
  const y0 = Math.round(hipY);
  const fx = Math.round(footX);
  const fy = Math.round(footY);

  fg.line(x0, y0, fx, fy, col);
  fg.line(x0 + 1, y0, fx + 1, fy, col);
  if (!far) {
    fg.set(x0, y0 + 1, p.lit);
    fg.set(x0 + 1, y0 + 1, p.lit);
  }

  // Readable paws against dark woodland terrain
  fg.set(fx, fy, far ? p.mid : p.lit);
  fg.set(fx + 1, fy, p.pawEdge);
  if (!far) {
    fg.set(fx + 2, fy, p.pawEdge);
    fg.set(fx + 1, fy - 1, p.lit);
  }
}

function drawBlackBearBody(
  fg: PixelGrid,
  p: typeof WPAL.bearBlack,
  bx: number,
  by: number,
  opts?: {
    breath?: number;
    rollDx?: number;
    rollDy?: number;
    stretch?: number;
    low?: number;
  }
) {
  const breath = opts?.breath ?? 0;
  const rollDx = opts?.rollDx ?? 0;
  const rollDy = opts?.rollDy ?? 0;
  const stretch = opts?.stretch ?? 0;
  const low = opts?.low ?? 0;

  // Short tail
  fg.set(Math.round(bx - 5.2 - stretch * 0.35), Math.round(by - 0.8 + low * 0.4), p.dark);
  fg.set(Math.round(bx - 5.2 - stretch * 0.35), Math.round(by + low * 0.4), p.mid);

  // Compact barrel body with smooth curved back (no tall grizzly hump)
  fg.ellipse(bx, by, 4.9 + stretch * 0.45, 3.1 + breath * 0.25 - low * 0.25, p.mid);
  fg.ellipse(
    bx + 1.0 + rollDx + stretch * 0.25,
    by - 1.7 + rollDy - breath * 0.4,
    3.2 + stretch * 0.25,
    1.3,
    p.lit
  );
  fg.ellipse(bx - 1.5 - stretch * 0.2, by - 1.3, 2.0, 1.1, p.lit);
  fg.ellipse(bx, by + 2.1 + breath * 0.25 - low * 0.2, 3.8 + stretch * 0.25, 0.9, p.dark);
}

function drawBlackBearHead(
  fg: PixelGrid,
  p: typeof WPAL.bearBlack,
  hx: number,
  hy: number,
  opts?: {
    ear?: BearEarPose;
    blink?: boolean;
    biteOpen?: number;
  }
) {
  const ear = opts?.ear ?? 'normal';
  const blink = opts?.blink ?? false;
  const biteOpen = opts?.biteOpen ?? 0;

  const rx = Math.round(hx);
  const ry = Math.round(hy);

  // Rounded charcoal head with muted highlight over brow/cheek for woodland contrast
  fg.ellipse(rx, ry, 2.5, 2.2, p.mid);
  fg.set(rx - 1, ry - 1, p.lit);
  fg.set(rx, ry - 1, p.lit);

  // Warm brown muzzle (readable against dark woodland)
  fg.set(rx + 2, ry, p.muzzleLit);
  fg.set(rx + 2, ry + 1, p.muzzle);
  fg.set(rx + 3, ry, p.darkFeature);
  if (biteOpen > 0) {
    fg.set(rx + 2, ry + 2, p.outline);
    fg.set(rx + 3, ry + 2, p.muzzle);
  } else {
    fg.set(rx + 3, ry + 1, p.muzzle);
  }

  // Dark eye next to lit brow & warm muzzle
  if (!blink) {
    fg.set(rx + 1, ry - 1, p.darkFeature);
  }

  // Prominent rounded black bear ears (taller/fuller than Polar Bear)
  if (ear === 'back') {
    fg.set(rx - 3, ry - 2, p.dark);
    fg.set(rx - 2, ry - 3, p.mid);
    fg.set(rx - 1, ry - 3, p.lit);
    fg.set(rx - 2, ry - 2, p.lit);
    fg.set(rx, ry - 3, p.lit);
  } else if (ear === 'forward') {
    fg.set(rx - 1, ry - 4, p.lit);
    fg.set(rx, ry - 4, p.lit);
    fg.set(rx - 1, ry - 3, p.mid);
    fg.set(rx + 1, ry - 3, p.lit);
  } else if (ear === 'flick') {
    fg.set(rx - 2, ry - 4, p.lit);
    fg.set(rx - 1, ry - 4, p.lit);
    fg.set(rx - 2, ry - 3, p.mid);
    fg.set(rx + 1, ry - 4, p.lit);
    fg.set(rx + 1, ry - 3, p.mid);
  } else {
    fg.set(rx - 2, ry - 4, p.lit);
    fg.set(rx - 1, ry - 3, p.mid);
    fg.set(rx, ry - 4, p.lit);
    fg.set(rx + 1, ry - 3, p.lit);
  }
}

function drawAnimalBearBlackIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bearBlack;

  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.45;
  else if (frame >= 5 && frame <= 8) breath = 0.9;
  else if (frame >= 9 && frame <= 11) breath = 0.45;

  const ear: BearEarPose = frame === 2 || frame === 3 || frame === 12 ? 'flick' : 'normal';
  const blink = frame === 7 || frame === 15;
  const by = 13.4 - (breath >= 0.8 ? 0.3 : 0);
  const bx = 11.2;

  drawBlackBearLeg(fg, p, 8.8, by + 2, 9, 20, true);
  drawBlackBearLeg(fg, p, 13.8, by + 2, 14, 20, true);

  drawBlackBearBody(fg, p, bx, by, { breath });

  drawBlackBearLeg(fg, p, 7.5, by + 2, 7, 20, false);
  drawBlackBearLeg(fg, p, 12.6, by + 2, 12, 20, false);

  // Shorter neck: head set closer to compact shoulders
  drawBlackBearHead(fg, p, 16.0, by - 1.1, { ear, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearBlackRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bearBlack;

  // Shorter, lighter steps than Polar Bear & Brown Bear
  const stride = (frame / 16) * Math.PI * 2;
  const shoulderRoll = Math.sin(stride * 2);
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.6);
  const by = 13.4 + bob * 0.45;
  const bx = 11.2;

  const stepPos = (hipX: number, phase: number) => {
    const s = Math.sin(stride + phase);
    const liftRaw = Math.cos(stride + phase);
    return {
      x: Math.round(hipX + s * 1.35),
      y: Math.round(20 - (liftRaw > 0.05 ? (liftRaw - 0.05) * 2.2 : 0)),
    };
  };

  const farRear = stepPos(9, 0);
  const farFront = stepPos(14, Math.PI * 0.5);
  const nearRear = stepPos(7, Math.PI);
  const nearFront = stepPos(12, Math.PI * 1.5);

  drawBlackBearLeg(fg, p, 8.8, by + 2, farRear.x, farRear.y, true);
  drawBlackBearLeg(fg, p, 13.8, by + 2, farFront.x, farFront.y, true);

  drawBlackBearBody(fg, p, bx, by, {
    rollDx: shoulderRoll * 0.3,
    rollDy: shoulderRoll * 0.2,
  });

  drawBlackBearLeg(fg, p, 7.5, by + 2, nearRear.x, nearRear.y, false);
  drawBlackBearLeg(fg, p, 12.6, by + 2, nearFront.x, nearFront.y, false);

  drawBlackBearHead(fg, p, 16.0, by - 1.1 + shoulderRoll * 0.2, {
    ear: 'normal',
    blink: frame === 11,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearBlackFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bearBlack;

  const bx = 11.2;
  let by = 13.5;
  let hx = 16.0;
  let hy = 12.5;
  let biteOpen = 0;
  let blink = false;

  if (frame === 0) {
    hy = 12.5;
  } else if (frame === 1) {
    by = 13.8;
    hx = 16.3;
    hy = 14.3;
  } else if (frame === 2) {
    by = 14.1;
    hx = 16.6;
    hy = 16.0;
  } else if (frame === 3 || frame === 4) {
    by = 14.2;
    hx = 16.8;
    hy = frame === 3 ? 17.2 : 17.6;
    biteOpen = frame === 3 ? 1 : 0;
  } else if (frame === 5 || frame === 6) {
    by = 14.2;
    hx = 16.9;
    hy = 17.8;
    biteOpen = frame === 5 ? 1 : 0;
  } else if (frame === 7) {
    by = 14.0;
    hx = 16.6;
    hy = 15.8;
  } else if (frame === 8 || frame === 10) {
    by = 13.8;
    hx = 16.3;
    hy = 14.2;
    biteOpen = 1;
  } else if (frame === 9 || frame === 11) {
    by = 13.7;
    hx = 16.2;
    hy = 13.8;
    blink = frame === 9;
  } else if (frame === 12) {
    by = 13.6;
    hx = 16.1;
    hy = 13.3;
  } else if (frame === 13) {
    by = 13.5;
    hx = 16.0;
    hy = 12.9;
  } else if (frame === 14) {
    by = 13.5;
    hx = 16.0;
    hy = 12.7;
  } else {
    by = 13.5;
    hx = 16.0;
    hy = 12.6;
    blink = true;
  }

  drawBlackBearLeg(fg, p, 8.8, by + 2, 9, 20, true);
  drawBlackBearLeg(fg, p, 13.8, by + 2, 14, 20, true);

  drawBlackBearBody(fg, p, bx, by, {
    low: frame >= 2 && frame <= 7 ? 0.4 : 0,
  });

  drawBlackBearLeg(fg, p, 7.5, by + 2, 7, 20, false);
  drawBlackBearLeg(fg, p, 12.6, by + 2, 12, 20, false);

  if (hy > 13.6) {
    fg.line(14, Math.round(by), Math.round(hx - 1), Math.round(hy), p.lit);
    fg.line(14, Math.round(by + 1), Math.round(hx - 1), Math.round(hy + 1), p.mid);
  }

  drawBlackBearHead(fg, p, hx, hy, {
    ear: 'normal',
    biteOpen,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearBlackRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bearBlack;

  // Compact rump-down seated rest pose only (no sitting down or standing up):
  // heavy rump resting cleanly down on ground, rear paws tucked forward, forepaws planted at y=20.
  let breath = 0;
  if (frame >= 1 && frame <= 3) breath = 0.35;
  else if (frame >= 4 && frame <= 7) breath = 0.75;
  else if (frame >= 8 && frame <= 11) breath = 0.35;
  else if (frame === 15) breath = 0.2;

  const blink = frame === 5 || frame === 6 || frame === 14 || frame === 15;
  const headRelax = frame >= 4 && frame <= 7 ? 0.5 : 0;

  // Short tail & compact rump resting down at ground y=20
  fg.set(5, 17, p.dark);
  fg.set(5, 18, p.mid);
  fg.set(6, 18, p.mid);
  fg.set(6, 19, p.dark);
  fg.ellipse(9.5, 16.8, 3.8, 3.3, p.mid);
  fg.ellipse(10.0, 16.6, 2.3, 2.1, p.lit);
  fg.ellipse(9.2, 19.1, 3.2, 1.0, p.dark);

  // Rear paw tucked forward on ground
  fg.line(10, 19, 13, 20, p.mid);
  fg.set(13, 20, p.pawEdge);
  fg.set(12, 20, p.lit);

  // Compact chest leaning onto planted forelegs
  fg.ellipse(12.0, 13.0 - breath * 0.3, 3.1, 2.8 + breath * 0.4, p.mid);
  fg.ellipse(12.2, 11.4 - breath * 0.45, 2.1, 1.5, p.lit);

  // Forepaws planted at y=20
  drawBlackBearLeg(fg, p, 13.6, 14.5, 15, 20, true);
  drawBlackBearLeg(fg, p, 12.2, 14.5, 14, 20, false);

  drawBlackBearHead(fg, p, 15.0, 10.6 + headRelax, {
    ear: 'normal',
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearBlackFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bearBlack;

  // Urgent retreat run with lowered head and prominent ears angled back
  const sub = frame % 8;
  const second = frame >= 8;

  const bx = 11.2;
  let by = 14.1;
  let stretch = 0;
  let low = 0.6;
  let frX = 9;
  let frY = 20;
  let ffX = 14;
  let ffY = 20;
  let nrX = 7;
  let nrY = 20;
  let nfX = 13;
  let nfY = 20;

  if (sub === 0) {
    by = 14.5;
    low = 0.85;
    frX = 10;
    nrX = 9;
    ffX = 13;
    nfX = 12;
  } else if (sub === 1) {
    by = 13.5;
    stretch = 0.4;
    frX = 6;
    nrX = 5;
    ffX = 16;
    ffY = 18;
    nfX = 15;
    nfY = 19;
  } else if (sub === 2) {
    by = 12.6;
    stretch = 0.7;
    frX = 5;
    frY = 18;
    nrX = 4;
    nrY = 18;
    ffX = 17;
    ffY = 18;
    nfX = 16;
    nfY = 18;
  } else if (sub === 3) {
    by = 12.4;
    stretch = 0.8;
    frX = 5;
    frY = 17;
    nrX = 6;
    nrY = 18;
    ffX = 17;
    ffY = 18;
    nfX = 16;
    nfY = 19;
  } else if (sub === 4) {
    by = 13.3;
    stretch = 0.35;
    frX = 7;
    frY = 19;
    nrX = 8;
    nrY = 19;
    ffX = 16;
    ffY = 20;
    nfX = 15;
    nfY = 20;
  } else if (sub === 5) {
    by = 14.2;
    low = 0.65;
    frX = 9;
    frY = 19;
    nrX = 8;
    nrY = 19;
    ffX = 15;
    ffY = 20;
    nfX = 14;
    nfY = 20;
  } else if (sub === 6) {
    by = 14.6;
    low = 0.85;
    frX = 11;
    nrX = 10;
    ffX = 13;
    nfX = 12;
  } else {
    by = 14.5;
    low = 0.75;
    frX = 10;
    nrX = 9;
    ffX = 14;
    ffY = 19;
    nfX = 13;
    nfY = 19;
  }

  drawBlackBearLeg(fg, p, 8.8, by + 2, frX, frY, true);
  drawBlackBearLeg(fg, p, 13.8, by + 2, ffX, ffY, true);

  drawBlackBearBody(fg, p, bx, by, { stretch, low });

  drawBlackBearLeg(fg, p, 7.5, by + 2, nrX, nrY, false);
  drawBlackBearLeg(fg, p, 12.6, by + 2, nfX, nfY, false);

  drawBlackBearHead(fg, p, 16.3, by + 0.5, {
    ear: 'back',
    blink: second && sub === 3,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearBlackCharge(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.bearBlack;

  // Focused compact charge: head aimed ahead, prominent ears forward, powerful foreleg reach
  const sub = frame % 8;
  const second = frame >= 8;

  let by = 13.3;
  let stretch = 0;
  let frX = 9;
  let frY = 20;
  let ffX = 14;
  let ffY = 20;
  let nrX = 7;
  let nrY = 20;
  let nfX = 13;
  let nfY = 20;

  if (sub === 0) {
    by = 13.8;
    frX = 10;
    nrX = 9;
    ffX = 13;
    nfX = 12;
  } else if (sub === 1) {
    by = 12.9;
    stretch = 0.45;
    frX = 6;
    nrX = 6;
    ffX = 16;
    ffY = 17;
    nfX = 15;
    nfY = 18;
  } else if (sub === 2) {
    by = 12.1;
    stretch = 0.85;
    frX = 5;
    frY = 18;
    nrX = 6;
    nrY = 19;
    ffX = 18;
    ffY = 17;
    nfX = 17;
    nfY = 18;
  } else if (sub === 3) {
    by = 11.9;
    stretch = 0.95;
    frX = 5;
    frY = 17;
    nrX = 6;
    nrY = 18;
    ffX = 18;
    ffY = 18;
    nfX = 17;
    nfY = 19;
  } else if (sub === 4) {
    by = 12.7;
    stretch = 0.6;
    frX = 7;
    frY = 18;
    nrX = 7;
    nrY = 19;
    ffX = 17;
    ffY = 20;
    nfX = 16;
    nfY = 20;
  } else if (sub === 5) {
    by = 13.4;
    stretch = 0.2;
    frX = 8;
    frY = 19;
    nrX = 9;
    nrY = 19;
    ffX = 15;
    ffY = 20;
    nfX = 14;
    nfY = 20;
  } else if (sub === 6) {
    by = 13.9;
    frX = 11;
    nrX = 10;
    ffX = 13;
    nfX = 12;
  } else {
    by = 13.8;
    frX = 10;
    nrX = 9;
    ffX = 14;
    ffY = 19;
    nfX = 13;
    nfY = 19;
  }

  const bx = 11.2 + (stretch > 0.5 ? 0.3 : 0);

  drawBlackBearLeg(fg, p, 8.8, by + 2, frX, frY, true);
  drawBlackBearLeg(fg, p, 13.8, by + 2, ffX, ffY, true);

  drawBlackBearBody(fg, p, bx, by, {
    stretch,
    rollDx: 0.3,
    rollDy: second && sub === 2 ? -0.25 : 0,
  });

  drawBlackBearLeg(fg, p, 7.5, by + 2, nrX, nrY, false);
  drawBlackBearLeg(fg, p, 12.6, by + 2, nfX, nfY, false);

  drawBlackBearHead(fg, p, 16.4 + stretch * 0.2, by - 1.1, {
    ear: 'forward',
    blink: false,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalBearBlackAttack(frame: number): HTMLCanvasElement {
  if (frame === 0 || frame === 15) return drawAnimalBearBlackIdle(0);

  const fg = new PixelGrid(24, 24);
  const p = WPAL.bearBlack;

  // One-shot: frame 0 neutral standing -> weight shift -> decisive forepaw swipe -> recover to neutral standing.
  let bx = 11.2;
  let by = 13.4;
  let stretch = 0;
  let farFrontX = 14;
  let farFrontY = 20;
  let nearFrontX = 12;
  let nearFrontY = 20;
  let rearFarX = 9;
  let rearNearX = 7;
  let hx = 16.0;
  let hy = by - 1.1;
  let ear: BearEarPose = 'normal';
  let biteOpen = 0;

  if (frame === 1) {
    bx = 10.6;
    by = 13.5;
    hx = 15.5;
    hy = 12.0;
    ear = 'forward';
  } else if (frame === 2 || frame === 3) {
    bx = 10.0;
    by = 13.0;
    rearFarX = 8;
    rearNearX = 7;
    farFrontX = 13;
    nearFrontX = 15;
    nearFrontY = frame === 2 ? 17 : 15;
    hx = 15.0;
    hy = 11.0;
    ear = 'forward';
  } else if (frame === 4 || frame === 5) {
    bx = 10.1;
    by = 12.8;
    rearFarX = 8;
    rearNearX = 7;
    farFrontX = 14;
    nearFrontX = frame === 4 ? 15 : 16;
    nearFrontY = 14;
    hx = 15.3;
    hy = 10.8;
    ear = 'forward';
    biteOpen = 1;
  } else if (frame === 6) {
    bx = 11.9;
    by = 13.4;
    stretch = 0.65;
    farFrontX = 15;
    nearFrontX = 19;
    nearFrontY = 15;
    hx = 16.7;
    hy = 11.9;
    ear = 'forward';
    biteOpen = 1;
  } else if (frame === 7) {
    bx = 12.1;
    by = 13.8;
    stretch = 0.75;
    farFrontX = 15;
    nearFrontX = 18;
    nearFrontY = 17;
    hx = 16.9;
    hy = 12.5;
    ear = 'forward';
  } else if (frame === 8 || frame === 9) {
    bx = 11.9;
    by = 13.9;
    stretch = 0.35;
    farFrontX = 15;
    nearFrontX = frame === 8 ? 17 : 16;
    nearFrontY = 20;
    hx = 16.7;
    hy = 12.7;
    ear = 'forward';
  } else if (frame === 10 || frame === 11) {
    bx = 11.5;
    by = 13.6;
    farFrontX = 14;
    nearFrontX = frame === 10 ? 14 : 13;
    nearFrontY = frame === 10 ? 19 : 20;
    hx = 16.3;
    hy = 12.5;
    ear = 'forward';
  } else if (frame === 12 || frame === 13) {
    bx = 11.3;
    by = 13.5;
    farFrontX = 14;
    nearFrontX = 12;
    hx = 16.1;
    hy = 12.4;
    ear = 'normal';
  } else {
    bx = 11.2;
    by = 13.45;
    farFrontX = 14;
    nearFrontX = 12;
    hx = 16.05;
    hy = 12.35;
    ear = 'normal';
  }

  drawBlackBearLeg(fg, p, bx - 2.4, by + 2, rearFarX, 20, true);
  drawBlackBearLeg(fg, p, bx + 2.6, by + 2, farFrontX, farFrontY, true);

  drawBlackBearBody(fg, p, bx, by, { stretch });

  drawBlackBearLeg(fg, p, bx - 3.7, by + 2, rearNearX, 20, false);
  drawBlackBearLeg(fg, p, bx + 1.4, by + 2, nearFrontX, nearFrontY, false);

  drawBlackBearHead(fg, p, hx, hy, { ear, biteOpen });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSheepRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.sheep;

  // Unhurried 8-frame walk repeated across 16 frames with alternating hoof steps,
  // gentle head bob, and subtle wool bounce/shift. Frame 13 blinks cleanly; frame 15 flows into frame 0.
  const step = frame % 8;
  const bounce = step === 1 || step === 2 || step === 5 || step === 6 ? -1 : 0;
  const blink = frame === 13;
  const wy = 8.5 + bounce;

  let farHindX = 5;
  let farHindY = 13;
  let farForeX = 10;
  let farForeY = 13;
  let nearHindX = 6;
  let nearHindY = 13;
  let nearForeX = 9;
  let nearForeY = 13;

  if (step === 0) {
    farHindX = 5; farHindY = 13; nearHindX = 6; nearHindY = 13;
    farForeX = 10; farForeY = 13; nearForeX = 9; nearForeY = 13;
  } else if (step === 1) {
    farHindX = 6; farHindY = 12; nearHindX = 6; nearHindY = 13;
    farForeX = 9; farForeY = 13; nearForeX = 10; nearForeY = 12;
  } else if (step === 2) {
    farHindX = 6; farHindY = 13; nearHindX = 5; nearHindY = 13;
    farForeX = 9; farForeY = 13; nearForeX = 10; nearForeY = 12;
  } else if (step === 3) {
    farHindX = 6; farHindY = 13; nearHindX = 5; nearHindY = 13;
    farForeX = 9; farForeY = 12; nearForeX = 10; nearForeY = 13;
  } else if (step === 4) {
    farHindX = 6; farHindY = 13; nearHindX = 5; nearHindY = 13;
    farForeX = 9; farForeY = 13; nearForeX = 10; nearForeY = 13;
  } else if (step === 5) {
    farHindX = 5; farHindY = 13; nearHindX = 6; nearHindY = 12;
    farForeX = 10; farForeY = 12; nearForeX = 9; nearForeY = 13;
  } else if (step === 6) {
    farHindX = 5; farHindY = 13; nearHindX = 6; nearHindY = 12;
    farForeX = 10; farForeY = 13; nearForeX = 9; nearForeY = 13;
  } else {
    farHindX = 5; farHindY = 12; nearHindX = 6; nearHindY = 13;
    farForeX = 10; farForeY = 13; nearForeX = 9; nearForeY = 13;
  }

  // Far legs
  fg.line(farHindX, 10, farHindX, farHindY, p.skinDark);
  fg.line(farForeX, 10, farForeX, farForeY, p.skinDark);
  // Near legs
  fg.line(nearHindX, 10, nearHindX, nearHindY, p.skinMid);
  fg.line(nearForeX, 10, nearForeX, nearForeY, p.skinMid);

  // Fluffy wool silhouette with subtle stride sway
  const woolShift = step === 2 || step === 6 ? 0.3 : 0;
  fg.ellipse(7.5, wy + 0.5, 3.8, 2.8, p.woolMid);
  fg.ellipse(6.0 - woolShift, wy - 0.5, 2.3, 2.1, p.woolLit);
  fg.ellipse(8.8 + woolShift, wy - 0.7, 2.3, 2.1, p.woolHi);
  fg.ellipse(5.5, wy + 1.2, 1.9, 1.4, p.woolDark);
  fg.ellipse(9.2, wy + 1.0, 1.9, 1.5, p.woolMid);

  // Head with gentle walk bob
  const hx = 11.2;
  const hy = 8.2 + bounce + (step === 2 || step === 3 || step === 6 || step === 7 ? 0.4 : 0);
  fg.ellipse(hx, hy, 1.7, 1.6, p.skinMid);
  fg.set(hx, hy - 1, p.skinLit);
  fg.set(hx + 1, hy + 1, p.skinDark);
  if (!blink) fg.set(hx + 1, hy - 0.5, p.eye);
  fg.set(hx - 1.5, hy - 1, p.skinDark);
  fg.set(hx - 0.5, hy - 1.8, p.woolHi);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSheepGraze(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.sheep;

  // Feeding loop with planted hooves: lower head, take three small bites at ground,
  // raise head and chew briefly before repeating. Frame 15 blinks smoothly into frame 0.
  let hx = 11.2;
  let hy = 8.2;
  let chew = false;
  let earFlick = 0;
  let woolPitch = 0;
  const blink = frame === 11 || frame === 15;

  if (frame === 0) {
    hx = 11.2; hy = 8.6;
  } else if (frame === 1) {
    hx = 11.5; hy = 9.6;
  } else if (frame === 2) {
    hx = 12.0; hy = 10.8; woolPitch = 0.3;
  } else if (frame === 3) {
    hx = 12.2; hy = 11.6; woolPitch = 0.5;
  } else if (frame === 4) {
    hx = 12.0; hy = 10.6; woolPitch = 0.3;
  } else if (frame === 5) {
    hx = 12.4; hy = 11.8; woolPitch = 0.5;
  } else if (frame === 6) {
    hx = 12.0; hy = 10.8; earFlick = -1; woolPitch = 0.3;
  } else if (frame === 7) {
    hx = 12.2; hy = 11.6; woolPitch = 0.5;
  } else if (frame === 8) {
    hx = 11.6; hy = 9.8;
  } else if (frame === 9 || frame === 11 || frame === 13) {
    hx = 11.2; hy = 8.4; chew = true;
  } else if (frame === 12) {
    hx = 11.2; hy = 8.2; earFlick = -1;
  } else {
    hx = 11.2; hy = 8.2;
  }

  // Hooves firmly planted at y = 13
  fg.line(5, 11, 5, 13, p.skinDark);
  fg.line(10, 11, 10, 13, p.skinDark);
  fg.line(6, 11, 6, 13, p.skinMid);
  fg.line(9, 11, 9, 13, p.skinMid);

  // Wool body
  const wy = 8.5 + woolPitch * 0.4;
  fg.ellipse(7.5, wy + 0.5, 3.8, 2.8, p.woolMid);
  fg.ellipse(6.0, wy - 0.5, 2.3, 2.1, p.woolLit);
  fg.ellipse(8.8, wy - 0.7, 2.3, 2.1, p.woolHi);
  fg.ellipse(5.5, wy + 1.2, 1.9, 1.4, p.woolDark);
  fg.ellipse(9.2, wy + 1.0, 1.9, 1.5, p.woolMid);

  // Head + small bite / chew jaw motion
  fg.ellipse(hx, hy, 1.7, 1.6, p.skinMid);
  fg.set(hx, hy - 1, p.skinLit);
  if (chew) {
    fg.set(hx + 1, hy + 1.5, p.skinDark);
  } else if (hy >= 11.4) {
    fg.set(hx + 1, 13, p.skinDark);
  } else {
    fg.set(hx + 1, hy + 1, p.skinDark);
  }
  if (!blink) fg.set(hx + 1, hy - 0.5, p.eye);
  fg.set(hx - 1.5, hy - 1 + earFlick, p.skinDark);
  fg.set(hx - 0.5, hy - 1.8, p.woolHi);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSheepRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.sheep;

  // Settled sheep with legs tucked underneath, relaxed head, and subtle breathing.
  // Silhouette stays visibly lower than idle; ground contact fixed at y = 13.
  const inhale = frame >= 3 && frame <= 10;
  const peakBreath = frame >= 5 && frame <= 8;
  const earFlick = frame === 11 || frame === 12 ? -1 : 0;
  const chew = (frame === 4 || frame === 6 || frame === 8) ? 1 : 0;
  const blink = frame === 7 || frame === 15;

  const wy = 10.2;
  const breathLift = peakBreath ? 0.35 : inhale ? 0.15 : 0;

  // Wide settled wool cloud resting cleanly onto y = 13 (legs tucked underneath)
  fg.ellipse(7.5, wy + 0.5, 4.0, 2.6, p.woolMid);
  fg.ellipse(6.0, wy - 0.5 - breathLift, 2.3, 2.0, p.woolLit);
  fg.ellipse(8.8, wy - 0.7 - breathLift, 2.3, 2.0, p.woolHi);
  fg.ellipse(5.5, wy + 1.2, 1.9, 1.3, p.woolDark);
  fg.ellipse(9.2, wy + 1.0, 1.9, 1.4, p.woolMid);
  // Subtle tucked hoof shadows tucked tight beneath fleece at ground line y = 13
  fg.set(6, 13, p.skinDark);
  fg.set(9, 13, p.skinDark);

  // Relaxed lower head (hy = 10.1 vs idle hy = 8.2)
  const hx = 11.2;
  const hy = 10.1;
  fg.ellipse(hx, hy, 1.7, 1.6, p.skinMid);
  fg.set(hx, hy - 1, p.skinLit);
  fg.set(hx + 1, hy + 1 + chew * 0.5, p.skinDark);
  if (!blink) fg.set(hx + 1, hy - 0.5, p.eye);
  fg.set(hx - 1.5, hy - 1 + earFlick, p.skinDark);
  fg.set(hx - 0.5, hy - 1.8, p.woolHi);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSheepFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.sheep;

  // Startled bounding sprint with forward lean, longer diagonal strides, and higher body lift.
  const step = frame % 4;
  const earBack = frame % 2 === 1 ? -1 : 0;

  let wy = 8.5;
  let fHx = 4; let fHy = 13;
  let nHx = 5; let nHy = 12;
  let fFx = 11; let fFy = 12;
  let nFx = 10; let nFy = 13;
  let leanX = 0.5;

  if (step === 0) {
    // Extended push-off drive
    wy = 8.5;
    leanX = 0.6;
    fHx = 4; fHy = 13;
    nHx = 5; nHy = 12;
    fFx = 11; fFy = 12;
    nFx = 10; nFy = 13;
  } else if (step === 1) {
    // Upward bounding spring
    wy = 7.0;
    leanX = 0.3;
    fHx = 5; fHy = 13;
    nHx = 6; nHy = 11;
    fFx = 10; fFy = 11;
    nFx = 9; nFy = 12;
  } else if (step === 2) {
    // High gathered leap
    wy = 6.5;
    leanX = 0.2;
    fHx = 6; fHy = 11;
    nHx = 7; nHy = 11;
    fFx = 9; fFy = 11;
    nFx = 8; nFy = 12;
  } else {
    // Front landing catch
    wy = 9.0;
    leanX = 0.7;
    fHx = 5; fHy = 12;
    nHx = 6; nHy = 11;
    fFx = 11; fFy = 13;
    nFx = 10; nFy = 13;
  }

  // Far diagonal legs
  fg.line(6, wy + 2, fHx, fHy, p.skinDark);
  fg.line(9, wy + 2, fFx, fFy, p.skinDark);
  // Near diagonal legs
  fg.line(6, wy + 2, nHx, nHy, p.skinMid);
  fg.line(9, wy + 2, nFx, nFy, p.skinMid);

  // Forward-stretched bouncy wool silhouette
  fg.ellipse(7.5 + leanX * 0.3, wy + 0.4, 4.0, 2.5, p.woolMid);
  fg.ellipse(5.9, wy - 0.5, 2.2, 1.9, p.woolLit);
  fg.ellipse(9.0 + leanX * 0.3, wy - 0.7, 2.2, 1.9, p.woolHi);
  fg.ellipse(5.4, wy + 1.1, 1.9, 1.3, p.woolDark);
  fg.ellipse(9.3, wy + 0.9, 1.9, 1.4, p.woolMid);

  // Forward-craned startled head & swept-back ear
  const hx = 11.5 + leanX;
  const hy = wy - 0.2;
  fg.ellipse(hx, hy, 1.7, 1.5, p.skinMid);
  fg.set(hx, hy - 1, p.skinLit);
  fg.set(hx + 1, hy + 1, p.skinDark);
  fg.set(hx + 1, hy - 0.5, p.eye);
  fg.set(hx - 2, hy - 1 + earBack, p.skinDark);
  fg.set(hx - 0.5, hy - 1.7, p.woolHi);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSheepIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.sheep;

  // Upright sheep standing squarely on all four planted hooves at y = 13,
  // with subtle breathing, ear flicks, small alert head turn/lift, and calm blinks.
  // Frame 15 blinks smoothly into frame 0.
  const breath = frame >= 4 && frame <= 8 ? 0.2 : 0;
  const earFlick = frame === 2 || frame === 3 || frame === 11 ? -1 : 0;
  const headAlert = frame >= 6 && frame <= 9;
  const blink = frame === 5 || frame === 15;

  // All four hooves planted at y = 13
  fg.line(5, 11, 5, 13, p.skinDark);
  fg.line(10, 11, 10, 13, p.skinDark);
  fg.line(6, 11, 6, 13, p.skinMid);
  fg.line(9, 11, 9, 13, p.skinMid);

  // Upright wool body
  const wy = 8.5;
  fg.ellipse(7.5, wy + 0.5, 3.8, 2.8 + breath, p.woolMid);
  fg.ellipse(6.0, wy - 0.5 - breath * 0.5, 2.3, 2.1, p.woolLit);
  fg.ellipse(8.8, wy - 0.7 - breath * 0.5, 2.3, 2.1, p.woolHi);
  fg.ellipse(5.5, wy + 1.2, 1.9, 1.4, p.woolDark);
  fg.ellipse(9.2, wy + 1.0, 1.9, 1.5, p.woolMid);

  // Upright alert head with small turn/perk
  const hx = headAlert ? 10.8 : 11.2;
  const hy = headAlert ? 7.8 : 8.2;
  fg.ellipse(hx, hy, 1.7, 1.6, p.skinMid);
  fg.set(hx, hy - 1, p.skinLit);
  fg.set(hx + 1, hy + 1, p.skinDark);
  if (!blink) fg.set(hx + 1, hy - 0.5, p.eye);
  fg.set(hx - 1.5, hy - 1 + earFlick, p.skinDark);
  fg.set(hx - 0.5, hy - 1.8, p.woolHi);

  fg.outline(p.outline);
  return fg.toCanvas();
}

type ButterflyVariant = 'monarch' | 'blue' | 'sulphur';
type ButterflyPalette = typeof WPAL.monarchButterfly;
type ButterflyWingPose =
  | 'openWide'
  | 'openWideHold'
  | 'openHigh'
  | 'angled'
  | 'nearlyClosed'
  | 'nearlyClosedApex'
  | 'perchFlexMid'
  | 'perchIdle'
  | 'perchRest'
  | 'perchRestCalm';

interface ButterflyPoseOpts {
  wingPose: ButterflyWingPose;
  feet?: 'none' | 'planted' | 'push' | 'extend';
  antennaL?: [number, number];
  antennaR?: [number, number];
}

function getButterflyPalette(variant: ButterflyVariant): ButterflyPalette {
  if (variant === 'blue') return WPAL.blueButterfly;
  if (variant === 'sulphur') return WPAL.sulphurButterfly;
  return WPAL.monarchButterfly;
}

function drawButterflyFrame(
  variant: ButterflyVariant,
  opts: ButterflyPoseOpts
): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const pal = getButterflyPalette(variant);
  const cx = 8;
  const { wingPose, feet = 'none' } = opts;

  const setMirror = (dx: number, y: number, col: RGBA) => {
    fg.set(cx - dx, y, col);
    if (dx !== 0) fg.set(cx + dx, y, col);
  };

  if (wingPose === 'openWide' || wingPose === 'openWideHold') {
    const isHold = wingPose === 'openWideHold';
    // Left & right forewings (top-down wide spread)
    for (let dx = 1; dx <= 4; dx++) {
      setMirror(dx, 5, pal.wingMid);
      setMirror(dx, 6, pal.wingMid);
      setMirror(dx, 7, pal.wingDark);
    }
    setMirror(3, 4, pal.wingMid);
    setMirror(4, 4, pal.border);
    setMirror(5, 5, pal.border);
    setMirror(5, 6, pal.border);
    setMirror(4, 7, pal.border);

    // Bright upper forewing highlight
    setMirror(2, 5, pal.wingLit);
    setMirror(3, 5, pal.wingLit);
    setMirror(2, 6, pal.wingLit);

    // Hindwings (connected seamlessly at y=8; subtle bottom lift on openWideHold)
    setMirror(1, 8, pal.wingDark);
    setMirror(2, 8, pal.wingDark);
    setMirror(3, 8, pal.wingMid);
    setMirror(4, 8, pal.border);
    if (isHold) {
      setMirror(1, 9, pal.wingDark);
      setMirror(2, 9, pal.border);
      setMirror(3, 9, pal.border);
    } else {
      setMirror(1, 9, pal.wingDark);
      setMirror(2, 9, pal.wingDark);
      setMirror(3, 9, pal.border);
      setMirror(2, 10, pal.border);
    }

    // Variant markings
    if (variant === 'monarch') {
      setMirror(4, 5, pal.spot);
      setMirror(3, 9, pal.spot);
    } else if (variant === 'sulphur') {
      setMirror(3, 6, pal.spot);
    }
  } else if (wingPose === 'openHigh') {
    // Wings lifted slightly inward from full spread
    for (let dx = 1; dx <= 3; dx++) {
      setMirror(dx, 5, pal.wingMid);
      setMirror(dx, 6, pal.wingMid);
      setMirror(dx, 7, pal.wingDark);
    }
    setMirror(2, 4, pal.wingMid);
    setMirror(3, 4, pal.border);
    setMirror(4, 5, pal.border);
    setMirror(4, 6, pal.border);
    setMirror(4, 7, pal.border);
    setMirror(2, 5, pal.wingLit);
    setMirror(2, 6, pal.wingLit);

    // Hindwing kept at y=8..9 so planted feet at y=10 remain readable
    setMirror(1, 8, pal.wingDark);
    setMirror(2, 8, pal.wingDark);
    setMirror(3, 8, pal.border);
    setMirror(2, 9, pal.border);

    if (variant === 'monarch') {
      setMirror(3, 5, pal.spot);
    } else if (variant === 'sulphur') {
      setMirror(3, 6, pal.spot);
    }
  } else if (wingPose === 'perchFlexMid') {
    // Perched mid-flex (~60° open, between perchIdle and openHigh)
    setMirror(1, 5, pal.wingLit);
    setMirror(2, 5, pal.wingMid);
    setMirror(3, 5, pal.border);
    setMirror(2, 4, pal.border);
    setMirror(1, 6, pal.wingMid);
    setMirror(2, 6, pal.wingMid);
    setMirror(3, 6, pal.border);
    setMirror(1, 7, pal.wingDark);
    setMirror(2, 7, pal.wingDark);
    setMirror(3, 7, pal.underside);
    setMirror(1, 8, pal.wingDark);
    setMirror(2, 8, pal.border);

    if (variant === 'monarch') {
      setMirror(3, 5, pal.spot);
    } else if (variant === 'sulphur') {
      setMirror(2, 6, pal.spot);
    }
  } else if (wingPose === 'perchIdle') {
    // Canonical alert perch pose (wings parted upward in a compact V)
    setMirror(1, 4, pal.border);
    setMirror(2, 4, pal.border);
    setMirror(1, 5, pal.wingLit);
    setMirror(2, 5, pal.wingMid);
    setMirror(3, 5, pal.border);
    setMirror(1, 6, pal.wingMid);
    setMirror(2, 6, pal.wingDark);
    setMirror(3, 6, pal.underside);
    setMirror(1, 7, pal.wingDark);
    setMirror(2, 7, pal.underside);
    setMirror(1, 8, pal.border);

    if (variant === 'monarch') {
      setMirror(2, 5, pal.spot);
    } else if (variant === 'sulphur') {
      setMirror(2, 6, pal.spot);
    }
  } else if (wingPose === 'angled') {
    // In-flight ~45° upward flap (upper interior + underside outer face visible)
    setMirror(1, 3, pal.border);
    setMirror(2, 3, pal.border);
    setMirror(1, 4, pal.wingLit);
    setMirror(2, 4, pal.wingMid);
    setMirror(3, 4, pal.border);
    setMirror(1, 5, pal.wingMid);
    setMirror(2, 5, pal.underside);
    setMirror(3, 5, pal.border);
    setMirror(1, 6, pal.wingDark);
    setMirror(2, 6, pal.underside);
    setMirror(1, 7, pal.border);

    if (variant === 'monarch') {
      setMirror(2, 4, pal.spot);
    } else if (variant === 'sulphur') {
      setMirror(2, 5, pal.spot);
    }
  } else if (wingPose === 'nearlyClosed' || wingPose === 'nearlyClosedApex') {
    // Draw body & antennae behind upright clasped wings so muted underside reads clearly
    fg.line(cx, 6, cx, 9, pal.body);
    const antL = opts.antennaL ?? [cx - 1, 5];
    const antR = opts.antennaR ?? [cx + 1, 5];
    fg.set(antL[0], antL[1], pal.body);
    fg.set(antR[0], antR[1], pal.body);

    const topY = wingPose === 'nearlyClosedApex' ? 2 : 3;
    setMirror(0, topY, pal.border);
    setMirror(1, topY, pal.border);
    setMirror(0, topY + 1, pal.underside);
    setMirror(1, topY + 1, pal.underside);
    setMirror(0, topY + 2, pal.underside);
    setMirror(1, topY + 2, pal.underside);
    setMirror(0, topY + 3, pal.wingDark);
    setMirror(1, topY + 3, pal.underside);
    setMirror(0, topY + 4, pal.border);
    setMirror(1, topY + 4, pal.border);
    if (wingPose === 'nearlyClosed') {
      setMirror(2, topY + 2, pal.border);
    }
    if (variant === 'monarch') {
      setMirror(1, topY + 1, pal.spot);
    } else if (variant === 'sulphur') {
      setMirror(1, topY + 2, pal.spot);
    }

    fg.outline(pal.outline);
    return fg.toCanvas();
  } else {
    // perchRest / perchRestCalm: narrower & calmer upright folded wings showing underside
    if (feet === 'planted') {
      fg.set(cx - 1, 10, pal.body);
      fg.set(cx + 1, 10, pal.body);
    }
    fg.line(cx, 6, cx, 9, pal.body);

    const isCalm = wingPose === 'perchRestCalm';
    if (!isCalm) {
      setMirror(0, 4, pal.border);
      setMirror(0, 5, pal.underside);
    } else {
      setMirror(0, 5, pal.border);
    }
    setMirror(0, 6, pal.underside);
    setMirror(1, 6, pal.underside);
    setMirror(0, 7, pal.underside);
    setMirror(1, 7, pal.underside);
    setMirror(0, 8, pal.wingDark);
    setMirror(1, 8, pal.border);

    if (variant === 'monarch') {
      setMirror(1, 7, pal.spot);
    } else if (variant === 'sulphur') {
      setMirror(0, 7, pal.spot);
    }

    const antL = opts.antennaL ?? [cx - 1, 5];
    const antR = opts.antennaR ?? [cx + 1, 5];
    fg.set(antL[0], antL[1], pal.body);
    fg.set(antR[0], antR[1], pal.body);

    fg.outline(pal.outline);
    return fg.toCanvas();
  }

  // Feet (aligned on perch across idle, rest, and landing touchdown)
  if (feet === 'planted') {
    fg.set(cx - 1, 10, pal.body);
    fg.set(cx + 1, 10, pal.body);
  } else if (feet === 'push' || feet === 'extend') {
    fg.set(cx - 1, 11, pal.body);
    fg.set(cx + 1, 11, pal.body);
  }

  // Centered slender body (head at y=6, thorax at y=7, abdomen at y=8..9)
  fg.line(cx, 6, cx, 9, pal.body);

  // Antennae
  const antL = opts.antennaL ?? [cx - 1, 5];
  const antR = opts.antennaR ?? [cx + 1, 5];
  fg.set(antL[0], antL[1], pal.body);
  fg.set(antR[0], antR[1], pal.body);

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalButterflyRoam(variant: ButterflyVariant, frame: number): HTMLCanvasElement {
  // Smooth 8-frame wingbeat loop repeated twice across 16 frames (in-place centered)
  const beat: ButterflyWingPose[] = [
    'openWide',
    'openWideHold',
    'openHigh',
    'angled',
    'nearlyClosed',
    'nearlyClosedApex',
    'angled',
    'openHigh',
  ];
  return drawButterflyFrame(variant, {
    wingPose: beat[frame % 8],
    feet: 'none',
  });
}

function drawAnimalButterflyIdle(variant: ButterflyVariant, frame: number): HTMLCanvasElement {
  // Perched alert: planted feet, brief antenna flicks and a gentle wing flex (no continuous flutter)
  const cx = 8;
  let wingPose: ButterflyWingPose = 'perchIdle';
  let antennaL: [number, number] = [cx - 1, 5];
  let antennaR: [number, number] = [cx + 1, 5];

  if (frame === 4 || frame === 5) {
    antennaR = [cx + 2, 5];
  } else if (frame === 7 || frame === 9) {
    wingPose = 'perchFlexMid';
  } else if (frame === 8) {
    wingPose = 'openHigh';
  } else if (frame === 13 || frame === 14) {
    antennaL = [cx - 2, 5];
  } else if (frame === 15) {
    antennaL = [cx - 1, 4];
  }

  return drawButterflyFrame(variant, {
    wingPose,
    feet: 'planted',
    antennaL,
    antennaR,
  });
}

function drawAnimalButterflyRest(variant: ButterflyVariant, frame: number): HTMLCanvasElement {
  // Perched calm: narrower folded wings and almost no motion (shares idle foot/body anchor)
  const cx = 8;
  const calmPhase = frame >= 7 && frame <= 10;
  const wingPose: ButterflyWingPose =
    calmPhase || frame === 15 ? 'perchRestCalm' : 'perchRest';
  const antennaR: [number, number] = frame === 15 ? [cx + 1, 4] : [cx + 1, 5];

  return drawButterflyFrame(variant, {
    wingPose,
    feet: 'planted',
    antennaL: [cx - 1, 5],
    antennaR,
  });
}

function drawAnimalButterflyTakeoff(variant: ButterflyVariant, frame: number): HTMLCanvasElement {
  // One-shot: frame 0 === exact idle(0), push off, finish frame 15 === exact roam(0)
  const sequence: ButterflyPoseOpts[] = [
    { wingPose: 'perchIdle', feet: 'planted' }, // 0 == idle(0)
    { wingPose: 'perchFlexMid', feet: 'planted' }, // 1
    { wingPose: 'openHigh', feet: 'planted' }, // 2
    { wingPose: 'openWide', feet: 'push' }, // 3 strong push-off
    { wingPose: 'openHigh', feet: 'none' }, // 4 airborne lift
    { wingPose: 'angled', feet: 'none' }, // 5
    { wingPose: 'nearlyClosed', feet: 'none' }, // 6
    { wingPose: 'angled', feet: 'none' }, // 7
    { wingPose: 'openWide', feet: 'none' }, // 8 first full flight beat
    { wingPose: 'openHigh', feet: 'none' }, // 9
    { wingPose: 'angled', feet: 'none' }, // 10
    { wingPose: 'nearlyClosed', feet: 'none' }, // 11
    { wingPose: 'nearlyClosedApex', feet: 'none' }, // 12
    { wingPose: 'angled', feet: 'none' }, // 13
    { wingPose: 'openHigh', feet: 'none' }, // 14
    { wingPose: 'openWide', feet: 'none' }, // 15 == roam(0)
  ];
  return drawButterflyFrame(variant, sequence[frame]);
}

function drawAnimalButterflyLand(variant: ButterflyVariant, frame: number): HTMLCanvasElement {
  // One-shot: frame 0 === exact roam(0), slow wingbeats, extend feet, touch down, frame 15 === exact idle(0)
  const cx = 8;
  const sequence: ButterflyPoseOpts[] = [
    { wingPose: 'openWide', feet: 'none' }, // 0 == roam(0)
    { wingPose: 'openHigh', feet: 'none' }, // 1
    { wingPose: 'angled', feet: 'none' }, // 2
    { wingPose: 'nearlyClosed', feet: 'none' }, // 3
    { wingPose: 'angled', feet: 'none' }, // 4
    { wingPose: 'openHigh', feet: 'none' }, // 5
    { wingPose: 'openWide', feet: 'extend' }, // 6 braking flare, extending feet
    { wingPose: 'openWideHold', feet: 'extend' }, // 7 reaching for perch
    { wingPose: 'openHigh', feet: 'planted' }, // 8 touchdown onto perch anchor
    { wingPose: 'angled', feet: 'planted' }, // 9 slowed braking beat
    { wingPose: 'angled', feet: 'planted' }, // 10 settling
    { wingPose: 'perchFlexMid', feet: 'planted' }, // 11 closing wings
    { wingPose: 'perchFlexMid', feet: 'planted' }, // 12
    { wingPose: 'perchIdle', feet: 'planted', antennaL: [cx - 1, 4], antennaR: [cx + 1, 4] }, // 13
    { wingPose: 'perchIdle', feet: 'planted', antennaR: [cx + 1, 4] }, // 14
    { wingPose: 'perchIdle', feet: 'planted' }, // 15 == idle(0)
  ];
  return drawButterflyFrame(variant, sequence[frame]);
}

function drawAnimalPigRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.pig;

  // Relaxed 8-frame walk repeated across 16 frames with alternating diagonal hoof steps,
  // gentle body sway, and subtle curly tail movement. Frame 13 blinks; frame 15 flows into frame 0.
  const step = frame % 8;
  const swayUp = step === 1 || step === 2 || step === 5 || step === 6;
  const by = swayUp ? 9 : 9.5;
  const blink = frame === 13;

  // Alternating far legs (dark)
  let farHindX = 5;
  let farHindY = 13;
  let farForeX = 10;
  let farForeY = 13;
  // Alternating near legs (mid)
  let nearHindX = 6;
  let nearHindY = 13;
  let nearForeX = 9;
  let nearForeY = 13;

  if (step === 0) {
    farHindX = 5; farHindY = 13; nearHindX = 6; nearHindY = 13;
    farForeX = 10; farForeY = 13; nearForeX = 9; nearForeY = 13;
  } else if (step === 1) {
    farHindX = 6; farHindY = 12; nearHindX = 6; nearHindY = 13;
    farForeX = 9; farForeY = 13; nearForeX = 10; nearForeY = 12;
  } else if (step === 2) {
    farHindX = 6; farHindY = 13; nearHindX = 5; nearHindY = 13;
    farForeX = 9; farForeY = 13; nearForeX = 10; nearForeY = 12;
  } else if (step === 3) {
    farHindX = 6; farHindY = 13; nearHindX = 5; nearHindY = 13;
    farForeX = 9; farForeY = 12; nearForeX = 10; nearForeY = 13;
  } else if (step === 4) {
    farHindX = 6; farHindY = 13; nearHindX = 5; nearHindY = 13;
    farForeX = 9; farForeY = 13; nearForeX = 10; nearForeY = 13;
  } else if (step === 5) {
    farHindX = 5; farHindY = 13; nearHindX = 6; nearHindY = 12;
    farForeX = 10; farForeY = 12; nearForeX = 9; nearForeY = 13;
  } else if (step === 6) {
    farHindX = 5; farHindY = 13; nearHindX = 6; nearHindY = 12;
    farForeX = 10; farForeY = 13; nearForeX = 9; nearForeY = 13;
  } else {
    farHindX = 5; farHindY = 12; nearHindX = 6; nearHindY = 13;
    farForeX = 10; farForeY = 13; nearForeX = 9; nearForeY = 13;
  }

  // Far legs drawn behind body
  fg.set(farHindX, 11, p.dark);
  fg.set(farHindX, farHindY - 1, p.dark);
  fg.set(farHindX, farHindY, p.hoof);
  fg.set(farForeX, 11, p.dark);
  fg.set(farForeX, farForeY - 1, p.dark);
  fg.set(farForeX, farForeY, p.hoof);

  // Subtle curly tail wag
  const tailY = frame % 4 < 2 ? by - 1 : by;
  fg.set(3, tailY, p.dark);
  fg.set(3, tailY - 1, p.mid);

  // Plump pig body
  fg.ellipse(7.5, by, 3.6, 2.3, p.mid);
  fg.ellipse(7.2, by - 0.8, 2.6, 1.2, p.lit);
  fg.set(6, by + 1.5, p.dark);

  // Near legs
  fg.set(nearHindX, 11, p.mid);
  fg.set(nearHindX, nearHindY - 1, p.mid);
  fg.set(nearHindX, nearHindY, p.hoof);
  fg.set(nearForeX, 11, p.mid);
  fg.set(nearForeX, nearForeY - 1, p.mid);
  fg.set(nearForeX, nearForeY, p.hoof);

  // Head + floppy ears + snout
  const hx = step === 2 || step === 3 ? 11 : 10.6;
  const hy = by - 1;
  fg.ellipse(hx, hy, 2.0, 1.9, p.mid);
  fg.set(hx, hy - 1, p.lit);
  fg.set(hx - 1, hy - 2, p.dark);
  fg.set(hx, hy - 2, p.lit);
  if (!blink) fg.set(hx + 1, hy - 0.5, p.eye);
  fg.set(hx + 2, hy, p.snout);
  fg.set(hx + 2, hy + 1, p.snout);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalPigGraze(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.pig;

  // Rooting & eating cycle with all four hooves planted at y = 13:
  // 0..1: dip snout -> 2..5: lower snout & nudge ground -> 6: take bite -> 7..8: lift head ->
  // 9..14: chew briefly & swallow -> 15: blink & ready to dip into frame 0.
  let by = 9.5;
  let hx = 10.8;
  let hy = 8.5;
  let tailWag = 0;
  let biteOpen = false;
  let chewJaw = false;
  let earTwitch = 0;
  const blink = frame === 10 || frame === 15;

  if (frame === 0) {
    hx = 10.8; hy = 9;
  } else if (frame === 1) {
    hx = 11; hy = 10;
  } else if (frame === 2) {
    by = 10; hx = 11; hy = 12;
  } else if (frame === 3) {
    by = 10; hx = 12; hy = 12; tailWag = -1;
  } else if (frame === 4) {
    by = 10; hx = 12; hy = 11; tailWag = -1;
  } else if (frame === 5) {
    by = 10; hx = 12; hy = 12; tailWag = -1;
  } else if (frame === 6) {
    by = 10; hx = 11; hy = 12; biteOpen = true;
  } else if (frame === 7) {
    by = 9.5; hx = 11; hy = 10;
  } else if (frame === 8) {
    by = 9.5; hx = 10.8; hy = 9;
  } else if (frame === 9 || frame === 11 || frame === 13) {
    by = 9.5; hx = 10.8; hy = 8.5; chewJaw = true; tailWag = frame === 11 ? -1 : 0;
  } else if (frame === 10 || frame === 12) {
    by = 9.5; hx = 10.8; hy = 8.5; tailWag = frame === 12 ? -1 : 0;
  } else if (frame === 14) {
    by = 9.5; hx = 10.8; hy = 8.5; earTwitch = -1;
  } else {
    by = 9.5; hx = 10.8; hy = 8.5;
  }

  // Far hooves planted at y = 13
  [5, 10].forEach((x) => {
    fg.set(x, 11, p.dark);
    fg.set(x, 12, p.dark);
    fg.set(x, 13, p.hoof);
  });

  // Curly tail
  fg.set(3, by - 1 + tailWag, p.dark);
  fg.set(3, by - 2 + tailWag, p.mid);

  // Plump pig body
  fg.ellipse(7.5, by, 3.6, 2.3, p.mid);
  fg.ellipse(7.2, by - 0.8, 2.6, 1.2, p.lit);
  fg.set(6, by + 1.5, p.dark);

  // Near hooves planted at y = 13
  [6, 9].forEach((x) => {
    fg.set(x, 11, p.mid);
    fg.set(x, 12, p.mid);
    fg.set(x, 13, p.hoof);
  });

  // Head + floppy ears + snout / bite / chew
  fg.ellipse(hx, hy, 2.0, 1.9, p.mid);
  fg.set(hx, hy - 1, p.lit);
  fg.set(hx - 1, hy - 2 + earTwitch, p.dark);
  fg.set(hx, hy - 2 + earTwitch, p.lit);
  if (!blink) fg.set(hx + 1, hy - 0.5, p.eye);

  if (biteOpen) {
    fg.set(hx + 2, hy, p.snout);
    fg.set(hx + 1, hy + 1, p.dark);
    fg.set(hx + 2, hy + 1, p.snout);
  } else if (chewJaw) {
    fg.set(hx + 2, hy, p.snout);
    fg.set(hx + 2, hy + 1, p.dark);
  } else {
    fg.set(hx + 2, hy, p.snout);
    fg.set(hx + 2, hy + 1, p.snout);
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalPigRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.pig;

  // Settled pig with tucked legs, low head, and subtle breathing motion.
  // Belly & tucked hooves stay anchored on y = 13; silhouette is visibly lower than idle.
  const inhale = frame >= 3 && frame <= 10;
  const peakBreath = frame >= 5 && frame <= 8;
  const earTwitch = frame === 12 || frame === 13 ? -1 : 0;
  const blink = frame === 6 || frame === 7 || frame === 15;

  const by = 11.2;

  // Relaxed low curly tail
  fg.set(3, 11, p.dark);
  fg.set(3, 10, p.mid);

  // Settled pig torso resting cleanly at y = 13 with gentle upper-back breathing expansion
  fg.ellipse(7.5, by, 3.8, inhale ? 2.25 : 2.05, p.mid);
  fg.ellipse(7.2, by - 0.9 - (peakBreath ? 0.3 : 0), 2.7, 1.1, p.lit);
  if (inhale) {
    fg.set(7, 9, p.lit);
    fg.set(8, 9, p.lit);
  }
  fg.set(6, 12, p.dark);

  // Tucked legs folded neatly along ground line y = 12..13
  fg.set(5, 12, p.dark);
  fg.set(6, 13, p.hoof);
  fg.set(10, 12, p.dark);
  fg.set(9, 13, p.hoof);

  // Low settled head (hy = 10.5 vs idle hy = 8.5)
  const hx = 10.8;
  const hy = 10.5;
  fg.ellipse(hx, hy, 2.0, 1.8, p.mid);
  fg.set(hx, hy - 1, p.lit);
  fg.set(hx - 1, hy - 2 + earTwitch, p.dark);
  fg.set(hx, hy - 2, p.lit);
  if (!blink) fg.set(hx + 1, hy - 0.5, p.eye);
  fg.set(hx + 2, hy, p.snout);
  fg.set(hx + 2, hy + 1, p.snout);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalPigFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.pig;

  // Startled 4-frame sprint with forward lean, quick hoof strides, and pronounced vertical bounce.
  const step = frame % 4;
  const squeal = frame % 8 === 2 || frame % 8 === 3 || frame % 8 === 6;
  const tailPop = frame % 2 === 1 ? -1 : 0;

  let by = 9.5;
  let pitch = 0;
  let hFarX = 5; let hFarY = 13;
  let hNearX = 6; let hNearY = 13;
  let fFarX = 10; let fFarY = 13;
  let fNearX = 9; let fNearY = 13;

  if (step === 0) {
    // Extended drive push-off
    by = 9.5;
    pitch = 0.5;
    hFarX = 4; hFarY = 13;
    hNearX = 5; hNearY = 12;
    fFarX = 11; fFarY = 12;
    fNearX = 10; fNearY = 13;
  } else if (step === 1) {
    // Upward spring bound
    by = 8.0;
    pitch = 0;
    hFarX = 6; hFarY = 13;
    hNearX = 5; hNearY = 11;
    fFarX = 9; fFarY = 11;
    fNearX = 10; fNearY = 12;
  } else if (step === 2) {
    // High gathered bound
    by = 8.0;
    pitch = 0;
    hFarX = 7; hFarY = 12;
    hNearX = 6; hNearY = 12;
    fFarX = 9; fFarY = 12;
    fNearX = 8; fNearY = 13;
  } else {
    // Front drop & catch
    by = 10.0;
    pitch = 0.5;
    hFarX = 5; hFarY = 12;
    hNearX = 6; hNearY = 12;
    fFarX = 11; fFarY = 13;
    fNearX = 10; fNearY = 13;
  }

  // Far legs
  fg.line(6, by + 1, hFarX, hFarY - 1, p.dark);
  fg.set(hFarX, hFarY, p.hoof);
  fg.line(10, by + 1, fFarX, fFarY - 1, p.dark);
  fg.set(fFarX, fFarY, p.hoof);

  // Alarmed high-popped curly tail
  fg.set(3, by - 1 + tailPop, p.dark);
  fg.set(2, by - 2 + tailPop, p.mid);

  // Forward-pitched bouncy torso
  fg.ellipse(7.5 + pitch * 0.4, by, 3.8, 2.1, p.mid);
  fg.ellipse(7.4 + pitch * 0.4, by - 0.8, 2.7, 1.1, p.lit);
  fg.set(6, by + 1.4, p.dark);

  // Near legs
  fg.line(6, by + 1, hNearX, hNearY - 1, p.mid);
  fg.set(hNearX, hNearY, p.hoof);
  fg.line(9, by + 1, fNearX, fNearY - 1, p.mid);
  fg.set(fNearX, fNearY, p.hoof);

  // Forward-craned head with swept-back ear & alarmed snout
  const hx = 11.5;
  const hy = by - 0.5;
  fg.ellipse(hx, hy, 2.0, 1.8, p.mid);
  fg.set(hx, hy - 1, p.lit);
  fg.set(hx - 2, hy - 2, p.dark);
  fg.set(hx - 1, hy - 2, p.lit);
  fg.set(hx + 1, hy - 0.5, p.eye);
  fg.set(hx + 2, hy, p.snout);
  fg.set(hx + 2, hy + 1, squeal ? p.dark : p.snout);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalPigIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.pig;

  // Upright pig standing squarely on all four hooves at y = 13,
  // with subtle breathing, ear twitch, tail flick, snout sniff, and blinks.
  // Frame 15 blinks smoothly into frame 0.
  const breath = frame >= 4 && frame <= 7 ? 1 : 0;
  const earTwitch = frame === 9 || frame === 10 ? -1 : 0;
  const sniff = frame === 8 || frame === 11 ? 1 : 0;
  const blink = frame === 6 || frame === 15;
  const tailWag = frame === 2 || frame === 3 || frame === 13 || frame === 14 ? -1 : 0;

  const by = 9.5;

  // All four hooves planted at y = 13
  [5, 10].forEach((x) => {
    fg.set(x, 12, p.dark);
    fg.set(x, 13, p.hoof);
  });
  [6, 9].forEach((x) => {
    fg.set(x, 12, p.mid);
    fg.set(x, 13, p.hoof);
  });

  // Curly tail flick
  fg.set(3, by - 1 + tailWag, p.dark);
  fg.set(3, by - 2 + tailWag, p.mid);

  // Plump pig body
  fg.ellipse(7.5, by, 3.6, 2.3 + (breath ? 0.2 : 0), p.mid);
  fg.ellipse(7.2, by - 0.8, 2.6, 1.2, p.lit);
  fg.set(6, by + 1.5, p.dark);

  // Upright head + ear twitch + snout
  const hx = 10.8;
  const hy = by - 1;
  fg.ellipse(hx, hy, 2.0, 1.9, p.mid);
  fg.set(hx, hy - 1, p.lit);
  fg.set(hx - 1, hy - 2 + earTwitch, p.dark);
  fg.set(hx, hy - 2 + earTwitch, p.lit);
  if (!blink) fg.set(hx + 1, hy - 0.5, p.eye);
  fg.set(hx + 2, hy + (sniff ? 1 : 0), p.snout);
  fg.set(hx + 2, hy + 1, p.snout);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawCowWalk(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const p = WPAL.cow;
  const stride = ((frame % 8) / 8) * Math.PI * 2;
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.7);

  out.ellipse(12, 20.8, 7.2, 2.0, [20, 16, 16, 88], true);
  const by = 13 + bob;

  function leg(hx: number, hy: number, phase: number, far: boolean) {
    const swing = Math.sin(stride + phase) * 1.9;
    const lift = Math.max(0, Math.cos(stride + phase)) * 1.1;
    const fx = Math.round(hx + swing);
    const fy = Math.round(20 - lift);
    fg.line(hx, hy, fx, fy - 1, far ? p.whiteDark : p.whiteMid);
    fg.set(fx, fy, p.hoof);
  }

  leg(8, by + 2, Math.PI, true);
  leg(15, by + 2, 0, true);

  // Tail swish
  const tailSwish = Math.round(Math.sin((frame / 16) * Math.PI * 2) * 0.9);
  fg.line(6, by - 1, 5 + tailSwish, by + 2, p.whiteDark);
  fg.set(5 + tailSwish, by + 3, p.spotDark);

  // Sturdy cow body with spotted patches
  fg.ellipse(11.2, by, 5.2, 3.1, p.whiteMid);
  fg.ellipse(10.8, by - 1.2, 3.8, 1.3, p.whiteLit);
  fg.ellipse(11.2, by + 2.3, 3.8, 0.9, p.whiteDark);
  fg.set(10, by + 3, p.muzzle); // udder
  fg.ellipse(9.0, by - 0.5, 1.6, 1.4, p.spotMid);
  fg.ellipse(13.5, by + 0.3, 1.4, 1.3, p.spotDark);

  leg(7, by + 2, 0, false);
  leg(14, by + 2, Math.PI, false);

  // Head + horns + pink muzzle
  const hx = 17;
  const hy = by - 2;
  fg.ellipse(hx, hy, 2.3, 2.1, p.whiteLit);
  fg.set(hx - 1, hy - 1, p.spotDark);
  fg.set(hx + 2, hy, p.muzzle);
  fg.set(hx + 2, hy + 1, p.muzzle);
  fg.set(hx + 1, hy + 1, p.muzzle);
  fg.set(hx + 1, hy - 1, p.eye);
  fg.set(hx - 1, hy - 3, p.horn);
  fg.set(hx + 1, hy - 3, p.horn);

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawCowIdle(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const p = WPAL.cow;
  const breath = frame >= 4 && frame <= 8 ? -0.4 : 0;
  const chew = frame >= 4 && frame <= 12 ? (frame % 3 === 1 ? 1 : 0) : 0;
  const tailSwish = frame === 2 || frame === 3 || frame === 12 || frame === 13 ? -1 : 0;
  const earFlick = frame === 9 ? -1 : 0;
  const blink = frame === 6;

  out.ellipse(12, 20.8, 7.2, 2.0, [20, 16, 16, 88], true);
  const by = 13 + breath;

  [8, 15].forEach((x) => {
    fg.line(x, by + 2, x, 19, p.whiteDark);
    fg.set(x, 20, p.hoof);
  });
  [7, 14].forEach((x) => {
    fg.line(x, by + 2, x, 19, p.whiteMid);
    fg.set(x, 20, p.hoof);
  });

  fg.line(6, by - 1, 5 + tailSwish, by + 2, p.whiteDark);
  fg.set(5 + tailSwish, by + 3, p.spotDark);

  fg.ellipse(11.2, by, 5.2, 3.1, p.whiteMid);
  fg.ellipse(10.8, by - 1.2, 3.8, 1.3, p.whiteLit);
  fg.ellipse(11.2, by + 2.3, 3.8, 0.9, p.whiteDark);
  fg.set(10, by + 3, p.muzzle);
  fg.ellipse(9.0, by - 0.5, 1.6, 1.4, p.spotMid);
  fg.ellipse(13.5, by + 0.3, 1.4, 1.3, p.spotDark);

  const hx = 17;
  const hy = by - 2;
  fg.ellipse(hx, hy, 2.3, 2.1, p.whiteLit);
  fg.set(hx - 1, hy - 1, p.spotDark);
  fg.set(hx - 2, hy + earFlick, p.spotMid);
  fg.set(hx + 2, hy + chew, p.muzzle);
  fg.set(hx + 2, hy + 1 + chew, p.muzzle);
  fg.set(hx + 1, hy + 1, p.muzzle);
  if (!blink) fg.set(hx + 1, hy - 1, p.eye);
  fg.set(hx - 1, hy - 3, p.horn);
  fg.set(hx + 1, hy - 3, p.horn);

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawCowGraze(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const p = WPAL.cow;

  // 0..3: upright -> 4..12: head lowered grazing & munching -> 13..15: lifting back upright
  let graze = 0;
  if (frame === 4 || frame === 13) graze = 0.4;
  else if (frame === 5 || frame === 12) graze = 0.75;
  else if (frame >= 6 && frame <= 11) graze = 1.0;

  const munch = graze === 1 && frame % 2 === 1 ? 1 : 0;
  const tailSwish = frame === 3 || frame === 8 || frame === 9 ? -1 : 0;

  out.ellipse(12, 20.8, 7.2, 2.0, [20, 16, 16, 88], true);
  const by = 13;

  [8, 15].forEach((x) => {
    fg.line(x, by + 2, x, 19, p.whiteDark);
    fg.set(x, 20, p.hoof);
  });
  [7, 14].forEach((x) => {
    fg.line(x, by + 2, x, 19, p.whiteMid);
    fg.set(x, 20, p.hoof);
  });

  fg.line(6, by - 1, 5 + tailSwish, by + 2, p.whiteDark);
  fg.set(5 + tailSwish, by + 3, p.spotDark);

  fg.ellipse(11.2, by, 5.2, 3.1, p.whiteMid);
  fg.ellipse(10.8, by - 1.2, 3.8, 1.3, p.whiteLit);
  fg.ellipse(11.2, by + 2.3, 3.8, 0.9, p.whiteDark);
  fg.set(10, by + 3, p.muzzle);
  fg.ellipse(9.0, by - 0.5, 1.6, 1.4, p.spotMid);
  fg.ellipse(13.5, by + 0.3, 1.4, 1.3, p.spotDark);

  const hx = Math.round(17 + graze * 1.2);
  const hy = Math.round(by - 2 + graze * 6 + munch);
  if (graze > 0.3) {
    fg.line(15, by - 1, hx - 1, hy, p.whiteMid);
  }

  fg.ellipse(hx, hy, 2.3, 2.1, p.whiteLit);
  fg.set(hx - 1, hy - 1, p.spotDark);
  fg.set(hx - 2, hy, p.spotMid);
  fg.set(hx + 2, hy, p.muzzle);
  fg.set(hx + 2, hy + 1, p.muzzle);
  fg.set(hx + 1, hy + 1, p.muzzle);
  fg.set(hx + 1, hy - 1, p.eye);
  fg.set(hx - 1, hy - 3, p.horn);
  fg.set(hx + 1, hy - 3, p.horn);

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawAnimalCowRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.cow;

  // Seamless 16-frame calm resting loop (settled on ground, legs tucked, no lying-down/standing-up).
  // Frame 15 differs slightly from frame 0 while wrapping smoothly back to frame 0.
  const inhale = frame >= 3 && frame <= 10 ? 1 : 0;
  const peakBreath = frame >= 5 && frame <= 8 ? 1 : 0;
  const blink = frame === 6 || frame === 7;
  const chew = frame === 9 || frame === 11 ? 1 : 0;
  const earFlick = frame === 13 || frame === 14 ? -1 : 0;
  const tailShift = frame === 1 || frame === 2 || frame === 15 ? -1 : 0;

  // Settled torso anchored cleanly so bottom contact stays fixed at y = 20 across all 16 frames
  const by = 17;

  // Far tucked hind & fore hooves visible slightly behind near tucked limbs
  fg.set(10, 20, p.hoof);
  fg.set(15, 20, p.hoof);

  // Curled resting tail along flank & ground (subtle gentle swish)
  fg.line(6, by - 1, 4, by + 2, p.whiteDark);
  fg.set(5 + tailShift, 20, p.spotDark);

  // Sturdy cow torso with subtle breathing expansion on upper back/flank
  fg.ellipse(11.2, by - peakBreath * 0.4, 5.2 + inhale * 0.2, 3.0 + inhale * 0.25, p.whiteMid);
  fg.ellipse(10.8, by - 1.2 - peakBreath * 0.4, 3.8, 1.3, p.whiteLit);
  if (inhale) {
    fg.line(9, by - 3 - peakBreath, 13, by - 3 - peakBreath, p.whiteLit);
  }
  fg.ellipse(11.2, by + 2.2, 4.0, 0.9, p.whiteDark);
  fg.set(10, by + 3, p.muzzle); // udder

  // Matching spotted markings (shoulder patch + hip patch)
  fg.ellipse(9.0, by - 0.5, 1.6, 1.4, p.spotMid);
  fg.ellipse(13.5, by + 0.3, 1.4, 1.3, p.spotDark);

  // Near hind tucked leg folded forward along ground anchor (y = 19..20)
  fg.line(7, 18, 9, 19, p.whiteMid);
  fg.line(8, 20, 10, 20, p.whiteDark);
  fg.set(10, 20, p.hoof);

  // Near foreleg bent neatly at knee and tucked back under chest (y = 18..20)
  fg.line(14, 18, 16, 19, p.whiteMid);
  fg.line(15, 20, 14, 20, p.whiteMid);
  fg.set(13, 20, p.hoof);

  // Calm head slightly lowered over chest, matching reference face & horns
  const hx = 17;
  const hy = by - 2 + (peakBreath ? 0 : 0);
  fg.ellipse(hx, hy, 2.3, 2.1, p.whiteLit);
  fg.set(hx - 1, hy - 1, p.spotDark);
  fg.set(hx - 2, hy + earFlick, p.spotMid);
  fg.set(hx + 2, hy + chew, p.muzzle);
  fg.set(hx + 2, hy + 1 + chew, p.muzzle);
  fg.set(hx + 1, hy + 1, p.muzzle);
  if (!blink) fg.set(hx + 1, hy - 1, p.eye);
  fg.set(hx - 1, hy - 3, p.horn);
  fg.set(hx + 1, hy - 3, p.horn);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCowFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.cow;

  // 4 rapid bounding gallop strides per 16-frame sheet (2x walk cadence).
  // Subtle 16-frame ear & tail phase keeps frame 15 distinct from frame 0 while looping seamlessly.
  const step = frame % 4;
  const tailBob = Math.round(Math.sin((frame / 16) * Math.PI * 2));
  const earFlop = frame % 2 === 1 ? -1 : 0;

  let by = 13;
  let stretch = 0;
  let headDx = 1;
  let headDy = 0;
  let hFarX = 8;
  let hFarY = 20;
  let hNearX = 7;
  let hNearY = 20;
  let fFarX = 15;
  let fFarY = 20;
  let fNearX = 14;
  let fNearY = 20;

  if (step === 0) {
    // Extended drive: stretched torso, hind pushing at ground, forelegs reaching forward
    by = 13;
    stretch = 0.5;
    headDx = 1;
    headDy = 0;
    hFarX = 6;
    hFarY = 20;
    hNearX = 4;
    hNearY = 19;
    fFarX = 17;
    fFarY = 20;
    fNearX = 18;
    fNearY = 19;
  } else if (step === 1) {
    // Upward surge: hind push-off propels body upward, forelegs tucking back
    by = 11;
    stretch = 0;
    headDx = 1;
    headDy = -1;
    hFarX = 7;
    hFarY = 20;
    hNearX = 9;
    hNearY = 18;
    fFarX = 15;
    fFarY = 18;
    fNearX = 13;
    fNearY = 17;
  } else if (step === 2) {
    // Gathered bound: peak height with legs tucked tight underneath
    by = 11;
    stretch = -0.3;
    headDx = 0;
    headDy = -1;
    hFarX = 10;
    hFarY = 19;
    hNearX = 11;
    hNearY = 18;
    fFarX = 13;
    fFarY = 19;
    fNearX = 12;
    fNearY = 18;
  } else {
    // Front strike & catch: body drops forward onto planted forefeet, hind kicks up
    by = 14;
    stretch = 0.2;
    headDx = 1;
    headDy = 1;
    hFarX = 6;
    hFarY = 19;
    hNearX = 5;
    hNearY = 18;
    fFarX = 16;
    fFarY = 20;
    fNearX = 17;
    fNearY = 20;
  }

  // Far legs
  fg.line(8, by + 2, hFarX, hFarY - 1, p.whiteDark);
  fg.set(hFarX, hFarY, p.hoof);
  fg.line(15, by + 2, fFarX, fFarY - 1, p.whiteDark);
  fg.set(fFarX, fFarY, p.hoof);

  // Urgent streaming tail (no motion streaks, crisp silhouette)
  const tailY = by - 1 + (step === 1 || step === 2 ? -1 : 0);
  fg.line(6, by - 1, 3, tailY + tailBob, p.whiteDark);
  fg.set(2, tailY + tailBob, p.spotDark);

  // Sturdy cow torso with stronger heave/stretch & matching Holstein markings
  fg.ellipse(11.2, by, 5.2 + stretch, 3.0, p.whiteMid);
  fg.ellipse(10.8, by - 1.2, 3.8 + stretch * 0.5, 1.3, p.whiteLit);
  fg.ellipse(11.2, by + 2.2, 3.8, 0.9, p.whiteDark);
  fg.set(10, by + 3, p.muzzle);
  fg.ellipse(9.0, by - 0.5, 1.6, 1.4, p.spotMid);
  fg.ellipse(13.5, by + 0.3, 1.4, 1.3, p.spotDark);

  // Near legs
  fg.line(7, by + 2, hNearX, hNearY - 1, p.whiteMid);
  fg.set(hNearX, hNearY, p.hoof);
  fg.line(14, by + 2, fNearX, fNearY - 1, p.whiteMid);
  fg.set(fNearX, fNearY, p.hoof);

  // Head lowered & leaned into run
  const hx = 17 + headDx;
  const hy = by - 2 + headDy;
  fg.ellipse(hx, hy, 2.3, 2.1, p.whiteLit);
  fg.set(hx - 1, hy - 1, p.spotDark);
  fg.set(hx - 2, hy + earFlop, p.spotMid);
  fg.set(hx + 2, hy, p.muzzle);
  fg.set(hx + 2, hy + 1, p.muzzle);
  fg.set(hx + 1, hy + 1, p.muzzle);
  fg.set(hx + 1, hy - 1, p.eye);
  fg.set(hx - 1, hy - 3, p.horn);
  fg.set(hx + 1, hy - 3, p.horn);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalChickenRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.chicken;

  // Relaxed 8-frame strut repeated across 16 frames with gentle head bob & folded wings.
  // A brief blink on frame 13 and asymmetric stride phase keep frame 15 distinct from frame 0.
  const step = frame % 8;
  const bob = step === 1 || step === 2 || step === 5 || step === 6 ? -1 : 0;
  const headThrust = step < 3 || step === 7 ? 1 : 0;
  const blink = frame === 13;

  // Alternating footfalls anchored at y = 13 (ground contact)
  let f1x = 6;
  let f1y = 13;
  let f2x = 9;
  let f2y = 13;
  if (step === 0) {
    f1x = 6; f1y = 13; f2x = 9; f2y = 13;
  } else if (step === 1) {
    f1x = 7; f1y = 12; f2x = 8; f2y = 13;
  } else if (step === 2) {
    f1x = 8; f1y = 12; f2x = 7; f2y = 13;
  } else if (step === 3) {
    f1x = 9; f1y = 12; f2x = 6; f2y = 13;
  } else if (step === 4) {
    f1x = 9; f1y = 13; f2x = 6; f2y = 13;
  } else if (step === 5) {
    f1x = 8; f1y = 13; f2x = 7; f2y = 12;
  } else if (step === 6) {
    f1x = 7; f1y = 13; f2x = 8; f2y = 12;
  } else {
    f1x = 6; f1y = 13; f2x = 9; f2y = 12;
  }
  fg.set(f1x, f1y, p.beak);
  fg.set(f2x, f2y, p.beak);

  const by = 9.5 + bob;
  fg.set(4, by - 1, p.mid);
  fg.set(4, by, p.dark);
  fg.set(5, by - 2, p.lit);

  fg.ellipse(7.5, by, 2.6, 2.1, p.mid);
  fg.ellipse(7.2, by - 0.6, 1.9, 1.2, p.lit);
  // Folded wing
  fg.set(7, by + 1, p.dark);
  fg.set(8, by + 1, p.dark);

  const hx = 10 + headThrust;
  const hy = by - 2.5;
  fg.ellipse(hx, hy, 1.5, 1.5, p.lit);
  fg.set(hx, hy - 2, p.comb);
  fg.set(hx + 1, hy - 2, p.comb);
  fg.set(hx + 1, hy + 1, p.comb);
  if (!blink) fg.set(hx + 1, hy - 0.5, p.eye);
  fg.set(hx + 2, hy, p.beak);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalChickenGraze(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.chicken;

  // Feet stay firmly planted at (7, 13) and (9, 13) while head dips for 3 quick pecks,
  // then rises briefly before repeating. Frame 15 blinks smoothly into frame 0.
  fg.set(7, 13, p.beak);
  fg.set(9, 13, p.beak);

  const isPeckDown = frame === 2 || frame === 4 || frame === 6;
  const isPeckHover = frame === 3 || frame === 5;
  const isDipPrep = frame === 1 || frame === 7;
  const isTallRise = frame === 9 || frame === 10;
  const wingRuffle = frame === 6 || frame === 12 ? -1 : 0;
  const blink = frame === 10 || frame === 15;

  const by = isPeckDown ? 10 : 9.5;
  const tailOff = isPeckDown || isPeckHover ? -1 : 0;
  fg.set(4, by - 1 + tailOff, p.mid);
  fg.set(4, by + tailOff, p.dark);
  fg.set(5, by - 2 + tailOff, p.lit);

  fg.ellipse(7.5, by, 2.6, 2.1, p.mid);
  fg.ellipse(7.2, by - 0.6, 1.9, 1.2, p.lit);
  fg.set(7, by + 1 + wingRuffle, p.dark);
  fg.set(8, by + 1 + wingRuffle, p.dark);

  let hx = 10;
  let hy = 7;
  if (isPeckDown) {
    hx = frame === 4 ? 12 : 11;
    hy = 10.5;
  } else if (isPeckHover) {
    hx = 11;
    hy = 9;
  } else if (isDipPrep) {
    hx = 11;
    hy = frame === 1 ? 8.5 : 8;
  } else if (isTallRise) {
    hx = 10;
    hy = 6;
  }

  fg.ellipse(hx, hy, 1.5, 1.5, p.lit);
  fg.set(hx, hy - 2, p.comb);
  fg.set(hx + 1, hy - 2, p.comb);
  fg.set(hx + 1, hy + 1, p.comb);
  if (!blink) fg.set(hx + 1, hy - 0.5, p.eye);

  if (isPeckDown) {
    // Beak strikes ground seeds at y = 13
    fg.set(hx + 1, 13, p.beak);
    fg.set(hx + 2, 13, p.beak);
  } else if (isPeckHover || isDipPrep) {
    fg.set(hx + 2, Math.round(hy) + 1, p.beak);
  } else if (frame === 0) {
    fg.set(hx + 2, Math.round(hy) + 1, p.beak);
  } else {
    fg.set(hx + 2, Math.round(hy), p.beak);
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalChickenRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.chicken;

  // Low, settled loaf pose with legs tucked under body and bottom belly anchored at y = 13.
  // Subtle breathing cycle across 16 frames; frame 15 blinks smoothly into frame 0.
  const inhale = frame >= 3 && frame <= 10;
  const peakBreath = frame >= 5 && frame <= 8;
  const blink = frame === 7 || frame === 15;
  const wingY = peakBreath ? 11 : 12;

  // Settled tail (lower than idle)
  fg.set(4, 10, p.mid);
  fg.set(4, 11, p.dark);
  fg.set(5, 9, p.lit);

  // Fluffed, tucked torso resting cleanly on ground anchor y = 13
  fg.ellipse(7.5, 11.5, 3.0, 1.8, p.mid);
  fg.ellipse(7.2, 10.7, 2.1, 0.9, p.lit);
  if (inhale) {
    fg.set(7, 9, p.lit);
    fg.set(8, 9, p.lit);
    if (peakBreath) fg.set(6, 9, p.lit);
  }
  // Underside plumage hiding tucked legs at ground line y = 13
  fg.line(6, 13, 9, 13, p.dark);

  // Relaxed wing along flank
  fg.set(6, wingY, p.dark);
  fg.set(7, wingY, p.dark);
  fg.set(8, wingY, p.dark);

  // Lowered, settled head tucked closer into shoulders (hy = 9 vs idle hy = 7)
  const hx = 10;
  const hy = 9;
  fg.ellipse(hx, hy, 1.5, 1.4, p.lit);
  fg.set(hx, hy - 2, p.comb);
  fg.set(hx + 1, hy - 2, p.comb);
  fg.set(hx + 1, hy + 1, p.comb);
  if (!blink) fg.set(hx + 1, hy, p.eye);
  fg.set(hx + 2, hy, p.beak);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalChickenFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.chicken;

  // Hurried ground sprint: forward lean, rapid 4-frame alternating strides grounded at y = 13,
  // and brief wing flicks for balance (frames 2..3 and 10..11).
  const step = frame % 4;
  const bodyDip = step === 0 || step === 2 ? 0 : -0.5;
  const by = 10 + bodyDip;
  const wingPeak = frame === 2 || frame === 10;
  const wingLift = frame === 3 || frame === 11;
  const squawk = frame % 8 === 2 || frame % 8 === 3 || frame % 8 === 6;

  // Fast alternating ground strides (at least one foot always anchored at y = 13)
  if (step === 0) {
    fg.set(5, 12, p.beak);
    fg.set(4, 12, p.beak);
    fg.set(10, 12, p.beak);
    fg.set(10, 13, p.beak);
  } else if (step === 1) {
    fg.set(8, 12, p.beak);
    fg.set(7, 13, p.beak);
    fg.set(9, 12, p.beak);
  } else if (step === 2) {
    fg.set(6, 12, p.beak);
    fg.set(5, 12, p.beak);
    fg.set(9, 12, p.beak);
    fg.set(10, 13, p.beak);
  } else {
    fg.set(7, 12, p.beak);
    fg.set(6, 13, p.beak);
    fg.set(9, 12, p.beak);
    fg.set(10, 12, p.beak);
  }

  // Tail streamed low and horizontal for sprint lean
  fg.set(3, by - 0.5, p.mid);
  fg.set(4, by, p.dark);
  fg.set(4, by - 1, p.lit);

  // Forward-pitched torso
  fg.ellipse(6.5, by, 2.2, 1.9, p.mid);
  fg.ellipse(8.5, by + 0.5, 2.2, 1.8, p.mid);
  fg.ellipse(7.5, by - 0.5, 2.2, 1.0, p.lit);

  // Brief balance wing flicks
  if (wingPeak) {
    fg.set(5, by - 2, p.mid);
    fg.set(6, by - 2, p.lit);
    fg.set(7, by - 2, p.dark);
    fg.set(8, by - 1, p.mid);
  } else if (wingLift) {
    fg.set(6, by - 1, p.lit);
    fg.set(7, by - 1, p.dark);
    fg.set(8, by, p.mid);
  } else {
    fg.set(6, by, p.dark);
    fg.set(7, by + 1, p.dark);
    fg.set(8, by + 1, p.mid);
  }

  // Head craned forward and lower into sprint
  const hx = step === 0 ? 12 : 11;
  const hy = by - 1.5;
  fg.ellipse(hx, hy, 1.5, 1.4, p.lit);
  fg.set(hx, hy - 2, p.comb);
  fg.set(hx + 1, hy - 2, p.comb);
  fg.set(hx + 1, hy + 1, p.comb);
  fg.set(hx + 1, hy - 0.5, p.eye);
  fg.set(hx + 2, hy, p.beak);
  if (squawk) fg.set(hx + 2, hy + 1, p.beak);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalChickenIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.chicken;

  // Upright, alert standing pose with planted feet at y = 13, wing ruffle, alert head tilt,
  // and calm blinks. Frame 15 blinks right before frame 0 opens eyes.
  const wingRuffle = frame === 3 ? -1 : 0;
  const headTilt = frame >= 6 && frame <= 8 ? -1 : 0;
  const blink = frame === 12 || frame === 15;

  fg.set(7, 13, p.beak);
  fg.set(9, 13, p.beak);

  const by = 9.5;
  fg.set(4, by - 1, p.mid);
  fg.set(4, by, p.dark);
  fg.set(5, by - 2, p.lit);

  fg.ellipse(7.5, by, 2.6, 2.1, p.mid);
  fg.ellipse(7.2, by - 0.6, 1.9, 1.2, p.lit);
  fg.set(7, by + 1 + wingRuffle, p.dark);
  fg.set(8, by + 1 + wingRuffle, p.dark);

  const hx = 10;
  const hy = by - 2.5 + headTilt;
  fg.ellipse(hx, hy, 1.5, 1.5, p.lit);
  fg.set(hx, hy - 2, p.comb);
  fg.set(hx + 1, hy - 2, p.comb);
  fg.set(hx + 1, hy + 1, p.comb);
  if (!blink) fg.set(hx + 1, hy - 0.5, p.eye);
  fg.set(hx + 2, hy, p.beak);

  fg.outline(p.outline);
  return fg.toCanvas();
}

type LionEarPose = 'alert' | 'forward' | 'pinned' | 'relaxed';
type LionTailPose = 'idle' | 'loose' | 'still' | 'balance' | 'rest' | 'tucked';

function drawLionLeg(
  fg: PixelGrid,
  p: typeof WPAL.lion,
  hipX: number,
  hipY: number,
  footX: number,
  footY: number,
  far: boolean,
  isFore: boolean
) {
  const col = far ? p.dark : p.mid;
  const x0 = Math.round(hipX);
  const y0 = Math.round(hipY);
  const fx = Math.round(footX);
  const fy = Math.round(footY);

  // Muscular forequarters vs lean hind limb
  fg.line(x0, y0, fx, fy, col);
  if (isFore) {
    fg.line(x0 + 1, y0, fx + 1, fy, col);
  }
  if (!far) {
    fg.set(x0, y0 + 1, p.lit);
  }
  // Readable lion paw pad
  fg.set(fx, fy, col);
  fg.set(fx + 1, fy, far ? p.dark : p.cream);
}

function drawLionTail(
  fg: PixelGrid,
  p: typeof WPAL.lion,
  rumpX: number,
  rumpY: number,
  pose: LionTailPose,
  dy = 0
) {
  const rx = Math.round(rumpX);
  const ry = Math.round(rumpY);
  if (pose === 'tucked') {
    // Fearful tail drawn tightly down against hind legs
    fg.line(rx, ry, rx - 1, ry + 3, p.dark);
    fg.line(rx - 1, ry + 3, rx, ry + 5, p.mid);
    fg.set(rx, ry + 5, p.maneDark);
    return;
  }
  if (pose === 'rest') {
    // Relaxed tail curled smoothly along ground
    fg.line(rx, ry, rx - 3, ry + 2, p.mid);
    fg.set(rx - 3, ry + 2, p.dark);
    fg.set(rx - 4, ry + 2, p.maneDark);
    return;
  }
  if (pose === 'balance') {
    // Extended straight out behind for sprint / pounce balance
    fg.line(rx, ry, rx - 4, ry - 1 + dy, p.mid);
    fg.set(rx - 4, ry - 1 + dy, p.maneMid);
    fg.set(rx - 5, ry - 1 + dy, p.maneDark);
    return;
  }
  if (pose === 'still') {
    // Long low stalk tail held nearly still
    fg.line(rx, ry, rx - 4, ry + 1, p.mid);
    fg.set(rx - 4, ry + 1, p.maneDark);
    return;
  }
  // Idle / loose roaming curve with dark tufted tip
  fg.line(rx, ry - 1, rx - 3, ry + dy, p.mid);
  fg.set(rx - 3, ry + 1 + dy, p.dark);
  fg.set(rx - 4, ry + 1 + dy, p.maneDark);
}

function drawLionTorso(
  fg: PixelGrid,
  p: typeof WPAL.lion,
  bx: number,
  by: number,
  opts?: {
    breath?: number;
    crouch?: number;
    stretch?: number;
    shoulderDy?: number;
  }
) {
  const breath = opts?.breath ?? 0;
  const crouch = opts?.crouch ?? 0;
  const stretch = opts?.stretch ?? 0;
  const shoulderDy = opts?.shoulderDy ?? 0;

  // Heavy forequarters tapering smoothly into muscular hindquarters
  fg.ellipse(bx - 1.5 - stretch * 0.4, by + 0.1, 3.0 + stretch * 0.4, 2.1 - crouch * 0.25, p.mid);
  fg.ellipse(bx + 1.6 + stretch * 0.3, by - 0.1 + shoulderDy, 2.8, 2.4 + breath * 0.35 - crouch * 0.25, p.mid);

  // Warm tawny back highlight & pale cream underside
  fg.ellipse(bx, by - 1.0 + shoulderDy * 0.4, 3.6 + stretch * 0.4, 1.1, p.lit);
  fg.line(Math.round(bx - 2), Math.round(by + 2 - crouch * 0.2), Math.round(bx + 3), Math.round(by + 2 + breath * 0.25), p.cream);
}

function drawLionHeadAndMane(
  fg: PixelGrid,
  p: typeof WPAL.lion,
  hx: number,
  hy: number,
  opts?: {
    ear?: LionEarPose;
    blink?: boolean;
    biteOpen?: number;
    roarTilt?: number;
    manePuff?: number;
  }
) {
  const ear = opts?.ear ?? 'alert';
  const blink = opts?.blink ?? false;
  const biteOpen = opts?.biteOpen ?? 0;
  const roarTilt = opts?.roarTilt ?? 0;
  const manePuff = opts?.manePuff ?? 0;

  const rx = Math.round(hx);
  const ry = Math.round(hy);

  // Broad mane framing head and draping over heavy shoulders
  fg.ellipse(rx - 0.6, ry + 0.5, 2.8 + manePuff, 3.0 + manePuff, p.maneMid);
  fg.ellipse(rx - 0.9, ry - 0.6, 2.2 + manePuff * 0.5, 2.1 + manePuff * 0.5, p.maneLit);
  fg.ellipse(rx - 1.2, ry + 2.2, 2.0, 1.3, p.maneDark);
  fg.set(rx - 2, ry + 1, p.maneDark);

  if (roarTilt >= 0.7) {
    // Raised roaring lion face with wide open jaws
    fg.ellipse(rx + 1.0, ry - 0.3, 1.9, 1.7, p.lit);
    fg.set(rx + 2, ry - 2, p.cream);
    fg.set(rx + 3, ry - 2, p.maneDark);
    fg.set(rx + 2, ry - 1, p.outline);
    fg.set(rx + 3, ry - 1, p.outline);
    fg.set(rx + 2, ry, p.cream);
    fg.set(rx + 3, ry, p.lit);
    if (!blink) fg.set(rx + 1, ry - 1, p.eye);
    // Rounded ears swept back slightly into crown of mane
    fg.set(rx - 1, ry - 3, p.dark);
    fg.set(rx, ry - 3, p.lit);
    return;
  }

  // Tawny face & short muzzle
  fg.ellipse(rx + 1.3, ry, 1.9, 1.7, p.lit);
  fg.set(rx + 3, ry, p.maneDark); // nose tip
  if (biteOpen > 0) {
    fg.set(rx + 2, ry + 1, p.outline);
    fg.set(rx + 3, ry + 1, p.outline);
    fg.set(rx + 2, ry + 2, p.cream);
    fg.set(rx + 3, ry + 2, p.lit);
  } else {
    fg.set(rx + 2, ry + 1, p.cream);
    fg.set(rx + 3, ry + 1, p.cream);
  }

  if (!blink) {
    fg.set(rx + 1, ry - 1, p.eye);
  }

  // Rounded ears visible along top of mane
  if (ear === 'pinned') {
    fg.set(rx - 2, ry - 2, p.dark);
    fg.set(rx - 1, ry - 2, p.mid);
  } else if (ear === 'forward') {
    fg.set(rx, ry - 3, p.dark);
    fg.set(rx + 1, ry - 3, p.lit);
  } else if (ear === 'relaxed') {
    fg.set(rx - 1, ry - 3, p.dark);
    fg.set(rx + 1, ry - 3, p.mid);
  } else {
    fg.set(rx - 1, ry - 3, p.dark);
    fg.set(rx + 1, ry - 3, p.lit);
  }
}

function drawAnimalLionSavannahIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.lion;

  // Alert standing pose, planted paws at y=20, subtle breathing, and occasional tail-tip flick.
  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.35;
  else if (frame >= 5 && frame <= 8) breath = 0.7;
  else if (frame >= 9 && frame <= 11) breath = 0.35;

  const tailFlick = frame === 3 || frame === 4 || frame === 12 || frame === 13 ? -1 : 0;
  const blink = frame === 6 || frame === 15;
  const by = 14.0 - (breath >= 0.6 ? 0.3 : 0);

  drawLionLeg(fg, p, 8, by + 1, 8, 20, true, false);
  drawLionLeg(fg, p, 14, by + 1, 14, 20, true, true);

  drawLionTail(fg, p, 6, by, 'idle', tailFlick);
  drawLionTorso(fg, p, 10.5, by, { breath });

  drawLionLeg(fg, p, 7, by + 1, 7, 20, false, false);
  drawLionLeg(fg, p, 13, by + 1, 13, 20, false, true);

  drawLionHeadAndMane(fg, p, 16.0, by - 2, {
    ear: 'alert',
    blink,
    manePuff: breath * 0.2,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.lion;

  // Relaxed 16-frame 4-beat walk in place with alternating paw steps, gentle shoulder roll, level head, loose tail.
  const stride = (frame / 16) * Math.PI * 2;
  const shoulderRoll = Math.sin(stride * 2);
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.6);
  const by = 14.0 - bob * 0.4;

  const stepPos = (hipX: number, phase: number) => ({
    x: Math.round(hipX + Math.sin(stride + phase) * 2.0),
    y: Math.round(20 - Math.max(0, Math.cos(stride + phase) - 0.15) * 1.4),
  });

  const farRear = stepPos(8, 0);
  const farFront = stepPos(14, Math.PI * 0.5);
  const nearRear = stepPos(7, Math.PI);
  const nearFront = stepPos(13, Math.PI * 1.5);

  drawLionLeg(fg, p, 8, by + 1, farRear.x, farRear.y, true, false);
  drawLionLeg(fg, p, 14, by + 1, farFront.x, farFront.y, true, true);

  const tailWave = Math.round(Math.sin(stride) * 1.0);
  drawLionTail(fg, p, 6, by, 'loose', tailWave);
  drawLionTorso(fg, p, 10.5, by, { shoulderDy: shoulderRoll * 0.35 });

  drawLionLeg(fg, p, 7, by + 1, nearRear.x, nearRear.y, false, false);
  drawLionLeg(fg, p, 13, by + 1, nearFront.x, nearFront.y, false, true);

  // Level head during relaxed walk
  drawLionHeadAndMane(fg, p, 16.0, 12.0, {
    ear: 'alert',
    blink: frame === 11,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahStalk(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.lion;

  // Low crouch with slow, deliberate steps; head lowered forward and tail nearly still.
  const stride = (frame / 16) * Math.PI * 2;
  const by = 15.6;

  const creepPos = (hipX: number, phase: number) => ({
    x: Math.round(hipX + Math.sin(stride + phase) * 1.9),
    y: Math.round(20 - Math.max(0, Math.cos(stride + phase) - 0.25) * 1.1),
  });

  const farRear = creepPos(8, 0);
  const farFront = creepPos(14, Math.PI * 0.5);
  const nearRear = creepPos(7, Math.PI);
  const nearFront = creepPos(13, Math.PI * 1.5);

  drawLionLeg(fg, p, 8, by + 1, farRear.x, farRear.y, true, false);
  drawLionLeg(fg, p, 14, by + 1, farFront.x, farFront.y, true, true);

  drawLionTail(fg, p, 6, by, 'still');
  drawLionTorso(fg, p, 10.5, by, { crouch: 1 });

  drawLionLeg(fg, p, 7, by + 1, nearRear.x, nearRear.y, false, false);
  drawLionLeg(fg, p, 13, by + 1, nearFront.x, nearFront.y, false, true);

  // Head lowered forward in stalking silhouette
  drawLionHeadAndMane(fg, p, 16.4, 14.1, {
    ear: 'forward',
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahChase(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.lion;

  // Focused sprint (8-frame stride x2): distinct gathered and extended poses, ears forward, tail out for balance.
  const sub = frame % 8;
  const second = frame >= 8;

  let by = 14.0;
  let stretch = 0;
  let crouch = 0;
  let frX = 8;
  let frY = 20;
  let ffX = 14;
  let ffY = 20;
  let nrX = 7;
  let nrY = 20;
  let nfX = 13;
  let nfY = 20;
  let hx = 16.2;
  let hy = 12.0;

  if (sub === 0) {
    // Coiled gather
    by = 14.5;
    crouch = 0.3;
    frX = 10;
    nrX = 9;
    ffX = 13;
    ffY = 19;
    nfX = 14;
    nfY = 19;
    hy = 12.4;
  } else if (sub === 1) {
    // Powerful hind push
    by = 13.3;
    stretch = 0.6;
    frX = 5;
    nrX = 6;
    ffX = 17;
    ffY = 16;
    nfX = 16;
    nfY = 17;
    hx = 16.6;
    hy = 11.4;
  } else if (sub === 2) {
    // Rising extended bound
    by = 12.2;
    stretch = 1.0;
    frX = 4;
    frY = 17;
    nrX = 5;
    nrY = 18;
    ffX = 18;
    ffY = 15;
    nfX = 17;
    nfY = 16;
    hx = 17.0;
    hy = 10.6;
  } else if (sub === 3) {
    // Full extended airborne sprint
    by = 11.8;
    stretch = 1.2;
    frX = 3;
    frY = 16;
    nrX = 4;
    nrY = 17;
    ffX = 19;
    ffY = 15;
    nfX = 18;
    nfY = 16;
    hx = 17.2;
    hy = 10.4;
  } else if (sub === 4) {
    // Reaching down to catch
    by = 12.7;
    stretch = 0.7;
    frX = 6;
    frY = 18;
    nrX = 7;
    nrY = 19;
    ffX = 18;
    ffY = 19;
    nfX = 17;
    nfY = 20;
    hx = 16.8;
    hy = 11.2;
  } else if (sub === 5) {
    // Forepaw landing
    by = 13.8;
    frX = 9;
    frY = 19;
    nrX = 8;
    nrY = 19;
    ffX = 17;
    ffY = 20;
    nfX = 16;
    nfY = 20;
    hx = 16.4;
    hy = 12.0;
  } else if (sub === 6) {
    // Deep gathered pass underneath
    by = 14.5;
    crouch = 0.5;
    frX = 12;
    nrX = 11;
    ffX = 13;
    nfX = 12;
    hx = 16.0;
    hy = 12.6;
  } else {
    // Spring load into next stride
    by = 14.6;
    crouch = 0.4;
    frX = 10;
    nrX = 9;
    ffX = 15;
    ffY = 19;
    nfX = 14;
    nfY = 19;
    hx = 16.2;
    hy = 12.4;
  }

  drawLionLeg(fg, p, 8, by + 1, frX, frY, true, false);
  drawLionLeg(fg, p, 14, by + 1, ffX, ffY, true, true);

  drawLionTail(fg, p, 6 - stretch * 0.4, by, 'balance', second && sub === 2 ? 1 : 0);
  drawLionTorso(fg, p, 10.5, by, { crouch, stretch });

  drawLionLeg(fg, p, 7, by + 1, nrX, nrY, false, false);
  drawLionLeg(fg, p, 13, by + 1, nfX, nfY, false, true);

  drawLionHeadAndMane(fg, p, hx, hy, {
    ear: 'forward',
    blink: second && sub === 3,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahAttack(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.lion;

  // One-shot 16-frame pounce: gather hind legs -> pounce once with forepaws extended -> recover stance.
  let bx = 10.5;
  let by = 14.0;
  let crouch = 0;
  let stretch = 0;
  let frX = 8;
  let frY = 20;
  let nrX = 7;
  let nrY = 20;
  let ffX = 14;
  let ffY = 20;
  let nfX = 13;
  let nfY = 20;
  let hx = 16.0;
  let hy = 12.0;
  let biteOpen = 0;
  let ear: LionEarPose = 'alert';

  if (frame === 0) {
    // Alert start stance
  } else if (frame === 1) {
    // Begin coiling weight back onto hind legs
    bx = 9.8;
    by = 14.8;
    crouch = 0.6;
    ffX = 13;
    nfX = 12;
    hx = 15.2;
    hy = 13.0;
    ear = 'forward';
  } else if (frame === 2 || frame === 3) {
    // Deep hind-leg gather before spring
    bx = 9.2;
    by = 15.5;
    crouch = 1.0;
    frX = 9;
    nrX = 8;
    ffX = 12;
    nfX = 11;
    hx = 14.6;
    hy = 13.6;
    ear = 'forward';
  } else if (frame === 4) {
    // Explosive launch upward & forward
    bx = 11.4;
    by = 12.6;
    stretch = 0.9;
    frX = 6;
    frY = 19;
    nrX = 5;
    nrY = 20;
    ffX = 18;
    ffY = 15;
    nfX = 17;
    nfY = 16;
    hx = 16.8;
    hy = 10.8;
    ear = 'forward';
    biteOpen = 1;
  } else if (frame === 5 || frame === 6) {
    // Peak pounce with forepaws extended and jaws open
    bx = 12.2;
    by = 12.2;
    stretch = 1.1;
    frX = 5;
    frY = 17;
    nrX = 6;
    nrY = 18;
    ffX = 19;
    ffY = frame === 5 ? 16 : 17;
    nfX = 18;
    nfY = frame === 5 ? 17 : 18;
    hx = 17.4;
    hy = 10.6;
    ear = 'forward';
    biteOpen = 1;
  } else if (frame === 7) {
    // Strike snap down
    bx = 12.0;
    by = 13.2;
    stretch = 0.7;
    frX = 6;
    frY = 19;
    nrX = 7;
    nrY = 19;
    ffX = 18;
    ffY = 19;
    nfX = 17;
    nfY = 20;
    hx = 17.2;
    hy = 11.6;
    ear = 'forward';
  } else if (frame === 8 || frame === 9) {
    // Forepaw catch & settle
    bx = 11.6;
    by = 14.0;
    stretch = 0.3;
    frX = 7;
    nrX = 6;
    ffX = 17;
    nfX = 16;
    hx = 16.8;
    hy = 12.2;
    ear = 'forward';
  } else if (frame === 10 || frame === 11) {
    // Step back toward stable stance
    bx = 11.0;
    by = 14.1;
    frX = 8;
    nrX = 7;
    ffX = 15;
    nfX = 14;
    nfY = frame === 10 ? 19 : 20;
    hx = 16.4;
    hy = 12.1;
    ear = 'forward';
  } else if (frame === 12 || frame === 13) {
    bx = 10.6;
    by = 14.0;
    hx = 16.1;
    hy = 12.0;
  } else {
    // Frames 14..15: stable neutral recovery stance
    bx = 10.5;
    by = 14.0;
    hx = 16.0;
    hy = 12.0;
  }

  drawLionLeg(fg, p, bx - 2.5, by + 1, frX, frY, true, false);
  drawLionLeg(fg, p, bx + 3.5, by + 1, ffX, ffY, true, true);

  drawLionTail(fg, p, bx - 4.5, by, stretch > 0.4 ? 'balance' : 'idle', crouch > 0.5 ? 1 : 0);
  drawLionTorso(fg, p, bx, by, { crouch, stretch });

  drawLionLeg(fg, p, bx - 3.5, by + 1, nrX, nrY, false, false);
  drawLionLeg(fg, p, bx + 2.5, by + 1, nfX, nfY, false, true);

  drawLionHeadAndMane(fg, p, hx, hy, { ear, biteOpen });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.lion;

  // Slower, smaller feeding loop with all paws planted at y=20; lower muzzle, bite, chew briefly.
  const by = 14.2;

  drawLionLeg(fg, p, 8, by + 1, 8, 20, true, false);
  drawLionLeg(fg, p, 14, by + 1, 14, 20, true, true);

  drawLionTail(fg, p, 6, by, 'idle', frame === 5 || frame === 11 ? -1 : 0);
  drawLionTorso(fg, p, 10.5, by, { breath: frame >= 8 && frame <= 10 ? 0.3 : 0 });

  drawLionLeg(fg, p, 7, by + 1, 7, 20, false, false);
  drawLionLeg(fg, p, 13, by + 1, 13, 20, false, true);

  let hx = 16.0;
  let hy = 12.4;
  let biteOpen = 0;
  let blink = false;

  if (frame === 0) {
    hy = 12.4;
  } else if (frame === 1) {
    hx = 16.3;
    hy = 13.8;
  } else if (frame === 2) {
    hx = 16.6;
    hy = 15.2;
  } else if (frame === 3) {
    hx = 16.9;
    hy = 16.4;
  } else if (frame === 4) {
    // Open jaws near ground for bite
    hx = 17.0;
    hy = 16.8;
    biteOpen = 1;
  } else if (frame === 5) {
    // Bite down gently
    hx = 17.0;
    hy = 17.1;
  } else if (frame === 6) {
    // Raise muzzle slightly to chew
    hx = 16.8;
    hy = 15.6;
  } else if (frame === 7 || frame === 9 || frame === 11) {
    // Brief chew beats
    hx = 16.5;
    hy = 14.4;
    biteOpen = 1;
  } else if (frame === 8 || frame === 10 || frame === 12) {
    hx = 16.5;
    hy = 14.0;
    blink = frame === 10;
  } else if (frame === 13) {
    hx = 16.3;
    hy = 13.4;
  } else if (frame === 14) {
    hx = 16.1;
    hy = 12.9;
  } else {
    // Frame 15 settles cleanly into frame 0
    hx = 16.0;
    hy = 12.6;
    blink = true;
  }

  drawLionHeadAndMane(fg, p, hx, hy, {
    ear: hy > 15 ? 'relaxed' : 'alert',
    biteOpen,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.lion;

  // Settled belly-down pose ONLY (no lying down or getting up):
  // forepaws stretched out, relaxed head, tail curled on ground, subtle breathing.
  let breath = 0;
  if (frame >= 1 && frame <= 3) breath = 0.25;
  else if (frame >= 4 && frame <= 7) breath = 0.55;
  else if (frame >= 8 && frame <= 11) breath = 0.25;

  const blink = frame === 5 || frame === 6 || frame === 14 || frame === 15;
  const headRelax = frame >= 4 && frame <= 7 ? 0.5 : 0;
  const by = 17.5;

  // Far folded hind leg & stretched forepaw
  fg.line(8, by + 1, 10, 20, p.dark);
  fg.line(13, by + 1, 18, 20, p.dark);
  fg.set(18, 20, p.dark);

  drawLionTail(fg, p, 6, by, 'rest');

  // Belly-down body along ground
  fg.ellipse(10.5, by - breath * 0.2, 4.7, 2.1 + breath * 0.3, p.mid);
  fg.ellipse(10.5, by - 0.9 - breath * 0.3, 3.6, 1.0, p.lit);
  fg.line(8, 19, 13, 19, p.cream);

  // Near folded hind leg & forepaws stretched out forward
  fg.line(7, by + 1, 9, 20, p.mid);
  fg.set(9, 20, p.cream);
  fg.line(12, by + 1, 17, 20, p.mid);
  fg.set(17, 20, p.cream);

  // Relaxed lowered head resting calmly above forelegs
  drawLionHeadAndMane(fg, p, 15.6, 14.3 + headRelax, {
    ear: 'relaxed',
    blink,
    manePuff: breath * 0.2,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.lion;

  // Urgent fearful retreat (8-frame cycle x2): ears pinned flat back, head hunched low, tail drawn tightly close.
  const sub = frame % 8;
  const second = frame >= 8;

  let by = 14.6;
  let crouch = 0.7;
  let stretch = 0;
  let frX = 8;
  let frY = 20;
  let ffX = 14;
  let ffY = 20;
  let nrX = 7;
  let nrY = 20;
  let nfX = 13;
  let nfY = 20;

  if (sub === 0) {
    by = 15.2;
    crouch = 0.9;
    frX = 10;
    nrX = 9;
    ffX = 14;
    nfX = 13;
  } else if (sub === 1) {
    by = 14.4;
    crouch = 0.6;
    stretch = 0.4;
    frX = 5;
    nrX = 6;
    ffX = 17;
    ffY = 18;
    nfX = 16;
    nfY = 19;
  } else if (sub === 2) {
    by = 13.8;
    crouch = 0.5;
    stretch = 0.8;
    frX = 4;
    frY = 18;
    nrX = 5;
    nrY = 19;
    ffX = 18;
    ffY = 17;
    nfX = 17;
    nfY = 18;
  } else if (sub === 3) {
    by = 13.7;
    crouch = 0.5;
    stretch = 0.9;
    frX = 4;
    frY = 17;
    nrX = 5;
    nrY = 18;
    ffX = 18;
    ffY = 18;
    nfX = 17;
    nfY = 19;
  } else if (sub === 4) {
    by = 14.5;
    crouch = 0.6;
    stretch = 0.4;
    frX = 6;
    frY = 19;
    nrX = 7;
    nrY = 19;
    ffX = 17;
    ffY = 20;
    nfX = 16;
    nfY = 20;
  } else if (sub === 5) {
    by = 15.0;
    crouch = 0.8;
    frX = 9;
    frY = 19;
    nrX = 8;
    nrY = 19;
    ffX = 16;
    ffY = 20;
    nfX = 15;
    nfY = 20;
  } else if (sub === 6) {
    by = 15.3;
    crouch = 0.9;
    frX = 11;
    nrX = 10;
    ffX = 13;
    nfX = 12;
  } else {
    by = 15.2;
    crouch = 0.8;
    frX = 10;
    nrX = 9;
    ffX = 15;
    ffY = 19;
    nfX = 14;
    nfY = 19;
  }

  drawLionLeg(fg, p, 8, by + 1, frX, frY, true, false);
  drawLionLeg(fg, p, 14, by + 1, ffX, ffY, true, true);

  // Tail drawn closely against hindquarters
  drawLionTail(fg, p, 6, by, 'tucked');
  drawLionTorso(fg, p, 10.5, by, { crouch, stretch });

  drawLionLeg(fg, p, 7, by + 1, nrX, nrY, false, false);
  drawLionLeg(fg, p, 13, by + 1, nfX, nfY, false, true);

  // Head hunched low with ears pinned back
  drawLionHeadAndMane(fg, p, 16.4, by - 0.6, {
    ear: 'pinned',
    blink: second && sub === 3,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahRoar(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.lion;

  // One-shot 16-frame roar: plant all 4 paws at y=20, raise head, open jaws wide, hold briefly, return to idle.
  // No sound-wave graphics.
  let tilt = 0;
  if (frame === 1) tilt = 0.25;
  else if (frame === 2) tilt = 0.6;
  else if (frame >= 3 && frame <= 10) tilt = 1.0;
  else if (frame === 11) tilt = 0.65;
  else if (frame === 12 || frame === 13) tilt = 0.25;

  const by = 14.0;

  drawLionLeg(fg, p, 8, by + 1, 8, 20, true, false);
  drawLionLeg(fg, p, 14, by + 1, 14, 20, true, true);

  drawLionTail(fg, p, 6, by, 'idle', tilt >= 0.7 ? -1 : 0);
  drawLionTorso(fg, p, 10.5, by, { breath: tilt >= 0.7 ? 0.6 : 0 });

  drawLionLeg(fg, p, 7, by + 1, 7, 20, false, false);
  drawLionLeg(fg, p, 13, by + 1, 13, 20, false, true);

  const hx = 16.0 - tilt * 0.4;
  const hy = 12.0 - tilt * 2.2;
  const roaring = tilt >= 0.7;
  const roarHoldPulse = frame >= 4 && frame <= 9;

  drawLionHeadAndMane(fg, p, hx, hy, {
    ear: 'alert',
    roarTilt: roaring ? 1 : 0,
    biteOpen: tilt >= 0.3 && !roaring ? 1 : 0,
    blink: roarHoldPulse && frame >= 5 && frame <= 8,
    manePuff: roarHoldPulse ? 0.45 : tilt >= 0.3 ? 0.2 : 0,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawGazelleBody(
  fg: PixelGrid,
  p: typeof WPAL.gazelle,
  by: number,
  opts?: {
    rx?: number;
    ry?: number;
    breath?: number;
    tailDy?: number;
    tailDx?: number;
  }
) {
  const rx = opts?.rx ?? 4.3;
  const ry = opts?.ry ?? 2.1;
  const breath = opts?.breath ?? 0;
  const tailDy = opts?.tailDy ?? 0;
  const tailDx = opts?.tailDx ?? 0;
  const rby = Math.round(by);

  // Slim tail
  fg.set(6 + tailDx, rby - 1 + tailDy, p.cream);
  fg.set(6 + tailDx, rby + tailDy, p.stripe);

  // Slim gazelle torso with characteristic dark flank stripe & cream belly
  fg.ellipse(11.5, by, rx, ry + breath, p.mid);
  fg.ellipse(11.5, by - 0.8 - breath * 0.3, Math.max(2.8, rx - 0.9), 1.0 + breath * 0.25, p.lit);
  fg.line(9, Math.round(by + 1), 14, Math.round(by + 1), p.stripe);
  fg.line(9, Math.round(by + 2 + breath * 0.4), 14, Math.round(by + 2 + breath * 0.4), p.cream);
}

function drawGazelleHead(
  fg: PixelGrid,
  p: typeof WPAL.gazelle,
  hx: number,
  hy: number,
  opts?: {
    earDy?: number;
    blink?: boolean;
    turn?: boolean;
    muzzleDy?: number;
    hornMode?: 'upright' | 'graze' | 'flee';
  }
) {
  const earDy = opts?.earDy ?? 0;
  const blink = opts?.blink ?? false;
  const turn = opts?.turn ?? false;
  const muzzleDy = opts?.muzzleDy ?? 0;
  const hornMode = opts?.hornMode ?? 'upright';

  const rx = Math.round(hx);
  const ry = Math.round(hy);

  if (turn) {
    // Brief 3/4 alert head turn: slightly foreshortened muzzle & twin-ear silhouette
    fg.ellipse(rx, ry, 1.7, 1.4, p.lit);
    fg.set(rx + 1, ry + muzzleDy, p.cream);
    if (!blink) fg.set(rx + 1, ry - 1, p.eye);
    fg.set(rx - 2, ry - 1 + earDy, p.mid);
    fg.set(rx + 1, ry - 2 + earDy, p.mid);
    // Swept curved gazelle horns
    fg.line(rx - 1, ry - 2, rx - 3, ry - 5, p.horn);
    fg.set(rx - 4, ry - 4, p.horn);
    return;
  }

  fg.ellipse(rx, ry, 1.9, 1.4, p.lit);
  fg.set(rx + 2, ry + muzzleDy, p.cream);
  if (!blink) fg.set(rx, ry, p.eye);
  fg.set(rx - 2, ry - 1 + earDy, p.mid);

  if (hornMode === 'graze') {
    // Swept horns tilted naturally forward while grazing
    fg.line(rx - 1, ry - 2, rx + 1, ry - 4, p.horn);
    fg.set(rx + 2, ry - 4, p.horn);
  } else if (hornMode === 'flee') {
    // Swept horns laid slightly back during fast gallop
    fg.line(rx - 1, ry - 2, rx - 4, ry - 4, p.horn);
    fg.set(rx - 5, ry - 3, p.horn);
  } else {
    // Swept curved gazelle horns
    fg.line(rx - 1, ry - 2, rx - 3, ry - 5, p.horn);
    fg.set(rx - 4, ry - 4, p.horn);
  }
}

function drawAnimalGazelleIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.gazelle;

  // Stand alert with planted hooves at y=20, small ear flick, subtle breathing,
  // and a brief head turn mid-cycle. No stepping.
  const earFlick = frame === 2 || frame === 3 || frame === 13 ? -1 : 0;
  const tailFlick = frame === 11 || frame === 12 ? -1 : 0;
  const breath = frame >= 3 && frame <= 5 ? 0.15 : 0;
  const blink = frame === 14;
  const turning = frame >= 6 && frame <= 10;
  const fullTurn = frame >= 7 && frame <= 9;
  const by = 13;

  // Planted hooves at y=20 (no stepping)
  [9, 15].forEach((x) => {
    fg.line(x, by + 2, x, 19, p.dark);
    fg.set(x, 20, p.horn);
  });
  [8, 14].forEach((x) => {
    fg.line(x, by + 2, x, 19, p.mid);
    fg.set(x, 20, p.horn);
  });

  drawGazelleBody(fg, p, by, { breath, tailDy: tailFlick });

  const hx = turning ? 16 : 17;
  const hy = turning ? 7 : 8;
  fg.line(15, by, hx - 1, hy + 1, p.mid);
  fg.set(15, by + 1, p.cream);

  drawGazelleHead(fg, p, hx, hy, {
    earDy: earFlick,
    blink,
    turn: fullTurn,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalGazelleRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.gazelle;

  // Light, relaxed walk built on the existing 8-frame alternating cycle (x2 across 16 frames)
  const stride = ((frame % 8) / 8) * Math.PI * 2;
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.8);
  const headBob = Math.round(Math.max(0, Math.sin(stride + 0.5)) * 0.7);
  const earFlick = frame === 3 || frame === 11 ? -1 : 0;
  const blink = frame === 10;
  const by = 13 - bob;

  function leg(hx: number, hy: number, phase: number, far: boolean) {
    const swing = Math.sin(stride + phase) * 2.2;
    const lift = Math.max(0, Math.cos(stride + phase)) * 1.4;
    const fx = Math.round(hx + swing);
    const fy = Math.round(20 - lift);
    fg.line(hx, hy, fx, fy - 1, far ? p.dark : p.mid);
    fg.set(fx, fy, p.horn);
  }

  leg(9, by + 2, Math.PI, true);
  leg(15, by + 2, 0, true);

  drawGazelleBody(fg, p, by);

  leg(8, by + 2, 0, false);
  leg(14, by + 2, Math.PI, false);

  const hx = 17;
  const hy = Math.round(by - 5 + headBob * 0.6);
  fg.line(15, by, hx - 1, hy + 1, p.mid);
  fg.set(15, by + 1, p.cream);

  drawGazelleHead(fg, p, hx, hy, {
    earDy: earFlick,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalGazelleGraze(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.gazelle;

  // Planted hooves at y=20 across all 16 frames:
  // Lower muzzle (1..3), small bites & chew (4..9), lift head briefly (10..13), settle cleanly (14..15 -> 0).
  // No food drawn.
  const by = 13;

  [9, 15].forEach((x) => {
    fg.line(x, by + 2, x, 19, p.dark);
    fg.set(x, 20, p.horn);
  });
  [8, 14].forEach((x) => {
    fg.line(x, by + 2, x, 19, p.mid);
    fg.set(x, 20, p.horn);
  });

  const tailFlick = frame === 2 || frame === 9 ? -1 : 0;
  drawGazelleBody(fg, p, by, { tailDy: tailFlick });

  let hx = 17;
  let hy = 8;
  let muzzleDy = 0;
  let earDy = 0;
  let blink = false;
  let hornMode: 'upright' | 'graze' = 'upright';

  if (frame === 0) {
    hx = 17;
    hy = 8;
  } else if (frame === 1) {
    hx = 17;
    hy = 10;
  } else if (frame === 2) {
    hx = 18;
    hy = 13;
    hornMode = 'graze';
  } else if (frame === 3) {
    hx = 19;
    hy = 16;
    hornMode = 'graze';
    muzzleDy = 1;
  } else if (frame === 4 || frame === 6 || frame === 8) {
    // Small bites at browse level
    hx = 19;
    hy = 18;
    hornMode = 'graze';
    muzzleDy = 1;
  } else if (frame === 5 || frame === 7) {
    // Nibble / chew beat between bites
    hx = 19;
    hy = 17;
    hornMode = 'graze';
  } else if (frame === 9) {
    // Chew while beginning to lift
    hx = 18;
    hy = 14;
    hornMode = 'graze';
    muzzleDy = 1;
  } else if (frame === 10) {
    hx = 18;
    hy = 11;
    hornMode = 'graze';
  } else if (frame === 11) {
    hx = 17;
    hy = 9;
    muzzleDy = 1;
  } else if (frame === 12) {
    // Briefly lift head upright & check
    hx = 17;
    hy = 7;
    earDy = -1;
  } else if (frame === 13) {
    hx = 17;
    hy = 7;
    muzzleDy = 1;
  } else if (frame === 14) {
    hx = 17;
    hy = 8;
    earDy = -1;
  } else {
    // Frame 15 settles cleanly into frame 0
    hx = 17;
    hy = 8;
    blink = true;
  }

  fg.line(15, by, hx - 1, hy + 1, p.mid);
  fg.set(15, by + 1, p.cream);

  drawGazelleHead(fg, p, hx, hy, {
    earDy,
    blink,
    muzzleDy,
    hornMode,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalGazelleRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.gazelle;

  // Settled resting pose ONLY (no lying-down or standing-up transitions).
  // Visibly lower than idle (by=17.4 vs 13), folded legs tucked underneath on y=20, head upright, subtle breathing.
  let breath = 0;
  if (frame >= 1 && frame <= 2) breath = 0.2;
  else if (frame >= 3 && frame <= 8) breath = 0.35;
  else if (frame >= 9 && frame <= 11) breath = 0.2;

  const blink = frame === 5 || frame === 6 || frame === 13;
  const earFlick = frame === 10 || frame === 15 ? -1 : 0;
  const by = 17.4;

  // Lowered slim body resting cleanly along y=20
  drawGazelleBody(fg, p, by, { rx: 4.4, ry: 2.1, breath });

  // Folded slender legs tucked underneath on y=20
  fg.line(8, 19, 10, 20, p.dark);
  fg.set(10, 20, p.horn);
  fg.line(15, 18, 14, 20, p.mid);
  fg.line(14, 20, 16, 20, p.dark);
  fg.set(16, 20, p.horn);

  // Upright neck & horned head
  const hx = 17;
  const hy = frame === 14 ? 13 : 12;
  fg.line(15, 17, 16, hy + 1, p.mid);
  fg.set(15, 18, p.cream);

  drawGazelleHead(fg, p, hx, hy, {
    blink,
    earDy: earFlick,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalGazelleFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.gazelle;

  // Fast bounding gallop (8-frame stride x2 across 16 frames), animated in place:
  // distinct gathered, launch, extended airborne, landing catch, and coil phases.
  const sub = frame % 8;
  const second = frame >= 8;

  if (sub === 0) {
    // Gathered coil
    const by = 14;
    drawGazelleBody(fg, p, by, { rx: 4.1, ry: 2.1, tailDy: -1 });

    fg.line(10, by + 2, 11, 19, p.dark);
    fg.set(11, 20, p.horn);
    fg.line(9, by + 2, 10, 19, p.mid);
    fg.set(10, 20, p.horn);

    fg.line(15, by + 2, 17, 18, p.dark);
    fg.set(17, 18, p.horn);
    fg.line(14, by + 2, 16, 17, p.mid);
    fg.set(16, 18, p.horn);

    const hx = 17;
    const hy = 8;
    fg.line(15, by, 16, hy + 1, p.mid);
    fg.set(15, by + 1, p.cream);
    drawGazelleHead(fg, p, hx, hy, { earDy: 1, hornMode: 'flee' });
  } else if (sub === 1) {
    // Hind push-off & forelegs reaching forward
    const by = 12;
    drawGazelleBody(fg, p, by, { rx: 4.5, ry: 2.0, tailDx: -1, tailDy: -1 });

    fg.line(8, by + 2, 6, 19, p.dark);
    fg.set(6, 20, p.horn);
    fg.line(8, by + 2, 7, 19, p.mid);
    fg.set(7, 20, p.horn);

    fg.line(15, by + 1, 19, 15, p.dark);
    fg.set(19, 15, p.horn);
    fg.line(14, by + 2, 18, 16, p.mid);
    fg.set(18, 16, p.horn);

    const hx = 18;
    const hy = 7;
    fg.line(15, by, 17, hy + 1, p.mid);
    fg.set(15, by + 1, p.cream);
    drawGazelleHead(fg, p, hx, hy, { earDy: 1, hornMode: 'flee' });
  } else if (sub === 2) {
    // Early airborne rise (all 4 hooves off ground)
    const by = 10.6;
    drawGazelleBody(fg, p, by, { rx: 4.7, ry: 1.9, tailDx: -2, tailDy: -1 });

    fg.line(8, Math.round(by + 1), 4, 15, p.dark);
    fg.set(4, 15, p.horn);
    fg.line(7, Math.round(by + 1), 5, 16, p.mid);
    fg.set(5, 16, p.horn);

    fg.line(15, Math.round(by + 1), 20, 14, p.dark);
    fg.set(20, 14, p.horn);
    fg.line(15, Math.round(by + 2), 19, 15, p.mid);
    fg.set(19, 15, p.horn);

    const hx = 18;
    const hy = 6.5;
    fg.line(15, Math.round(by), 17, Math.round(hy + 1), p.mid);
    fg.set(15, Math.round(by + 1), p.cream);
    drawGazelleHead(fg, p, hx, Math.round(hy), { earDy: 1, hornMode: 'flee' });
  } else if (sub === 3) {
    // Peak extended airborne suspension
    const by = 10;
    drawGazelleBody(fg, p, by, {
      rx: 4.8,
      ry: 1.85,
      tailDx: -2,
      tailDy: second ? -2 : -1,
    });

    fg.line(7, by + 1, 3, 14, p.dark);
    fg.set(3, 14, p.horn);
    fg.line(7, by + 1, 4, 15, p.mid);
    fg.set(4, 15, p.horn);

    fg.line(15, by + 1, 21, 14, p.dark);
    fg.set(21, 14, p.horn);
    fg.line(15, by + 2, 20, 15, p.mid);
    fg.set(20, 15, p.horn);

    const hx = 18;
    const hy = 6;
    fg.line(15, by, 17, hy + 1, p.mid);
    fg.set(15, by + 1, p.cream);
    drawGazelleHead(fg, p, hx, hy, {
      earDy: 1,
      blink: second,
      hornMode: 'flee',
    });
  } else if (sub === 4) {
    // Descending reach toward ground catch
    const by = 11.6;
    drawGazelleBody(fg, p, by, { rx: 4.5, ry: 2.0, tailDx: -1, tailDy: -1 });

    fg.line(8, Math.round(by + 2), 6, 17, p.dark);
    fg.set(6, 17, p.horn);
    fg.line(8, Math.round(by + 2), 7, 17, p.mid);
    fg.set(7, 17, p.horn);

    fg.line(15, Math.round(by + 2), 18, 19, p.dark);
    fg.set(18, 19, p.horn);
    fg.line(14, Math.round(by + 2), 17, 19, p.mid);
    fg.set(17, 20, p.horn);

    const hx = 18;
    const hy = 7.5;
    fg.line(15, Math.round(by), 17, Math.round(hy + 1), p.mid);
    fg.set(15, Math.round(by + 1), p.cream);
    drawGazelleHead(fg, p, hx, Math.round(hy), { earDy: 1, hornMode: 'flee' });
  } else if (sub === 5) {
    // Forefoot landing catch
    const by = 13;
    drawGazelleBody(fg, p, by, { rx: 4.3, ry: 2.1, tailDy: -1 });

    fg.line(9, by + 2, 9, 18, p.dark);
    fg.set(9, 18, p.horn);
    fg.line(8, by + 2, 9, 19, p.mid);
    fg.set(9, 19, p.horn);

    fg.line(15, by + 2, 17, 19, p.dark);
    fg.set(17, 20, p.horn);
    fg.line(14, by + 2, 16, 19, p.mid);
    fg.set(16, 20, p.horn);

    const hx = 17;
    const hy = 9;
    fg.line(15, by, 16, hy + 1, p.mid);
    fg.set(15, by + 1, p.cream);
    drawGazelleHead(fg, p, hx, hy, { hornMode: 'flee' });
  } else if (sub === 6) {
    // Tight mid-gather (hind legs sweeping under belly)
    const by = 14;
    drawGazelleBody(fg, p, by, { rx: 4.0, ry: 2.2, tailDy: -1 });

    fg.line(9, by + 2, 12, 19, p.dark);
    fg.set(12, 20, p.horn);
    fg.line(8, by + 2, 11, 19, p.mid);
    fg.set(11, 20, p.horn);

    fg.line(15, by + 2, 14, 19, p.dark);
    fg.set(14, 20, p.horn);
    fg.line(14, by + 2, 13, 19, p.mid);
    fg.set(13, 20, p.horn);

    const hx = 17;
    const hy = 9;
    fg.line(15, by, 16, hy + 1, p.mid);
    fg.set(15, by + 1, p.cream);
    drawGazelleHead(fg, p, hx, hy, { hornMode: 'flee' });
  } else {
    // Spring load into next bound
    const by = 14;
    drawGazelleBody(fg, p, by, { rx: 4.1, ry: 2.1, tailDy: -1 });

    fg.line(9, by + 2, 11, 19, p.dark);
    fg.set(11, 20, p.horn);
    fg.line(8, by + 2, 10, 19, p.mid);
    fg.set(10, 20, p.horn);

    fg.line(15, by + 2, 16, 18, p.dark);
    fg.set(16, 19, p.horn);
    fg.line(14, by + 2, 15, 18, p.mid);
    fg.set(15, 19, p.horn);

    const hx = 17;
    const hy = 8;
    fg.line(15, by, 16, hy + 1, p.mid);
    fg.set(15, by + 1, p.cream);
    drawGazelleHead(fg, p, hx, hy, {
      earDy: second ? 0 : 1,
      hornMode: 'flee',
    });
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawCamelBodyAndHump(
  fg: PixelGrid,
  p: typeof WPAL.camel,
  bx: number,
  by: number,
  opts?: {
    breath?: number;
    sway?: number;
    stretch?: number;
  }
) {
  const breath = opts?.breath ?? 0;
  const sway = opts?.sway ?? 0;
  const stretch = opts?.stretch ?? 0;

  // Barrel torso
  fg.ellipse(bx, by + 1 + breath * 0.4, 4.4 + stretch * 0.4, 2.6 + breath * 0.4, p.mid);
  // Single dromedary hump (prominent & clearly readable)
  fg.ellipse(bx + sway * 0.3, by - 2.2 - breath * 0.45, 2.8, 2.3 + breath * 0.25, p.lit);
  fg.set(Math.round(bx - 0.5 + sway * 0.3), Math.round(by - 4 - breath * 0.7), p.tuft);
  fg.set(Math.round(bx + 0.5 + sway * 0.3), Math.round(by - 4 - breath * 0.7), p.tuft);
  // Shaded underbelly
  fg.ellipse(bx, by + 3 + breath * 0.55, 3.3 + stretch * 0.2, 0.9, p.dark);
}

function drawCamelNeckAndHead(
  fg: PixelGrid,
  p: typeof WPAL.camel,
  bx: number,
  by: number,
  hx: number,
  hy: number,
  opts?: {
    dipY?: number;
    earFlick?: number;
    earBack?: boolean;
    blink?: boolean;
    chew?: number;
  }
) {
  const dipY = opts?.dipY ?? 2;
  const earFlick = opts?.earFlick ?? 0;
  const earBack = opts?.earBack ?? false;
  const blink = opts?.blink ?? false;
  const chew = opts?.chew ?? 0;

  const rx = Math.round(hx);
  const ry = Math.round(hy);
  const chestX = Math.round(bx + 3.5);
  const chestY = Math.round(by + 2);
  const bendX = Math.round(bx + 5.5);
  const bendY = Math.round(by + dipY);

  // Arched U-neck (or stretched forward neck) joining chest cleanly to head
  fg.line(chestX, chestY, bendX, bendY, p.mid);
  fg.line(bendX, bendY, rx - 1, ry + 1, p.mid);
  fg.line(chestX + 1, chestY - 1, bendX - 1, bendY - 1, p.lit);
  fg.line(bendX - 1, bendY - 1, rx - 2, ry + 1, p.lit);

  // Camel head & snout
  fg.ellipse(rx, ry, 2.2, 1.4, p.lit);
  fg.set(rx + 2, ry + chew, p.mid);
  fg.set(rx + 2, ry + 1 + chew, p.dark);
  if (!blink) {
    fg.set(rx, ry - 1, p.eye);
  }
  if (earBack) {
    fg.set(rx - 2, ry - 1, p.dark);
    fg.set(rx - 3, ry - 1, p.tuft);
  } else {
    fg.set(rx - 2, ry - 1 + earFlick, p.tuft);
  }
}

function drawAnimalCamelArabianIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.camel;

  // Standing on all 4 feet at y=20, subtle breathing, and a small ear flick. Single hump clearly visible.
  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.35;
  else if (frame >= 5 && frame <= 8) breath = 0.75;
  else if (frame >= 9 && frame <= 11) breath = 0.35;

  const earFlick = frame === 2 || frame === 3 || frame === 12 ? -1 : 0;
  const tailSwish = frame === 9 || frame === 10 ? -1 : 0;
  const blink = frame === 6 || frame === 15;
  const by = 12.0;

  // Far long legs planted
  [8, 14].forEach((x) => {
    fg.line(x, by + 3, x, 19, p.dark);
    fg.set(x, 20, p.hoof);
  });

  fg.line(6, by + 1, 5 + tailSwish, by + 4, p.dark);
  fg.set(5 + tailSwish, by + 4, p.tuft);

  drawCamelBodyAndHump(fg, p, 10.5, by, { breath });

  // Near long legs planted
  [7, 13].forEach((x) => {
    fg.line(x, by + 3, x, 19, p.mid);
    fg.set(x, 20, p.hoof);
  });

  drawCamelNeckAndHead(fg, p, 10.5, by, 18, by - 5 - breath * 0.25, {
    earFlick,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelArabianRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.camel;

  // Relaxed 16-frame walk with long pacing steps (same-side legs move together) & gentle sway.
  const stride = (frame / 16) * Math.PI * 2;
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.7);
  const sway = Math.sin(stride);
  const by = 12.0 - bob * 0.5;

  function paceLeg(hx: number, hy: number, phase: number, far: boolean) {
    const swing = Math.sin(stride + phase) * 2.3;
    const lift = Math.max(0, Math.cos(stride + phase)) * 1.4;
    const fx = Math.round(hx + swing);
    const fy = Math.round(20 - lift);
    fg.line(hx, hy, fx, fy - 1, far ? p.dark : p.mid);
    fg.set(fx, fy, p.hoof);
  }

  paceLeg(8, by + 3, Math.PI, true);
  paceLeg(14, by + 3, Math.PI, true);

  const tailWave = Math.round(Math.sin(stride) * 0.8);
  fg.line(6, by + 1, 5 + tailWave, by + 4, p.dark);
  fg.set(5 + tailWave, by + 4, p.tuft);

  drawCamelBodyAndHump(fg, p, 10.5, by, { sway });

  paceLeg(7, by + 3, 0, false);
  paceLeg(13, by + 3, 0, false);

  drawCamelNeckAndHead(fg, p, 10.5, by, 18, by - 5 + Math.round(sway * 0.35), {
    blink: frame === 11,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelArabianGraze(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.camel;

  // Feet planted at y=20: lower long neck, browse low forage, chew briefly, then lift head.
  // No food drawn.
  const by = 12.0;

  [8, 14].forEach((x) => {
    fg.line(x, by + 3, x, 19, p.dark);
    fg.set(x, 20, p.hoof);
  });

  fg.line(6, by + 1, 5, by + 4, p.dark);
  fg.set(5, by + 4, p.tuft);

  drawCamelBodyAndHump(fg, p, 10.5, by, {
    breath: frame >= 9 && frame <= 12 ? 0.3 : 0,
  });

  [7, 13].forEach((x) => {
    fg.line(x, by + 3, x, 19, p.mid);
    fg.set(x, 20, p.hoof);
  });

  let hx = 18.0;
  let hy = 7.0;
  let dipY = 2;
  let chew = 0;
  let earFlick = 0;
  let blink = false;

  if (frame === 0) {
    hx = 18.0;
    hy = 7.2;
  } else if (frame === 1) {
    hx = 18.4;
    hy = 9.8;
    dipY = 2;
  } else if (frame === 2) {
    hx = 18.8;
    hy = 13.0;
    dipY = 3;
  } else if (frame === 3) {
    hx = 18.8;
    hy = 16.0;
    dipY = 4;
  } else if (frame === 4) {
    // Low browse nibble 1
    hx = 18.5;
    hy = 17.6;
    dipY = 4;
  } else if (frame === 5) {
    hx = 18.7;
    hy = 16.8;
    dipY = 4;
  } else if (frame === 6) {
    // Low browse nibble 2
    hx = 18.5;
    hy = 17.8;
    dipY = 4;
    chew = 1;
  } else if (frame === 7) {
    hx = 18.7;
    hy = 14.6;
    dipY = 3;
  } else if (frame === 8) {
    hx = 18.4;
    hy = 11.2;
    dipY = 2;
  } else if (frame === 9 || frame === 11 || frame === 13) {
    // Brief upright chew beats
    hx = 18.0;
    hy = 7.4;
    chew = 1;
    blink = frame === 11;
  } else if (frame === 10 || frame === 12) {
    hx = 18.0;
    hy = 7.1;
    earFlick = frame === 12 ? -1 : 0;
  } else if (frame === 14) {
    hx = 18.0;
    hy = 7.0;
  } else {
    // Frame 15 settles cleanly into frame 0
    hx = 18.0;
    hy = 7.1;
    blink = true;
  }

  drawCamelNeckAndHead(fg, p, 10.5, by, hx, hy, {
    dipY,
    chew,
    earFlick,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelArabianRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.camel;

  // Settled kneeling pose ONLY (no kneeling-down or standing-up transitions).
  // Adapted from existing rest posture: folded legs tucked under at y=20, single hump, subtle breathing.
  let breath = 0;
  if (frame >= 1 && frame <= 3) breath = 0.3;
  else if (frame >= 4 && frame <= 7) breath = 0.7;
  else if (frame >= 8 && frame <= 11) breath = 0.3;

  const blink = frame === 5 || frame === 6 || frame === 14 || frame === 15;
  const earFlick = frame === 10 ? -1 : 0;
  const chew = frame === 7 || frame === 9 ? 1 : 0;
  const by = 15.0;

  // Far folded kneeling legs
  fg.line(7, by + 3, 9, 19, p.dark);
  fg.set(6, 20, p.hoof);
  fg.line(14, by + 3, 12, 19, p.dark);
  fg.set(14, 20, p.hoof);

  // Resting tail
  fg.line(6, by + 1, 5, 19, p.dark);
  fg.set(5, 19, p.tuft);

  drawCamelBodyAndHump(fg, p, 10.5, by, { breath });

  // Near folded kneeling legs
  fg.line(7, by + 3, 9, 19, p.mid);
  fg.line(9, 19, 6, 20, p.mid);
  fg.set(6, 20, p.hoof);

  fg.line(13, by + 3, 15, 19, p.mid);
  fg.line(15, 19, 12, 20, p.mid);
  fg.set(12, 20, p.hoof);

  // Relaxed arched neck & head
  drawCamelNeckAndHead(fg, p, 10.5, by, 18, by - 4 - breath * 0.25, {
    earFlick,
    blink,
    chew,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelArabianFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.camel;

  // Urgent fleeing run (8-frame stride x2): longer strides, forward-reaching neck, crouched drive, ears back.
  const sub = frame % 8;
  const second = frame >= 8;

  let by = 11.6;
  let stretch = 0;
  let frX = 8;
  let frY = 20;
  let ffX = 14;
  let ffY = 20;
  let nrX = 7;
  let nrY = 20;
  let nfX = 13;
  let nfY = 20;
  let hx = 19.2;
  let hy = 9.6;

  if (sub === 0) {
    // Gathered coil
    by = 12.3;
    frX = 10;
    nrX = 9;
    ffX = 13;
    ffY = 19;
    nfX = 14;
    nfY = 19;
    hx = 18.8;
    hy = 10.0;
  } else if (sub === 1) {
    // Hind push-off & neck lunging forward
    by = 11.4;
    stretch = 0.5;
    frX = 5;
    nrX = 4;
    ffX = 17;
    ffY = 17;
    nfX = 16;
    nfY = 18;
    hx = 19.3;
    hy = 9.4;
  } else if (sub === 2) {
    // Extended suspension stride
    by = 10.8;
    stretch = 0.8;
    frX = 4;
    frY = 18;
    nrX = 3;
    nrY = 19;
    ffX = 18;
    ffY = 17;
    nfX = 17;
    nfY = 18;
    hx = 19.4;
    hy = 9.2;
  } else if (sub === 3) {
    // Peak extended sprint reach
    by = 10.6;
    stretch = 0.9;
    frX = 3;
    frY = 17;
    nrX = 4;
    nrY = 18;
    ffX = 18;
    ffY = 18;
    nfX = 17;
    nfY = 19;
    hx = 19.4;
    hy = 9.2;
  } else if (sub === 4) {
    // Front leg reach down to ground
    by = 11.4;
    stretch = 0.5;
    frX = 5;
    frY = 19;
    nrX = 6;
    nrY = 19;
    ffX = 17;
    ffY = 20;
    nfX = 16;
    nfY = 20;
    hx = 19.2;
    hy = 9.8;
  } else if (sub === 5) {
    // Forefoot plant catch
    by = 12.1;
    frX = 8;
    frY = 19;
    nrX = 9;
    nrY = 19;
    ffX = 16;
    ffY = 20;
    nfX = 15;
    nfY = 20;
    hx = 19.0;
    hy = 10.2;
  } else if (sub === 6) {
    // Gathered pass underneath
    by = 12.5;
    frX = 11;
    nrX = 10;
    ffX = 13;
    nfX = 12;
    hx = 18.8;
    hy = 10.4;
  } else {
    // Spring load into next stride
    by = 12.4;
    frX = 10;
    nrX = 9;
    ffX = 15;
    ffY = 19;
    nfX = 14;
    nfY = 19;
    hx = 19.0;
    hy = 10.1;
  }

  const drawFleeLeg = (hipX: number, fx: number, fy: number, far: boolean) => {
    fg.line(hipX, by + 3, fx, fy - 1, far ? p.dark : p.mid);
    fg.set(fx, fy, p.hoof);
  };

  drawFleeLeg(8, frX, frY, true);
  drawFleeLeg(14, ffX, ffY, true);

  // Trailing urgent tail
  const tailY = by + 3 + (sub === 2 || sub === 3 ? -1 : 0);
  fg.line(6, by + 1, 4, tailY, p.dark);
  fg.set(3, tailY, p.tuft);

  drawCamelBodyAndHump(fg, p, 10.5, by, { stretch });

  drawFleeLeg(7, nrX, nrY, false);
  drawFleeLeg(13, nfX, nfY, false);

  // Forward-reaching neck & pinned ear
  drawCamelNeckAndHead(fg, p, 10.5, by, hx, hy, {
    dipY: 0,
    earBack: true,
    blink: second && sub === 3,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawBactrianCamelBodyAndHumps(
  fg: PixelGrid,
  p: typeof WPAL.camelBactrian,
  bx: number,
  by: number,
  opts?: {
    breath?: number;
    sway?: number;
    stretch?: number;
  }
) {
  const breath = opts?.breath ?? 0;
  const sway = opts?.sway ?? 0;
  const stretch = opts?.stretch ?? 0;

  const baseY = Math.round(by);
  const humpShift = Math.round(sway * 0.2);
  const humpLift = breath >= 0.6 ? -1 : 0;

  // Stockier, deeper barrel torso
  fg.ellipse(
    bx,
    by + 1.2 + breath * 0.35,
    4.9 + stretch * 0.45,
    2.8 + breath * 0.35,
    p.mid
  );
  // Heavy underbelly & rear flank shading
  fg.ellipse(bx, by + 3.1 + breath * 0.45, 3.8 + stretch * 0.2, 1.0, p.dark);
  fg.ellipse(bx - 2.9, by + 1.3 + breath * 0.25, 1.4, 1.8, p.dark);

  // Two distinct, clearly separated Bactrian humps (2px gap at x=9..10)
  // Rear hump (centered around x=6..7)
  const rx1 = Math.round(bx - 3) + humpShift;
  fg.rect(rx1 - 2, baseY - 3, 4, 2, p.mid);
  fg.rect(rx1 - 1, baseY - 3, 2, 2, p.lit);
  fg.set(rx1 - 1, baseY - 4, p.lit);
  fg.set(rx1, baseY - 4, p.lit);
  fg.set(rx1 + 1, baseY - 4, p.mid);
  if (humpLift < 0) {
    fg.set(rx1 - 1, baseY - 5, p.lit);
    fg.set(rx1, baseY - 5, p.lit);
    fg.set(rx1 - 1, baseY - 6, p.tuft);
    fg.set(rx1, baseY - 6, p.tuft);
  } else {
    fg.set(rx1 - 1, baseY - 5, p.tuft);
    fg.set(rx1, baseY - 5, p.tuft);
  }

  // Front hump (centered around x=12..13)
  const fx1 = Math.round(bx + 2) + humpShift;
  fg.rect(fx1 - 1, baseY - 3, 4, 2, p.mid);
  fg.rect(fx1, baseY - 3, 2, 2, p.lit);
  fg.set(fx1 - 1, baseY - 4, p.mid);
  fg.set(fx1, baseY - 4, p.lit);
  fg.set(fx1 + 1, baseY - 4, p.lit);
  if (humpLift < 0) {
    fg.set(fx1, baseY - 5, p.lit);
    fg.set(fx1 + 1, baseY - 5, p.lit);
    fg.set(fx1, baseY - 6, p.tuft);
    fg.set(fx1 + 1, baseY - 6, p.tuft);
  } else {
    fg.set(fx1, baseY - 5, p.tuft);
    fg.set(fx1 + 1, baseY - 5, p.tuft);
  }

  // Saddle dip shadow between the two humps (keeps x=9..10 notch crisp)
  fg.set(Math.round(bx - 1) + humpShift, baseY - 1, p.dark);
  fg.set(Math.round(bx) + humpShift, baseY - 1, p.dark);

  // Shaggy dark brown shoulder & chest coat
  fg.ellipse(bx + 3.7, by + 1.4 + breath * 0.2, 1.9, 2.0, p.mane);
  fg.set(Math.round(bx + 3), baseY + 3, p.maneDark);
  fg.set(Math.round(bx + 4), baseY + 3, p.maneDark);
  fg.set(Math.round(bx + 5), baseY + 2, p.maneDark);
  fg.set(Math.round(bx + 2), baseY + 2, p.mane);
  fg.set(Math.round(bx + 4), baseY + 1, p.mane);
}

function drawBactrianCamelNeckAndHead(
  fg: PixelGrid,
  p: typeof WPAL.camelBactrian,
  bx: number,
  by: number,
  hx: number,
  hy: number,
  opts?: {
    dipY?: number;
    earFlick?: number;
    earBack?: boolean;
    blink?: boolean;
    chew?: number;
    grazing?: boolean;
  }
) {
  const dipY = opts?.dipY ?? 2;
  const earFlick = opts?.earFlick ?? 0;
  const earBack = opts?.earBack ?? false;
  const blink = opts?.blink ?? false;
  const chew = opts?.chew ?? 0;
  const grazing = opts?.grazing ?? false;

  const rx = Math.round(hx);
  const ry = Math.round(hy);
  const chestX = Math.round(bx + 3.5);
  const chestY = Math.round(by + 1.5);
  const bendX = Math.round(bx + 5.5);
  const bendY = Math.min(18, Math.round(by + dipY));

  // Thicker Bactrian neck with solid inner fill (no pinholes)
  fg.line(chestX, chestY, bendX, bendY, p.mid);
  fg.line(bendX, bendY, rx - 1, ry + 1, p.mid);
  fg.line(chestX + 1, chestY, bendX, bendY - 1, p.mid);
  fg.line(bendX, bendY - 1, rx - 1, ry, p.mid);
  fg.line(chestX, chestY - 1, bendX - 1, bendY - 1, p.lit);
  fg.line(bendX - 1, bendY - 1, rx - 2, ry + 1, p.lit);
  if (grazing) {
    fg.line(bendX - 1, bendY, rx - 2, ry, p.mid);
  }

  // Shaggy brown neck ruff / beard along the outer throat & brisket
  fg.line(chestX, chestY + 1, bendX + 1, Math.min(18, bendY + 1), p.mane);
  fg.line(bendX + 1, Math.min(18, bendY + 1), rx, Math.min(18, ry + 2), p.mane);
  if (!grazing) {
    fg.set(bendX, Math.min(19, bendY + 2), p.maneDark);
    fg.set(bendX - 1, Math.min(19, bendY + 2), p.mane);
    fg.set(chestX + 1, Math.min(19, chestY + 2), p.maneDark);
    fg.set(chestX, Math.min(19, chestY + 2), p.maneDark);
  }

  // Head, shaggy crown & snout
  fg.ellipse(rx, ry, 2.2, 1.4, p.lit);
  fg.set(rx - 1, ry - 2, p.tuft);
  if (!grazing) {
    fg.set(rx + 1, ry + 2, p.maneDark);
  }
  fg.set(rx + 2, ry + chew, p.mid);
  fg.set(rx + 2, ry + 1 + chew, p.dark);
  if (!blink) {
    fg.set(rx, ry - 1, p.eye);
  }
  if (earBack) {
    fg.set(rx - 2, ry - 1, p.dark);
    fg.set(rx - 3, ry - 1, p.tuft);
  } else {
    fg.set(rx - 2, ry - 1 + earFlick, p.tuft);
  }
}

function drawAnimalCamelBactrianIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.camelBactrian;

  // Steady standing pose at y=20, subtle breathing, and a small ear flick.
  // Two humps remain clearly separated.
  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.35;
  else if (frame >= 5 && frame <= 8) breath = 0.75;
  else if (frame >= 9 && frame <= 11) breath = 0.35;

  const earFlick = frame === 2 || frame === 3 || frame === 12 ? -1 : 0;
  const tailSwish = frame === 9 || frame === 10 ? -1 : 0;
  const blink = frame === 6 || frame === 15;
  const by = 13.0;

  // Far shorter-looking sturdy legs planted at y=20
  [8, 14].forEach((x) => {
    fg.line(x, by + 3, x, 19, p.dark);
    fg.set(x, 20, p.hoof);
  });

  // Shaggy tail
  fg.line(5, by + 1, 4 + tailSwish, by + 4, p.dark);
  fg.set(4 + tailSwish, by + 4, p.tuft);

  drawBactrianCamelBodyAndHumps(fg, p, 10.0, by, { breath });

  // Near shorter-looking sturdy legs with shaggy thigh/shoulder cuffs
  [7, 13].forEach((x, idx) => {
    fg.line(x, by + 3, x, 19, p.mid);
    fg.set(x, by + 3, idx === 1 ? p.mane : p.dark);
    fg.set(x + (idx === 1 ? 1 : -1), by + 3, idx === 1 ? p.maneDark : p.dark);
    fg.set(x, 20, p.hoof);
  });

  drawBactrianCamelNeckAndHead(fg, p, 10.0, by, 18, by - 5 - breath * 0.25, {
    earFlick,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelBactrianRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.camelBactrian;

  // Measured walk matching Arabian roam cycle timing (16-frame pacing gait) with heavier body sway.
  const stride = (frame / 16) * Math.PI * 2;
  const bob = Math.round(Math.abs(Math.sin(stride)) * 1.0);
  const sway = Math.sin(stride) * 1.25;
  const by = 13.0 - bob * 0.45;

  function paceLeg(hx: number, hy: number, phase: number, far: boolean, front: boolean) {
    const swing = Math.sin(stride + phase) * 2.0;
    const lift = Math.max(0, Math.cos(stride + phase)) * 1.25;
    const fx = Math.round(hx + swing);
    const fy = Math.round(20 - lift);
    fg.line(hx, hy, fx, fy - 1, far ? p.dark : p.mid);
    if (!far) {
      fg.set(hx, Math.round(hy), front ? p.mane : p.dark);
    }
    fg.set(fx, fy, p.hoof);
  }

  paceLeg(8, by + 3, Math.PI, true, false);
  paceLeg(14, by + 3, Math.PI, true, true);

  const tailWave = Math.round(Math.sin(stride) * 0.8);
  fg.line(5, by + 1, 4 + tailWave, by + 4, p.dark);
  fg.set(4 + tailWave, by + 4, p.tuft);

  drawBactrianCamelBodyAndHumps(fg, p, 10.0, by, { sway });

  paceLeg(7, by + 3, 0, false, false);
  paceLeg(13, by + 3, 0, false, true);

  drawBactrianCamelNeckAndHead(
    fg,
    p,
    10.0,
    by,
    18 + Math.round(sway * 0.25),
    by - 5 + Math.round(sway * 0.5),
    {
      blink: frame === 11,
    }
  );

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelBactrianGraze(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.camelBactrian;

  // Feet planted at y=20: lower muzzle to browse, pause to chew, then lift head.
  // No food drawn.
  const by = 13.0;

  [8, 14].forEach((x) => {
    fg.line(x, by + 3, x, 19, p.dark);
    fg.set(x, 20, p.hoof);
  });

  fg.line(5, by + 1, 4, by + 4, p.dark);
  fg.set(4, by + 4, p.tuft);

  drawBactrianCamelBodyAndHumps(fg, p, 10.0, by, {
    breath: frame >= 5 && frame <= 8 ? 0.3 : 0,
  });

  [7, 13].forEach((x, idx) => {
    fg.line(x, by + 3, x, 19, p.mid);
    fg.set(x, by + 3, idx === 1 ? p.mane : p.dark);
    fg.set(x + (idx === 1 ? 1 : -1), by + 3, idx === 1 ? p.maneDark : p.dark);
    fg.set(x, 20, p.hoof);
  });

  let hx = 18.0;
  let hy = 8.0;
  let dipY = 2;
  let chew = 0;
  let earFlick = 0;
  let blink = false;
  let grazing = false;

  if (frame === 0) {
    hx = 18.0;
    hy = 8.1;
  } else if (frame === 1) {
    hx = 18.4;
    hy = 10.6;
    dipY = 2;
  } else if (frame === 2) {
    hx = 18.8;
    hy = 13.8;
    dipY = 3;
    grazing = true;
  } else if (frame === 3) {
    hx = 18.8;
    hy = 16.4;
    dipY = 4;
    grazing = true;
  } else if (frame === 4) {
    // Low browse reach
    hx = 18.6;
    hy = 17.0;
    dipY = 4;
    grazing = true;
  } else if (frame === 5) {
    // Pause & chew beat 1
    hx = 18.7;
    hy = 16.4;
    dipY = 4;
    grazing = true;
  } else if (frame === 6) {
    // Pause & chew beat 2
    hx = 18.6;
    hy = 17.0;
    dipY = 4;
    chew = 1;
    grazing = true;
  } else if (frame === 7) {
    // Pause & chew beat 3
    hx = 18.7;
    hy = 16.3;
    dipY = 4;
    blink = true;
    grazing = true;
  } else if (frame === 8) {
    // Pause & chew beat 4
    hx = 18.6;
    hy = 17.0;
    dipY = 4;
    chew = 1;
    grazing = true;
  } else if (frame === 9) {
    // Begin lifting head
    hx = 18.7;
    hy = 14.8;
    dipY = 3;
    grazing = true;
  } else if (frame === 10) {
    // Lifting neck
    hx = 18.4;
    hy = 11.4;
    dipY = 2;
  } else if (frame === 11) {
    // Almost upright
    hx = 18.1;
    hy = 8.8;
  } else if (frame === 12) {
    // Upright finish-chew
    hx = 18.0;
    hy = 8.3;
    chew = 1;
  } else if (frame === 13) {
    hx = 18.0;
    hy = 8.0;
    earFlick = -1;
  } else if (frame === 14) {
    hx = 18.0;
    hy = 8.2;
    chew = 1;
  } else {
    // Frame 15 settles cleanly into frame 0
    hx = 18.0;
    hy = 8.1;
    blink = true;
  }

  drawBactrianCamelNeckAndHead(fg, p, 10.0, by, hx, hy, {
    dipY,
    chew,
    earFlick,
    blink,
    grazing,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelBactrianRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.camelBactrian;

  // Low, settled kneel ONLY (no transition into or out of the pose).
  // Folded legs tucked at y=20, relaxed neck, subtle breathing, both humps visible.
  let breath = 0;
  if (frame >= 1 && frame <= 3) breath = 0.3;
  else if (frame >= 4 && frame <= 7) breath = 0.7;
  else if (frame >= 8 && frame <= 11) breath = 0.3;

  const blink = frame === 5 || frame === 6 || frame === 14 || frame === 15;
  const earFlick = frame === 10 ? -1 : 0;
  const chew = frame === 7 || frame === 9 ? 1 : 0;
  const by = 15.4;

  // Far folded kneeling legs
  fg.line(7, by + 2, 9, 19, p.dark);
  fg.set(6, 20, p.hoof);
  fg.line(13, by + 2, 12, 19, p.dark);
  fg.set(14, 20, p.hoof);

  // Resting tail
  fg.line(5, by + 1, 4, 19, p.dark);
  fg.set(4, 19, p.tuft);

  drawBactrianCamelBodyAndHumps(fg, p, 10.0, by, { breath });

  // Near folded kneeling legs tucked beneath stocky belly
  fg.line(6, by + 2, 8, 19, p.mid);
  fg.line(8, 19, 6, 20, p.mid);
  fg.set(6, 20, p.hoof);

  fg.line(13, by + 2, 15, 19, p.mid);
  fg.line(15, 19, 12, 20, p.mid);
  fg.set(12, 20, p.hoof);

  // Relaxed thick shaggy neck & head
  drawBactrianCamelNeckAndHead(fg, p, 10.0, by, 18, by - 4 - breath * 0.25, {
    earFlick,
    blink,
    chew,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelBactrianFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WPAL.camelBactrian;

  // Forceful escape run matching Arabian flee timing (8-frame stride x2),
  // with extended strides, visible body lift, and heavier Bactrian silhouette.
  const sub = frame % 8;
  const second = frame >= 8;

  let by = 12.6;
  let stretch = 0;
  let frX = 8;
  let frY = 20;
  let ffX = 14;
  let ffY = 20;
  let nrX = 7;
  let nrY = 20;
  let nfX = 13;
  let nfY = 20;
  let hx = 19.0;
  let hy = 10.2;

  if (sub === 0) {
    // Gathered coil
    by = 13.2;
    frX = 10;
    nrX = 9;
    ffX = 13;
    ffY = 19;
    nfX = 14;
    nfY = 19;
    hx = 18.7;
    hy = 10.6;
  } else if (sub === 1) {
    // Hind push-off & neck lunging forward
    by = 12.2;
    stretch = 0.45;
    frX = 5;
    nrX = 4;
    ffX = 17;
    ffY = 17;
    nfX = 16;
    nfY = 18;
    hx = 19.1;
    hy = 9.9;
  } else if (sub === 2) {
    // Extended suspension stride (visible body lift)
    by = 11.4;
    stretch = 0.75;
    frX = 4;
    frY = 18;
    nrX = 3;
    nrY = 19;
    ffX = 18;
    ffY = 17;
    nfX = 17;
    nfY = 18;
    hx = 19.2;
    hy = 9.6;
  } else if (sub === 3) {
    // Peak extended sprint reach
    by = 11.2;
    stretch = 0.85;
    frX = 3;
    frY = 17;
    nrX = 4;
    nrY = 18;
    ffX = 18;
    ffY = 18;
    nfX = 17;
    nfY = 19;
    hx = 19.2;
    hy = 9.6;
  } else if (sub === 4) {
    // Front leg reach down to ground
    by = 12.1;
    stretch = 0.45;
    frX = 5;
    frY = 19;
    nrX = 6;
    nrY = 19;
    ffX = 17;
    ffY = 20;
    nfX = 16;
    nfY = 20;
    hx = 19.0;
    hy = 10.3;
  } else if (sub === 5) {
    // Forefoot plant catch
    by = 12.9;
    frX = 8;
    frY = 19;
    nrX = 9;
    nrY = 19;
    ffX = 16;
    ffY = 20;
    nfX = 15;
    nfY = 20;
    hx = 18.8;
    hy = 10.7;
  } else if (sub === 6) {
    // Gathered pass underneath
    by = 13.3;
    frX = 11;
    nrX = 10;
    ffX = 13;
    nfX = 12;
    hx = 18.7;
    hy = 10.9;
  } else {
    // Spring load into next stride
    by = 13.2;
    frX = 10;
    nrX = 9;
    ffX = 15;
    ffY = 19;
    nfX = 14;
    nfY = 19;
    hx = 18.8;
    hy = 10.6;
  }

  const drawFleeLeg = (
    hipX: number,
    fx: number,
    fy: number,
    far: boolean,
    front: boolean
  ) => {
    fg.line(hipX, by + 3, fx, fy - 1, far ? p.dark : p.mid);
    if (!far) {
      fg.set(hipX, Math.round(by + 3), front ? p.mane : p.dark);
    }
    fg.set(fx, fy, p.hoof);
  };

  drawFleeLeg(8, frX, frY, true, false);
  drawFleeLeg(14, ffX, ffY, true, true);

  // Trailing urgent tail
  const tailY = by + 3 + (sub === 2 || sub === 3 ? -1 : 0);
  fg.line(5, by + 1, 3, tailY, p.dark);
  fg.set(3, tailY, p.tuft);

  drawBactrianCamelBodyAndHumps(fg, p, 10.0, by, { stretch });

  drawFleeLeg(7, nrX, nrY, false, false);
  drawFleeLeg(13, nfX, nfY, false, true);

  // Forward-reaching thick shaggy neck & pinned ear
  drawBactrianCamelNeckAndHead(fg, p, 10.0, by, hx, hy, {
    dipY: 0,
    earBack: true,
    blink: second && sub === 3,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawScorpionLegs(
  fg: PixelGrid,
  p: typeof WPAL.scorpion,
  offsets: [number, number, number] = [0, 0, 0],
  lift: [number, number, number] = [0, 0, 0]
) {
  // Three clean, distinct desert legs anchored around y=13 (no visual noise)
  const anchors = [5, 7, 9];
  for (let i = 0; i < 3; i++) {
    const hipX = anchors[i];
    const footX = hipX - 1 + offsets[i];
    const footY = 13 + lift[i];
    fg.set(hipX, 11, p.dark);
    fg.set(hipX, 12 + lift[i], p.dark);
    fg.set(footX, footY, p.dark);
  }
}

function drawScorpionBody(
  fg: PixelGrid,
  p: typeof WPAL.scorpion,
  bx: number,
  by: number
) {
  const rx = Math.round(bx);
  const ry = Math.round(by);
  // Low segmented carapace
  fg.ellipse(bx, by, 3.2, 1.4, p.mid);
  fg.set(rx - 1, ry - 1, p.lit);
  fg.set(rx, ry - 1, p.dark);
  fg.set(rx + 1, ry - 1, p.lit);
  fg.set(rx + 2, ry - 1, p.eye);
}

function drawScorpionPincers(
  fg: PixelGrid,
  p: typeof WPAL.scorpion,
  mode:
    | 'ready'
    | 'twitchFar'
    | 'twitchNear'
    | 'feedPull'
    | 'feedMouth'
    | 'feedNibble'
    | 'rest'
    | 'restLow'
    | 'flee'
    | 'fleeTight'
    | 'attackBrace',
  bx = 7.5,
  by = 10
) {
  const ox = Math.round(bx + 2.5); // 10 when bx=7.5
  const oy = Math.round(by); // 10 when by=10

  if (mode === 'feedPull') {
    // Drawing both pincers inward toward the mouth
    fg.line(ox, oy - 1, ox + 1, oy - 2, p.lit);
    fg.set(ox + 2, oy - 2, p.mid);
    fg.line(ox, oy + 1, ox + 1, oy + 1, p.lit);
    fg.set(ox + 2, oy + 1, p.dark);
  } else if (mode === 'feedMouth' || mode === 'feedNibble') {
    // Both pincers tucked right in front of the mouth
    const pinch = mode === 'feedNibble' ? 0 : 1;
    fg.set(ox, oy - 1, p.lit);
    fg.set(ox + 1, oy - 1 - pinch, p.mid);
    fg.set(ox, oy + 1, p.lit);
    fg.set(ox + 1, oy + 1, p.dark);
  } else if (mode === 'rest' || mode === 'restLow') {
    // Relaxed, lowered pincers resting near body height (above y=13 foot row)
    const dy = mode === 'restLow' ? 1 : 0;
    fg.line(ox, oy - 1, ox + 1, oy - 1 + dy, p.mid);
    fg.set(ox + 2, oy - 1 + dy, p.dark);
    fg.line(ox, oy + 1, ox + 1, oy + 1, p.mid);
    fg.set(ox + 2, oy + 1, p.dark);
  } else if (mode === 'flee' || mode === 'fleeTight') {
    // Tighter, streamlined pincers clamped close to head
    const reach = mode === 'fleeTight' ? 0 : 1;
    fg.line(ox, oy - 1, ox + 1 + reach, oy - 1, p.lit);
    fg.set(ox + 2 + reach, oy - 1, p.mid);
    fg.line(ox, oy + 1, ox + 1 + reach, oy + 1, p.lit);
    fg.set(ox + 2 + reach, oy + 1, p.dark);
  } else if (mode === 'attackBrace') {
    // Pincers braced slightly lower & open while tail strikes overhead
    fg.line(ox, oy, ox + 1, oy - 1, p.lit);
    fg.set(ox + 2, oy - 1, p.mid);
    fg.line(ox, oy + 1, ox + 2, oy + 2, p.lit);
    fg.set(ox + 3, oy + 2, p.dark);
  } else {
    // Ready / Idle / Roam: two clearly separated visible pincers (upper y~7..8, lower y~11..12)
    const farDy = mode === 'twitchFar' ? -1 : 0;
    const nearDy = mode === 'twitchNear' ? -1 : 0;
    // Far (upper) pincer
    fg.line(ox, oy - 1, ox + 2, oy - 2 + farDy, p.lit);
    fg.set(ox + 3, oy - 3 + farDy, p.mid);
    fg.set(ox + 3, oy - 2 + farDy, p.dark);
    // Near (lower) pincer
    fg.line(ox, oy + 1, ox + 2, oy + 1 + nearDy, p.lit);
    fg.set(ox + 3, oy + 1 + nearDy, p.mid);
    fg.set(ox + 3, oy + 2 + nearDy, p.dark);
  }
}

function drawScorpionTail(
  fg: PixelGrid,
  p: typeof WPAL.scorpion,
  pts: Array<[number, number]>,
  stinger: [number, number]
) {
  for (let i = 0; i < pts.length - 1; i++) {
    const col = i === 0 ? p.dark : i === pts.length - 2 ? p.lit : p.mid;
    fg.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], col);
  }
  const tip = pts[pts.length - 1];
  fg.set(tip[0], tip[1], p.lit);
  fg.set(stinger[0], stinger[1], p.stinger);
}

function drawAnimalScorpionIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.scorpion;

  // Stand still with planted feet, small pincer twitch & subtle tail adjustment.
  drawScorpionLegs(fg, p);

  const pincerMode =
    frame === 3 || frame === 4
      ? 'twitchNear'
      : frame === 12 || frame === 13
        ? 'twitchFar'
        : 'ready';
  drawScorpionPincers(fg, p, pincerMode);
  drawScorpionBody(fg, p, 7.5, 10);

  const tailAdj = frame >= 7 && frame <= 10 ? 1 : 0;
  drawScorpionTail(
    fg,
    p,
    [
      [4, 10],
      [3, 7],
      [5 + tailAdj, 4],
      [6 + tailAdj, 4],
    ],
    [7 + tailAdj, 5]
  );

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalScorpionRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.scorpion;

  // Steady scuttle adapted from the existing walk cycle:
  // alternating leg groups, pincers forward, slight tail sway, looped in place.
  const step = frame % 4;
  const sway = frame % 8 >= 2 && frame % 8 <= 5 ? -1 : 0;
  const bob = step === 1 || step === 3 ? -1 : 0;

  if (step === 0) {
    drawScorpionLegs(fg, p, [0, 0, 0], [-1, 0, -1]);
  } else if (step === 1) {
    drawScorpionLegs(fg, p, [1, -1, 1], [0, -1, 0]);
  } else if (step === 2) {
    drawScorpionLegs(fg, p, [0, 0, 0], [0, -1, 0]);
  } else {
    drawScorpionLegs(fg, p, [-1, 1, -1], [-1, 0, -1]);
  }

  drawScorpionPincers(fg, p, step === 2 ? 'twitchFar' : 'ready');
  drawScorpionBody(fg, p, 7.5, 10);

  drawScorpionTail(
    fg,
    p,
    [
      [4, 10],
      [3, 7 + bob],
      [5 + (sway < 0 ? 1 : 0), 4 + bob],
      [6 + (sway < 0 ? 1 : 0), 4 + bob],
    ],
    [7 + (sway < 0 ? 1 : 0), 5 + bob]
  );

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalScorpionFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.scorpion;

  // Keep body low and feet planted; bring pincers inward toward mouth, pause, then repeat.
  // No prey or food drawn.
  drawScorpionLegs(fg, p);

  const lowDip = frame >= 3 && frame <= 8 ? 0.5 : 0;
  let mode:
    | 'ready'
    | 'feedPull'
    | 'feedMouth'
    | 'feedNibble' = 'ready';
  if (frame === 1 || frame === 2 || frame === 9 || frame === 10) {
    mode = 'feedPull';
  } else if (frame === 3 || frame === 4 || frame === 7 || frame === 8) {
    mode = 'feedMouth';
  } else if (frame === 5 || frame === 6) {
    mode = 'feedNibble';
  }
  drawScorpionPincers(fg, p, mode, 7.5, 10 + lowDip);
  drawScorpionBody(fg, p, 7.5, 10 + lowDip);

  const tailRelax = frame >= 3 && frame <= 8 ? 1 : 0;
  drawScorpionTail(
    fg,
    p,
    [
      [4, 10],
      [3, 7 + tailRelax],
      [5, 5 + tailRelax],
      [6, 5 + tailRelax],
    ],
    [7, 6 + tailRelax]
  );

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalScorpionRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.scorpion;

  // Settled, low posture ONLY: relaxed pincers, tail curled closer to body, subtle motion.
  // Distinct from alert idle.
  const settle = frame >= 4 && frame <= 9 ? 1 : 0;
  const breath = frame >= 5 && frame <= 10 ? 0.4 : 0;

  // Tucked resting legs along y=13
  [5, 7, 9].forEach((lx) => {
    fg.set(lx, 12, p.dark);
    fg.set(lx - 1, 13, p.dark);
  });

  drawScorpionPincers(fg, p, settle ? 'restLow' : 'rest', 7.5, 11);
  drawScorpionBody(fg, p, 7.5, 11 + breath * 0.2);

  // Tail curled low & close over the back (distinctly lower than alert idle y=4..5)
  drawScorpionTail(
    fg,
    p,
    [
      [4, 11],
      [3, 9],
      [4, 7],
      [6, 7],
    ],
    [7, 8]
  );

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalScorpionFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.scorpion;

  // Quick, low escape scuttle: lower crouched posture (by=11), tighter pincers,
  // swept-back streamlined tail, and faster 2-frame alternating leg scramble.
  const fast = frame % 2;
  const sub = frame % 4;
  const dartX = sub === 1 || sub === 2 ? 0.5 : 0;

  if (fast === 0) {
    drawScorpionLegs(fg, p, [-1, 1, -1], [-1, 0, -1]);
  } else {
    drawScorpionLegs(fg, p, [1, -1, 1], [0, -1, 0]);
  }

  drawScorpionPincers(
    fg,
    p,
    sub === 1 || sub === 3 ? 'fleeTight' : 'flee',
    7.5 + dartX,
    11
  );
  drawScorpionBody(fg, p, 7.5 + dartX, 11);

  // Lower, streamlined swept-back tail for speed
  const tailBob = fast === 0 ? 0 : -1;
  drawScorpionTail(
    fg,
    p,
    [
      [4, 11],
      [2, 9],
      [3, 7 + tailBob],
      [5, 6 + tailBob],
    ],
    [6, 7 + tailBob]
  );

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalScorpionAttack(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.scorpion;

  // Play-once 16-frame sting attack with feet anchored at y=13:
  // Raise tail high (1..3), quick overhead sting (4..6), recoil & return to ready pose (7..15).
  drawScorpionLegs(fg, p);

  let bx = 7.5;
  let pts: Array<[number, number]> = [
    [4, 10],
    [3, 7],
    [5, 4],
    [6, 4],
  ];
  let stinger: [number, number] = [7, 5];
  let pincerMode: 'ready' | 'attackBrace' = 'ready';

  if (frame === 1) {
    // Begin raising tail back
    bx = 7.2;
    pts = [
      [4, 10],
      [2, 7],
      [4, 3],
      [5, 3],
    ];
    stinger = [6, 4];
    pincerMode = 'attackBrace';
  } else if (frame === 2) {
    // High wind-up coil
    bx = 7.0;
    pts = [
      [4, 10],
      [2, 6],
      [3, 2],
      [5, 2],
    ];
    stinger = [6, 2];
    pincerMode = 'attackBrace';
  } else if (frame === 3) {
    // Peak cocked coil before strike
    bx = 7.0;
    pts = [
      [4, 10],
      [2, 6],
      [3, 2],
      [4, 2],
    ];
    stinger = [5, 2];
    pincerMode = 'attackBrace';
  } else if (frame === 4) {
    // Rapid forward overhead whip
    bx = 8.0;
    pts = [
      [5, 9],
      [5, 6],
      [7, 3],
      [10, 4],
    ];
    stinger = [11, 5];
    pincerMode = 'attackBrace';
  } else if (frame === 5) {
    // Full sting thrust forward
    bx = 8.4;
    pts = [
      [5, 9],
      [6, 6],
      [9, 4],
      [12, 5],
    ];
    stinger = [13, 6];
    pincerMode = 'attackBrace';
  } else if (frame === 6) {
    // Follow-through sting extension
    bx = 8.2;
    pts = [
      [5, 9],
      [6, 6],
      [9, 4],
      [11, 5],
    ];
    stinger = [12, 6];
    pincerMode = 'attackBrace';
  } else if (frame === 7) {
    // Snap recoil
    bx = 7.8;
    pts = [
      [5, 10],
      [4, 6],
      [7, 4],
      [9, 4],
    ];
    stinger = [10, 5];
    pincerMode = 'attackBrace';
  } else if (frame === 8) {
    // Pulling back
    bx = 7.5;
    pts = [
      [4, 10],
      [3, 7],
      [6, 4],
      [7, 4],
    ];
    stinger = [8, 5];
    pincerMode = 'attackBrace';
  } else if (frame === 9 || frame === 10) {
    // Settle overhead arc
    pts = [
      [4, 10],
      [3, 7],
      [5, 4],
      [7, 4],
    ];
    stinger = [8, 5];
  } else if (frame === 11 || frame === 12) {
    pts = [
      [4, 10],
      [3, 7],
      [5, 4],
      [6, 4],
    ];
    stinger = [7, 4];
  }

  drawScorpionPincers(fg, p, pincerMode, bx, 10);
  drawScorpionBody(fg, p, bx, 10);
  drawScorpionTail(fg, p, pts, stinger);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalPenguinIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.penguin;

  // Stand upright with feet planted at y=13 and flippers relaxed; brief blink & gentle head tilt.
  // Frame 15 settles back with a blink recovery so frame 15 -> frame 0 loops smoothly without duplicating frame 0.
  const tilt = frame >= 8 && frame <= 12 ? 1 : 0;
  const blink = frame === 3 || frame === 4 || frame === 15;
  const inhale = frame >= 5 && frame <= 9;

  fg.set(6, 13, p.beak);
  fg.set(9, 13, p.beak);

  const by = 9;
  fg.ellipse(8, by, 2.7, 3.2, p.mid);
  fg.ellipse(8, by - 1, 2.1, 2.1, p.lit);
  fg.ellipse(8.5, by + 0.6, 1.8, 2.2, p.belly);
  if (inhale) {
    // Subtle chest expansion on inhale
    fg.set(10, by - 1, p.belly);
  }
  fg.set(8.5, by + 2, p.bellyShade);

  // Relaxed flippers resting along sides
  fg.set(5, by, p.dark);
  fg.set(5, by + 1, p.dark);
  fg.set(11, by, p.dark);
  fg.set(11, by + 1, p.dark);

  // Upright head with brief tilt/nod
  const hy = 5 + tilt;
  fg.ellipse(8, hy, 2.0, 1.8, p.mid);
  fg.set(7, hy - 1, p.lit);
  fg.set(9, hy, blink ? p.dark : p.eye);
  fg.set(11, hy, p.beak);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalPenguinRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.penguin;

  // Relaxed waddle adapted from existing walk cycle (8-frame stride x2 across 16 frames):
  // alternating footfalls and gentle side-to-side sway, looped in place.
  const step = frame % 8;
  const tilt = step < 4 ? -1 : 1;
  const bob = step === 1 || step === 2 || step === 5 || step === 6 ? -1 : 0;
  const swayX = step === 1 || step === 2 ? -0.4 : step === 5 || step === 6 ? 0.4 : 0;
  const blink = frame === 11;

  fg.set(6, step < 4 ? 12 : 13, p.beak);
  fg.set(9, step < 4 ? 13 : 12, p.beak);

  const by = 9 + bob;
  const bx = 8 + swayX;
  fg.ellipse(bx, by, 2.7, 3.2, p.mid);
  fg.ellipse(bx, by - 1, 2.1, 2.1, p.lit);
  fg.ellipse(bx + 0.5, by + 0.6, 1.8, 2.2, p.belly);
  fg.set(bx + 0.5, by + 2, p.bellyShade);

  // Balancing flippers swaying gently with the waddle, attached cleanly to shoulders
  const leftFlipX = Math.round(bx) - 3;
  const rightFlipX = Math.round(bx) + 3;
  fg.set(leftFlipX, by + (tilt < 0 ? -1 : 0), p.dark);
  fg.set(leftFlipX, by + (tilt < 0 ? 0 : 1), p.dark);
  fg.set(rightFlipX, by + (tilt > 0 ? -1 : 0), p.dark);
  fg.set(rightFlipX, by + (tilt > 0 ? 0 : 1), p.dark);

  // Head + connected orange beak
  const hx = Math.round(bx);
  const hy = 5 + bob;
  fg.ellipse(hx, hy, 2.0, 1.8, p.mid);
  fg.set(hx - 1, hy - 1, p.lit);
  fg.set(hx + 1, hy, blink ? p.dark : p.eye);
  fg.set(hx + 3, hy, p.beak);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalPenguinSlide(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.penguin;

  // Low belly slide ONLY (no standing, tipping, or popping up; no snow particles or baked shadows).
  // Body centered in cell with feet trailing and flippers held slightly out for balance.
  const kick = Math.floor(frame / 2) % 2;
  const glideBob = frame % 8 >= 2 && frame % 8 <= 5 ? -1 : 0;
  const blink = frame === 7 || frame === 14;

  // Trailing orange feet attached smoothly at tail end
  fg.set(3, 11 + glideBob + (kick ? 0 : -1), p.beak);
  fg.set(4, 11 + glideBob + (kick ? 1 : 0), p.beak);

  // Sleek horizontal belly-slide torso centered in cell
  const by = 10 + glideBob;
  fg.ellipse(7.5, by + 0.3, 3.6, 1.8, p.mid);
  fg.ellipse(7.0, by - 0.3, 2.7, 1.0, p.lit);
  fg.line(5, by + 2, 10, by + 2, p.belly);
  fg.set(7, by + 2, p.bellyShade);

  // Flipper angled back/out for balance
  fg.set(7, by + 1, p.dark);
  fg.set(6, by + 1 + (kick ? 1 : 0), p.dark);
  fg.set(8, by, p.dark);

  // Raised head peeking forward
  const hx = 11;
  const hy = 9 + glideBob;
  fg.ellipse(hx, hy, 1.8, 1.6, p.mid);
  fg.set(hx - 1, hy - 1, p.lit);
  fg.set(hx + 1, hy, blink ? p.dark : p.eye);
  fg.set(hx + 2, hy + 1, p.belly);
  fg.set(13, hy, p.beak);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalPenguinFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.penguin;

  // Keep feet planted at y=13; dip beak, lift head, and make a small swallowing motion.
  // No food drawn. Frame 15 ends with a soft blink-settle so 15 -> 0 flows cleanly.
  let hx = 8;
  let hy = 5;
  let bx = 8.0;
  let by = 9.0;
  let beakX = 11;
  let beakY = 5;
  let gulp = false;
  let blink = false;
  let dipLean = false;

  if (frame === 1) {
    hx = 9;
    hy = 6;
    bx = 8.3;
    by = 9.2;
    beakX = 12;
    beakY = 6;
  } else if (frame === 2) {
    hx = 10;
    hy = 7;
    bx = 8.5;
    by = 9.5;
    beakX = 13;
    beakY = 8;
    dipLean = true;
  } else if (frame === 3 || frame === 5) {
    // Low beak dip
    hx = 10;
    hy = 8;
    bx = 8.6;
    by = 9.6;
    beakX = 13;
    beakY = 9;
    dipLean = true;
  } else if (frame === 4) {
    hx = 10;
    hy = 8;
    bx = 8.7;
    by = 9.7;
    beakX = 13;
    beakY = 10;
    dipLean = true;
  } else if (frame === 6) {
    // Lifting head back up
    hx = 9;
    hy = 6;
    bx = 8.3;
    by = 9.3;
    beakX = 12;
    beakY = 6;
  } else if (frame === 7) {
    hx = 8;
    hy = 5;
    bx = 8.1;
    by = 9.1;
    beakX = 11;
    beakY = 5;
  } else if (frame === 8 || frame === 11) {
    // Tipping head slightly up for swallow
    hx = 8;
    hy = 4;
    beakX = 11;
    beakY = 4;
  } else if (frame === 9 || frame === 10) {
    // Small swallowing motion (head tilted up + throat gulp pulse)
    hx = 8;
    hy = 4;
    beakX = 11;
    beakY = 3;
    gulp = true;
    blink = frame === 10;
  } else if (frame === 12) {
    hx = 8;
    hy = 5;
    beakX = 11;
    beakY = 4;
  } else if (frame === 15) {
    blink = true;
  }

  fg.set(6, 13, p.beak);
  fg.set(9, 13, p.beak);

  fg.ellipse(bx, by, 2.7, 3.1, p.mid);
  fg.ellipse(bx, by - 1, 2.1, 2.1, p.lit);
  fg.ellipse(bx + 0.5, by + 0.6, 1.8, 2.1, p.belly);
  fg.set(bx + 0.5, by + 2, p.bellyShade);
  if (gulp) {
    fg.set(Math.round(bx + 1.5), Math.round(by - 2), p.belly);
  }

  // Flippers attached snugly to flanks, angling back slightly during deep dip
  const bxi = Math.round(bx);
  const byi = Math.round(by);
  if (dipLean) {
    fg.set(bxi - 3, byi, p.dark);
    fg.set(bxi - 3, byi + 1, p.dark);
    fg.set(bxi + 2, byi + 1, p.dark);
  } else {
    fg.set(bxi - 3, byi, p.dark);
    fg.set(bxi - 3, byi + 1, p.dark);
    fg.set(bxi + 3, byi, p.dark);
    fg.set(bxi + 3, byi + 1, p.dark);
  }

  fg.ellipse(hx, hy, 2.0, 1.8, p.mid);
  fg.set(hx - 1, hy - 1, p.lit);
  fg.set(hx + 1, hy, blink ? p.dark : p.eye);
  // Keep dipped or upturned beak seamlessly attached to the face
  if (beakY < hy) {
    fg.set(beakX - 1, beakY + 1, p.mid);
    fg.set(beakX - 1, beakY, p.mid);
  } else if (beakY > hy) {
    fg.set(beakX - 1, beakY - 1, p.mid);
    fg.set(beakX - 1, beakY, p.mid);
  }
  fg.set(beakX, beakY, p.beak);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalPenguinRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.penguin;

  // Settled, low resting pose ONLY (no transitions into/out of pose):
  // clearly lower than idle (head hy=7 vs 5, settled body) and still, unlike horizontal slide.
  const inhale = frame >= 4 && frame <= 10;
  const blink = (frame >= 5 && frame <= 7) || frame >= 13;

  const by = 10.4;
  fg.ellipse(8, by, 2.9, 2.3, p.mid);
  fg.ellipse(8, by - 0.8, 2.2, 1.5, p.lit);
  fg.ellipse(8.5, by + 0.5, 2.0, 1.7, p.belly);
  if (inhale) {
    // Gentle side/chest breathing without covering tucked feet
    fg.set(11, 10, p.mid);
    fg.set(5, 10, p.mid);
    fg.set(10, 10, p.belly);
  }
  fg.set(8.5, 12, p.bellyShade);

  // Relaxed flippers resting snugly at sides
  fg.set(5, 11, p.dark);
  fg.set(5, 12, p.dark);
  fg.set(11, 11, p.dark);
  fg.set(11, 12, p.dark);

  // Tucked feet visible beneath settled belly at y=13
  fg.set(6, 13, p.beak);
  fg.set(10, 13, p.beak);

  // Head nestled low on shoulders (integer hy=7 so beak connects cleanly)
  const hy = 7;
  fg.ellipse(8, hy, 2.0, 1.7, p.mid);
  fg.set(7, hy - 1, p.lit);
  fg.set(9, hy, blink ? p.dark : p.eye);
  fg.set(11, hy, p.beak);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalPenguinFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.penguin;

  // Hurried upright scurry with forward lean, quick short steps (4-beat x4),
  // and flippers held out for balance. Distinct from relaxed waddle & belly slide.
  const step = frame % 4;
  const bob = step === 1 || step === 3 ? -1 : 0;

  // Forward-leaning upright body
  const by = 9 + bob * 0.5;
  fg.ellipse(8.2, by, 2.6, 2.8, p.mid);
  fg.ellipse(8.4, by - 1, 2.0, 1.9, p.lit);
  fg.ellipse(9.0, by + 0.4, 1.6, 2.0, p.belly);
  fg.set(8.8, by + 2, p.bellyShade);

  // Flippers held wide out for balance, anchored cleanly to shoulders (no floating gap)
  const fy = Math.round(by) - 1;
  if (step < 2) {
    fg.set(5, fy, p.dark);
    fg.set(4, fy, p.dark);
    fg.set(11, fy + 1, p.dark);
    fg.set(12, fy + 1, p.dark);
  } else {
    fg.set(5, fy + 1, p.dark);
    fg.set(4, fy + 1, p.dark);
    fg.set(11, fy, p.dark);
    fg.set(12, fy, p.dark);
  }

  // Quick, short alternating steps anchored at y=13 (drawn after torso so both stay crisp)
  if (step === 0) {
    fg.set(6, 13, p.beak);
    fg.set(10, 12, p.beak);
  } else if (step === 1) {
    fg.set(7, 12, p.beak);
    fg.set(9, 13, p.beak);
  } else if (step === 2) {
    fg.set(6, 12, p.beak);
    fg.set(9, 13, p.beak);
  } else {
    fg.set(6, 13, p.beak);
    fg.set(9, 12, p.beak);
  }

  // Head leaned forward & alert
  const hx = 9;
  const hy = 5 + (step === 1 || step === 3 ? 0 : 0);
  fg.ellipse(hx, hy, 2.0, 1.7, p.mid);
  fg.set(hx - 1, hy - 1, p.lit);
  fg.set(hx + 1, hy, frame === 11 ? p.dark : p.eye);
  fg.set(12, hy, p.beak);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalPenguinSwim(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.penguin;

  // Streamlined, horizontal swim centered in cell (no bubbles or wakes).
  // Smooth 8-frame flipper stroke & hydro-glide x2 across 16 frames.
  const sub = frame % 8;
  const wave = Math.sin((sub / 8) * Math.PI * 2);
  const bodyY = Math.round(8.2 + wave * 0.6);
  const footKick = sub % 4 < 2 ? 0 : 1;
  const blink = frame === 11;

  // Streamlined trailing webbed feet attached cleanly at tail end
  fg.set(3, bodyY, p.beak);
  fg.set(2, bodyY + (footKick ? 0 : 1), p.beak);
  fg.set(3, bodyY + (footKick ? 0 : 1), p.beak);

  // Sleek horizontal torpedo body centered in cell
  fg.ellipse(7.5, bodyY, 3.7, 1.7, p.mid);
  fg.ellipse(7.2, bodyY - 0.6, 2.8, 0.9, p.lit);
  fg.line(5, bodyY + 1, 10, bodyY + 1, p.belly);
  fg.set(7, bodyY + 1, p.bellyShade);

  // Streamlined forward head aligned with body axis (rx=2.0 keeps beak connected)
  const hx = 11;
  const hy = bodyY;
  fg.ellipse(hx, hy, 2.0, 1.5, p.mid);
  fg.set(hx - 1, hy - 1, p.lit);
  fg.set(hx + 1, hy, blink ? p.dark : p.eye);
  fg.set(hx + 1, hy + 1, p.belly);
  fg.set(14, hy, p.beak);

  // Readable 8-frame flipper stroke cycle extending out from body silhouette
  if (sub === 0) {
    // High forward reach
    fg.set(9, bodyY - 2, p.dark);
    fg.set(10, bodyY - 2, p.dark);
  } else if (sub === 1) {
    // Catch & downward entry
    fg.set(9, bodyY - 1, p.dark);
    fg.set(9, bodyY, p.dark);
  } else if (sub === 2) {
    // Power stroke sweeping cleanly below belly
    fg.set(8, bodyY + 2, p.dark);
    fg.set(8, bodyY + 3, p.dark);
  } else if (sub === 3) {
    // Deep sweep back
    fg.set(7, bodyY + 2, p.dark);
    fg.set(6, bodyY + 3, p.dark);
  } else if (sub === 4) {
    // Back push along lower flank
    fg.set(6, bodyY + 2, p.dark);
    fg.set(5, bodyY + 2, p.dark);
  } else if (sub === 5) {
    // Rear tuck & upper recovery
    fg.set(6, bodyY - 2, p.dark);
    fg.set(5, bodyY - 1, p.dark);
  } else if (sub === 6) {
    // Upper recovery forward
    fg.set(7, bodyY - 2, p.dark);
    fg.set(8, bodyY - 2, p.dark);
  } else {
    // Gliding forward toward catch
    fg.set(8, bodyY - 2, p.dark);
    fg.set(9, bodyY - 2, p.dark);
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

type SnowFoxEarPose = 'alert' | 'twitch' | 'forward' | 'pinned' | 'relaxed';

function drawSnowFoxLeg(
  fg: PixelGrid,
  p: typeof WPAL.snowFox,
  hipX: number,
  hipY: number,
  pawX: number,
  pawY: number,
  far: boolean
): void {
  const hx = Math.round(hipX);
  const hy = Math.round(hipY);
  const px = Math.round(pawX);
  const py = Math.round(pawY);
  const shaftCol = far ? p.dark : p.mid;
  fg.line(hx, hy, px, py, shaftCol);
  if (!far && py - hy >= 2) {
    fg.set(hx, hy, p.lit);
  }
  fg.set(px, py, p.paw);
}

function drawSnowFoxTail(
  fg: PixelGrid,
  p: typeof WPAL.snowFox,
  rumpX: number,
  rumpY: number,
  mode: 'low' | 'flick' | 'stream' | 'high' | 'dive',
  dy = 0
): void {
  const rx = Math.round(rumpX);
  const ry = Math.round(rumpY);

  if (mode === 'high') {
    // Arched brush for pounce apex, connected cleanly into rump
    fg.set(rx, ry, p.mid);
    fg.set(rx, ry - 1, p.lit);
    fg.set(rx - 1, ry, p.mid);
    fg.set(rx - 1, ry - 1, p.lit);
    fg.set(rx - 2, ry - 1, p.lit);
    fg.set(rx - 3, ry - 1, p.mid);
    fg.set(rx - 2, ry - 2, p.lit);
    fg.set(rx - 3, ry - 2, p.lit);
    fg.set(rx - 3, ry, p.dark);
    return;
  }

  if (mode === 'dive') {
    // Plume lifted vertically during nose-dive, connected cleanly into rump
    fg.set(rx, ry, p.mid);
    fg.set(rx, ry - 1, p.lit);
    fg.set(rx - 1, ry, p.mid);
    fg.set(rx - 1, ry - 1, p.lit);
    fg.set(rx - 1, ry - 2, p.lit);
    fg.set(rx - 2, ry - 2, p.mid);
    fg.set(rx - 2, ry - 3, p.lit);
    fg.set(rx - 1, ry - 3, p.dark);
    return;
  }

  if (mode === 'stream') {
    // Urgent flee tail streamed straight back low/level, bridged cleanly to rump
    fg.set(rx, ry, p.mid);
    fg.set(rx - 1, ry, p.lit);
    fg.ellipse(Math.max(3, rx - 2.2), ry, 1.8, 1.0, p.mid);
    fg.line(Math.max(2, rx - 3), ry - 1, rx - 1, ry - 1, p.lit);
    fg.line(Math.max(2, rx - 3), ry + 1, rx - 1, ry + 1, p.dark);
    fg.set(Math.max(2, rx - 3), ry, p.lit);
    return;
  }

  // Full bushy tail carried low (idle / roam / feed), connected cleanly at rump
  const tipDy = mode === 'flick' ? -1 : dy;
  fg.set(rx, ry, p.mid);
  fg.set(rx - 1, ry, p.mid);
  fg.set(rx - 1, ry + 1, p.mid);
  if (tipDy < 0) {
    fg.set(rx - 1, ry - 1, p.lit);
  }
  fg.ellipse(rx - 2.1, ry + 1 + tipDy * 0.4, 1.6, 1.1, p.mid);
  fg.set(rx - 2, ry + tipDy, p.lit);
  fg.set(rx - 3, ry + tipDy, p.lit);
  fg.set(rx - 3, ry + 1 + tipDy, p.lit);
  fg.set(rx - 2, ry + 2 + tipDy * 0.5, p.dark);
  fg.set(rx - 3, ry + 2 + tipDy * 0.5, p.paw);
}

function drawSnowFoxBody(
  fg: PixelGrid,
  p: typeof WPAL.snowFox,
  bx: number,
  by: number,
  opts?: { compact?: boolean; stretch?: boolean; chestPuff?: boolean }
): void {
  const rx = opts?.stretch ? 3.2 : opts?.compact ? 2.6 : 2.7;
  const ry = opts?.stretch ? 1.4 : 1.7;
  fg.ellipse(bx, by, rx, ry, p.mid);
  // Winter-white dorsal highlight
  fg.ellipse(bx, by - 0.7, rx - 0.5, 0.9, p.lit);
  // Underside cool blue-gray shading for crisp readability on snow
  fg.line(Math.round(bx - rx + 1), Math.round(by + 1), Math.round(bx + rx - 1), Math.round(by + 1), p.dark);
  // Fluffy white chest ruff in front
  fg.set(Math.round(bx + rx - 0.4), Math.round(by), p.lit);
  if (opts?.chestPuff) {
    fg.set(Math.round(bx + rx), Math.round(by), p.lit);
  }
}

function drawSnowFoxHead(
  fg: PixelGrid,
  p: typeof WPAL.snowFox,
  hx: number,
  hy: number,
  opts?: {
    ear?: SnowFoxEarPose;
    blink?: boolean;
    bite?: boolean;
    tiltDown?: boolean;
  }
): void {
  const rx = Math.round(hx);
  const ry = Math.round(hy);
  const ear = opts?.ear ?? 'alert';

  if (opts?.tiltDown) {
    // Nose-down foraging / dive head pose (tapered nose smoothly bridged)
    fg.ellipse(rx, ry, 1.8, 1.5, p.lit);
    fg.set(rx - 1, ry, p.mid);
    // Thick cheek fluff
    fg.set(rx - 1, ry + 1, p.lit);
    fg.set(rx, ry + 1, p.mid);
    // Tapered muzzle angled down toward snow
    fg.set(rx + 1, ry + 1, p.lit);
    fg.set(rx + 2, ry + 1, p.mid);
    fg.set(rx + 1, ry + 2, opts?.bite ? p.dark : p.mid);
    fg.set(rx + 2, ry + 2, p.nose);
    fg.set(rx + 1, ry, opts?.blink ? p.dark : p.eye);
    // Short triangular ears pitched forward/up
    fg.set(rx - 1, ry - 2, p.dark);
    fg.set(rx, ry - 2, p.lit);
    fg.set(rx - 1, ry - 3, p.mid);
    return;
  }

  // Cranium & thick snowy cheek fur (wider below eye, giving unmistakable fox wedge)
  fg.ellipse(rx, ry, 1.8, 1.5, p.lit);
  fg.set(rx - 1, ry + 1, p.lit);
  fg.set(rx, ry + 1, p.lit);
  fg.set(rx + 1, ry + 1, p.mid);
  fg.set(rx - 1, ry, p.mid);

  // Tapered narrow fox muzzle + small dark nose at tip
  fg.set(rx + 2, ry, p.lit);
  fg.set(rx + 3, ry, p.nose);
  if (opts?.bite) {
    fg.set(rx + 2, ry + 1, p.dark);
  }

  // Dark fox eye
  fg.set(rx + 1, ry - 1, opts?.blink ? p.dark : p.eye);

  // Short triangular ears (broad base, 2px tall max — never bunny/wolf)
  if (ear === 'pinned') {
    // Swept low & back for urgent flee
    fg.set(rx - 1, ry - 2, p.mid);
    fg.set(rx - 2, ry - 2, p.dark);
    fg.set(rx, ry - 2, p.lit);
  } else if (ear === 'twitch') {
    // Near ear tip twitches back slightly
    fg.set(rx - 1, ry - 2, p.lit);
    fg.set(rx, ry - 2, p.dark);
    fg.set(rx - 2, ry - 3, p.lit);
    fg.set(rx, ry - 3, p.mid);
  } else if (ear === 'forward') {
    // Alert predatory focus
    fg.set(rx - 1, ry - 2, p.dark);
    fg.set(rx, ry - 2, p.lit);
    fg.set(rx + 1, ry - 2, p.dark);
    fg.set(rx, ry - 3, p.lit);
  } else if (ear === 'relaxed') {
    fg.set(rx - 1, ry - 2, p.dark);
    fg.set(rx, ry - 2, p.lit);
  } else {
    // Standard short triangular fox ears
    fg.set(rx - 1, ry - 2, p.mid);
    fg.set(rx, ry - 2, p.lit);
    fg.set(rx + 1, ry - 2, p.dark);
    fg.set(rx - 1, ry - 3, p.lit);
  }
}

function drawAnimalFoxSnowIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.snowFox;

  // Alert standing pose with planted paws at y=13, small ear twitch, subtle breathing, and gentle low tail flick.
  // Frame 15 completes tail return / blink recovery so 15 -> 0 flows smoothly without duplicating frame 0.
  const breath = frame >= 4 && frame <= 9;
  const ear: SnowFoxEarPose =
    frame === 2 || frame === 3 || frame === 11 || frame === 12 ? 'twitch' : 'alert';
  const tailMode = frame === 6 || frame === 7 ? 'flick' : 'low';
  const tailDy = frame === 8 || frame === 15 ? -1 : 0;
  const blink = frame === 13 || frame === 15;

  const by = 10;
  drawSnowFoxLeg(fg, p, 6, by + 1, 6, 13, true);
  drawSnowFoxLeg(fg, p, 10, by + 1, 10, 13, true);

  drawSnowFoxTail(fg, p, 5, by, tailMode, tailDy);
  drawSnowFoxBody(fg, p, 8, by, { chestPuff: breath });

  drawSnowFoxLeg(fg, p, 5, by + 1, 5, 13, false);
  drawSnowFoxLeg(fg, p, 9, by + 1, 9, 13, false);

  drawSnowFoxHead(fg, p, 10, 7, { ear, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalFoxSnowRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.snowFox;

  // Quiet, light-footed diagonal trot (two 8-frame strides across 16 frames) in place,
  // with low gently swaying bushy tail.
  const sub = frame % 8;
  const bob = sub === 1 || sub === 2 || sub === 5 || sub === 6 ? -1 : 0;
  const by = 10 + bob;
  const tailWave = Math.round(Math.sin((frame / 16) * Math.PI * 2));
  const blink = frame === 11;

  let frX = 6;
  let frY = 13;
  let ffX = 10;
  let ffY = 13;
  let nrX = 5;
  let nrY = 13;
  let nfX = 9;
  let nfY = 13;

  if (sub === 0) {
    frX = 6; frY = 13;
    nfX = 9; nfY = 13;
    nrX = 5; nrY = 12;
    ffX = 10; ffY = 12;
  } else if (sub === 1 || sub === 2) {
    frX = 5; frY = 13;
    nfX = 8; nfY = 13;
    nrX = 6; nrY = 12;
    ffX = 11; ffY = 12;
  } else if (sub === 3) {
    frX = 5; frY = 13;
    nfX = 9; nfY = 13;
    nrX = 6; nrY = 13;
    ffX = 10; ffY = 13;
  } else if (sub === 4) {
    nrX = 5; nrY = 13;
    ffX = 10; ffY = 13;
    frX = 6; frY = 12;
    nfX = 9; nfY = 12;
  } else if (sub === 5 || sub === 6) {
    nrX = 4; nrY = 13;
    ffX = 9; ffY = 13;
    frX = 7; frY = 12;
    nfX = 11; nfY = 12;
  } else {
    nrX = 5; nrY = 13;
    ffX = 10; ffY = 13;
    frX = 6; frY = 13;
    nfX = 9; nfY = 13;
  }

  drawSnowFoxLeg(fg, p, 6, by + 1, frX, frY, true);
  drawSnowFoxLeg(fg, p, 10, by + 1, ffX, ffY, true);

  drawSnowFoxTail(fg, p, 5, by, 'low', tailWave < 0 ? -1 : 0);
  drawSnowFoxBody(fg, p, 8, by);

  drawSnowFoxLeg(fg, p, 5, by + 1, nrX, nrY, false);
  drawSnowFoxLeg(fg, p, 9, by + 1, nfX, nfY, false);

  drawSnowFoxHead(fg, p, 10, 7 + bob, { ear: 'alert', blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalFoxSnowRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.snowFox;

  // Settled, curled-up low resting pose ONLY (no transitions into/out of pose).
  // Compact curled body, tail wrapped forward toward muzzle, subtle breathing & ear twitch.
  const inhale = frame >= 4 && frame <= 10;
  const earTwitch = frame === 8 || frame === 9;
  const tailShift = frame >= 5 && frame <= 9 ? 1 : 0;

  // Low curled torso resting on ground line y=13
  fg.ellipse(7, 11.4, 3.2, 1.7, p.mid);
  fg.ellipse(7, 10.6, 2.5, 1.0, p.lit);
  if (inhale) {
    fg.set(6, 9, p.lit);
    fg.set(7, 9, p.lit);
    fg.set(8, 9, p.mid);
  }
  fg.line(4, 13, 9, 13, p.dark);

  // Rear haunch & tucked paw shadow
  fg.set(4, 12, p.dark);
  fg.set(5, 13, p.paw);

  // Head tucked snugly low over forebody
  const hx = 10;
  const hy = 9;
  fg.ellipse(hx, hy, 1.7, 1.4, p.lit);
  fg.set(hx - 1, hy + 1, p.lit);
  fg.set(hx + 1, hy, p.dark); // closed sleepy eye
  fg.set(hx + 2, hy + 1, p.nose);
  // Short triangular ears relaxed
  fg.set(hx - 1, hy - 2, p.dark);
  fg.set(hx, hy - 2, p.lit);
  if (earTwitch) {
    fg.set(hx - 1, hy - 3, p.mid);
  }

  // Crease separating curled shoulder/cheek from wrapped plush tail
  fg.line(6, 11, 10, 11, p.dark);

  // Full bushy tail wrapped around lower flank toward the tucked muzzle
  fg.ellipse(9.2, 12.2, 2.4, 1.0, p.lit);
  fg.line(7, 13, 11, 13, p.paw);
  fg.set(8, 12, p.lit);
  fg.set(10, 12, p.lit);
  fg.set(11, 12 - (tailShift > 0 ? 1 : 0), p.mid);

  // Frame 15 subtly lowers/shades tail tip vs frame 0 so frame 15 != frame 0 while looping seamlessly
  if (frame >= 12 && frame <= 14) {
    fg.set(11, 12, p.lit);
  } else if (frame === 15) {
    fg.set(11, 12, p.dark);
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalFoxSnowFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.snowFox;

  // Urgent escape run: low stretched body, ears angled back ('pinned'), longer bounding strides,
  // and full bushy tail streamed horizontally back. Distinct from roam through posture & gait.
  // Kept strictly inside x=[1..14] so 1px outline stays within [0..15].
  const sub = frame % 8;
  const blink = frame === 11;

  let by = 11;
  let stretch = true;
  let frX = 6;
  let frY = 13;
  let ffX = 10;
  let ffY = 13;
  let nrX = 5;
  let nrY = 13;
  let nfX = 9;
  let nfY = 13;

  if (sub === 0) {
    by = 11;
    stretch = false;
    frX = 7; frY = 13;
    nrX = 6; nrY = 13;
    ffX = 9; ffY = 13;
    nfX = 8; nfY = 13;
  } else if (sub === 1) {
    by = 10;
    frX = 4; frY = 13;
    nrX = 5; nrY = 13;
    ffX = 12; ffY = 12;
    nfX = 11; nfY = 12;
  } else if (sub === 2 || sub === 3) {
    by = 9;
    frX = 3; frY = 11;
    nrX = 4; nrY = 12;
    ffX = 12; ffY = 11;
    nfX = 11; nfY = 12;
  } else if (sub === 4) {
    by = 10;
    frX = 5; frY = 12;
    nrX = 6; nrY = 12;
    ffX = 12; ffY = 13;
    nfX = 11; nfY = 13;
  } else if (sub === 5) {
    by = 11;
    frX = 7; frY = 12;
    nrX = 6; nrY = 12;
    ffX = 10; ffY = 13;
    nfX = 9; nfY = 13;
  } else if (sub === 6) {
    by = 11;
    stretch = false;
    frX = 8; frY = 13;
    nrX = 7; nrY = 13;
    ffX = 10; ffY = 12;
    nfX = 9; nfY = 13;
  } else {
    by = 11;
    stretch = false;
    frX = 7; frY = 13;
    nrX = 6; nrY = 13;
    ffX = 10; ffY = 13;
    nfX = 9; nfY = 12;
  }

  drawSnowFoxLeg(fg, p, 6, by + 1, frX, frY, true);
  drawSnowFoxLeg(fg, p, 10, by + 1, ffX, ffY, true);

  drawSnowFoxTail(fg, p, 5, by, 'stream');
  drawSnowFoxBody(fg, p, 8, by, { stretch });

  drawSnowFoxLeg(fg, p, 5, by + 1, nrX, nrY, false);
  drawSnowFoxLeg(fg, p, 9, by + 1, nfX, nfY, false);

  // Low stretched head with ears pinned flat back (hx=10 keeps nose at x=13, outline <=14)
  drawSnowFoxHead(fg, p, 10, by - 2, { ear: 'pinned', blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalFoxSnowFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.snowFox;

  // All 4 paws planted at y=13; lower muzzle, take a small bite, chew briefly, then lift smoothly.
  // No food drawn. Frame 15 transitions cleanly into frame 0 without duplicating it.
  const by = 10;

  drawSnowFoxLeg(fg, p, 6, by + 1, 6, 13, true);
  drawSnowFoxLeg(fg, p, 10, by + 1, 10, 13, true);

  const tailWag = frame >= 7 && frame <= 10 ? 'flick' : 'low';
  drawSnowFoxTail(fg, p, 5, by, tailWag);
  drawSnowFoxBody(fg, p, 8, by, { chestPuff: frame >= 8 && frame <= 10 });

  drawSnowFoxLeg(fg, p, 5, by + 1, 5, 13, false);
  drawSnowFoxLeg(fg, p, 9, by + 1, 9, 13, false);

  let hx = 10;
  let hy = 7;
  let tiltDown = false;
  let bite = false;
  let blink = false;
  let ear: SnowFoxEarPose = 'alert';

  if (frame === 1) {
    hx = 10;
    hy = 8;
    ear = 'forward';
  } else if (frame === 2) {
    hx = 11;
    hy = 9;
    tiltDown = true;
    ear = 'forward';
  } else if (frame === 3) {
    hx = 11;
    hy = 10;
    tiltDown = true;
    bite = true;
  } else if (frame === 4 || frame === 5) {
    hx = 11;
    hy = 11;
    tiltDown = true;
    blink = frame === 5;
  } else if (frame === 6) {
    hx = 11;
    hy = 9;
    tiltDown = true;
  } else if (frame === 7 || frame === 9) {
    hx = 10;
    hy = 8;
    bite = true;
    ear = 'relaxed';
  } else if (frame === 8 || frame === 10) {
    hx = 10;
    hy = 8;
    blink = frame === 8;
    ear = 'relaxed';
  } else if (frame === 11 || frame === 12) {
    hx = 11;
    hy = 10;
    tiltDown = true;
    bite = frame === 11;
  } else if (frame === 13) {
    hx = 11;
    hy = 9;
    tiltDown = true;
  } else if (frame === 14) {
    hx = 10;
    hy = 8;
  } else if (frame === 15) {
    hx = 10;
    hy = 7;
    blink = true;
  }

  if (hy >= 9) {
    fg.line(10, by, hx, hy, p.lit);
  }
  drawSnowFoxHead(fg, p, hx, hy, { ear, blink, bite, tiltDown });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalFoxSnowPounce(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.snowFox;

  // One-shot fox hop-and-dive ("mousing") pounce strictly inside [1..14] so outline stays in [0..15]:
  // 0: alert ready -> 1..2: deep coil -> 3..4: upward spring -> 5..6: high hop apex ->
  // 7..8: steep nose-first dive -> 9..11: nose-first plant & wiggle -> 12..13: pull out -> 14..15: recover.
  // No prey, snow spray, or impact effects.
  if (frame === 0 || frame === 14 || frame === 15) {
    const by = 10;
    drawSnowFoxLeg(fg, p, 6, by + 1, 6, 13, true);
    drawSnowFoxLeg(fg, p, 10, by + 1, 10, 13, true);
    drawSnowFoxTail(fg, p, 5, by, 'low');
    drawSnowFoxBody(fg, p, 8, by);
    drawSnowFoxLeg(fg, p, 5, by + 1, 5, 13, false);
    drawSnowFoxLeg(fg, p, 9, by + 1, 9, 13, false);
    drawSnowFoxHead(fg, p, 10, 7, {
      ear: frame === 0 ? 'forward' : 'alert',
      blink: frame === 14,
    });
  } else if (frame === 1 || frame === 2) {
    // Deep crouch loading hind legs
    const by = 11;
    drawSnowFoxLeg(fg, p, 6, by + 1, 5, 13, true);
    drawSnowFoxLeg(fg, p, 9, by + 1, 10, 13, true);
    drawSnowFoxTail(fg, p, 5, by, 'low');
    drawSnowFoxBody(fg, p, 8, by, { compact: true });
    drawSnowFoxLeg(fg, p, 5, by + 1, 4, 13, false);
    drawSnowFoxLeg(fg, p, 9, by + 1, 9, 13, false);
    drawSnowFoxHead(fg, p, 10, 9, { ear: 'forward' });
  } else if (frame === 3 || frame === 4) {
    // Upward spring launch: hind paws pushing off y=13, forebody rising sharply
    const lift = frame === 4 ? 1 : 0;
    drawSnowFoxLeg(fg, p, 6, 10 - lift, 5, 13 - lift, true);
    drawSnowFoxLeg(fg, p, 5, 10 - lift, 4, 13 - lift, false);
    drawSnowFoxTail(fg, p, 5, 10 - lift, 'low');
    fg.ellipse(7.5, 8.5 - lift, 2.7, 1.7, p.mid);
    fg.ellipse(7.5, 7.8 - lift, 2.2, 1.0, p.lit);
    drawSnowFoxLeg(fg, p, 9, 8 - lift, 11, 9 - lift, true);
    drawSnowFoxLeg(fg, p, 9, 9 - lift, 11, 10 - lift, false);
    drawSnowFoxHead(fg, p, 10, 6 - lift, { ear: 'forward' });
  } else if (frame === 5 || frame === 6) {
    // High fox-hop apex (airborne arch inside y=[1..14])
    const apexY = 7;
    const pitch = frame === 6 ? 1 : 0;
    drawSnowFoxLeg(fg, p, 5, apexY + 1, 4, apexY + 3, true);
    drawSnowFoxLeg(fg, p, 5, apexY + 1, 3, apexY + 3, false);
    drawSnowFoxTail(fg, p, 5, apexY, 'high');
    fg.ellipse(7.5, apexY, 2.7, 1.6, p.mid);
    fg.ellipse(7.5, apexY - 0.7, 2.1, 0.9, p.lit);
    drawSnowFoxLeg(fg, p, 9, apexY + 1, 11, apexY + 3 + pitch, true);
    drawSnowFoxLeg(fg, p, 9, apexY + 1, 10, apexY + 4 + pitch, false);
    drawSnowFoxHead(fg, p, 10, apexY - 2 + pitch, { ear: 'forward', tiltDown: frame === 6 });
  } else if (frame === 7 || frame === 8) {
    // Steep nose-first dive descending toward ground
    const dy = frame === 8 ? 2 : 0;
    drawSnowFoxTail(fg, p, 5, 7 + dy, 'dive');
    drawSnowFoxLeg(fg, p, 5, 8 + dy, 4, 10 + dy, true);
    drawSnowFoxLeg(fg, p, 5, 8 + dy, 4, 11 + dy, false);
    fg.ellipse(7.5, 8.5 + dy, 2.5, 1.7, p.mid);
    fg.ellipse(7.8, 7.8 + dy, 2.0, 1.0, p.lit);
    drawSnowFoxLeg(fg, p, 9, 9 + dy, 11, 11 + dy, true);
    drawSnowFoxLeg(fg, p, 9, 10 + dy, 10, 12 + dy, false);
    drawSnowFoxHead(fg, p, 10, 9 + dy, { ear: 'pinned', tiltDown: true });
  } else if (frame === 9 || frame === 10 || frame === 11) {
    // Nose-first snow-dive impact pose: muzzle & forepaws planted at y=13, rump & tail raised high!
    const wiggle = frame === 10 ? 1 : 0;
    drawSnowFoxTail(fg, p, 5, 9 - wiggle, 'dive');
    drawSnowFoxLeg(fg, p, 6, 10, 5, 13, true);
    drawSnowFoxLeg(fg, p, 5, 10, 4, 13, false);
    fg.ellipse(7.2, 10.2, 2.6, 1.7, p.mid);
    fg.ellipse(7.0, 9.5, 2.0, 1.0, p.lit);
    drawSnowFoxLeg(fg, p, 9, 11, 10, 13, true);
    drawSnowFoxLeg(fg, p, 8, 12, 9, 13, false);
    drawSnowFoxHead(fg, p, 10, 11, { ear: 'pinned', tiltDown: true, blink: true });
  } else {
    // Frames 12..13: pulling head up & recovering stance
    const pull = frame === 12 ? 1 : 0;
    const by = 10 + pull;
    drawSnowFoxLeg(fg, p, 6, by + 1, 6, 13, true);
    drawSnowFoxLeg(fg, p, 10, by + 1, 10, 13, true);
    drawSnowFoxTail(fg, p, 5, by, 'low', pull ? -1 : 0);
    drawSnowFoxBody(fg, p, 8, by);
    drawSnowFoxLeg(fg, p, 5, by + 1, 5, 13, false);
    drawSnowFoxLeg(fg, p, 9, by + 1, 9, 13, false);
    drawSnowFoxHead(fg, p, 10, 8, { ear: 'alert', tiltDown: frame === 12 });
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

type RedFoxEarPose = 'alert' | 'twitch' | 'forward' | 'pinned' | 'relaxed';

function drawRedFoxLeg(
  fg: PixelGrid,
  p: typeof WPAL.redFox,
  hipX: number,
  hipY: number,
  pawX: number,
  pawY: number,
  far: boolean
): void {
  const hx = Math.round(hipX);
  const hy = Math.round(hipY);
  const px = Math.round(pawX);
  const py = Math.round(pawY);
  const upperCol = far ? p.dark : p.mid;
  fg.line(hx, hy, px, py, upperCol);
  // Iconic dark lower-leg stockings & paws
  if (py - hy >= 2) {
    const midY = Math.round((hy + py) / 2);
    const midX = Math.round((hx + px) / 2);
    fg.set(midX, midY, p.sock);
  }
  fg.set(px, py, p.sock);
}

function drawRedFoxTail(
  fg: PixelGrid,
  p: typeof WPAL.redFox,
  rumpX: number,
  rumpY: number,
  mode: 'low' | 'flick' | 'stream' | 'high' | 'dive',
  dy = 0
): void {
  const rx = Math.round(rumpX);
  const ry = Math.round(rumpY);

  if (mode === 'high') {
    // Long arched tail with pale tip for pounce apex
    fg.set(rx, ry, p.mid);
    fg.set(rx, ry - 1, p.lit);
    fg.set(rx - 1, ry, p.mid);
    fg.set(rx - 1, ry - 1, p.lit);
    fg.set(rx - 2, ry - 1, p.mid);
    fg.set(rx - 2, ry - 2, p.lit);
    fg.set(rx - 3, ry - 2, p.belly);
    fg.set(rx - 3, ry - 1, p.belly);
    return;
  }

  if (mode === 'dive') {
    // Long brush lifted straight up during nose-first dive with pale tip
    fg.set(rx, ry, p.mid);
    fg.set(rx, ry - 1, p.lit);
    fg.set(rx - 1, ry, p.dark);
    fg.set(rx - 1, ry - 1, p.mid);
    fg.set(rx - 1, ry - 2, p.lit);
    fg.set(rx - 2, ry - 2, p.mid);
    fg.set(rx - 2, ry - 3, p.belly);
    fg.set(rx - 1, ry - 3, p.belly);
    return;
  }

  if (mode === 'stream') {
    // Long straight rusty tail with crisp pale tip during flee
    fg.set(rx, ry, p.mid);
    fg.set(rx, ry - 1, p.lit);
    fg.set(rx - 1, ry, p.lit);
    fg.set(rx - 1, ry - 1, p.lit);
    fg.set(rx - 2, ry, p.mid);
    fg.set(rx - 2, ry - 1, p.lit);
    fg.set(rx - 3, ry, p.mid);
    fg.set(rx - 3, ry - 1, p.belly);
    fg.set(rx - 3, ry + 1, p.dark);
    const tipX = Math.max(1, rx - 4);
    fg.set(tipX, ry, p.belly);
    fg.set(tipX, ry - 1, p.belly);
    return;
  }

  // Long bushy rusty tail with creamy pale tip carried low
  const tipDy = mode === 'flick' ? -1 : dy;
  fg.set(rx, ry, p.mid);
  fg.set(rx - 1, ry, p.lit);
  fg.set(rx - 1, ry + 1, p.dark);
  if (tipDy < 0) fg.set(rx - 1, ry - 1, p.lit);
  fg.set(rx - 2, ry + tipDy, p.lit);
  fg.set(rx - 2, ry + 1 + tipDy, p.mid);
  fg.set(rx - 2, ry + 2 + tipDy * 0.5, p.dark);
  fg.set(rx - 3, ry + tipDy, p.mid);
  fg.set(rx - 3, ry + 1 + tipDy, p.belly);
  fg.set(rx - 4, ry + 1 + tipDy, p.belly);
  fg.set(rx - 3, ry + 2 + tipDy * 0.5, p.belly);
}

function drawRedFoxBody(
  fg: PixelGrid,
  p: typeof WPAL.redFox,
  bx: number,
  by: number,
  opts?: { compact?: boolean; stretch?: boolean; chestPuff?: boolean }
): void {
  const rx = opts?.stretch ? 3.3 : opts?.compact ? 2.6 : 2.9;
  const ry = opts?.stretch ? 1.25 : 1.4;
  fg.ellipse(bx, by, rx, ry, p.mid);
  // Sleek rusty-red back highlight
  fg.ellipse(bx, by - 0.6, rx - 0.5, 0.7, p.lit);
  // Warm auburn lower flank & pale creamy chest bib
  fg.line(Math.round(bx - rx + 1), Math.round(by + 1), Math.round(bx + rx - 2), Math.round(by + 1), p.dark);
  fg.set(Math.round(bx + rx - 1), Math.round(by + 1), p.belly);
  fg.set(Math.round(bx + rx), Math.round(by), p.belly);
  if (opts?.chestPuff) {
    fg.set(Math.round(bx + rx), Math.round(by + 1), p.belly);
  }
}

function drawRedFoxHead(
  fg: PixelGrid,
  p: typeof WPAL.redFox,
  hx: number,
  hy: number,
  opts?: {
    ear?: RedFoxEarPose;
    blink?: boolean;
    bite?: boolean;
    tiltDown?: boolean;
  }
): void {
  const rx = Math.round(hx);
  const ry = Math.round(hy);
  const ear = opts?.ear ?? 'alert';

  if (opts?.tiltDown) {
    fg.ellipse(rx, ry, 1.7, 1.4, p.mid);
    fg.set(rx, ry - 1, p.lit);
    fg.set(rx - 1, ry + 1, p.belly);
    fg.set(rx, ry + 1, p.belly);
    fg.set(rx + 1, ry + 1, p.lit);
    fg.set(rx + 2, ry + 1, p.mid);
    fg.set(rx + 1, ry + 2, opts?.bite ? p.dark : p.belly);
    fg.set(rx + 2, ry + 2, p.nose);
    fg.set(rx + 1, ry, opts?.blink ? p.dark : p.eye);
    fg.set(rx - 1, ry - 2, p.sock);
    fg.set(rx, ry - 2, p.lit);
    fg.set(rx - 1, ry - 3, p.sock);
    return;
  }

  // Lean angular Red Fox skull with pale creamy cheek/throat underside
  fg.ellipse(rx, ry, 1.7, 1.4, p.mid);
  fg.set(rx, ry - 1, p.lit);
  fg.set(rx - 1, ry + 1, p.belly);
  fg.set(rx, ry + 1, p.belly);
  fg.set(rx + 1, ry + 1, p.belly);

  // Tapered rusty muzzle + dark nose tip
  fg.set(rx + 2, ry, p.lit);
  fg.set(rx + 3, ry, p.nose);
  if (opts?.bite) {
    fg.set(rx + 2, ry + 1, p.belly);
  }

  fg.set(rx + 1, ry - 1, opts?.blink ? p.dark : p.eye);

  // Pointed triangular ears with iconic dark backs/tips
  if (ear === 'pinned') {
    fg.set(rx - 1, ry - 2, p.sock);
    fg.set(rx - 2, ry - 2, p.sock);
    fg.set(rx, ry - 2, p.lit);
  } else if (ear === 'twitch') {
    fg.set(rx - 1, ry - 2, p.lit);
    fg.set(rx, ry - 2, p.sock);
    fg.set(rx - 2, ry - 3, p.sock);
    fg.set(rx, ry - 3, p.dark);
  } else if (ear === 'forward') {
    fg.set(rx - 1, ry - 2, p.sock);
    fg.set(rx, ry - 2, p.lit);
    fg.set(rx + 1, ry - 2, p.sock);
    fg.set(rx, ry - 3, p.sock);
  } else if (ear === 'relaxed') {
    fg.set(rx - 1, ry - 2, p.sock);
    fg.set(rx, ry - 2, p.lit);
  } else {
    fg.set(rx - 1, ry - 2, p.mid);
    fg.set(rx, ry - 2, p.lit);
    fg.set(rx + 1, ry - 2, p.sock);
    fg.set(rx - 1, ry - 3, p.sock);
  }
}

function drawAnimalFoxRedIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.redFox;

  // Lean alert standing pose anchored at y=13, subtle chest breath, ear twitch, gentle tail sway
  const breath = frame >= 4 && frame <= 9;
  const ear: RedFoxEarPose =
    frame === 2 || frame === 3 || frame === 11 || frame === 12 ? 'twitch' : 'alert';
  const tailMode = frame === 6 || frame === 7 ? 'flick' : 'low';
  const tailDy = frame === 8 || frame === 15 ? -1 : 0;
  const blink = frame === 13 || frame === 15;

  const by = 9;
  drawRedFoxLeg(fg, p, 6, by + 1, 6, 13, true);
  drawRedFoxLeg(fg, p, 10, by + 1, 10, 13, true);

  drawRedFoxTail(fg, p, 5, by, tailMode, tailDy);
  drawRedFoxBody(fg, p, 8, by, { chestPuff: breath });

  drawRedFoxLeg(fg, p, 5, by + 1, 5, 13, false);
  drawRedFoxLeg(fg, p, 9, by + 1, 9, 13, false);

  drawRedFoxHead(fg, p, 10, 6, { ear, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalFoxRedRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.redFox;

  // Light, longer-striding Red Fox trot (two 8-frame strides across 16 frames) in place
  const sub = frame % 8;
  const bob = sub === 1 || sub === 2 || sub === 5 || sub === 6 ? -1 : 0;
  const by = 9 + bob;
  const tailWave = Math.round(Math.sin((frame / 16) * Math.PI * 2));
  const blink = frame === 11;

  let frX = 6;
  let frY = 13;
  let ffX = 10;
  let ffY = 13;
  let nrX = 5;
  let nrY = 13;
  let nfX = 9;
  let nfY = 13;

  if (sub === 0) {
    frX = 7; frY = 13;
    nfX = 8; nfY = 13;
    nrX = 4; nrY = 12;
    ffX = 11; ffY = 12;
  } else if (sub === 1 || sub === 2) {
    // Extended diagonal reach (longer stride than Fennec)
    frX = 4; frY = 13;
    nfX = 7; nfY = 13;
    nrX = 7; nrY = 12;
    ffX = 12; ffY = 12;
  } else if (sub === 3) {
    frX = 5; frY = 13;
    nfX = 10; nfY = 13;
    nrX = 6; nrY = 13;
    ffX = 11; ffY = 13;
  } else if (sub === 4) {
    nrX = 6; nrY = 13;
    ffX = 9; ffY = 13;
    frX = 4; frY = 12;
    nfX = 11; nfY = 12;
  } else if (sub === 5 || sub === 6) {
    // Extended opposite diagonal reach
    nrX = 3; nrY = 13;
    ffX = 8; ffY = 13;
    frX = 8; frY = 12;
    nfX = 12; nfY = 12;
  } else {
    nrX = 5; nrY = 13;
    ffX = 10; ffY = 13;
    frX = 6; frY = 13;
    nfX = 9; nfY = 13;
  }

  drawRedFoxLeg(fg, p, 6, by + 1, frX, frY, true);
  drawRedFoxLeg(fg, p, 10, by + 1, ffX, ffY, true);

  drawRedFoxTail(fg, p, 5, by, 'low', tailWave < 0 ? -1 : 0);
  drawRedFoxBody(fg, p, 8, by);

  drawRedFoxLeg(fg, p, 5, by + 1, nrX, nrY, false);
  drawRedFoxLeg(fg, p, 9, by + 1, nfX, nfY, false);

  drawRedFoxHead(fg, p, 10, 6 + bob, { ear: 'alert', blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalFoxRedRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.redFox;

  // Curled up low resting pose ONLY: sleek rusty body, dark paws tucked, long pale-tipped tail near muzzle
  const inhale = frame >= 4 && frame <= 10;
  const earTwitch = frame === 8 || frame === 9;
  const tailShift = frame >= 5 && frame <= 9 ? 1 : 0;

  fg.ellipse(7, 11.4, 3.2, 1.6, p.mid);
  fg.ellipse(7, 10.6, 2.5, 0.9, p.lit);
  if (inhale) {
    fg.set(6, 9, p.lit);
    fg.set(7, 9, p.lit);
    fg.set(8, 9, p.mid);
  }
  fg.line(4, 13, 9, 13, p.dark);
  fg.set(4, 12, p.dark);
  fg.set(5, 13, p.sock);

  const hx = 10;
  const hy = 9;
  fg.ellipse(hx, hy, 1.7, 1.4, p.mid);
  fg.set(hx, hy - 1, p.lit);
  fg.set(hx - 1, hy + 1, p.belly);
  fg.set(hx + 1, hy, p.dark); // closed sleepy eye
  fg.set(hx + 2, hy + 1, p.nose);
  fg.set(hx - 1, hy - 2, p.sock);
  fg.set(hx, hy - 2, p.lit);
  if (earTwitch) fg.set(hx - 1, hy - 3, p.sock);

  // Crease between curled body and long tail wrapped forward with pale tip near muzzle
  fg.line(6, 11, 10, 11, p.dark);
  fg.ellipse(9.0, 12.2, 2.5, 1.0, p.mid);
  fg.line(7, 13, 11, 13, p.dark);
  fg.set(8, 12, p.lit);
  fg.set(9, 12, p.lit);
  fg.set(10, 12, p.belly);
  fg.set(11, 12 - (tailShift > 0 ? 1 : 0), p.belly);
  if (frame >= 12 && frame <= 14) {
    fg.set(11, 12, p.belly);
  } else if (frame === 15) {
    fg.set(11, 12, p.dark);
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalFoxRedFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.redFox;

  // Urgent lean sprint with lowered horizontal posture, pinned ears, longer strides, streamed pale-tipped tail
  const sub = frame % 8;
  const blink = frame === 11;

  let by = 11;
  let stretch = true;
  let frX = 6;
  let frY = 13;
  let ffX = 10;
  let ffY = 13;
  let nrX = 5;
  let nrY = 13;
  let nfX = 9;
  let nfY = 13;

  if (sub === 0) {
    by = 11;
    stretch = false;
    frX = 7; frY = 13;
    nrX = 6; nrY = 13;
    ffX = 9; ffY = 13;
    nfX = 8; nfY = 13;
  } else if (sub === 1) {
    by = 10;
    frX = 4; frY = 13;
    nrX = 5; nrY = 13;
    ffX = 13; ffY = 12;
    nfX = 12; nfY = 12;
  } else if (sub === 2 || sub === 3) {
    by = 9;
    frX = 2; frY = 11;
    nrX = 3; nrY = 12;
    ffX = 13; ffY = 11;
    nfX = 12; nfY = 12;
  } else if (sub === 4) {
    by = 10;
    frX = 5; frY = 12;
    nrX = 6; nrY = 12;
    ffX = 12; ffY = 13;
    nfX = 11; nfY = 13;
  } else if (sub === 5) {
    by = 11;
    frX = 7; frY = 12;
    nrX = 6; nrY = 12;
    ffX = 10; ffY = 13;
    nfX = 9; nfY = 13;
  } else if (sub === 6) {
    by = 11;
    stretch = false;
    frX = 8; frY = 13;
    nrX = 7; nrY = 13;
    ffX = 10; ffY = 12;
    nfX = 9; nfY = 13;
  } else {
    by = 11;
    stretch = false;
    frX = 7; frY = 13;
    nrX = 6; nrY = 13;
    ffX = 10; ffY = 13;
    nfX = 9; nfY = 12;
  }

  drawRedFoxLeg(fg, p, 6, by + 1, frX, frY, true);
  drawRedFoxLeg(fg, p, 10, by + 1, ffX, ffY, true);

  drawRedFoxTail(fg, p, 5, by, 'stream');
  drawRedFoxBody(fg, p, 8, by, { stretch });

  drawRedFoxLeg(fg, p, 5, by + 1, nrX, nrY, false);
  drawRedFoxLeg(fg, p, 9, by + 1, nfX, nfY, false);

  drawRedFoxHead(fg, p, 10, by - 2, { ear: 'pinned', blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalFoxRedFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.redFox;

  // All 4 dark-socked paws planted at y=13; lower muzzle, small bite, brief chew, recover smoothly
  const by = 9;

  drawRedFoxLeg(fg, p, 6, by + 1, 6, 13, true);
  drawRedFoxLeg(fg, p, 10, by + 1, 10, 13, true);

  const tailWag = frame >= 7 && frame <= 10 ? 'flick' : 'low';
  drawRedFoxTail(fg, p, 5, by, tailWag);
  drawRedFoxBody(fg, p, 8, by, { chestPuff: frame >= 8 && frame <= 10 });

  drawRedFoxLeg(fg, p, 5, by + 1, 5, 13, false);
  drawRedFoxLeg(fg, p, 9, by + 1, 9, 13, false);

  let hx = 10;
  let hy = 6;
  let tiltDown = false;
  let bite = false;
  let blink = false;
  let ear: RedFoxEarPose = 'alert';

  if (frame === 1) {
    hx = 10; hy = 7; ear = 'forward';
  } else if (frame === 2) {
    hx = 11; hy = 9; tiltDown = true; ear = 'forward';
  } else if (frame === 3) {
    hx = 11; hy = 10; tiltDown = true; bite = true;
  } else if (frame === 4 || frame === 5) {
    hx = 11; hy = 11; tiltDown = true; blink = frame === 5;
  } else if (frame === 6) {
    hx = 11; hy = 9; tiltDown = true;
  } else if (frame === 7 || frame === 9) {
    hx = 10; hy = 7; bite = true; ear = 'relaxed';
  } else if (frame === 8 || frame === 10) {
    hx = 10; hy = 7; blink = frame === 8; ear = 'relaxed';
  } else if (frame === 11 || frame === 12) {
    hx = 11; hy = 10; tiltDown = true; bite = frame === 11;
  } else if (frame === 13) {
    hx = 11; hy = 9; tiltDown = true;
  } else if (frame === 14) {
    hx = 10; hy = 7;
  } else if (frame === 15) {
    hx = 10; hy = 6; blink = true;
  }

  if (hy >= 8) {
    fg.line(10, by, hx, hy, p.mid);
    fg.set(10, by + 1, p.belly);
  }
  drawRedFoxHead(fg, p, hx, hy, { ear, blink, bite, tiltDown });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalFoxRedPounce(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.redFox;

  // One-shot lean fox pounce: crouch -> spring up -> arched hop -> nose-first dive -> recover
  if (frame === 0 || frame === 14 || frame === 15) {
    const by = 9;
    drawRedFoxLeg(fg, p, 6, by + 1, 6, 13, true);
    drawRedFoxLeg(fg, p, 10, by + 1, 10, 13, true);
    drawRedFoxTail(fg, p, 5, by, 'low');
    drawRedFoxBody(fg, p, 8, by);
    drawRedFoxLeg(fg, p, 5, by + 1, 5, 13, false);
    drawRedFoxLeg(fg, p, 9, by + 1, 9, 13, false);
    drawRedFoxHead(fg, p, 10, 6, {
      ear: frame === 0 ? 'forward' : 'alert',
      blink: frame === 14,
    });
  } else if (frame === 1 || frame === 2) {
    const by = 11;
    drawRedFoxLeg(fg, p, 6, by + 1, 5, 13, true);
    drawRedFoxLeg(fg, p, 9, by + 1, 10, 13, true);
    drawRedFoxTail(fg, p, 5, by, 'low');
    drawRedFoxBody(fg, p, 8, by, { compact: true });
    drawRedFoxLeg(fg, p, 5, by + 1, 4, 13, false);
    drawRedFoxLeg(fg, p, 9, by + 1, 9, 13, false);
    drawRedFoxHead(fg, p, 10, 9, { ear: 'forward' });
  } else if (frame === 3 || frame === 4) {
    const lift = frame === 4 ? 1 : 0;
    drawRedFoxLeg(fg, p, 6, 10 - lift, 5, 13 - lift, true);
    drawRedFoxLeg(fg, p, 5, 10 - lift, 4, 13 - lift, false);
    drawRedFoxTail(fg, p, 5, 10 - lift, 'low');
    fg.ellipse(7.5, 8.5 - lift, 2.8, 1.4, p.mid);
    fg.ellipse(7.5, 7.9 - lift, 2.2, 0.8, p.lit);
    fg.set(10, 8 - lift, p.belly);
    drawRedFoxLeg(fg, p, 9, 8 - lift, 11, 9 - lift, true);
    drawRedFoxLeg(fg, p, 9, 9 - lift, 11, 10 - lift, false);
    drawRedFoxHead(fg, p, 10, 6 - lift, { ear: 'forward' });
  } else if (frame === 5 || frame === 6) {
    const apexY = 7;
    const pitch = frame === 6 ? 1 : 0;
    drawRedFoxLeg(fg, p, 5, apexY + 1, 4, apexY + 3, true);
    drawRedFoxLeg(fg, p, 5, apexY + 1, 3, apexY + 3, false);
    drawRedFoxTail(fg, p, 5, apexY, 'high');
    fg.ellipse(7.5, apexY, 2.8, 1.4, p.mid);
    fg.ellipse(7.5, apexY - 0.6, 2.2, 0.8, p.lit);
    fg.set(10, apexY, p.belly);
    drawRedFoxLeg(fg, p, 9, apexY + 1, 11, apexY + 3 + pitch, true);
    drawRedFoxLeg(fg, p, 9, apexY + 1, 10, apexY + 4 + pitch, false);
    drawRedFoxHead(fg, p, 10, apexY - 2 + pitch, { ear: 'forward', tiltDown: frame === 6 });
  } else if (frame === 7 || frame === 8) {
    const dy = frame === 8 ? 2 : 0;
    drawRedFoxTail(fg, p, 5, 7 + dy, 'dive');
    drawRedFoxLeg(fg, p, 5, 8 + dy, 4, 10 + dy, true);
    drawRedFoxLeg(fg, p, 5, 8 + dy, 4, 11 + dy, false);
    fg.ellipse(7.5, 8.5 + dy, 2.6, 1.5, p.mid);
    fg.ellipse(7.8, 7.9 + dy, 2.0, 0.8, p.lit);
    drawRedFoxLeg(fg, p, 9, 9 + dy, 11, 11 + dy, true);
    drawRedFoxLeg(fg, p, 9, 10 + dy, 10, 12 + dy, false);
    drawRedFoxHead(fg, p, 10, 9 + dy, { ear: 'pinned', tiltDown: true });
  } else if (frame === 9 || frame === 10 || frame === 11) {
    const wiggle = frame === 10 ? 1 : 0;
    drawRedFoxTail(fg, p, 5, 9 - wiggle, 'dive');
    drawRedFoxLeg(fg, p, 6, 10, 5, 13, true);
    drawRedFoxLeg(fg, p, 5, 10, 4, 13, false);
    fg.ellipse(7.2, 10.2, 2.6, 1.5, p.mid);
    fg.ellipse(7.0, 9.5, 2.0, 0.8, p.lit);
    drawRedFoxLeg(fg, p, 9, 11, 10, 13, true);
    drawRedFoxLeg(fg, p, 8, 12, 9, 13, false);
    drawRedFoxHead(fg, p, 10, 11, { ear: 'pinned', tiltDown: true, blink: true });
  } else {
    const pull = frame === 12 ? 1 : 0;
    const by = 9 + pull;
    drawRedFoxLeg(fg, p, 6, by + 1, 6, 13, true);
    drawRedFoxLeg(fg, p, 10, by + 1, 10, 13, true);
    drawRedFoxTail(fg, p, 5, by, 'low', pull ? -1 : 0);
    drawRedFoxBody(fg, p, 8, by);
    drawRedFoxLeg(fg, p, 5, by + 1, 5, 13, false);
    drawRedFoxLeg(fg, p, 9, by + 1, 9, 13, false);
    drawRedFoxHead(fg, p, 10, 7 + pull, { ear: 'alert', tiltDown: frame === 12 });
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

type FennecEarPose = 'alert' | 'twitch' | 'forward' | 'pinned' | 'relaxed';

function drawFennecLeg(
  fg: PixelGrid,
  p: typeof WPAL.fennecFox,
  hipX: number,
  hipY: number,
  pawX: number,
  pawY: number,
  far: boolean
): void {
  const hx = Math.round(hipX);
  const hy = Math.round(hipY);
  const px = Math.round(pawX);
  const py = Math.round(pawY);
  fg.line(hx, hy, px, py, far ? p.dark : p.lit);
  fg.set(px, py, p.paw);
}

function drawFennecTail(
  fg: PixelGrid,
  p: typeof WPAL.fennecFox,
  rumpX: number,
  rumpY: number,
  mode: 'low' | 'flick' | 'stream' | 'high' | 'dive',
  dy = 0
): void {
  const rx = Math.round(rumpX);
  const ry = Math.round(rumpY);

  if (mode === 'high') {
    fg.set(rx + 1, ry - 1, p.lit);
    fg.set(rx, ry, p.mid);
    fg.set(rx, ry - 1, p.lit);
    fg.set(rx - 1, ry, p.mid);
    fg.set(rx - 1, ry - 1, p.lit);
    fg.set(rx - 2, ry - 1, p.mid);
    fg.set(rx - 2, ry - 2, p.lit);
    fg.set(rx - 3, ry - 1, p.paw);
    return;
  }

  if (mode === 'dive') {
    fg.set(rx, ry, p.mid);
    fg.set(rx, ry - 1, p.lit);
    fg.set(rx - 1, ry, p.mid);
    fg.set(rx - 1, ry - 1, p.lit);
    fg.set(rx - 1, ry - 2, p.mid);
    fg.set(rx - 2, ry - 2, p.paw);
    fg.set(rx - 2, ry - 3, p.paw);
    return;
  }

  if (mode === 'stream') {
    fg.set(rx, ry, p.mid);
    fg.set(rx - 1, ry, p.lit);
    fg.set(rx - 2, ry, p.mid);
    fg.set(rx - 2, ry - 1, p.lit);
    fg.set(rx - 2, ry + 1, p.dark);
    fg.set(rx - 3, ry, p.paw);
    fg.set(rx - 3, ry - 1, p.mid);
    return;
  }

  // Petite bushy sandy tail carried low with darker sandy tip
  const tipDy = mode === 'flick' ? -1 : dy;
  fg.set(rx, ry, p.mid);
  fg.set(rx - 1, ry, p.lit);
  fg.set(rx - 1, ry + 1, p.dark);
  if (tipDy < 0) fg.set(rx - 1, ry - 1, p.lit);
  fg.set(rx - 2, ry + tipDy, p.lit);
  fg.set(rx - 2, ry + 1 + tipDy, p.mid);
  fg.set(rx - 3, ry + 1 + tipDy, p.paw);
}

function drawFennecBody(
  fg: PixelGrid,
  p: typeof WPAL.fennecFox,
  bx: number,
  by: number,
  opts?: { compact?: boolean; stretch?: boolean; chestPuff?: boolean }
): void {
  // Smaller desert body than Snow & Red Fox
  const rx = opts?.stretch ? 2.6 : opts?.compact ? 2.1 : 2.3;
  const ry = opts?.stretch ? 1.1 : 1.25;
  fg.ellipse(bx, by, rx, ry, p.mid);
  fg.ellipse(bx, by - 0.5, rx - 0.4, 0.7, p.lit);
  // Pale creamy underside
  fg.line(Math.round(bx - rx + 1), Math.round(by + 1), Math.round(bx + rx - 1), Math.round(by + 1), p.belly);
  fg.set(Math.round(bx + rx), Math.round(by), p.belly);
  if (opts?.chestPuff) {
    fg.set(Math.round(bx + rx), Math.round(by + 1), p.belly);
  }
}

function drawFennecHead(
  fg: PixelGrid,
  p: typeof WPAL.fennecFox,
  hx: number,
  hy: number,
  opts?: {
    ear?: FennecEarPose;
    blink?: boolean;
    bite?: boolean;
    tiltDown?: boolean;
  }
): void {
  const rx = Math.round(hx);
  const ry = Math.round(hy);
  const ear = opts?.ear ?? 'alert';

  if (opts?.tiltDown) {
    fg.ellipse(rx, ry, 1.5, 1.3, p.lit);
    fg.set(rx - 1, ry + 1, p.belly);
    fg.set(rx, ry + 1, p.belly);
    fg.set(rx + 1, ry + 1, p.lit);
    fg.set(rx + 2, ry + 1, p.mid);
    fg.set(rx + 1, ry + 2, opts?.bite ? p.dark : p.belly);
    fg.set(rx + 2, ry + 2, p.nose);
    fg.set(rx + 1, ry, opts?.blink ? p.dark : p.eye);
    // Prominent large ears angled forward/up even while foraging (never clipping)
    const earTop = Math.max(1, ry - 4);
    fg.line(rx - 1, ry - 2, rx - 2, earTop, p.dark);
    fg.line(rx, ry - 2, rx - 1, earTop, p.belly);
    fg.set(rx, ry - 3, p.mid);
    fg.set(rx + 1, ry - 2, p.dark);
    return;
  }

  // Small rounded desert-fox cranium + pale creamy cheek ruff
  fg.ellipse(rx, ry, 1.5, 1.3, p.lit);
  fg.set(rx - 1, ry + 1, p.belly);
  fg.set(rx, ry + 1, p.belly);
  fg.set(rx + 1, ry + 1, p.belly);

  // Short dainty pointed muzzle + tiny dark nose
  fg.set(rx + 2, ry, p.mid);
  fg.set(rx + 3, ry, p.nose);
  if (opts?.bite) {
    fg.set(rx + 2, ry + 1, p.belly);
  }

  // Expressive dark Fennec eye
  fg.set(rx + 1, ry, opts?.blink ? p.dark : p.eye);

  // Prominent large flared triangular Fennec ears with pale inner fluff (clamped y>=2 so outline >=1)
  const topY = Math.max(2, ry - 5);
  const midY = Math.max(2, ry - 4);
  const lowY = Math.max(2, ry - 3);
  if (ear === 'pinned') {
    // Swept back fast for desert flee, still distinctly oversized & triangular
    fg.set(rx, ry - 2, p.lit);
    fg.set(rx - 1, ry - 2, p.belly);
    fg.set(rx - 2, ry - 2, p.dark);
    fg.set(rx - 1, lowY, p.dark);
    fg.set(rx - 2, lowY, p.belly);
    fg.set(rx - 3, lowY, p.dark);
    fg.set(rx - 3, Math.max(1, ry - 4), p.dark);
  } else if (ear === 'twitch') {
    // Near oversized ear flares back 1px
    // Far ear
    fg.set(rx + 1, ry - 2, p.dark);
    fg.set(rx + 1, lowY, p.mid);
    fg.set(rx + 1, midY, p.dark);
    // Near large flared ear
    fg.set(rx, ry - 2, p.belly);
    fg.set(rx - 1, ry - 2, p.dark);
    fg.set(rx - 1, lowY, p.belly);
    fg.set(rx - 2, lowY, p.dark);
    fg.set(rx - 2, midY, p.belly);
    fg.set(rx - 3, midY, p.dark);
    fg.set(rx - 2, topY, p.dark);
  } else if (ear === 'forward') {
    // Forward predatory tilt
    fg.set(rx + 1, ry - 2, p.dark);
    fg.set(rx + 1, lowY, p.mid);
    fg.set(rx, ry - 2, p.belly);
    fg.set(rx - 1, ry - 2, p.dark);
    fg.set(rx, lowY, p.belly);
    fg.set(rx - 1, lowY, p.dark);
    fg.set(rx, midY, p.mid);
    fg.set(rx - 1, midY, p.dark);
    fg.set(rx, topY, p.dark);
  } else if (ear === 'relaxed') {
    fg.set(rx, ry - 2, p.belly);
    fg.set(rx - 1, ry - 2, p.dark);
    fg.set(rx - 1, lowY, p.belly);
    fg.set(rx - 2, lowY, p.dark);
    fg.set(rx - 2, midY, p.dark);
    fg.set(rx + 1, ry - 2, p.dark);
  } else {
    // Prominent upright flared Fennec ears!
    // Far ear
    fg.set(rx + 1, ry - 2, p.dark);
    fg.set(rx + 1, lowY, p.belly);
    fg.set(rx + 1, midY, p.dark);
    // Near large flared triangular ear
    fg.set(rx, ry - 2, p.belly);
    fg.set(rx - 1, ry - 2, p.dark);
    fg.set(rx, lowY, p.mid);
    fg.set(rx - 1, lowY, p.belly);
    fg.set(rx - 2, lowY, p.dark);
    fg.set(rx - 1, midY, p.belly);
    fg.set(rx - 2, midY, p.dark);
    fg.set(rx - 1, topY, p.dark);
  }
}

function drawAnimalFoxFennecIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.fennecFox;

  // Smaller desert stance anchored at y=13, prominent flared upright ears, ear twitch, tiny tail flick
  const breath = frame >= 4 && frame <= 9;
  const ear: FennecEarPose =
    frame === 2 || frame === 3 || frame === 11 || frame === 12 ? 'twitch' : 'alert';
  const tailMode = frame === 6 || frame === 7 ? 'flick' : 'low';
  const tailDy = frame === 8 || frame === 15 ? -1 : 0;
  const blink = frame === 13 || frame === 15;

  const by = 11;
  drawFennecLeg(fg, p, 6, by + 1, 6, 13, true);
  drawFennecLeg(fg, p, 9, by + 1, 9, 13, true);

  drawFennecTail(fg, p, 5, by, tailMode, tailDy);
  drawFennecBody(fg, p, 7.5, by, { chestPuff: breath });

  drawFennecLeg(fg, p, 5, by + 1, 5, 13, false);
  drawFennecLeg(fg, p, 9, by + 1, 8, 13, false);

  drawFennecHead(fg, p, 10, 8, { ear, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalFoxFennecRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.fennecFox;

  // Short, quick desert trot steps (4-beat quick patter x4 across 16 frames, short +/-1px steps)
  const step = frame % 4;
  const half = frame >= 8;
  const bob = step === 1 || step === 3 ? -1 : 0;
  const by = 11 + bob;
  const tailDy = frame % 8 >= 2 && frame % 8 <= 5 ? -1 : 0;
  const blink = frame === 11;
  const ear: FennecEarPose = frame === 13 || frame === 14 ? 'twitch' : 'alert';

  let frX = 6;
  let frY = 13;
  let ffX = 9;
  let ffY = 13;
  let nrX = 5;
  let nrY = 13;
  let nfX = 8;
  let nfY = 13;

  if (step === 0) {
    frX = 6; frY = 13;
    nfX = 8; nfY = 13;
    nrX = 5; nrY = 12;
    ffX = 10; ffY = 12;
  } else if (step === 1) {
    frX = 5; frY = 13;
    nfX = 8; nfY = 13;
    nrX = 6; nrY = 12;
    ffX = 10; ffY = 12;
  } else if (step === 2) {
    nrX = 5; nrY = 13;
    ffX = 9; ffY = 13;
    frX = 6; frY = 12;
    nfX = 9; nfY = 12;
  } else {
    nrX = 4; nrY = 13;
    ffX = 9; ffY = 13;
    frX = 6; frY = 12;
    nfX = 9; nfY = 12;
  }

  drawFennecLeg(fg, p, 6, by + 1, frX, frY, true);
  drawFennecLeg(fg, p, 9, by + 1, ffX, ffY, true);

  drawFennecTail(fg, p, 5, by, 'low', half ? tailDy : 0);
  drawFennecBody(fg, p, 7.5, by);

  drawFennecLeg(fg, p, 5, by + 1, nrX, nrY, false);
  drawFennecLeg(fg, p, 8, by + 1, nfX, nfY, false);

  drawFennecHead(fg, p, 10, 8 + bob, { ear, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalFoxFennecRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.fennecFox;

  // Petite curled-up resting pose ONLY: smaller ball, sandy tail curled near muzzle, prominent ears relaxed
  const inhale = frame >= 4 && frame <= 10;
  const earTwitch = frame === 8 || frame === 9;
  const tailShift = frame >= 5 && frame <= 9 ? 1 : 0;

  fg.ellipse(7, 11.7, 2.7, 1.4, p.mid);
  fg.ellipse(7, 11.0, 2.1, 0.8, p.lit);
  if (inhale) {
    fg.set(6, 10, p.lit);
    fg.set(7, 10, p.lit);
  }
  fg.line(5, 13, 9, 13, p.belly);
  fg.set(5, 13, p.paw);

  const hx = 9;
  const hy = 10;
  fg.ellipse(hx, hy, 1.5, 1.3, p.lit);
  fg.set(hx - 1, hy + 1, p.belly);
  fg.set(hx + 1, hy, p.dark); // closed sleepy eye
  fg.set(hx + 1, hy + 1, p.lit);
  fg.set(hx + 2, hy + 1, p.nose);
  // Large Fennec ears relaxed while resting
  fg.set(hx, hy - 2, p.belly);
  fg.set(hx - 1, hy - 2, p.dark);
  fg.set(hx - 1, hy - 3, p.belly);
  fg.set(hx - 2, hy - 3, p.dark);
  fg.set(hx - 2, hy - 4, p.dark);
  fg.set(hx + 1, hy - 2, p.dark);
  if (earTwitch) fg.set(hx - 1, hy - 4, p.mid);

  // Crease & wrapped sandy tail reaching toward muzzle
  fg.line(6, 11, 9, 11, p.dark);
  fg.ellipse(8.5, 12.4, 2.0, 0.8, p.mid);
  fg.line(7, 13, 10, 13, p.belly);
  fg.set(8, 12, p.lit);
  fg.set(9, 12, p.lit);
  fg.set(10, 12 - (tailShift > 0 ? 1 : 0), p.paw);
  if (frame >= 12 && frame <= 14) {
    fg.set(10, 12, p.mid);
  } else if (frame === 15) {
    fg.set(10, 12, p.dark);
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalFoxFennecFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.fennecFox;

  // Urgent desert dash: low horizontal body, longer bounding strides than roam, large ears swept back
  const sub = frame % 8;
  const blink = frame === 11;

  let by = 11;
  let stretch = true;
  let frX = 6;
  let frY = 13;
  let ffX = 10;
  let ffY = 13;
  let nrX = 5;
  let nrY = 13;
  let nfX = 9;
  let nfY = 13;

  if (sub === 0) {
    by = 11;
    stretch = false;
    frX = 7; frY = 13;
    nrX = 6; nrY = 13;
    ffX = 9; ffY = 13;
    nfX = 8; nfY = 13;
  } else if (sub === 1) {
    by = 10;
    frX = 4; frY = 13;
    nrX = 5; nrY = 13;
    ffX = 12; ffY = 12;
    nfX = 11; nfY = 12;
  } else if (sub === 2 || sub === 3) {
    by = 10;
    frX = 3; frY = 12;
    nrX = 4; nrY = 12;
    ffX = 12; ffY = 11;
    nfX = 11; nfY = 12;
  } else if (sub === 4) {
    by = 11;
    frX = 5; frY = 12;
    nrX = 6; nrY = 12;
    ffX = 12; ffY = 13;
    nfX = 11; nfY = 13;
  } else if (sub === 5) {
    by = 11;
    frX = 7; frY = 12;
    nrX = 6; nrY = 12;
    ffX = 10; ffY = 13;
    nfX = 9; nfY = 13;
  } else if (sub === 6) {
    by = 11;
    stretch = false;
    frX = 8; frY = 13;
    nrX = 7; nrY = 13;
    ffX = 10; ffY = 12;
    nfX = 9; nfY = 13;
  } else {
    by = 11;
    stretch = false;
    frX = 7; frY = 13;
    nrX = 6; nrY = 13;
    ffX = 10; ffY = 13;
    nfX = 9; nfY = 12;
  }

  drawFennecLeg(fg, p, 6, by + 1, frX, frY, true);
  drawFennecLeg(fg, p, 9, by + 1, ffX, ffY, true);

  drawFennecTail(fg, p, 5, by, 'stream');
  drawFennecBody(fg, p, 7.5, by, { stretch });

  drawFennecLeg(fg, p, 5, by + 1, nrX, nrY, false);
  drawFennecLeg(fg, p, 8, by + 1, nfX, nfY, false);

  drawFennecHead(fg, p, 10, by - 2, { ear: 'pinned', blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalFoxFennecFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.fennecFox;

  // All 4 paws planted at y=13; lower dainty muzzle, take small bite, chew briefly, return cleanly
  const by = 11;

  drawFennecLeg(fg, p, 6, by + 1, 6, 13, true);
  drawFennecLeg(fg, p, 9, by + 1, 9, 13, true);

  const tailWag = frame >= 7 && frame <= 10 ? 'flick' : 'low';
  drawFennecTail(fg, p, 5, by, tailWag);
  drawFennecBody(fg, p, 7.5, by, { chestPuff: frame >= 8 && frame <= 10 });

  drawFennecLeg(fg, p, 5, by + 1, 5, 13, false);
  drawFennecLeg(fg, p, 9, by + 1, 8, 13, false);

  let hx = 10;
  let hy = 8;
  let tiltDown = false;
  let bite = false;
  let blink = false;
  let ear: FennecEarPose = 'alert';

  if (frame === 1) {
    hx = 10; hy = 9; ear = 'forward';
  } else if (frame === 2) {
    hx = 10; hy = 10; tiltDown = true; ear = 'forward';
  } else if (frame === 3) {
    hx = 11; hy = 10; tiltDown = true; bite = true;
  } else if (frame === 4 || frame === 5) {
    hx = 11; hy = 11; tiltDown = true; blink = frame === 5;
  } else if (frame === 6) {
    hx = 10; hy = 10; tiltDown = true;
  } else if (frame === 7 || frame === 9) {
    hx = 10; hy = 9; bite = true; ear = 'relaxed';
  } else if (frame === 8 || frame === 10) {
    hx = 10; hy = 9; blink = frame === 8; ear = 'relaxed';
  } else if (frame === 11 || frame === 12) {
    hx = 11; hy = 10; tiltDown = true; bite = frame === 11;
  } else if (frame === 13) {
    hx = 10; hy = 10; tiltDown = true;
  } else if (frame === 14) {
    hx = 10; hy = 9;
  } else if (frame === 15) {
    hx = 10; hy = 8; blink = true;
  }

  if (hy >= 10) {
    fg.line(9, by, hx, hy, p.lit);
  }
  drawFennecHead(fg, p, hx, hy, { ear, blink, bite, tiltDown });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalFoxFennecPounce(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WPAL.fennecFox;

  // One-shot petite desert fox hop-and-dive pounce (ears kept inside y>=1 so outline stays in [0..15])
  if (frame === 0 || frame === 14 || frame === 15) {
    const by = 11;
    drawFennecLeg(fg, p, 6, by + 1, 6, 13, true);
    drawFennecLeg(fg, p, 9, by + 1, 9, 13, true);
    drawFennecTail(fg, p, 5, by, 'low');
    drawFennecBody(fg, p, 7.5, by);
    drawFennecLeg(fg, p, 5, by + 1, 5, 13, false);
    drawFennecLeg(fg, p, 9, by + 1, 8, 13, false);
    drawFennecHead(fg, p, 10, 8, {
      ear: frame === 0 ? 'forward' : 'alert',
      blink: frame === 14,
    });
  } else if (frame === 1 || frame === 2) {
    const by = 12;
    drawFennecLeg(fg, p, 6, by, 5, 13, true);
    drawFennecLeg(fg, p, 9, by, 9, 13, true);
    drawFennecTail(fg, p, 5, by, 'low');
    drawFennecBody(fg, p, 7.5, by, { compact: true });
    drawFennecLeg(fg, p, 5, by, 4, 13, false);
    drawFennecLeg(fg, p, 8, by, 8, 13, false);
    drawFennecHead(fg, p, 10, 10, { ear: 'forward' });
  } else if (frame === 3 || frame === 4) {
    const lift = frame === 4 ? 1 : 0;
    drawFennecLeg(fg, p, 6, 11 - lift, 5, 13 - lift, true);
    drawFennecLeg(fg, p, 5, 11 - lift, 4, 13 - lift, false);
    drawFennecTail(fg, p, 5, 11 - lift, 'low');
    fg.ellipse(7.5, 9.5 - lift, 2.3, 1.3, p.mid);
    fg.ellipse(7.5, 9.0 - lift, 1.8, 0.7, p.lit);
    drawFennecLeg(fg, p, 9, 9 - lift, 11, 10 - lift, true);
    drawFennecLeg(fg, p, 8, 10 - lift, 10, 11 - lift, false);
    drawFennecHead(fg, p, 10, 7 - lift, { ear: 'forward' });
  } else if (frame === 5 || frame === 6) {
    const apexY = 8;
    const pitch = frame === 6 ? 1 : 0;
    drawFennecLeg(fg, p, 5, apexY + 1, 4, apexY + 3, true);
    drawFennecLeg(fg, p, 5, apexY + 1, 3, apexY + 3, false);
    drawFennecTail(fg, p, 5, apexY, 'high');
    fg.ellipse(7.5, apexY, 2.3, 1.3, p.mid);
    fg.ellipse(7.5, apexY - 0.5, 1.8, 0.7, p.lit);
    drawFennecLeg(fg, p, 9, apexY + 1, 11, apexY + 2 + pitch, true);
    drawFennecLeg(fg, p, 8, apexY + 1, 10, apexY + 3 + pitch, false);
    drawFennecHead(fg, p, 10, apexY - 2 + pitch, { ear: 'forward', tiltDown: frame === 6 });
  } else if (frame === 7 || frame === 8) {
    const dy = frame === 8 ? 2 : 0;
    drawFennecTail(fg, p, 5, 8 + dy, 'dive');
    drawFennecLeg(fg, p, 5, 9 + dy, 4, 10 + dy, true);
    drawFennecLeg(fg, p, 5, 9 + dy, 4, 11 + dy, false);
    fg.ellipse(7.5, 9.0 + dy, 2.2, 1.3, p.mid);
    fg.ellipse(7.8, 8.4 + dy, 1.7, 0.7, p.lit);
    drawFennecLeg(fg, p, 9, 9 + dy, 11, 11 + dy, true);
    drawFennecLeg(fg, p, 8, 10 + dy, 10, 12 + dy, false);
    drawFennecHead(fg, p, 10, 9 + dy, { ear: 'pinned', tiltDown: true });
  } else if (frame === 9 || frame === 10 || frame === 11) {
    const wiggle = frame === 10 ? 1 : 0;
    drawFennecTail(fg, p, 5, 10 - wiggle, 'dive');
    drawFennecLeg(fg, p, 6, 11, 5, 13, true);
    drawFennecLeg(fg, p, 5, 11, 4, 13, false);
    fg.ellipse(7.2, 10.6, 2.2, 1.3, p.mid);
    fg.ellipse(7.0, 10.0, 1.7, 0.7, p.lit);
    drawFennecLeg(fg, p, 9, 11, 10, 13, true);
    drawFennecLeg(fg, p, 8, 12, 9, 13, false);
    drawFennecHead(fg, p, 10, 11, { ear: 'pinned', tiltDown: true, blink: true });
  } else {
    const pull = frame === 12 ? 1 : 0;
    const by = 11;
    drawFennecLeg(fg, p, 6, by + 1, 6, 13, true);
    drawFennecLeg(fg, p, 9, by + 1, 9, 13, true);
    drawFennecTail(fg, p, 5, by, 'low', pull ? -1 : 0);
    drawFennecBody(fg, p, 7.5, by);
    drawFennecLeg(fg, p, 5, by + 1, 5, 13, false);
    drawFennecLeg(fg, p, 9, by + 1, 8, 13, false);
    drawFennecHead(fg, p, 10, 8 + pull, { ear: 'alert', tiltDown: frame === 12 });
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

type HouseBiome = 'plains' | 'savanna' | 'desert' | 'snow';
type HouseKind = 'cottage' | 'homestead' | 'manor';

interface HousePalette {
  outline: RGBA;
  wallLit: RGBA;
  wallMid: RGBA;
  wallDark: RGBA;
  woodLit: RGBA;
  woodMid: RGBA;
  woodDark: RGBA;
  roofLit: RGBA;
  roofMid: RGBA;
  roofDark: RGBA;
  stoneLit: RGBA;
  stoneMid: RGBA;
  stoneDark: RGBA;
  banner: RGBA;
  bannerHi: RGBA;
}

const HOUSE_PALETTES: Record<HouseBiome, HousePalette> = {
  plains: {
    outline: hex('#1d171c'),
    wallLit: hex('#ebe1cc'),
    wallMid: hex('#cfc2a6'),
    wallDark: hex('#a39478'),
    woodLit: hex('#9c6a46'),
    woodMid: hex('#784e32'),
    woodDark: hex('#4f311d'),
    roofLit: hex('#e06e4d'),
    roofMid: hex('#c45339'),
    roofDark: hex('#8c3523'),
    stoneLit: hex('#b3bdd1'),
    stoneMid: hex('#8791a3'),
    stoneDark: hex('#60697a'),
    banner: hex('#d94141'),
    bannerHi: hex('#ff8a7a'),
  },
  savanna: {
    outline: hex('#211a12'),
    wallLit: hex('#e8cfa3'),
    wallMid: hex('#c9a875'),
    wallDark: hex('#9c7d4e'),
    woodLit: hex('#8f643e'),
    woodMid: hex('#6e4b2c'),
    woodDark: hex('#472e19'),
    roofLit: hex('#ebd059'),
    roofMid: hex('#c7992e'),
    roofDark: hex('#8f681b'),
    stoneLit: hex('#cfb588'),
    stoneMid: hex('#a88e65'),
    stoneDark: hex('#7a6341'),
    banner: hex('#eb7b2d'),
    bannerHi: hex('#ffc866'),
  },
  desert: {
    outline: hex('#261b12'),
    wallLit: hex('#f7e3b7'),
    wallMid: hex('#dec087'),
    wallDark: hex('#b5935b'),
    woodLit: hex('#a67048'),
    woodMid: hex('#825533'),
    woodDark: hex('#57361e'),
    roofLit: hex('#d9783b'),
    roofMid: hex('#b05425'),
    roofDark: hex('#7a3414'),
    stoneLit: hex('#ebd09d'),
    stoneMid: hex('#c7a772'),
    stoneDark: hex('#947748'),
    banner: hex('#3b94ab'),
    bannerHi: hex('#7be0f5'),
  },
  snow: {
    outline: hex('#171d29'),
    wallLit: hex('#b5bfd1'),
    wallMid: hex('#8e99ad'),
    wallDark: hex('#646f85'),
    woodLit: hex('#7a5b4d'),
    woodMid: hex('#5c4338'),
    woodDark: hex('#3b2922'),
    roofLit: hex('#5f7599'),
    roofMid: hex('#435675'),
    roofDark: hex('#2b3952'),
    stoneLit: hex('#a4b2c9'),
    stoneMid: hex('#788499'),
    stoneDark: hex('#505a6e'),
    banner: hex('#4178d9'),
    bannerHi: hex('#8fc2ff'),
  },
};

function paintHouseInto(
  fg: PixelGrid,
  out: PixelGrid,
  kind: HouseKind,
  biome: HouseBiome,
  frame: number,
  maxBuildY = 0
) {
  const p = HOUSE_PALETTES[biome];
  const t = (frame / 16) * Math.PI * 2;
  const glowWarm = frame % 8 < 4 ? hex('#ffde6b') : hex('#ffc23d');
  const glowBright = hex('#fff7c2');
  const snowHi = hex('#ffffff');
  const snowShade = hex('#cce4f7');

  const put = (x: number, y: number, col: RGBA) => {
    if (y >= maxBuildY) fg.set(x, y, col);
  };
  const putRect = (x: number, y: number, w: number, h: number, col: RGBA) => {
    for (let yy = y; yy < y + h; yy++) {
      if (yy < maxBuildY) continue;
      for (let xx = x; xx < x + w; xx++) fg.set(xx, yy, col);
    }
  };

  if (kind === 'cottage') {
    // Ground shadow
    if (maxBuildY <= 28) {
      out.ellipse(16, 28.5, 9.8, 2.2, [14, 16, 22, 85], true);
    }

    // Foundation & main wall (x=7..24, y=18..28)
    putRect(7, 18, 18, 10, p.wallMid);
    putRect(7, 18, 2, 10, p.wallLit);
    putRect(22, 18, 3, 10, p.wallDark);
    putRect(7, 26, 18, 2, p.stoneMid);
    for (let x = 7; x < 25; x += 3) put(x, 27, p.stoneDark);
    // Corner timber posts
    putRect(7, 18, 1, 8, p.woodMid);
    putRect(24, 18, 1, 8, p.woodDark);

    // Door (x=11..13, y=22..27)
    putRect(11, 22, 3, 6, p.woodMid);
    putRect(11, 22, 1, 6, p.woodLit);
    put(13, 25, glowBright);

    // Cozy glowing window (x=18..20, y=21..23)
    putRect(17, 20, 5, 4, p.woodDark);
    putRect(18, 21, 3, 2, glowWarm);
    put(18, 21, glowBright);
    if (biome === 'plains') {
      putRect(18, 24, 3, 1, hex('#599e3b'));
      put(19, 24, hex('#f05d75'));
    }

    // Chimney on right roof slope (x=20..22, y=10..17)
    putRect(20, 10, 3, 7, p.stoneMid);
    putRect(20, 10, 1, 7, p.stoneLit);
    putRect(19, 10, 5, 1, p.stoneDark);

    // Roof by biome
    if (biome === 'desert') {
      // Flat adobe roof terrace + wooden ceiling vigas + terracotta awning
      putRect(6, 15, 20, 3, p.wallLit);
      putRect(6, 17, 20, 1, p.wallDark);
      for (let x = 6; x <= 24; x += 4) putRect(x, 14, 2, 1, p.wallLit);
      for (let x = 8; x <= 23; x += 3) put(x, 18, p.woodDark);
      putRect(10, 20, 5, 2, p.roofMid);
      put(11, 20, p.roofLit);
      put(13, 20, p.roofLit);
    } else {
      // Pitched roof (y=11..18)
      for (let ry = 0; ry < 8; ry++) {
        const y = 11 + ry;
        const inset = 7 - ry;
        const x0 = 6 + inset;
        const x1 = 25 - inset;
        for (let x = x0; x <= x1; x++) {
          let col = (x + ry) % 2 === 0 ? p.roofMid : p.roofDark;
          if (x < 15) col = ry < 2 || (x + ry) % 2 === 0 ? p.roofLit : p.roofMid;
          if (biome === 'snow' && ry < 5) {
            col = ry < 2 ? snowHi : snowShade;
          }
          put(x, y, col);
        }
      }
      if (biome === 'snow') {
        // Icicles under snowy eaves
        put(7, 19, snowShade);
        put(24, 19, snowShade);
      }
      if (biome === 'savanna') {
        // Notched golden thatch edge
        for (let x = 7; x <= 24; x += 2) put(x, 18, p.roofLit);
      }
    }

    // Chimney smoke when finished
    if (maxBuildY <= 8) {
      for (let s = 0; s < 3; s++) {
        const sy = Math.round(9 - ((frame / 2 + s * 2.5) % 7));
        const sx = Math.round(21 + Math.sin(t + s * 1.4) * 1.1);
        out.blend(sx, sy, [235, 240, 248, Math.max(45, 165 - (9 - sy) * 18)]);
      }
    }
  } else if (kind === 'homestead') {
    if (maxBuildY <= 28) {
      out.ellipse(16, 28.5, 12.2, 2.4, [14, 16, 22, 90], true);
    }

    // Left porch veranda (x=4..9, y=20..28) + Main body (x=10..27, y=16..28)
    putRect(10, 16, 18, 12, p.wallMid);
    putRect(10, 16, 2, 12, p.wallLit);
    putRect(25, 16, 3, 12, p.wallDark);
    putRect(10, 26, 18, 2, p.stoneMid);
    for (let x = 10; x < 28; x += 3) put(x, 27, p.stoneDark);

    // Timber framing
    putRect(10, 16, 1, 10, p.woodMid);
    putRect(18, 16, 1, 10, p.woodMid);
    putRect(27, 16, 1, 10, p.woodDark);
    putRect(10, 21, 18, 1, p.woodDark);

    // Porch floor, post & roof awning
    putRect(4, 26, 6, 2, p.woodDark);
    putRect(5, 20, 1, 6, p.woodMid);
    putRect(4, 19, 6, 2, p.roofMid);
    putRect(4, 19, 6, 1, biome === 'snow' ? snowHi : p.roofLit);

    // Door & twin glowing windows
    putRect(13, 22, 3, 6, p.woodMid);
    put(13, 22, p.woodLit);
    put(15, 25, glowBright);

    putRect(20, 22, 3, 3, glowWarm);
    put(20, 22, glowBright);
    putRect(19, 22, 1, 3, p.woodDark);
    putRect(23, 22, 1, 3, p.woodDark);

    putRect(20, 17, 3, 3, glowWarm);
    put(20, 17, glowBright);

    // Stone chimney (x=22..24, y=7..15)
    putRect(22, 7, 3, 8, p.stoneMid);
    putRect(22, 7, 1, 8, p.stoneLit);
    putRect(21, 7, 5, 1, p.stoneDark);

    if (biome === 'desert') {
      // Stepped sandstone courtyard roof + wooden terrace railing & beams
      putRect(9, 13, 19, 3, p.wallLit);
      putRect(9, 15, 19, 1, p.wallDark);
      for (let x = 9; x <= 27; x += 3) putRect(x, 12, 2, 1, p.wallLit);
      for (let x = 11; x <= 26; x += 3) put(x, 16, p.woodDark);
    } else {
      for (let ry = 0; ry < 7; ry++) {
        const y = 10 + ry;
        const inset = 6 - ry;
        const x0 = 9 + inset;
        const x1 = 28 - inset;
        for (let x = x0; x <= x1; x++) {
          let col = (x + ry) % 2 === 0 ? p.roofMid : p.roofDark;
          if (x < 18) col = ry < 2 || (x + ry) % 2 === 0 ? p.roofLit : p.roofMid;
          if (biome === 'snow' && ry < 4) col = ry < 2 ? snowHi : snowShade;
          put(x, y, col);
        }
      }
      if (biome === 'snow') {
        put(9, 17, snowShade);
        put(28, 17, snowShade);
      }
    }

    if (maxBuildY <= 6) {
      for (let s = 0; s < 3; s++) {
        const sy = Math.round(6 - ((frame / 2 + s * 2.2) % 6));
        const sx = Math.round(23 + Math.sin(t + s * 1.5) * 1.2);
        out.blend(sx, sy, [235, 240, 248, Math.max(45, 170 - (6 - sy) * 20)]);
      }
    }
  } else {
    // MANOR — grand 2-story guild/hall dwelling (x=3..28, y=6..28)
    if (maxBuildY <= 28) {
      out.ellipse(16, 28.5, 13.5, 2.5, [14, 16, 22, 95], true);
    }

    // Two-story stone & timber walls (x=4..27, y=13..28)
    putRect(4, 13, 24, 15, p.wallMid);
    putRect(4, 13, 3, 15, p.wallLit);
    putRect(25, 13, 3, 15, p.wallDark);
    // Heavy stone ground plinth
    putRect(4, 24, 24, 4, p.stoneMid);
    for (let x = 4; x < 28; x += 3) put(x, 26, p.stoneDark);
    putRect(4, 24, 24, 1, p.stoneLit);
    // Timber pillars & floor beam
    putRect(4, 13, 1, 11, p.woodMid);
    putRect(11, 13, 1, 11, p.woodMid);
    putRect(20, 13, 1, 11, p.woodMid);
    putRect(27, 13, 1, 11, p.woodDark);
    putRect(4, 18, 24, 1, p.woodDark);

    // Grand double arched door (x=14..17, y=22..27)
    putRect(13, 21, 6, 7, p.stoneDark);
    putRect(14, 22, 4, 6, p.woodMid);
    putRect(14, 22, 2, 6, p.woodLit);
    put(16, 25, glowBright);

    // Ground & upper story glowing windows
    [
      [7, 20],
      [22, 20],
      [7, 14],
      [14, 14],
      [22, 14],
    ].forEach(([wx, wy]) => {
      putRect(wx, wy, 3, 3, glowWarm);
      put(wx, wy, glowBright);
    });

    // Twin-flue hearth chimney (x=23..26, y=4..12)
    putRect(23, 4, 4, 9, p.stoneMid);
    putRect(23, 4, 1, 9, p.stoneLit);
    putRect(22, 4, 6, 1, p.stoneDark);

    // Fluttering guild pennant/banner on front facade / cupola
    const wave = Math.sin(t) > 0 ? 1 : 0;
    putRect(15, 19, 2, 2, p.banner);
    put(15, 19, p.bannerHi);
    if (biome === 'desert') {
      // Grand tiered sandstone manor with central dome/windcatcher & terrace
      putRect(3, 11, 26, 2, p.wallLit);
      for (let x = 3; x <= 27; x += 3) putRect(x, 10, 2, 1, p.wallLit);
      putRect(11, 7, 10, 4, p.wallMid);
      putRect(12, 6, 8, 1, p.roofMid);
      putRect(14, 5, 4, 1, p.roofLit);
      // Rooftop flagpole pennant
      putRect(15, 2, 1, 3, p.woodDark);
      putRect(16, 2, 3, 2, p.banner);
      put(18 + wave, 2, p.bannerHi);
    } else {
      // Steep grand peaked roof + central dormer
      for (let ry = 0; ry < 7; ry++) {
        const y = 7 + ry;
        const inset = Math.max(0, 5 - ry);
        const x0 = 3 + inset;
        const x1 = 28 - inset;
        for (let x = x0; x <= x1; x++) {
          let col = (x + ry) % 2 === 0 ? p.roofMid : p.roofDark;
          if (x < 16) col = ry < 2 || (x + ry) % 2 === 0 ? p.roofLit : p.roofMid;
          if (biome === 'snow' && ry < 4) col = ry < 2 ? snowHi : snowShade;
          put(x, y, col);
        }
      }
      // Central ridge spire + fluttering pennant
      putRect(15, 3, 1, 4, p.woodDark);
      putRect(16, 3, 3, 2, p.banner);
      put(18 + wave, 3, p.bannerHi);
      if (biome === 'snow') {
        put(4, 14, snowShade);
        put(27, 14, snowShade);
      }
    }

    if (maxBuildY <= 4) {
      for (let s = 0; s < 3; s++) {
        const sy = Math.round(3 - ((frame / 2 + s * 1.5) % 4));
        const sx = Math.round(25 + Math.sin(t + s * 1.6) * 1.1);
        out.blend(sx, sy, [235, 240, 248, Math.max(45, 165 - (3 - sy) * 30)]);
      }
    }
  }
}

function drawBiomeHouse(kind: HouseKind, biome: HouseBiome, frame: number): HTMLCanvasElement {
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  paintHouseInto(fg, out, kind, biome, frame, 0);
  fg.outline(HOUSE_PALETTES[biome].outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawHouseConstructing(kind: HouseKind, frame: number): HTMLCanvasElement {
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const p = HOUSE_PALETTES.plains;
  const scafMid = hex('#96673f');
  const scafDark = hex('#5e3d23');
  const sparkHi = hex('#fff6b3');
  const sparkMid = hex('#ffbf47');

  const xSpan = kind === 'cottage' ? [6, 25] : kind === 'homestead' ? [4, 27] : [3, 28];
  const topTarget = kind === 'cottage' ? 11 : kind === 'homestead' ? 9 : 6;

  // Ground dirt plot & foundation shadow
  out.ellipse(16, 28.5, kind === 'cottage' ? 9.8 : 12.8, 2.3, [20, 16, 12, 85], true);

  // Build progress curve across frames 0..15:
  // 0..2 foundation, 3..5 frame & scaffolding, 6..9 walls, 10..12 roof, 13..15 finish
  let maxBuildY = 29;
  if (frame <= 2) {
    maxBuildY = 28 - frame; // stone plinth emerging
  } else if (frame <= 5) {
    maxBuildY = 25 - (frame - 3); // lower framing & walls
  } else if (frame <= 9) {
    maxBuildY = Math.round(22 - ((frame - 6) / 3) * 6); // rising walls
  } else if (frame <= 12) {
    maxBuildY = Math.round(16 - ((frame - 10) / 2) * (16 - topTarget)); // rising roof
  } else {
    maxBuildY = 0; // completed house!
  }

  paintHouseInto(fg, out, kind, 'plains', frame, maxBuildY);

  // Timber stakes & stone piles during early frames (0..2)
  if (frame <= 2) {
    [xSpan[0], xSpan[1]].forEach((sx) => {
      fg.line(sx, 25, sx, 28, scafMid);
    });
    fg.rect(12, 26, 5, 2, p.stoneMid);
    fg.set(13, 26, p.stoneLit);
  }

  // Wooden scaffolding poles & cross-braces during active construction (frames 3..12)
  if (frame >= 3 && frame <= 12) {
    const scafTop = Math.max(topTarget + 2, maxBuildY - 3);
    const lx = Math.max(1, xSpan[0] - 1);
    const rx = Math.min(30, xSpan[1] + 1);
    fg.line(lx, scafTop, lx, 28, scafMid);
    fg.line(rx, scafTop, rx, 28, scafDark);
    // Horizontal plank platform near active build height
    const plankY = Math.min(25, Math.max(scafTop + 2, maxBuildY + 1));
    fg.line(lx, plankY, rx, plankY, scafMid);
    // Diagonal brace
    fg.line(lx, 28, lx + 3, plankY, scafDark);
    fg.line(rx, 28, rx - 3, plankY, scafDark);
  }

  fg.outline(p.outline);

  // Un-outlined active construction hammer sparks & wood-dust puffs
  if (frame >= 1 && frame <= 13) {
    const sy = Math.min(26, Math.max(topTarget + 1, maxBuildY));
    const sx = 8 + ((frame * 5) % 16);
    if (frame % 2 === 0) {
      out.blend(sx, sy, sparkHi);
      out.blend(sx + 1, sy - 1, sparkMid);
      out.blend(sx - 1, sy + 1, sparkMid);
    }
    // Dust puffs at base
    out.blend(xSpan[0] + (frame % 3), 28 - (frame % 2), [235, 224, 200, 175]);
    out.blend(xSpan[1] - (frame % 3), 27 - ((frame + 1) % 2), [210, 198, 174, 155]);
  } else if (frame >= 14) {
    // Celebratory completion sparkle near roof peak
    out.blend(16, Math.max(2, topTarget - 2), sparkHi);
    out.blend(15, Math.max(2, topTarget - 1), sparkMid);
    out.blend(17, Math.max(2, topTarget - 1), sparkMid);
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawTent(variant: 'traveler' | 'nomad', frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const ripple = Math.sin(t) > 0.3 ? 1 : 0;

  if (variant === 'traveler') {
    const outline = hex('#211b17');
    const canvasHi = hex('#f5eedc');
    const canvasLit = hex('#e3d7be');
    const canvasMid = hex('#c2b293');
    const canvasDark = hex('#8f7e63');
    const wood = hex('#6e482b');
    const interior = hex('#241a16');
    const lantern = frame % 8 < 4 ? hex('#ffd65e') : hex('#ffb833');

    out.ellipse(12, 20.5, 8.2, 1.8, [16, 18, 22, 85], true);

    // A-frame tent body (y=8..19)
    for (let ry = 0; ry <= 11; ry++) {
      const y = 8 + ry;
      const half = Math.round(1 + ry * 0.62);
      for (let x = 12 - half; x <= 12 + half; x++) {
        let col = x < 12 ? canvasLit : canvasMid;
        if (ry === 0 || x === 12 - half) col = canvasHi;
        if (x >= 12 + half - 1) col = canvasDark;
        if (ripple && ry > 5 && x === 12 - half + 1) col = canvasMid;
        fg.set(x, y, col);
      }
    }
    // Wooden ridge pole tip & open entry flap with warm interior lantern
    fg.set(12, 7, wood);
    fg.set(12, 20, wood);
    for (let ry = 4; ry <= 11; ry++) {
      const y = 8 + ry;
      const openW = Math.round((ry - 3) * 0.38);
      for (let x = 12 - openW; x <= 12 + openW; x++) {
        fg.set(x, y, interior);
      }
    }
    fg.set(12, 17, lantern);

    // Guy ropes & ground pegs
    fg.line(5, 17, 3, 20, canvasDark);
    fg.set(3, 20, wood);
    fg.line(19, 17, 21, 20, canvasDark);
    fg.set(21, 20, wood);

    fg.outline(outline);
  } else {
    // Nomad Pavilion / Yurt Tent
    const outline = hex('#261814');
    const clothHi = hex('#f7e8cc');
    const clothMid = hex('#dec49b');
    const clothDark = hex('#ad8f65');
    const bandLit = hex('#eb7e36');
    const bandMid = hex('#bd472b');
    const wood = hex('#694328');
    const interior = hex('#261914');
    const banner = hex('#ffcf54');

    out.ellipse(12, 20.5, 8.6, 2.0, [20, 16, 12, 85], true);

    // Conical roof dome (y=7..12)
    for (let ry = 0; ry <= 5; ry++) {
      const y = 7 + ry;
      const half = Math.round(1 + ry * 1.25);
      for (let x = 12 - half; x <= 12 + half; x++) {
        let col = x < 12 ? clothHi : clothMid;
        if (ry === 5) col = x < 12 ? bandLit : bandMid;
        else if (x > 14) col = clothDark;
        fg.set(x, y, col);
      }
    }
    // Cylindrical pavilion walls (y=13..19)
    for (let y = 13; y <= 19; y++) {
      for (let x = 5; x <= 19; x++) {
        let col = x < 11 ? clothHi : x < 16 ? clothMid : clothDark;
        if (y === 19) col = bandMid;
        if (ripple && y === 16 && (x === 6 || x === 18)) col = clothDark;
        fg.set(x, y, col);
      }
    }
    // Arched entry flap
    fg.rect(10, 15, 4, 5, interior);
    fg.line(10, 14, 13, 14, bandLit);
    // Pole & fluttering pennant
    fg.line(12, 4, 12, 6, wood);
    fg.set(13, 4, bandLit);
    fg.set(14 + ripple, 4, banner);
    fg.set(13, 5, bandMid);

    fg.outline(outline);
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawCampfire(variant: 'stone' | 'cooking', frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const flicker = frame % 4;

  const outline = hex('#211815');
  const stoneLit = hex('#9aa4b5');
  const stoneMid = hex('#6e788a');
  const stoneDark = hex('#48505e');
  const logLit = hex('#8c5b38');
  const logDark = hex('#52321c');
  const ember = hex('#eb4b23');
  const flameRed = hex('#eb5123');
  const flameOrange = hex('#ff9c2b');
  const flameGold = hex('#ffdf59');
  const flameCore = hex('#fff9c7');

  // Warm firelight ground glow pulsing softly
  const glowR = 6.5 + Math.sin(t * 2) * 0.6;
  out.ellipse(12, 18.5, glowR, 2.6, [255, 145, 45, 75], true);

  // Crossed firewood logs
  fg.line(7, 19, 16, 17, logLit);
  fg.line(7, 20, 16, 18, logDark);
  fg.line(17, 19, 8, 17, logLit);
  fg.line(17, 20, 8, 18, logDark);
  fg.set(11, 18, ember);
  fg.set(13, 18, ember);

  // Stone hearth ring
  [
    [7, 19],
    [9, 20],
    [12, 20],
    [15, 20],
    [17, 19],
  ].forEach(([sx, sy], idx) => {
    fg.rect(sx, sy, 2, 2, idx % 2 === 0 ? stoneMid : stoneDark);
    fg.set(sx, sy, stoneLit);
  });

  if (variant === 'cooking') {
    const pole = hex('#633e24');
    const potDark = hex('#272b36');
    const potMid = hex('#414859');
    const potLit = hex('#69738a');
    // Tripod timber poles
    fg.line(12, 5, 6, 19, pole);
    fg.line(12, 5, 18, 19, pole);
    fg.line(12, 5, 12, 10, pole);
    // Hanging iron cauldron
    fg.rect(9, 10, 6, 4, potMid);
    fg.line(10, 14, 13, 14, potDark);
    fg.set(10, 11, potLit);
    fg.set(14, 12, potDark);
    fg.line(9, 10, 14, 10, potLit);
  }

  // Roaring multi-tongue campfire flames
  const sway = flicker === 0 ? -1 : flicker === 2 ? 1 : 0;
  const flameH = variant === 'cooking' ? 4 : 6;
  const baseY = 17;
  for (let fy = 0; fy < flameH; fy++) {
    const y = baseY - fy;
    const w = Math.max(0, Math.round((flameH - fy) * 0.48));
    for (let dx = -w; dx <= w; dx++) {
      const x = 12 + dx + (fy >= 3 ? sway : 0);
      let col = flameOrange;
      if (fy <= 1 && Math.abs(dx) <= 1) col = flameCore;
      else if (fy <= 2) col = flameGold;
      else if (fy >= flameH - 1) col = flameRed;
      fg.set(x, y, col);
    }
  }
  if (variant === 'stone') {
    // Secondary lively flame tip
    fg.set(12 - sway, baseY - flameH, flameGold);
  }

  fg.outline(outline);

  // Un-outlined rising ember sparks & smoke/steam wisps
  for (let i = 0; i < 3; i++) {
    const lift = (frame + i * 5) % 10;
    const sy = (variant === 'cooking' ? 9 : 11) - lift;
    const sx = Math.round(12 + Math.sin(t + i * 2.1) * 2.2);
    if (sy >= 1) {
      if (variant === 'cooking' && i < 2) {
        out.blend(sx, sy, [235, 242, 248, Math.max(45, 175 - lift * 14)]);
      } else {
        out.blend(sx, sy, lift < 5 ? flameGold : flameOrange);
      }
    }
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

// =============================================================================
// CROPS & SUGAR CANES (Animated 4x4)
// =============================================================================

function paintSoilBed16(fg: PixelGrid, out: PixelGrid, yTop = 12) {
  out.ellipse(8, yTop + 2.2, 6.2, 1.4, [18, 14, 10, 80], true);
  const soilDark = hex('#4a3121');
  const soilMid = hex('#6b4831');
  const soilLit = hex('#8a6044');
  fg.rect(3, yTop, 10, 2, soilMid);
  fg.line(4, yTop, 11, yTop, soilLit);
  fg.line(3, yTop + 2, 12, yTop + 2, soilDark);
  fg.set(5, yTop + 1, soilDark);
  fg.set(9, yTop + 1, soilDark);
}

function drawCropWheat(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const t = (frame / 16) * Math.PI * 2;
  const outline = hex('#241c12');
  const stalk = hex('#8f8236');
  const goldDark = hex('#9e6d1c');
  const goldMid = hex('#cfa02d');
  const goldLit = hex('#f2cf4e');
  const goldHi = hex('#fff2a6');

  paintSoilBed16(fg, out, 12);

  const xs = [4, 6, 8, 10, 12];
  const heights = [6, 8, 9, 7, 6];
  xs.forEach((bx, idx) => {
    const h = heights[idx];
    const phase = t + idx * 0.45;
    const sway = Math.round(Math.sin(phase) * 1.15);
    const topY = 12 - h;
    fg.line(bx, 12, bx + Math.round(sway * 0.5), 12 - Math.floor(h * 0.5), stalk);
    // Wheat grain head
    for (let gy = topY; gy <= topY + 4; gy++) {
      const gx = bx + sway + (gy > topY + 2 ? -Math.round(sway * 0.4) : 0);
      const isGlint = (frame + idx * 3) % 16 < 3 && gy === topY + 1;
      fg.set(gx, gy, isGlint ? goldHi : gy === topY ? goldLit : goldMid);
      if (gy > topY && gy < topY + 4) {
        fg.set(gx + (idx % 2 === 0 ? 1 : -1), gy, gy === topY + 1 ? goldLit : goldDark);
      }
    }
  });

  fg.outline(outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawCropCorn(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const outline = hex('#192414');
  const soilDark = hex('#4a3121');
  const soilMid = hex('#6b4831');
  const soilLit = hex('#8a6044');
  const leafDark = hex('#2d6124');
  const leafMid = hex('#489135');
  const leafLit = hex('#6fc24c');
  const cobMid = hex('#ebb836');
  const cobHi = hex('#ffe98a');
  const tassel = hex('#ebd68a');

  out.ellipse(12, 21, 7.6, 1.7, [16, 18, 12, 85], true);
  fg.rect(5, 19, 14, 2, soilMid);
  fg.line(6, 19, 17, 19, soilLit);
  fg.line(5, 21, 18, 21, soilDark);

  const stalks = [
    { bx: 8, h: 12, cobSide: -1, phase: 0 },
    { bx: 12, h: 15, cobSide: 1, phase: 0.7 },
    { bx: 16, h: 13, cobSide: 1, phase: 1.4 },
  ];

  stalks.forEach((s, idx) => {
    const sway = Math.round(Math.sin(t + s.phase) * 1.25);
    const midSway = Math.round(sway * 0.5);
    const topY = 19 - s.h;

    // Stalk stem
    fg.line(s.bx, 19, s.bx + midSway, 19 - Math.floor(s.h * 0.55), leafDark);
    fg.line(s.bx + midSway, 19 - Math.floor(s.h * 0.55), s.bx + sway, topY + 2, leafMid);

    // Arching side leaves
    const leafY1 = 19 - Math.floor(s.h * 0.4);
    fg.line(s.bx + midSway, leafY1, s.bx + midSway - 3, leafY1 - 1, leafMid);
    fg.set(s.bx + midSway - 4, leafY1, leafLit);

    const leafY2 = 19 - Math.floor(s.h * 0.7);
    fg.line(s.bx + sway, leafY2, s.bx + sway + 3, leafY2 - 1, leafLit);
    fg.set(s.bx + sway + 4, leafY2, leafMid);

    // Golden corn cob tucked against stalk
    const cobY = 19 - Math.floor(s.h * 0.58);
    const cobX = s.bx + midSway + s.cobSide;
    fg.rect(cobX, cobY, 2, 3, cobMid);
    fg.set(cobX, cobY, (frame + idx * 4) % 16 < 4 ? cobHi : cobMid);
    fg.set(cobX, cobY + 3, leafDark);

    // Top feather tassel
    fg.set(s.bx + sway, topY + 1, tassel);
    fg.set(s.bx + sway - 1, topY, tassel);
    fg.set(s.bx + sway + 1, topY, tassel);
  });

  fg.outline(outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawCropCarrot(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const t = (frame / 16) * Math.PI * 2;
  const outline = hex('#1f1c14');
  const carrotDark = hex('#b84514');
  const carrotMid = hex('#eb6d23');
  const carrotLit = hex('#ffa24a');
  const leafDark = hex('#235423');
  const leafMid = hex('#3d8a35');
  const leafLit = hex('#69bd4d');
  const leafHi = hex('#9ae06e');

  paintSoilBed16(fg, out, 12);

  const spots = [
    { bx: 5, phase: 0 },
    { bx: 8, phase: 0.9 },
    { bx: 11, phase: 1.8 },
  ];

  spots.forEach((sp, idx) => {
    const sway = Math.round(Math.sin(t + sp.phase) * 0.9);
    const bob = Math.round(Math.cos(t * 2 + sp.phase) * 0.45);
    // Carrot shoulder emerging from tilled soil
    fg.set(sp.bx, 11, carrotMid);
    fg.set(sp.bx + 1, 11, idx === 1 ? carrotLit : carrotDark);
    fg.set(sp.bx, 10, carrotLit);
    // Feathery green top fronds
    fg.set(sp.bx + sway, 9 + bob, leafDark);
    fg.line(sp.bx + sway, 9 + bob, sp.bx + sway - 1, 6 + bob, leafMid);
    fg.line(sp.bx + sway, 9 + bob, sp.bx + sway + 1, 6 + bob, leafLit);
    fg.set(sp.bx + sway, 5 + bob, (frame + idx * 5) % 16 < 3 ? leafHi : leafLit);
  });

  fg.outline(outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawCropPumpkin(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const t = (frame / 16) * Math.PI * 2;
  const rustle = Math.round(Math.sin(t) * 0.8);
  const outline = hex('#211711');
  const vineDark = hex('#214f22');
  const vineMid = hex('#3a8234');
  const vineLit = hex('#5cb346');
  const pumpDark = hex('#9e3c14');
  const pumpMid = hex('#d9601e');
  const pumpLit = hex('#f58b2c');
  const pumpHi = hex('#ffc163');
  const stem = hex('#5c3e24');

  paintSoilBed16(fg, out, 12);

  // Sprawling vine & animated leaf tips
  fg.line(3, 11, 13, 11, vineDark);
  fg.rect(3 + rustle, 9, 2, 2, vineMid);
  fg.set(3 + rustle, 9, vineLit);
  fg.rect(12 - rustle, 10, 2, 2, vineMid);
  fg.set(13 - rustle, 10, vineLit);

  // Main hero pumpkin (left-center)
  fg.rect(4, 8, 6, 4, pumpMid);
  fg.line(5, 7, 8, 7, pumpLit);
  fg.line(4, 8, 4, 11, pumpDark);
  fg.line(9, 8, 9, 11, pumpDark);
  fg.line(7, 8, 7, 11, pumpDark);
  fg.set(6, 8, frame % 8 < 3 ? pumpHi : pumpLit);
  fg.set(6, 6, stem);
  fg.set(7 + rustle, 6, vineLit);

  // Companion smaller pumpkin (right)
  fg.rect(10, 9, 3, 3, pumpMid);
  fg.set(11, 9, pumpLit);
  fg.set(12, 10, pumpDark);
  fg.set(11, 8, stem);

  fg.outline(outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawCropTomato(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const t = (frame / 16) * Math.PI * 2;
  const sway = Math.round(Math.sin(t) * 0.8);
  const outline = hex('#1d1914');
  const stake = hex('#754d30');
  const stakeLit = hex('#9c6b46');
  const leafDark = hex('#1f4f24');
  const leafMid = hex('#387d35');
  const leafLit = hex('#5bb046');
  const tomDark = hex('#991c22');
  const tomMid = hex('#d9302e');
  const tomHi = hex('#ff9c8a');
  const blossom = hex('#ffe66b');

  paintSoilBed16(fg, out, 12);

  // Wooden trellis stake
  fg.line(8, 3, 8, 12, stake);
  fg.set(8, 3, stakeLit);
  fg.line(6, 6, 10, 6, stake);

  // Leafy tomato bush clinging to stake
  fg.rect(5 + sway, 6, 6, 5, leafMid);
  fg.rect(6 + sway, 4, 4, 3, leafLit);
  fg.set(5 + sway, 10, leafDark);
  fg.set(10 + sway, 10, leafDark);
  fg.set(4 + sway, 8, leafMid);
  fg.set(11 + sway, 8, leafLit);

  // Glossy ripe tomatoes + blossom
  const fruits = [
    [6, 7],
    [10, 8],
    [7, 10],
    [9, 6],
  ];
  fruits.forEach(([fx, fy], idx) => {
    const x = fx + sway;
    fg.set(x, fy, tomMid);
    fg.set(x, fy + 1, tomDark);
    if ((frame + idx * 4) % 16 < 3) {
      fg.set(x, fy, tomHi);
    }
  });
  fg.set(6 + sway, 5, blossom);

  fg.outline(outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawCropSugarCane(variant: 'lush' | 'plume', frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const outline = hex('#162417');
  const bankDark = hex('#4a3524');
  const bankMid = hex('#6b4d35');
  const waterEdge = hex('#409fd9');
  const waterGlint = hex('#8cd6ff');

  const caneDark = variant === 'lush' ? hex('#28612b') : hex('#3a692b');
  const caneMid = variant === 'lush' ? hex('#44963e') : hex('#639c3e');
  const caneLit = variant === 'lush' ? hex('#72c752') : hex('#98bf4b');
  const caneNode = hex('#d9f5a6');
  const leafDark = hex('#255c27');
  const leafLit = hex('#6cc44f');
  const leafHi = hex('#a9eb75');
  const plumeMid = hex('#ded3b4');
  const plumeLit = hex('#fff7e0');

  // Moist riverbank soil + subtle water ripple strip at base
  out.ellipse(12, 21.2, 7.6, 1.7, [14, 22, 16, 85], true);
  fg.rect(5, 19, 14, 2, bankMid);
  fg.line(5, 21, 18, 21, bankDark);
  const waveShift = frame % 8 < 4 ? 0 : 1;
  out.line(5 + waveShift, 22, 16 + waveShift, 22, waterEdge);
  out.set(8 + waveShift * 2, 22, waterGlint);

  const stalks = [
    { bx: 7, h: 12, phase: 0 },
    { bx: 10, h: 15, phase: 0.6 },
    { bx: 13, h: 14, phase: 1.2 },
    { bx: 16, h: 11, phase: 1.8 },
  ];

  stalks.forEach((st, idx) => {
    const swayTop = Math.round(Math.sin(t + st.phase) * 1.4);
    const swayMid = Math.round(swayTop * 0.5);
    const topY = 19 - st.h;

    for (let dy = 0; dy <= st.h; dy++) {
      const y = 19 - dy;
      const frac = dy / st.h;
      const x = st.bx + (frac > 0.68 ? swayTop : frac > 0.34 ? swayMid : 0);
      const isNode = dy > 0 && dy < st.h && dy % 3 === 0;

      fg.set(x, y, isNode ? caneNode : frac > 0.55 ? caneLit : caneMid);
      fg.set(x + 1, y, isNode ? caneLit : caneDark);
    }

    // Long arching sugar cane blades
    const tipX = st.bx + swayTop;
    const leafCol = (frame + idx * 4) % 16 < 3 ? leafHi : leafLit;
    const sideDir = idx % 2 === 0 ? -1 : 1;
    fg.line(tipX, topY + 2, tipX + sideDir * 3, topY + 1, leafCol);
    fg.set(tipX + sideDir * 4, topY + 2, leafDark);
    fg.line(tipX + 1, topY + 4, tipX + 1 - sideDir * 2, topY + 3, leafLit);

    if (variant === 'plume') {
      // Silvery-cream flowering sugar cane plume
      fg.set(tipX, topY, plumeMid);
      fg.set(tipX + swayTop, topY - 1, plumeLit);
      fg.set(tipX + swayTop + 1, topY - 1, plumeMid);
      if (idx === 1 || idx === 2) {
        fg.set(tipX + swayTop, topY - 2, plumeLit);
      }
    } else {
      fg.set(tipX, topY, leafCol);
      fg.set(tipX - sideDir, topY - 1, leafLit);
    }
  });

  fg.outline(outline);

  // Subtle un-outlined dew / pollen motes in breeze
  const moteX = Math.round(12 + Math.sin(t) * 5);
  const moteY = 4 + ((frame * 2) % 8);
  out.blend(
    moteX,
    moteY,
    variant === 'plume' ? [255, 246, 210, 175] : [184, 245, 130, 170]
  );

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

// =============================================================================
// RESOURCES — WOOD & STONE (Static 4x4 Variation Sheets)
// =============================================================================

interface WoodPal {
  outline: RGBA;
  barkDark: RGBA;
  barkMid: RGBA;
  barkLit: RGBA;
  heartDark: RGBA;
  heartMid: RGBA;
  heartLit: RGBA;
  moss: RGBA;
}

const WOOD_PALS: Record<'oak' | 'pine' | 'birch' | 'dark', WoodPal> = {
  oak: {
    outline: hex('#1f1510'),
    barkDark: hex('#4f311f'),
    barkMid: hex('#734a30'),
    barkLit: hex('#996745'),
    heartDark: hex('#9e744b'),
    heartMid: hex('#cca06c'),
    heartLit: hex('#edd09d'),
    moss: hex('#569e3d'),
  },
  pine: {
    outline: hex('#211411'),
    barkDark: hex('#47271f'),
    barkMid: hex('#6b3b2c'),
    barkLit: hex('#91533c'),
    heartDark: hex('#a8724b'),
    heartMid: hex('#d69f6e'),
    heartLit: hex('#f2cca0'),
    moss: hex('#3f854d'),
  },
  birch: {
    outline: hex('#211e1a'),
    barkDark: hex('#575248'),
    barkMid: hex('#bab3a4'),
    barkLit: hex('#e8e2d5'),
    heartDark: hex('#9c7954'),
    heartMid: hex('#cca87c'),
    heartLit: hex('#ebd2ad'),
    moss: hex('#65ad47'),
  },
  dark: {
    outline: hex('#171112'),
    barkDark: hex('#33221f'),
    barkMid: hex('#4d352e'),
    barkLit: hex('#6b4b41'),
    heartDark: hex('#6e4c38'),
    heartMid: hex('#996f54'),
    heartLit: hex('#bf9373'),
    moss: hex('#4d8c42'),
  },
};

function drawHorizLog16(fg: PixelGrid, x: number, y: number, len: number, p: WoodPal, withMoss = false) {
  fg.rect(x, y, len, 4, p.barkMid);
  fg.line(x, y, x + len - 2, y, p.barkLit);
  fg.line(x, y + 3, x + len - 1, y + 3, p.barkDark);
  // End grain cut circle
  fg.rect(x + len - 2, y + 1, 2, 2, p.heartMid);
  fg.set(x + len - 2, y + 1, p.heartLit);
  if (withMoss) {
    fg.set(x + 2, y, p.moss);
    fg.set(x + 3, y, p.moss);
  }
}

function drawResWoodLogs(index: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const speciesOrder: Array<'oak' | 'pine' | 'birch' | 'dark'> = ['oak', 'pine', 'birch', 'dark'];
  const p = WOOD_PALS[speciesOrder[index % 4]];
  const mode = Math.floor(index / 4); // 0: single logs, 1: stumps, 2: diagonal/notched logs, 3: twin/mossy logs

  out.ellipse(8, 12.6, 5.2, 1.5, [16, 14, 12, 82], true);

  if (mode === 0) {
    // Classic single horizontal felled log
    drawHorizLog16(fg, 3, 8, 10, p, index % 2 === 1);
    fg.set(6, 9, p.barkDark);
    fg.set(9, 10, p.barkDark);
  } else if (mode === 1) {
    // Cut tree stump with exposed growth rings & roots
    fg.rect(5, 8, 6, 5, p.barkMid);
    fg.line(5, 8, 5, 12, p.barkLit);
    fg.line(10, 8, 10, 12, p.barkDark);
    fg.set(4, 12, p.barkDark);
    fg.set(11, 12, p.barkDark);
    fg.rect(5, 6, 6, 2, p.heartMid);
    fg.line(6, 6, 9, 6, p.heartLit);
    fg.set(7, 7, p.heartDark);
    if (index % 2 === 0) fg.set(5, 10, p.moss);
  } else if (mode === 2) {
    // Diagonal felled timber log with cut end facing viewer
    for (let i = 0; i < 8; i++) {
      const lx = 3 + i;
      const ly = 11 - Math.floor(i * 0.55);
      fg.rect(lx, ly, 2, 3, p.barkMid);
      fg.set(lx, ly, p.barkLit);
      fg.set(lx + 1, ly + 2, p.barkDark);
    }
    fg.rect(10, 6, 3, 3, p.heartMid);
    fg.set(11, 7, p.heartLit);
    fg.set(12, 8, p.heartDark);
  } else {
    // Short stubby log pair / notched chop log
    drawHorizLog16(fg, 3, 9, 9, p, true);
    fg.set(7, 9, p.heartLit);
    fg.set(8, 9, p.heartMid);
    fg.set(6, 7, p.heartMid);
    fg.set(7, 7, p.heartLit);
  }

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawResWoodLumber(index: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const speciesOrder: Array<'oak' | 'pine' | 'birch' | 'dark'> = ['oak', 'pine', 'birch', 'dark'];
  const p = WOOD_PALS[speciesOrder[index % 4]];
  const mode = Math.floor(index / 4); // 0: 3-log stack, 1: rope bundle, 2: cut planks, 3: split firewood & chips

  out.ellipse(8, 12.8, 5.4, 1.5, [16, 14, 12, 84], true);

  if (mode === 0) {
    // 3-log pyramid stack
    drawHorizLog16(fg, 3, 9, 9, p);
    drawHorizLog16(fg, 5, 9, 9, p);
    drawHorizLog16(fg, 4, 6, 9, p);
  } else if (mode === 1) {
    // Rope-bound firewood bundle
    const rope = hex('#d4b475');
    drawHorizLog16(fg, 3, 9, 10, p);
    drawHorizLog16(fg, 4, 6, 9, p);
    fg.line(7, 6, 7, 12, rope);
    fg.line(10, 6, 10, 12, rope);
  } else if (mode === 2) {
    // Stacked milled lumber planks
    for (let row = 0; row < 3; row++) {
      const py = 10 - row * 2;
      const px = 3 + (row % 2);
      fg.rect(px, py, 10, 2, p.heartMid);
      fg.line(px, py, px + 8, py, p.heartLit);
      fg.set(px + 9, py + 1, p.heartDark);
      fg.set(px + 4, py + 1, p.barkDark);
    }
  } else {
    // Chopping block + split firewood wedges
    fg.rect(6, 8, 5, 5, p.barkMid);
    fg.rect(6, 7, 5, 1, p.heartLit);
    fg.rect(3, 10, 2, 3, p.heartMid);
    fg.set(3, 10, p.barkDark);
    fg.rect(11, 10, 2, 3, p.heartLit);
    fg.set(12, 11, p.barkMid);
  }

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawResWoodTrunks(index: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const speciesOrder: Array<'oak' | 'pine' | 'birch' | 'dark'> = ['oak', 'pine', 'birch', 'dark'];
  const p = WOOD_PALS[speciesOrder[index % 4]];
  const mode = Math.floor(index / 4); // 0: fallen mossy trunk, 1: lumber yard stack, 2: hollow trunk w/ branch, 3: sawed log pile

  out.ellipse(12, 19.5, 8.2, 2.0, [16, 14, 10, 84], true);

  if (mode === 0) {
    // Long fallen trunk with roots & moss
    fg.rect(4, 13, 15, 5, p.barkMid);
    fg.line(4, 13, 17, 13, p.barkLit);
    fg.line(4, 17, 18, 17, p.barkDark);
    fg.rect(17, 14, 3, 3, p.heartMid);
    fg.set(18, 15, p.heartLit);
    fg.line(3, 12, 5, 18, p.barkDark);
    fg.rect(7, 12, 4, 2, p.moss);
    fg.set(13, 13, p.moss);
  } else if (mode === 1) {
    // Tall 6-log lumber yard stack with side stakes
    const stake = p.barkDark;
    for (let row = 0; row < 3; row++) {
      const count = 3 - row;
      const y = 15 - row * 3;
      for (let k = 0; k < count; k++) {
        const x = 5 + row * 2 + k * 4;
        fg.rect(x, y, 4, 3, p.barkMid);
        fg.rect(x + 1, y + 1, 2, 1, p.heartLit);
      }
    }
    fg.line(4, 10, 4, 18, stake);
    fg.line(19, 10, 19, 18, stake);
  } else if (mode === 2) {
    // Fallen forked trunk & stump cluster
    fg.rect(5, 13, 13, 5, p.barkMid);
    fg.line(5, 13, 16, 13, p.barkLit);
    fg.line(5, 17, 17, 17, p.barkDark);
    fg.line(9, 13, 7, 9, p.barkMid);
    fg.set(7, 9, p.heartLit);
    fg.rect(16, 14, 3, 3, p.heartDark);
    fg.set(17, 15, p.heartMid);
    fg.set(11, 13, p.moss);
  } else {
    // Sawhorse / cut timber beams + stacked planks
    fg.rect(5, 14, 14, 4, p.heartMid);
    fg.line(5, 14, 18, 14, p.heartLit);
    fg.line(5, 17, 18, 17, p.heartDark);
    fg.rect(6, 10, 12, 4, p.barkMid);
    fg.line(6, 10, 17, 10, p.barkLit);
    fg.rect(16, 11, 2, 2, p.heartLit);
  }

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

interface StonePal {
  outline: RGBA;
  dark: RGBA;
  mid: RGBA;
  lit: RGBA;
  hi: RGBA;
  accent: RGBA;
}

const STONE_PALS: Record<'granite' | 'slate' | 'sandstone' | 'mossy', StonePal> = {
  granite: {
    outline: hex('#1e222b'),
    dark: hex('#51596b'),
    mid: hex('#737d91'),
    lit: hex('#99a4b8'),
    hi: hex('#c7d0e0'),
    accent: hex('#616a7d'),
  },
  slate: {
    outline: hex('#161b26'),
    dark: hex('#374157'),
    mid: hex('#4f5c78'),
    lit: hex('#6d7d9e'),
    hi: hex('#99a9c9'),
    accent: hex('#2b3447'),
  },
  sandstone: {
    outline: hex('#291d14'),
    dark: hex('#8f6d48'),
    mid: hex('#b58e5e'),
    lit: hex('#d4ad79'),
    hi: hex('#f0cfa1'),
    accent: hex('#755736'),
  },
  mossy: {
    outline: hex('#19211d'),
    dark: hex('#485259'),
    mid: hex('#67737a'),
    lit: hex('#8a979e'),
    hi: hex('#b8c4c9'),
    accent: hex('#569e42'),
  },
};

function drawResStoneRocks(index: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const palOrder: Array<'granite' | 'slate' | 'sandstone' | 'mossy'> = [
    'granite',
    'slate',
    'sandstone',
    'mossy',
  ];
  const p = STONE_PALS[palOrder[index % 4]];
  const mode = Math.floor(index / 4); // 0: rounded stone, 1: angular shard, 2: pebble cluster, 3: dressed stone blocks
  const rng = mulberry32(9100 + index * 37);

  out.ellipse(8, 12.6, 5.0, 1.5, [14, 16, 22, 82], true);

  if (mode === 0) {
    fg.blob(8, 9.4, 4.4, 3.2, p, rng);
    fg.set(6, 7, p.hi);
    if (index % 4 === 3) {
      fg.set(7, 7, p.accent);
      fg.set(8, 7, p.accent);
    }
  } else if (mode === 1) {
    // Angular jagged rock crystal/crag
    for (let y = 5; y <= 12; y++) {
      const w = y < 8 ? y - 3 : 5;
      for (let x = 8 - Math.floor(w * 0.7); x <= 8 + Math.floor(w * 0.8); x++) {
        let col = p.mid;
        if (x < 8 && y < 9) col = p.lit;
        if (x === 7 && y === 6) col = p.hi;
        if (x > 9 || y >= 11) col = p.dark;
        fg.set(x, y, col);
      }
    }
  } else if (mode === 2) {
    // 3-pebble cluster
    fg.blob(6, 10, 2.5, 2.0, p, rng);
    fg.blob(10.5, 10.5, 2.2, 1.8, p, rng);
    fg.blob(8.5, 8.2, 2.0, 1.6, p, rng);
  } else {
    // Cut stone masonry blocks
    fg.rect(4, 9, 8, 4, p.mid);
    fg.line(4, 9, 11, 9, p.lit);
    fg.line(4, 12, 11, 12, p.dark);
    fg.set(8, 10, p.dark);
    fg.set(8, 11, p.dark);
    fg.rect(5, 6, 6, 3, p.lit);
    fg.line(5, 6, 9, 6, p.hi);
    fg.set(10, 8, p.dark);
  }

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawResStoneBoulders(index: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const palOrder: Array<'granite' | 'slate' | 'sandstone' | 'mossy'> = [
    'granite',
    'slate',
    'sandstone',
    'mossy',
  ];
  const p = STONE_PALS[palOrder[index % 4]];
  const mode = Math.floor(index / 4);
  const rng = mulberry32(9500 + index * 43);

  out.ellipse(12, 19.4, 7.6, 2.0, [14, 16, 22, 86], true);

  if (mode === 0) {
    // Heavy classic boulder + side rock
    fg.blob(11, 14, 6.4, 4.8, p, rng);
    fg.blob(16.5, 16, 3.0, 2.4, p, rng);
    fg.line(8, 11, 11, 10, p.hi);
    if (index % 4 === 3) {
      fg.ellipse(10, 10.5, 2.5, 0.9, p.accent);
    }
  } else if (mode === 1) {
    // Tall craggy monolith boulder
    fg.blob(12, 14.5, 5.8, 4.2, p, rng);
    fg.blob(11.5, 9.8, 3.6, 3.4, p, rng);
    fg.line(10, 8, 11, 12, p.hi);
    fg.line(13, 12, 14, 16, p.dark);
  } else if (mode === 2) {
    // Layered flat plateau boulder
    fg.rect(5, 13, 14, 5, p.dark);
    fg.rect(6, 10, 12, 4, p.mid);
    fg.rect(7, 8, 9, 3, p.lit);
    fg.line(8, 8, 13, 8, p.hi);
    fg.set(11, 12, p.dark);
    fg.set(15, 15, p.dark);
  } else {
    // Cracked split boulder pair
    fg.blob(8.5, 14, 4.2, 4.2, p, rng);
    fg.blob(15.2, 14.5, 3.9, 3.6, p, rng);
    fg.line(12, 11, 12, 18, p.outline);
    fg.set(7, 11, p.hi);
    fg.set(14, 12, p.hi);
  }

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawResStoneQuarry(index: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const palOrder: Array<'granite' | 'slate' | 'sandstone' | 'mossy'> = [
    'granite',
    'slate',
    'sandstone',
    'mossy',
  ];
  const p = STONE_PALS[palOrder[index % 4]];
  const mode = Math.floor(index / 4); // 0: cairn stack, 1: quarry brick stack, 2: stepped rock outcrop, 3: rough-hewn slabs
  const rng = mulberry32(9900 + index * 51);

  out.ellipse(12, 19.6, 7.6, 2.0, [14, 16, 22, 86], true);

  if (mode === 0) {
    // Balanced 4-stone cairn marker
    fg.blob(12, 16.5, 5.2, 2.4, p, rng);
    fg.blob(12, 13.0, 4.0, 2.0, p, rng);
    fg.blob(12, 10.0, 2.9, 1.6, p, rng);
    fg.blob(12, 7.6, 1.9, 1.3, p, rng);
  } else if (mode === 1) {
    // Stacked dressed quarry stone blocks
    fg.rect(5, 14, 6, 4, p.mid);
    fg.rect(12, 14, 7, 4, p.dark);
    fg.line(5, 14, 10, 14, p.lit);
    fg.line(12, 14, 18, 14, p.mid);
    fg.rect(7, 10, 6, 4, p.lit);
    fg.rect(13, 10, 4, 4, p.mid);
    fg.line(7, 10, 12, 10, p.hi);
    fg.rect(9, 7, 5, 3, p.lit);
    fg.line(9, 7, 13, 7, p.hi);
  } else if (mode === 2) {
    // Jagged mineral/stone outcrop spire
    fg.blob(12, 15, 6.2, 3.8, p, rng);
    for (let y = 6; y <= 14; y++) {
      const hw = Math.max(1, Math.round((y - 5) * 0.48));
      for (let x = 12 - hw; x <= 12 + hw; x++) {
        fg.set(x, y, x < 12 ? p.lit : p.mid);
      }
    }
    fg.set(11, 7, p.hi);
    fg.set(14, 13, p.accent);
  } else {
    // Split quarry slabs leaning against stone base
    fg.blob(10, 15.5, 5.2, 3.2, p, rng);
    fg.rect(12, 9, 5, 9, p.mid);
    fg.line(12, 9, 16, 9, p.hi);
    fg.line(16, 10, 16, 17, p.dark);
    fg.line(8, 13, 11, 13, p.hi);
  }

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

// =============================================================================
// FOOD — RAW, COOKED & FRUITS (Static 4x4 Sprite Sheets)
// =============================================================================

function drawFoodRaw(index: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const outline = hex('#211717');
  out.ellipse(8, 12.8, 4.6, 1.3, [16, 14, 14, 78], true);

  const bone = hex('#f2eadc');
  const boneShade = hex('#cfc2ad');
  const fat = hex('#fae8e3');

  switch (index) {
    case 0: {
      // Raw Beef Steak
      const dark = hex('#8c2029');
      const mid = hex('#c4333d');
      const lit = hex('#e35959');
      fg.rect(4, 6, 8, 5, mid);
      fg.rect(5, 5, 6, 1, lit);
      fg.line(4, 10, 11, 10, dark);
      fg.line(5, 7, 9, 7, fat);
      fg.set(10, 8, fat);
      fg.rect(9, 8, 2, 2, bone);
      break;
    }
    case 1: {
      // Raw Porkchop
      const dark = hex('#b84f5e');
      const mid = hex('#e37885');
      const lit = hex('#ffa8b2');
      fg.rect(5, 5, 7, 6, mid);
      fg.line(5, 5, 10, 5, lit);
      fg.line(5, 10, 11, 10, dark);
      fg.line(4, 8, 5, 11, bone);
      fg.set(4, 11, boneShade);
      fg.set(8, 7, fat);
      break;
    }
    case 2: {
      // Raw Chicken Drumstick
      const dark = hex('#ba6c6e');
      const mid = hex('#e69595');
      const lit = hex('#ffbfc0');
      fg.rect(4, 5, 6, 5, mid);
      fg.line(5, 5, 8, 5, lit);
      fg.line(4, 9, 9, 9, dark);
      fg.line(9, 9, 12, 11, bone);
      fg.set(12, 12, boneShade);
      break;
    }
    case 3: {
      // Raw Mutton Cut
      const dark = hex('#7a1c2b');
      const mid = hex('#ab2c3d');
      const lit = hex('#d64f5e');
      fg.rect(4, 6, 7, 5, mid);
      fg.line(5, 6, 9, 6, lit);
      fg.line(4, 10, 10, 10, dark);
      fg.line(10, 5, 11, 7, bone);
      fg.set(7, 8, fat);
      break;
    }
    case 4: {
      // Raw Bacon Strips
      const meat = hex('#c93c46');
      const dark = hex('#8f232c');
      fg.rect(3, 5, 9, 2, meat);
      fg.line(4, 6, 11, 6, fat);
      fg.rect(4, 8, 9, 2, meat);
      fg.line(5, 9, 12, 9, fat);
      fg.set(3, 6, dark);
      fg.set(4, 9, dark);
      break;
    }
    case 5: {
      // Raw Fish (salmon-blue)
      const dark = hex('#3c5c75');
      const mid = hex('#5c8aa8');
      const lit = hex('#9ec7db');
      const belly = hex('#f2b8a2');
      fg.rect(4, 6, 7, 4, mid);
      fg.line(5, 6, 9, 6, lit);
      fg.line(5, 9, 9, 9, belly);
      fg.line(11, 6, 12, 5, dark);
      fg.line(11, 9, 12, 10, dark);
      fg.set(11, 7, mid);
      fg.set(11, 8, mid);
      fg.set(5, 7, hex('#1a1e26'));
      fg.set(7, 5, dark);
      break;
    }
    case 6: {
      // Raw Egg
      const dark = hex('#cfc2ab');
      const mid = hex('#f2eadc');
      const lit = hex('#ffffff');
      fg.rect(6, 5, 4, 6, mid);
      fg.rect(5, 7, 6, 3, mid);
      fg.set(7, 5, lit);
      fg.set(6, 6, lit);
      fg.line(6, 10, 9, 10, dark);
      break;
    }
    case 7: {
      // Fresh Milk Bottle
      const glass = hex('#d9eef7');
      const milk = hex('#ffffff');
      const band = hex('#4f8fd4');
      const cork = hex('#9e6840');
      fg.rect(6, 6, 4, 6, milk);
      fg.rect(7, 4, 2, 2, glass);
      fg.line(7, 3, 8, 3, cork);
      fg.line(6, 9, 9, 9, band);
      fg.line(9, 7, 9, 11, glass);
      break;
    }
    case 8: {
      // Raw Potato
      const dark = hex('#855b33');
      const mid = hex('#b8844b');
      const lit = hex('#deb073');
      fg.rect(4, 6, 8, 5, mid);
      fg.line(5, 6, 10, 6, lit);
      fg.line(5, 10, 11, 10, dark);
      fg.set(6, 8, dark);
      fg.set(9, 9, dark);
      break;
    }
    case 9: {
      // Raw Carrot
      const dark = hex('#bd4719');
      const mid = hex('#eb6f26');
      const lit = hex('#ffa34d');
      const leaf = hex('#4da63f');
      fg.line(4, 11, 10, 5, mid);
      fg.line(5, 11, 10, 6, dark);
      fg.line(7, 7, 9, 5, lit);
      fg.rect(9, 5, 2, 2, mid);
      fg.line(10, 4, 12, 3, leaf);
      fg.set(11, 5, leaf);
      break;
    }
    case 10: {
      // Raw Corn Cob
      const cob = hex('#f2c844');
      const cobHi = hex('#ffeb8a');
      const husk = hex('#489639');
      const huskDark = hex('#2a6125');
      fg.rect(6, 5, 4, 6, cob);
      fg.line(7, 5, 7, 9, cobHi);
      fg.line(5, 8, 6, 11, husk);
      fg.line(10, 8, 9, 11, huskDark);
      fg.rect(6, 10, 4, 2, husk);
      break;
    }
    case 11: {
      // Raw Wheat Sheaf
      const gold = hex('#e6bc40');
      const goldDark = hex('#a67821');
      const tie = hex('#9e4c2b');
      fg.line(5, 4, 7, 11, gold);
      fg.line(8, 4, 8, 11, gold);
      fg.line(11, 4, 9, 11, goldDark);
      fg.line(6, 8, 10, 8, tie);
      fg.set(5, 5, hex('#fff09e'));
      fg.set(8, 5, hex('#fff09e'));
      break;
    }
    case 12: {
      // Raw Sugar Cane Stalk
      const cane = hex('#63b84b');
      const caneDark = hex('#34732d');
      const node = hex('#dcf7aa');
      fg.line(4, 11, 11, 4, cane);
      fg.line(5, 11, 11, 5, caneDark);
      fg.set(6, 9, node);
      fg.set(8, 7, node);
      fg.set(10, 5, node);
      break;
    }
    case 13: {
      // Golden Honeycomb
      const dark = hex('#b86d16');
      const mid = hex('#eb9f26');
      const lit = hex('#ffd854');
      fg.rect(4, 5, 8, 6, mid);
      fg.line(5, 5, 10, 5, lit);
      fg.line(5, 10, 11, 10, dark);
      fg.set(6, 7, dark);
      fg.set(9, 7, dark);
      fg.set(7, 9, dark);
      fg.set(10, 9, dark);
      break;
    }
    case 14: {
      // Forest Mushroom
      const cap = hex('#d93434');
      const capDark = hex('#961d22');
      const spot = hex('#fff7ed');
      fg.rect(4, 5, 8, 4, cap);
      fg.line(5, 4, 10, 4, cap);
      fg.line(4, 8, 11, 8, capDark);
      fg.set(6, 6, spot);
      fg.set(9, 5, spot);
      fg.rect(6, 9, 4, 3, bone);
      fg.line(9, 9, 9, 11, boneShade);
      break;
    }
    default: {
      // Flour Sack
      const dark = hex('#9e8767');
      const mid = hex('#d9c5a3');
      const lit = hex('#f5ead5');
      const tie = hex('#855132');
      fg.rect(5, 6, 6, 6, mid);
      fg.line(6, 7, 8, 7, lit);
      fg.line(5, 11, 10, 11, dark);
      fg.rect(6, 4, 4, 2, lit);
      fg.line(6, 6, 9, 6, tie);
      break;
    }
  }

  fg.outline(outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawFoodCooked(index: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const outline = hex('#211512');
  out.ellipse(8, 12.8, 4.8, 1.3, [16, 12, 10, 82], true);

  const bone = hex('#f2eadc');
  const boneShade = hex('#cfc2ad');

  switch (index) {
    case 0: {
      // Grilled Steak
      const sear = hex('#4d241c');
      const mid = hex('#7d3c2b');
      const lit = hex('#ab5c41');
      fg.rect(4, 6, 8, 5, mid);
      fg.line(5, 5, 10, 5, lit);
      fg.line(4, 10, 11, 10, sear);
      fg.line(6, 6, 8, 9, sear);
      fg.line(9, 6, 11, 9, sear);
      break;
    }
    case 1: {
      // Roasted Porkchop
      const dark = hex('#7a3e23');
      const mid = hex('#b86839');
      const lit = hex('#e39559');
      fg.rect(5, 5, 7, 6, mid);
      fg.line(6, 5, 10, 5, lit);
      fg.line(5, 10, 11, 10, dark);
      fg.line(4, 8, 5, 11, bone);
      fg.set(4, 11, boneShade);
      break;
    }
    case 2: {
      // Roast Chicken Drumstick
      const dark = hex('#8a4319');
      const mid = hex('#c96e28');
      const lit = hex('#f09d46');
      fg.rect(4, 5, 6, 5, mid);
      fg.line(5, 5, 8, 5, lit);
      fg.line(4, 9, 9, 9, dark);
      fg.line(9, 9, 12, 11, bone);
      fg.set(12, 12, boneShade);
      break;
    }
    case 3: {
      // Crispy Smoked Bacon
      const dark = hex('#5c231b');
      const mid = hex('#963b28');
      const fat = hex('#ebd094');
      fg.rect(3, 5, 9, 2, mid);
      fg.line(4, 6, 11, 6, fat);
      fg.rect(4, 8, 9, 2, mid);
      fg.line(5, 9, 12, 9, fat);
      fg.set(3, 6, dark);
      fg.set(12, 9, dark);
      break;
    }
    case 4: {
      // Grilled Fish
      const dark = hex('#6b4123');
      const mid = hex('#b8793d');
      const lit = hex('#ebb367');
      const lemon = hex('#ffe659');
      fg.rect(4, 6, 7, 4, mid);
      fg.line(5, 6, 9, 6, lit);
      fg.line(4, 9, 10, 9, dark);
      fg.set(7, 7, dark);
      fg.set(9, 7, dark);
      fg.line(11, 6, 12, 5, dark);
      fg.line(11, 9, 12, 10, dark);
      fg.set(6, 10, lemon);
      fg.set(7, 10, lemon);
      break;
    }
    case 5: {
      // Fried Egg
      const white = hex('#ffffff');
      const whiteShade = hex('#dce3ed');
      const yolk = hex('#ffbf2e');
      const yolkHi = hex('#fff28c');
      fg.rect(4, 6, 8, 5, white);
      fg.rect(5, 5, 6, 7, white);
      fg.line(5, 11, 10, 11, whiteShade);
      fg.rect(6, 7, 4, 3, yolk);
      fg.set(7, 7, yolkHi);
      break;
    }
    case 6: {
      // Hearty Stew Bowl
      const bowl = hex('#754a2b');
      const bowlDark = hex('#4a2d18');
      const broth = hex('#9e4c21');
      const chunk = hex('#e8782c');
      const herb = hex('#5cb043');
      fg.rect(4, 8, 8, 4, bowl);
      fg.line(5, 11, 10, 11, bowlDark);
      fg.rect(4, 6, 8, 2, broth);
      fg.set(6, 6, chunk);
      fg.set(9, 7, chunk);
      fg.set(8, 6, herb);
      break;
    }
    case 7: {
      // Artisan Bread Loaf
      const dark = hex('#8f5424');
      const mid = hex('#cf863c');
      const lit = hex('#f2b663');
      fg.rect(3, 6, 10, 5, mid);
      fg.line(4, 5, 11, 5, lit);
      fg.line(3, 10, 12, 10, dark);
      fg.line(6, 6, 5, 8, dark);
      fg.line(9, 6, 8, 8, dark);
      break;
    }
    case 8: {
      // Butter Croissant
      const dark = hex('#9e5c23');
      const mid = hex('#de943c');
      const lit = hex('#ffd06e');
      fg.rect(5, 6, 6, 4, mid);
      fg.line(6, 5, 9, 5, lit);
      fg.rect(3, 8, 2, 3, dark);
      fg.rect(11, 8, 2, 3, dark);
      fg.set(7, 6, dark);
      fg.set(9, 7, dark);
      break;
    }
    case 9: {
      // Golden Cheese Wedge
      const dark = hex('#c48416');
      const mid = hex('#f2b92e');
      const lit = hex('#ffe66b');
      for (let y = 5; y <= 11; y++) {
        const w = y - 4;
        for (let x = 4; x <= 4 + w; x++) {
          fg.set(x, y, y < 7 ? lit : y > 9 ? dark : mid);
        }
      }
      fg.set(6, 9, dark);
      fg.set(8, 10, dark);
      break;
    }
    case 10: {
      // Baked Potato with Butter
      const skin = hex('#8c572b');
      const skinDark = hex('#5c361a');
      const flesh = hex('#f7e8a6');
      const butter = hex('#ffdb4d');
      fg.rect(4, 6, 8, 5, skin);
      fg.line(4, 10, 11, 10, skinDark);
      fg.rect(5, 6, 6, 2, flesh);
      fg.rect(7, 5, 2, 2, butter);
      break;
    }
    case 11: {
      // Berry Fruit Pie
      const crust = hex('#d99341');
      const crustDark = hex('#995f21');
      const filling = hex('#b8233c');
      fg.rect(4, 8, 8, 4, crustDark);
      fg.rect(3, 6, 10, 3, crust);
      fg.rect(5, 6, 6, 2, filling);
      fg.set(6, 6, crust);
      fg.set(9, 7, crust);
      break;
    }
    case 12: {
      // Frosted Sweet Cake
      const sponge = hex('#d99b52');
      const icing = hex('#ffffff');
      const icingShade = hex('#e3d7eb');
      const berry = hex('#e02d42');
      fg.rect(4, 7, 8, 5, sponge);
      fg.rect(4, 6, 8, 2, icing);
      fg.set(5, 8, icingShade);
      fg.set(9, 8, icingShade);
      fg.rect(7, 4, 2, 2, berry);
      break;
    }
    case 13: {
      // Roasted Corn on Stick
      const stick = hex('#754b2c');
      const cob = hex('#f0b62e');
      const char = hex('#6e3b1c');
      fg.rect(6, 5, 4, 6, cob);
      fg.set(7, 6, char);
      fg.set(8, 9, char);
      fg.set(6, 8, hex('#ffe97a'));
      fg.line(8, 11, 8, 13, stick);
      break;
    }
    case 14: {
      // Honey Biscuit / Cookie
      const dark = hex('#8f5a29');
      const mid = hex('#cc8c47');
      const lit = hex('#f0ba73');
      const chip = hex('#4a291a');
      fg.rect(4, 6, 8, 5, mid);
      fg.rect(5, 5, 6, 7, mid);
      fg.line(6, 5, 9, 5, lit);
      fg.line(5, 11, 10, 11, dark);
      fg.set(6, 7, chip);
      fg.set(9, 8, chip);
      fg.set(7, 10, chip);
      break;
    }
    default: {
      // Hot Broth Mug
      const mug = hex('#8a5a38');
      const mugDark = hex('#5c3821');
      const broth = hex('#eb9c34');
      const steam = hex('#e8f2fc');
      fg.rect(5, 6, 6, 6, mug);
      fg.line(5, 11, 10, 11, mugDark);
      fg.rect(11, 7, 2, 3, mugDark);
      fg.line(6, 6, 9, 6, broth);
      out.blend(7, 4, [steam[0], steam[1], steam[2], 180]);
      out.blend(8, 3, [steam[0], steam[1], steam[2], 150]);
      break;
    }
  }

  fg.outline(outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawFoodFruits(index: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const outline = hex('#1d1717');
  out.ellipse(8, 12.8, 4.4, 1.3, [16, 14, 14, 78], true);

  const stem = hex('#6b4428');
  const leaf = hex('#4ea83e');
  const leafDark = hex('#2c6b26');

  switch (index) {
    case 0: {
      // Red Apple
      const dark = hex('#8f1822');
      const mid = hex('#d92935');
      const hi = hex('#ff9999');
      fg.rect(5, 6, 6, 6, mid);
      fg.rect(4, 7, 8, 4, mid);
      fg.set(6, 7, hi);
      fg.line(5, 11, 10, 11, dark);
      fg.line(8, 4, 8, 5, stem);
      fg.line(9, 4, 11, 4, leaf);
      break;
    }
    case 1: {
      // Green Apple
      const dark = hex('#347824');
      const mid = hex('#63ba38');
      const hi = hex('#bdf279');
      fg.rect(5, 6, 6, 6, mid);
      fg.rect(4, 7, 8, 4, mid);
      fg.set(6, 7, hi);
      fg.line(5, 11, 10, 11, dark);
      fg.line(8, 4, 8, 5, stem);
      fg.line(9, 4, 11, 4, leafDark);
      break;
    }
    case 2: {
      // Golden Pear
      const dark = hex('#8f8c1d');
      const mid = hex('#c9bf34');
      const hi = hex('#f7ef7e');
      fg.rect(6, 5, 4, 4, mid);
      fg.rect(5, 8, 6, 4, mid);
      fg.set(7, 6, hi);
      fg.set(6, 9, hi);
      fg.line(6, 11, 9, 11, dark);
      fg.set(8, 4, stem);
      fg.set(9, 4, leaf);
      break;
    }
    case 3: {
      // Velvet Peach
      const dark = hex('#bd4c31');
      const mid = hex('#f27b4b');
      const lit = hex('#ffbd78');
      fg.rect(5, 6, 6, 6, mid);
      fg.rect(4, 7, 8, 4, mid);
      fg.rect(5, 6, 3, 2, lit);
      fg.line(5, 11, 10, 11, dark);
      fg.set(8, 6, dark);
      fg.set(8, 4, stem);
      fg.line(9, 5, 11, 4, leaf);
      break;
    }
    case 4: {
      // Tangerine Orange
      const dark = hex('#bd5b11');
      const mid = hex('#f2851d');
      const hi = hex('#ffc457');
      fg.rect(5, 5, 6, 7, mid);
      fg.rect(4, 6, 8, 5, mid);
      fg.set(6, 6, hi);
      fg.line(5, 11, 10, 11, dark);
      fg.set(8, 4, leaf);
      fg.set(9, 4, leafDark);
      break;
    }
    case 5: {
      // Sunny Lemon
      const dark = hex('#b89a16');
      const mid = hex('#f2d635');
      const hi = hex('#fff899');
      fg.rect(4, 6, 8, 5, mid);
      fg.set(3, 8, mid);
      fg.set(12, 8, mid);
      fg.line(5, 6, 9, 6, hi);
      fg.line(5, 10, 10, 10, dark);
      break;
    }
    case 6: {
      // Curved Banana
      const dark = hex('#b8931a');
      const mid = hex('#f7d53b');
      const hi = hex('#fff59e');
      fg.line(4, 10, 10, 5, mid);
      fg.line(5, 11, 11, 6, mid);
      fg.line(6, 11, 11, 7, dark);
      fg.line(6, 8, 9, 6, hi);
      fg.set(4, 10, stem);
      fg.set(11, 4, stem);
      break;
    }
    case 7: {
      // Twin Cherries
      const dark = hex('#7d1122');
      const mid = hex('#cf1f35');
      const hi = hex('#ff8a98');
      fg.rect(4, 8, 3, 3, mid);
      fg.set(4, 9, hi);
      fg.set(6, 10, dark);
      fg.rect(9, 9, 3, 3, mid);
      fg.set(9, 10, hi);
      fg.set(11, 11, dark);
      fg.line(5, 7, 8, 4, leaf);
      fg.line(10, 8, 8, 4, leafDark);
      break;
    }
    case 8: {
      // Strawberry
      const dark = hex('#991727');
      const mid = hex('#e32d3d');
      const seed = hex('#ffe67a');
      fg.rect(5, 6, 6, 3, mid);
      fg.rect(6, 9, 4, 2, mid);
      fg.rect(7, 11, 2, 1, dark);
      fg.set(6, 7, seed);
      fg.set(9, 8, seed);
      fg.set(7, 9, seed);
      fg.line(5, 5, 10, 5, leaf);
      fg.set(8, 4, leafDark);
      break;
    }
    case 9: {
      // Purple Grapes
      const dark = hex('#4a1f66');
      const mid = hex('#79389e');
      const hi = hex('#b878db');
      fg.rect(5, 5, 6, 2, mid);
      fg.rect(6, 7, 4, 2, mid);
      fg.rect(7, 9, 2, 2, dark);
      fg.set(6, 5, hi);
      fg.set(9, 5, hi);
      fg.set(7, 7, hi);
      fg.set(8, 4, stem);
      fg.set(9, 4, leaf);
      break;
    }
    case 10: {
      // Blueberries
      const dark = hex('#24336e');
      const mid = hex('#3d57a8');
      const hi = hex('#7ea2eb');
      fg.rect(4, 8, 4, 4, mid);
      fg.set(5, 9, hi);
      fg.rect(8, 7, 4, 4, mid);
      fg.set(9, 8, hi);
      fg.set(11, 10, dark);
      fg.line(6, 6, 9, 5, leaf);
      break;
    }
    case 11: {
      // Watermelon Slice
      const rind = hex('#347a2d');
      const pith = hex('#d4f0c0');
      const flesh = hex('#eb3849');
      const seed = hex('#1f191a');
      for (let y = 6; y <= 11; y++) {
        const half = y - 6;
        for (let x = 8 - half; x <= 8 + half; x++) {
          fg.set(x, y, y === 11 ? rind : y === 10 ? pith : flesh);
        }
      }
      fg.set(7, 8, seed);
      fg.set(9, 9, seed);
      break;
    }
    case 12: {
      // Pineapple
      const dark = hex('#a66619');
      const mid = hex('#e39c29');
      const lit = hex('#ffd454');
      fg.rect(5, 7, 6, 5, mid);
      fg.set(6, 8, lit);
      fg.set(9, 9, lit);
      fg.set(7, 10, dark);
      fg.line(8, 3, 8, 6, leaf);
      fg.line(6, 5, 8, 6, leafDark);
      fg.line(10, 5, 8, 6, leaf);
      break;
    }
    case 13: {
      // Tropical Mango
      const dark = hex('#bd3c24');
      const mid = hex('#f27829');
      const lit = hex('#ffd247');
      fg.rect(5, 5, 6, 6, mid);
      fg.rect(4, 7, 7, 4, mid);
      fg.line(6, 9, 9, 10, lit);
      fg.line(5, 6, 8, 5, dark);
      fg.set(8, 4, stem);
      break;
    }
    case 14: {
      // Coconut Half
      const shell = hex('#694329');
      const shellDark = hex('#422716');
      const meat = hex('#ffffff');
      const center = hex('#cfdbe6');
      fg.rect(4, 6, 8, 6, shell);
      fg.line(5, 11, 10, 11, shellDark);
      fg.rect(5, 6, 6, 3, meat);
      fg.rect(6, 7, 4, 1, center);
      break;
    }
    default: {
      // Cantaloupe Melon
      const dark = hex('#78874b');
      const mid = hex('#b0b872');
      const lit = hex('#dedeb0');
      fg.rect(5, 5, 6, 7, mid);
      fg.rect(4, 6, 8, 5, mid);
      fg.line(6, 6, 6, 10, dark);
      fg.line(9, 6, 9, 10, dark);
      fg.set(7, 7, lit);
      fg.set(8, 4, stem);
      fg.set(9, 4, leaf);
      break;
    }
  }

  fg.outline(outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

// =============================================================================
// TREES GETTING CHOPPED (16-Frame Synced with Human 'chop')
// =============================================================================

type ChopTreeSpecies = 'oak' | 'pine' | 'autumn' | 'savanna';

function drawChoppedTree(
  species: ChopTreeSpecies,
  frame: number
): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const upper = new PixelGrid(24, 24);

  const px = 8;
  const py = 16;

  const barkDark =
    species === 'pine'
      ? PAL.pine.barkDark
      : species === 'autumn'
      ? PAL.autumn.birchShade
      : species === 'savanna'
      ? PAL.savannaTree.barkDark
      : PAL.oak.barkDark;
  const barkMid =
    species === 'pine'
      ? PAL.pine.bark
      : species === 'autumn'
      ? PAL.autumn.birch
      : species === 'savanna'
      ? PAL.savannaTree.bark
      : PAL.oak.bark;
  const barkHi =
    species === 'pine'
      ? PAL.pine.bark
      : species === 'autumn'
      ? PAL.autumn.birch
      : species === 'savanna'
      ? PAL.savannaTree.barkHi
      : PAL.oak.barkHi;
  const outline =
    species === 'pine'
      ? PAL.pine.outline
      : species === 'autumn'
      ? PAL.autumn.outline
      : species === 'savanna'
      ? PAL.savannaTree.outline
      : PAL.oak.outline;
  const heartLit = hex('#edd09d');
  const heartMid = hex('#b8834b');

  // Synced timeline: impacts at 3, 7, 11; fall progression 12..15
  const isImpact = frame === 3 || frame === 7 || frame === 11;
  const isRecoil = frame === 4 || frame === 8;
  const joltX = isImpact ? 1 : isRecoil ? -1 : frame === 10 ? 1 : 0;
  const fallAngles = [0.42, 0.94, 1.4, 1.54];
  const angle = frame >= 12 ? fallAngles[frame - 12] : 0;

  // Ground shadow shifts slightly as tree topples right
  if (frame >= 14) {
    out.ellipse(14, 20.5, 8.5, 2.0, [14, 20, 12, 90], true);
  } else if (frame >= 12) {
    out.ellipse(11, 20.5, 7.0, 2.0, [14, 20, 12, 90], true);
  } else {
    out.ellipse(px + joltX, 20.5, 6.0, 2.1, [14, 20, 12, 95], true);
  }

  // Remaining grounded stump (y = 17..19)
  const stumpShift = frame < 12 ? joltX : 0;
  for (let y = 17; y <= 19; y++) {
    fg.set(px - 1 + stumpShift, y, barkHi);
    fg.set(px + stumpShift, y, species === 'autumn' && y === 18 ? PAL.autumn.birchSpot : barkMid);
    fg.set(px + 1 + stumpShift, y, barkDark);
  }
  fg.set(px - 2 + stumpShift, 19, barkMid);
  fg.set(px + 2 + stumpShift, 19, barkDark);
  if (frame >= 12) {
    // Fresh pale heartwood cut face exposed on stump top
    fg.set(px - 1, 17, heartLit);
    fg.set(px, 17, heartMid);
    fg.set(px + 1, 17, heartMid);
  }

  // Paint upright upper tree (y = 3..16) into `upper` around pivot (px, py)
  const rng = mulberry32(
    species === 'oak' ? 2025 : species === 'autumn' ? 7711 : 4103
  );

  if (species === 'pine') {
    for (let y = 13; y <= 16; y++) {
      upper.set(px - 1, y, barkMid);
      upper.set(px, y, barkMid);
      upper.set(px + 1, y, barkDark);
    }
    const tiers = [
      { topY: 10, h: 5, maxW: 5 },
      { topY: 6, h: 5, maxW: 4 },
      { topY: 3, h: 4, maxW: 3 },
    ];
    for (const tr of tiers) {
      for (let dy = 0; dy <= tr.h; dy++) {
        const w = Math.max(0, Math.round((dy / tr.h) * tr.maxW));
        for (let dx = -w; dx <= w; dx++) {
          let col = PAL.pine.mid;
          if (dx < -w * 0.3 && dy < tr.h * 0.7) col = PAL.pine.hi;
          else if (dx < 0) col = PAL.pine.lit;
          else if (dx > w * 0.35 || dy === tr.h) col = PAL.pine.dark;
          upper.set(px + dx, tr.topY + dy, col);
        }
      }
    }
  } else if (species === 'savanna') {
    const sp = PAL.savannaTree;
    for (let y = 11; y <= 16; y++) {
      upper.set(px - 1, y, barkHi);
      upper.set(px, y, barkMid);
      upper.set(px + 1, y, barkDark);
    }
    upper.line(px, 11, px - 4, 9, barkMid);
    upper.line(px + 1, 11, px + 4, 9, barkDark);
    upper.blob(px, 8.5, 6.2, 2.0, sp, rng);
    upper.blob(px - 3.5, 8.3, 3.0, 1.5, sp, rng);
    upper.blob(px + 3.5, 8.3, 3.0, 1.5, sp, rng);
    upper.blob(px, 6.8, 4.4, 1.5, sp, rng);
  } else {
    const leafPal = species === 'autumn' ? PAL.autumn : PAL.oak;
    for (let y = 11; y <= 16; y++) {
      upper.set(px - 1, y, barkHi);
      upper.set(
        px,
        y,
        species === 'autumn' && y % 3 === 0 ? PAL.autumn.birchSpot : barkMid
      );
      upper.set(px + 1, y, barkDark);
    }
    upper.blob(px, 10, 5.2, 3.6, leafPal, rng);
    upper.blob(px - 2.5, 8.8, 3.4, 2.8, leafPal, rng);
    upper.blob(px + 2.5, 9.2, 3.2, 2.6, leafPal, rng);
    upper.blob(px, 7.2, 3.8, 3.0, leafPal, rng);
  }

  // Carve axe chop notch on left side of trunk at pivot height (y = 15..16)
  if (frame >= 3 && frame < 7) {
    upper.set(px - 1, 16, [0, 0, 0, 0]);
    upper.set(px, 16, heartLit);
  } else if (frame >= 7 && frame < 11) {
    upper.set(px - 1, 15, [0, 0, 0, 0]);
    upper.set(px - 1, 16, [0, 0, 0, 0]);
    upper.set(px, 15, heartLit);
    upper.set(px, 16, heartMid);
  } else if (frame === 11) {
    upper.set(px - 1, 15, [0, 0, 0, 0]);
    upper.set(px - 1, 16, [0, 0, 0, 0]);
    upper.set(px, 16, heartLit);
    upper.set(px + 1, 16, heartLit);
  } else if (frame >= 12) {
    // Exposed pale wood butt on bottom of felled trunk
    upper.set(px - 1, 16, heartLit);
    upper.set(px, 16, heartLit);
    upper.set(px + 1, 16, heartMid);
  }

  // Composite upper tree into fg (shifted by joltX if upright, or rotated CW if falling)
  if (angle === 0) {
    for (let y = 0; y < 24; y++) {
      for (let x = 0; x < 24; x++) {
        const idx = (y * 24 + x) * 4;
        if (upper.data[idx + 3] > 0) {
          fg.set(x + joltX, y, [
            upper.data[idx],
            upper.data[idx + 1],
            upper.data[idx + 2],
            upper.data[idx + 3],
          ]);
        }
      }
    }
  } else {
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    for (let fy = 0; fy < 24; fy++) {
      for (let fx = 0; fx < 24; fx++) {
        const rx = fx - px;
        const ry = fy - py;
        const sx = Math.round(px + rx * cosA + ry * sinA);
        const sy = Math.round(py - rx * sinA + ry * cosA);
        if (sx >= 0 && sx < 24 && sy >= 0 && sy <= py) {
          const idx = (sy * 24 + sx) * 4;
          if (upper.data[idx + 3] > 0) {
            fg.set(fx, fy, [
              upper.data[idx],
              upper.data[idx + 1],
              upper.data[idx + 2],
              upper.data[idx + 3],
            ]);
          }
        }
      }
    }
  }

  fg.outline(outline);

  // Un-outlined wood chips, shaken leaves & landing dust motes
  const fx = new PixelGrid(24, 24);
  const leafCol =
    species === 'pine'
      ? PAL.pine.hi
      : species === 'autumn'
      ? PAL.autumn.hi
      : species === 'savanna'
      ? PAL.savannaTree.hi
      : PAL.oak.hi;

  if (frame === 3 || frame === 4 || frame === 7 || frame === 8 || frame === 11 || frame === 12) {
    const step = frame === 4 || frame === 8 || frame === 12 ? 1 : 0;
    fx.set(px - 3 - step, 14 - step, heartLit);
    fx.set(px - 2 - step, 17 + step, heartMid);
    fx.set(px + 3 + step, 14 - step, heartLit);
    if (frame === 11 || frame === 12) {
      fx.set(px + 1, 13 - step * 2, heartLit);
      fx.set(px - 4, 15 + step, heartMid);
    }
  }

  if (frame >= 3 && frame <= 5) {
    const drop = frame - 3;
    fx.set(px + 4, 11 + drop * 2, leafCol);
    fx.set(px - 4, 12 + drop * 2, leafCol);
  } else if (frame >= 7 && frame <= 9) {
    const drop = frame - 7;
    fx.set(px + 5, 10 + drop * 2, leafCol);
    fx.set(px - 3, 11 + drop * 2, leafCol);
  } else if (frame === 12 || frame === 13) {
    const drop = frame - 12;
    fx.set(px + 8, 9 + drop * 2, leafCol);
    fx.set(px + 11, 12 + drop * 2, leafCol);
  }

  if (frame === 14 || frame === 15) {
    const dustAlpha = frame === 14 ? 190 : 120;
    out.blend(13, 20, [235, 224, 198, dustAlpha]);
    out.blend(18, 20, [235, 224, 198, dustAlpha]);
    if (frame === 14) {
      out.blend(16, 19, [235, 224, 198, 165]);
      out.blend(20, 19, [212, 198, 170, 150]);
    }
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

export const WORLD_SECTIONS: SpriteSectionDef[] = [
  {
    id: 'sec-terrain',
    short: 'Terrain',
    title: 'Environment — Ground, Rounded Edges, Water & Terraces',
    description:
      '3-tier elevation palettes (Low, Normal, High) for every biome ground, rounded-edge mask, and connected terrace kit, paired with static water tiers and animated subtle ripples.',
    items: [
      // Plains (Ground, Rounded Edges, Terrace Kit — Low / Normal / High)
      {
        name: 'terrain_biome_plains_low',
        label: 'Plains — Ground · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('plains', i, 'low'),
      },
      {
        name: 'terrain_biome_plains',
        label: 'Plains — Ground · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('plains', i, 'normal'),
      },
      {
        name: 'terrain_biome_plains_high',
        label: 'Plains — Ground · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('plains', i, 'high'),
      },
      {
        name: 'terrain_edges_plains_low_4x4',
        label: 'Plains — Rounded Edges · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('plains', i, { elevation: 'low' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_edges_plains_4x4',
        label: 'Plains — Rounded Edges · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('plains', i, { elevation: 'normal' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_edges_plains_high_4x4',
        label: 'Plains — Rounded Edges · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('plains', i, { elevation: 'high' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_terrace_plains_low_4x4',
        label: 'Plains — Terrace Kit · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('plains', i, { elevation: 'low' }),
        frameLabels: TERRACE_FRAME_LABELS,
      },
      {
        name: 'terrain_terrace_plains_4x4',
        label: 'Plains — Terrace Kit · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('plains', i, { elevation: 'normal' }),
        frameLabels: TERRACE_FRAME_LABELS,
      },
      {
        name: 'terrain_terrace_plains_high_4x4',
        label: 'Plains — Terrace Kit · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('plains', i, { elevation: 'high' }),
        frameLabels: TERRACE_FRAME_LABELS,
      },

      // Savanna (Ground, Rounded Edges, Terrace Kit — Low / Normal / High)
      {
        name: 'terrain_biome_savanna_low',
        label: 'Savanna — Ground · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('savanna', i, 'low'),
      },
      {
        name: 'terrain_biome_savanna',
        label: 'Savanna — Ground · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('savanna', i, 'normal'),
      },
      {
        name: 'terrain_biome_savanna_high',
        label: 'Savanna — Ground · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('savanna', i, 'high'),
      },
      {
        name: 'terrain_edges_savanna_low_4x4',
        label: 'Savanna — Rounded Edges · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('savanna', i, { elevation: 'low' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_edges_savanna_4x4',
        label: 'Savanna — Rounded Edges · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('savanna', i, { elevation: 'normal' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_edges_savanna_high_4x4',
        label: 'Savanna — Rounded Edges · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('savanna', i, { elevation: 'high' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_terrace_savanna_low_4x4',
        label: 'Savanna — Terrace Kit · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('savanna', i, { elevation: 'low' }),
        frameLabels: TERRACE_FRAME_LABELS,
      },
      {
        name: 'terrain_terrace_savanna_4x4',
        label: 'Savanna — Terrace Kit · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('savanna', i, { elevation: 'normal' }),
        frameLabels: TERRACE_FRAME_LABELS,
      },
      {
        name: 'terrain_terrace_savanna_high_4x4',
        label: 'Savanna — Terrace Kit · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('savanna', i, { elevation: 'high' }),
        frameLabels: TERRACE_FRAME_LABELS,
      },

      // Desert & Sand (Ground, Rounded Edges, Terrace Kit — Low / Normal / High)
      {
        name: 'terrain_biome_desert_low',
        label: 'Desert & Sand — Ground · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('desert', i, 'low'),
      },
      {
        name: 'terrain_biome_desert',
        label: 'Desert & Sand — Ground · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('desert', i, 'normal'),
      },
      {
        name: 'terrain_biome_desert_high',
        label: 'Desert & Sand — Ground · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('desert', i, 'high'),
      },
      {
        name: 'terrain_edges_desert_low_4x4',
        label: 'Desert & Sand — Rounded Edges · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('desert', i, { elevation: 'low' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_edges_desert_4x4',
        label: 'Desert & Sand — Rounded Edges · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('desert', i, { elevation: 'normal' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_edges_desert_high_4x4',
        label: 'Desert & Sand — Rounded Edges · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('desert', i, { elevation: 'high' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_terrace_desert_low_4x4',
        label: 'Desert — Terrace Kit · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('desert', i, { elevation: 'low' }),
        frameLabels: TERRACE_FRAME_LABELS,
      },
      {
        name: 'terrain_terrace_desert_4x4',
        label: 'Desert — Terrace Kit · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('desert', i, { elevation: 'normal' }),
        frameLabels: TERRACE_FRAME_LABELS,
      },
      {
        name: 'terrain_terrace_desert_high_4x4',
        label: 'Desert — Terrace Kit · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('desert', i, { elevation: 'high' }),
        frameLabels: TERRACE_FRAME_LABELS,
      },

      // Snow & Tundra (Ground, Rounded Edges, Terrace Kit — Low / Normal / High)
      {
        name: 'terrain_biome_snow_low',
        label: 'Snow & Tundra — Ground · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('snow', i, 'low'),
      },
      {
        name: 'terrain_biome_snow',
        label: 'Snow & Tundra — Ground · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('snow', i, 'normal'),
      },
      {
        name: 'terrain_biome_snow_high',
        label: 'Snow & Tundra — Ground · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('snow', i, 'high'),
      },
      {
        name: 'terrain_edges_snow_low_4x4',
        label: 'Snow & Tundra — Rounded Edges · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('snow', i, { elevation: 'low' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_edges_snow_4x4',
        label: 'Snow & Tundra — Rounded Edges · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('snow', i, { elevation: 'normal' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_edges_snow_high_4x4',
        label: 'Snow & Tundra — Rounded Edges · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('snow', i, { elevation: 'high' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_terrace_snow_low_4x4',
        label: 'Tundra — Terrace Kit · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('snow', i, { elevation: 'low' }),
        frameLabels: TERRACE_FRAME_LABELS,
      },
      {
        name: 'terrain_terrace_snow_4x4',
        label: 'Tundra — Terrace Kit · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('snow', i, { elevation: 'normal' }),
        frameLabels: TERRACE_FRAME_LABELS,
      },
      {
        name: 'terrain_terrace_snow_high_4x4',
        label: 'Tundra — Terrace Kit · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('snow', i, { elevation: 'high' }),
        frameLabels: TERRACE_FRAME_LABELS,
      },

      // 3-Tier Static Water + 3-Tier Animated Subtle Ripples (Shallow / Deep / Very Deep)
      {
        name: 'terrain_water_shallow_4x4',
        label: 'Shallow Water — Static Texture (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: () => drawStaticWaterTile('shallow'),
      },
      {
        name: 'terrain_water_deep_4x4',
        label: 'Deep Water — Static Texture (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: () => drawStaticWaterTile('deep'),
      },
      {
        name: 'terrain_water_very_deep_4x4',
        label: 'Very Deep Water — Static Texture (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: () => drawStaticWaterTile('veryDeep'),
      },
      {
        name: 'terrain_water_shallow_ripples_4x4',
        label: 'Shallow Water — Animated Subtle Ripples (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawWaterRipples('shallow', i),
      },
      {
        name: 'terrain_water_ripples_4x4',
        label: 'Deep Water — Animated Subtle Ripples (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawWaterRipples('deep', i),
      },
      {
        name: 'terrain_water_very_deep_ripples_4x4',
        label: 'Very Deep Water — Animated Subtle Ripples (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawWaterRipples('veryDeep', i),
      },
    ],
  },
  {
    id: 'sec-vegetation',
    short: 'Vegetation',
    title: 'Vegetation — Trees, Bushes, Grass & Groundcover',
    description:
      'Swaying trees, bushes, leaf piles, and low-contrast ground vegetation (meadow grass, bunchgrass, woodland ferns, wildflowers, desert stems, and tundra tussocks) exported with explicit hex fills.',
    items: [
      {
        name: 'veg_trees_oak_4x4',
        label: 'Oak Tree Sway (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawOakTree(i),
      },
      {
        name: 'veg_trees_oak_ancient_4x4',
        label: 'Ancient Gnarled Oak (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawOakAncient(i),
      },
      {
        name: 'veg_trees_oak_sapling_4x4',
        label: 'Young Sapling Oak (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawOakSapling(i),
      },
      {
        name: 'veg_trees_oak_apple_4x4',
        label: 'Apple Oak — Sway & Leaf Drop (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawOakApple(i),
      },
      {
        name: 'veg_trees_pine_4x4',
        label: 'Pine Tree Sway (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawPineTree(i),
      },
      {
        name: 'veg_trees_pine_snow_4x4',
        label: 'Snowy Alpine Pine (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawPineSnow(i),
      },
      {
        name: 'veg_trees_pine_tall_4x4',
        label: 'Tall Slender Spruce (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawPineTall(i),
      },
      {
        name: 'veg_trees_pine_sapling_4x4',
        label: 'Young Pine Sapling (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawPineSapling(i),
      },
      {
        name: 'veg_trees_autumn_4x4',
        label: 'Autumn Birch Sway (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawAutumnTree(i),
      },
      {
        name: 'veg_trees_autumn_golden_4x4',
        label: 'Golden Aspen Birch (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawAutumnGolden(i),
      },
      {
        name: 'veg_trees_autumn_crimson_4x4',
        label: 'Crimson Maple Birch (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawAutumnCrimson(i),
      },
      {
        name: 'veg_trees_autumn_twin_4x4',
        label: 'Twin-Trunk Birch Grove (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawAutumnTwin(i),
      },
      {
        name: 'veg_trees_palm_4x4',
        label: 'Palm Tree Sway (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawPalmTree(i),
      },
      {
        name: 'veg_trees_savanna_acacia_4x4',
        label: 'Savanna Umbrella Acacia (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawSavannaAcacia(i),
      },
      {
        name: 'veg_trees_savanna_baobab_4x4',
        label: 'Savanna Baobab Tree (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawSavannaBaobab(i),
      },
      {
        name: 'veg_trees_savanna_thorn_4x4',
        label: 'Savanna Fever Thorn Tree (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawSavannaThorn(i),
      },
      {
        name: 'veg_tree_chop_oak_4x4',
        label: 'Oak Tree — Getting Chopped (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawChoppedTree('oak', i),
      },
      {
        name: 'veg_tree_chop_pine_4x4',
        label: 'Pine Tree — Getting Chopped (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawChoppedTree('pine', i),
      },
      {
        name: 'veg_tree_chop_autumn_4x4',
        label: 'Autumn Birch — Getting Chopped (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawChoppedTree('autumn', i),
      },
      {
        name: 'veg_tree_chop_savanna_4x4',
        label: 'Savanna Acacia — Getting Chopped (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawChoppedTree('savanna', i),
      },
      {
        name: 'veg_desert_cactus_saguaro_4x4',
        label: 'Desert Saguaro Cactus (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawDesertSaguaro(i),
      },
      {
        name: 'veg_desert_cactus_cluster_4x4',
        label: 'Desert Prickly Pear & Barrel (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawDesertCactusCluster(i),
      },
      {
        name: 'veg_desert_agave_4x4',
        label: 'Desert Agave & Yucca Bloom (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawDesertAgave(i),
      },
      {
        name: 'veg_desert_scrub_4x4',
        label: 'Desert Creosote Scrub (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawDesertScrub(i),
      },
      {
        name: 'veg_bushes_normal_4x4',
        label: 'Plains — Normal Bush Rustle (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawBushSprite('normal', i, 900),
      },
      {
        name: 'veg_bushes_fruit_red_4x4',
        label: 'Plains — Red Berry Bush (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawBushSprite('red', i, 905),
      },
      {
        name: 'veg_bushes_fruit_blue_4x4',
        label: 'Plains — Blueberry Bush (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawBushSprite('blue', i, 910),
      },
      {
        name: 'veg_bushes_savanna_4x4',
        label: 'Savanna — Acacia Scrub Bush (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawBiomeBush('savanna', i),
      },
      {
        name: 'veg_bushes_desert_4x4',
        label: 'Desert — Marigold Sage Bush (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawBiomeBush('desert', i),
      },
      {
        name: 'veg_bushes_snow_4x4',
        label: 'Snow — Frosted Alpine Bush (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawBiomeBush('snow', i),
      },
      {
        name: 'veg_bushes_autumn_4x4',
        label: 'Autumn — Amber Berry Bush (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawBiomeBush('autumn', i),
      },
      {
        name: 'veg_leaf_pile_plains_4x4',
        label: 'Plains — Meadow Leaf Pile (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawBiomeLeafPile('plains', i),
      },
      {
        name: 'veg_leaf_pile_savanna_4x4',
        label: 'Savanna — Acacia Leaf Pile (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawBiomeLeafPile('savanna', i),
      },
      {
        name: 'veg_leaf_pile_desert_4x4',
        label: 'Desert — Scrub & Sand Pile (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawBiomeLeafPile('desert', i),
      },
      {
        name: 'veg_leaf_pile_snow_4x4',
        label: 'Snow — Frosted Needle Pile (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawBiomeLeafPile('snow', i),
      },
      {
        name: 'veg_leaf_pile_autumn_4x4',
        label: 'Autumn — Maple Leaf Pile (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawBiomeLeafPile('autumn', i),
      },
      {
        name: 'veg_grass_plains_meadow_4x4',
        label: 'Plains — Meadow Grass Tufts (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawPlainsMeadowGrass(i),
      },
      {
        name: 'veg_grass_savanna_bunchgrass_4x4',
        label: 'Savanna — Dry Bunchgrass (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawSavannaBunchgrass(i),
      },
      {
        name: 'veg_undergrowth_woodland_fern_4x4',
        label: 'Woodland — Ferns & Broadleaf Rosettes (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawWoodlandFern(i),
      },
      {
        name: 'veg_flowers_plains_wildflower_4x4',
        label: 'Plains — Muted Wildflowers (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawPlainsWildflower(i),
      },
      {
        name: 'veg_groundcover_desert_dry_stems_4x4',
        label: 'Desert — Sparse Dry Stems (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawDesertDryStems(i),
      },
      {
        name: 'veg_groundcover_tundra_tussock_4x4',
        label: 'Tundra — Snow-Dusted Tussocks (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTundraTussock(i),
      },
    ],
  },
  {
    id: 'sec-ambiance',
    short: 'Ambiance',
    title: 'Ambiance — Biome Weather, Wind, Tumbleweeds & Snowfall',
    items: [
      {
        name: 'amb_wind_breeze_4x4',
        label: 'Wind — Gentle Breeze (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawWindAnim(false, i),
      },
      {
        name: 'amb_wind_gust_4x4',
        label: 'Wind — Strong Gust (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawWindAnim(true, i),
      },
      {
        name: 'amb_leaves_flying_green_4x4',
        label: 'Plains — Flying Green Leaves (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawFlyingLeaves(false, i),
      },
      {
        name: 'amb_leaves_flying_autumn_4x4',
        label: 'Autumn — Flying Maple Leaves (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawFlyingLeaves(true, i),
      },
      {
        name: 'amb_plains_fireflies_4x4',
        label: 'Plains — Fireflies & Pollen Glow (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawPlainsFireflies(i),
      },
      {
        name: 'amb_savanna_dust_4x4',
        label: 'Savanna — Warm Dust & Chaff Drift (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawSavannaDust(i),
      },
      {
        name: 'amb_desert_tumbleweed_4x4',
        label: 'Desert — Rolling Tumbleweed (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawDesertTumbleweed(i),
      },
      {
        name: 'amb_desert_sandstorm_4x4',
        label: 'Desert — Swirling Sand Gusts (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawDesertSandstorm(i),
      },
      {
        name: 'amb_snow_falling_4x4',
        label: 'Snow — Gentle Snowfall (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawSnowFalling(i),
      },
      {
        name: 'amb_snow_blizzard_4x4',
        label: 'Snow — Blizzard Gusts (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawSnowBlizzard(i),
      },
    ],
  },
  {
    id: 'sec-weather',
    short: 'Weather',
    title: 'Weather — Clouds, Biome Rain Overlays & Droughts',
    description:
      'Animated sky clouds, biome-specific storm nimbus rain overlays, and scorching drought hazard effects.',
    items: [
      {
        name: 'weather_cloud_cumulus_4x4',
        label: 'Cloud — Cumulus Drift (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawWeatherCloud('cumulus', i),
      },
      {
        name: 'weather_cloud_nimbus_4x4',
        label: 'Cloud — Storm Nimbus (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawWeatherCloud('nimbus', i),
      },
      {
        name: 'weather_rain_plains_4x4',
        label: 'Plains — Nimbus Rain Overlay (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawBiomeRainOverlay('plains', i),
      },
      {
        name: 'weather_rain_savanna_4x4',
        label: 'Savanna — Monsoon Storm Overlay (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawBiomeRainOverlay('savanna', i),
      },
      {
        name: 'weather_rain_desert_4x4',
        label: 'Desert — Flash Rain & Heat Mist (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawBiomeRainOverlay('desert', i),
      },
      {
        name: 'weather_rain_snow_4x4',
        label: 'Snow — Freezing Sleet & Ice Rain (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawBiomeRainOverlay('snow', i),
      },
      {
        name: 'weather_drought_heat_4x4',
        label: 'Drought — Scorching Heat Haze (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawDroughtOverlay('heat', i),
      },
      {
        name: 'weather_drought_cracks_4x4',
        label: 'Drought — Parched Earth & Steam (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawDroughtOverlay('cracks', i),
      },
    ],
  },
  {
    id: 'sec-buildings',
    short: 'Buildings',
    title: 'Buildings — Biome Houses, Tents, Campfires & Construction',
    description:
      'Three distinct house tiers (Cottage, Homestead, Manor) with biome-specific architecture, camp tents, roaring campfires, and 16-frame construction sequences.',
    items: [
      {
        name: 'bld_house_cottage_plains_4x4',
        label: 'Cottage — Plains Timber (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawBiomeHouse('cottage', 'plains', i),
      },
      {
        name: 'bld_house_cottage_savanna_4x4',
        label: 'Cottage — Savanna Thatch (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawBiomeHouse('cottage', 'savanna', i),
      },
      {
        name: 'bld_house_cottage_desert_4x4',
        label: 'Cottage — Desert Adobe (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawBiomeHouse('cottage', 'desert', i),
      },
      {
        name: 'bld_house_cottage_snow_4x4',
        label: 'Cottage — Snow Hearth (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawBiomeHouse('cottage', 'snow', i),
      },
      {
        name: 'bld_house_homestead_plains_4x4',
        label: 'Homestead — Plains Lodge (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawBiomeHouse('homestead', 'plains', i),
      },
      {
        name: 'bld_house_homestead_savanna_4x4',
        label: 'Homestead — Savanna Veranda (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawBiomeHouse('homestead', 'savanna', i),
      },
      {
        name: 'bld_house_homestead_desert_4x4',
        label: 'Homestead — Desert Courtyard (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawBiomeHouse('homestead', 'desert', i),
      },
      {
        name: 'bld_house_homestead_snow_4x4',
        label: 'Homestead — Nordic Timber (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawBiomeHouse('homestead', 'snow', i),
      },
      {
        name: 'bld_house_manor_plains_4x4',
        label: 'Manor — Plains Guildhall (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawBiomeHouse('manor', 'plains', i),
      },
      {
        name: 'bld_house_manor_savanna_4x4',
        label: 'Manor — Savanna Great Lodge (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawBiomeHouse('manor', 'savanna', i),
      },
      {
        name: 'bld_house_manor_desert_4x4',
        label: 'Manor — Desert Citadel Hall (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawBiomeHouse('manor', 'desert', i),
      },
      {
        name: 'bld_house_manor_snow_4x4',
        label: 'Manor — Snow Longhall (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawBiomeHouse('manor', 'snow', i),
      },
      {
        name: 'bld_construct_cottage_4x4',
        label: 'Cottage — Constructing (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawHouseConstructing('cottage', i),
      },
      {
        name: 'bld_construct_homestead_4x4',
        label: 'Homestead — Constructing (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawHouseConstructing('homestead', i),
      },
      {
        name: 'bld_construct_manor_4x4',
        label: 'Manor — Constructing (4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawHouseConstructing('manor', i),
      },
      {
        name: 'bld_tent_traveler_4x4',
        label: 'Tent — Traveler Ridge (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawTent('traveler', i),
      },
      {
        name: 'bld_tent_nomad_4x4',
        label: 'Tent — Nomad Pavilion (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawTent('nomad', i),
      },
      {
        name: 'bld_campfire_stone_4x4',
        label: 'Campfire — Stone Ring (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawCampfire('stone', i),
      },
      {
        name: 'bld_campfire_cooking_4x4',
        label: 'Campfire — Tripod Cauldron (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawCampfire('cooking', i),
      },
    ],
  },
  {
    id: 'sec-crops',
    short: 'Crops',
    title: 'Crops — Farm Plots, Harvestables & Sugar Cane',
    description:
      'Animated 4×4 swaying farm crops (Wheat, Corn, Carrots, Pumpkins, Tomatoes) plus lush and plumed Sugar Cane stalks.',
    items: [
      {
        name: 'crop_wheat_4x4',
        label: 'Wheat — Golden Stalks Sway (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawCropWheat(i),
      },
      {
        name: 'crop_corn_4x4',
        label: 'Corn — Tall Maize Stalks (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawCropCorn(i),
      },
      {
        name: 'crop_carrot_4x4',
        label: 'Carrot — Garden Row & Greens (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawCropCarrot(i),
      },
      {
        name: 'crop_pumpkin_4x4',
        label: 'Pumpkin — Vine & Gourd Patch (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawCropPumpkin(i),
      },
      {
        name: 'crop_tomato_4x4',
        label: 'Tomato — Staked Vine & Fruit (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawCropTomato(i),
      },
      {
        name: 'crop_sugarcane_4x4',
        label: 'Sugar Cane — Segmented Stalks Sway (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawCropSugarCane('lush', i),
      },
      {
        name: 'crop_sugarcane_plume_4x4',
        label: 'Sugar Cane — Flowering Reeds (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawCropSugarCane('plume', i),
      },
    ],
  },
  {
    id: 'sec-resources',
    short: 'Resources',
    title: 'Resources — Wood & Stone (Static)',
    description:
      'Static 4×4 resource sprite sheets featuring 16 variations each of felled wood logs, lumber piles, fallen trunks, stone boulders, and quarry outcrops.',
    items: [
      {
        name: 'res_wood_logs_4x4',
        label: 'Wood — Logs & Chopped Stumps (16 Static)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawResWoodLogs(i),
      },
      {
        name: 'res_wood_lumber_4x4',
        label: 'Wood — Firewood, Planks & Bundles (16 Static)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawResWoodLumber(i),
      },
      {
        name: 'res_wood_trunks_4x4',
        label: 'Wood — Fallen Trunks & Timber Stacks (16 Static)',
        cellW: 24,
        cellH: 24,
        animated: false,
        fn: (i) => drawResWoodTrunks(i),
      },
      {
        name: 'res_stone_rocks_4x4',
        label: 'Stone — Rocks, Pebbles & Cut Blocks (16 Static)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawResStoneRocks(i),
      },
      {
        name: 'res_stone_boulders_4x4',
        label: 'Stone — Biome Boulders & Crags (16 Static)',
        cellW: 24,
        cellH: 24,
        animated: false,
        fn: (i) => drawResStoneBoulders(i),
      },
      {
        name: 'res_stone_quarry_4x4',
        label: 'Stone — Quarry Outcrops & Cairn Piles (16 Static)',
        cellW: 24,
        cellH: 24,
        animated: false,
        fn: (i) => drawResStoneQuarry(i),
      },
    ],
  },
  {
    id: 'sec-food',
    short: 'Food',
    title: 'Food — Wild Forage, Raw, Cooked & Fruits (Static)',
    description:
      'Static 4×4 food sprite sheets featuring 16-variant wild animal forage patches (clover, seeds, roots, berries) plus raw ingredients, cooked meals, and fruits.',
    items: [
      {
        name: 'food_forage_clover_4x4',
        label: 'Forage — Clover & Meadow Shoots (16 Variants)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawForageClover(i),
      },
      {
        name: 'food_forage_seeds_4x4',
        label: 'Forage — Fallen Wild Seeds (16 Variants)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawForageSeeds(i),
      },
      {
        name: 'food_forage_roots_4x4',
        label: 'Forage — Exposed Wild Roots (16 Variants)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawForageRoots(i),
      },
      {
        name: 'food_forage_berries_4x4',
        label: 'Forage — Fallen Wild Berries (16 Variants)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawForageBerries(i),
      },
      {
        name: 'food_raw_4x4',
        label: 'Raw Foods — Meats, Fish & Ingredients (16 Static)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawFoodRaw(i),
      },
      {
        name: 'food_cooked_4x4',
        label: 'Cooked Foods — Roasts, Breads & Meals (16 Static)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawFoodCooked(i),
      },
      {
        name: 'food_fruits_4x4',
        label: 'Fruits — Orchard, Berry & Tropical (16 Static)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawFoodFruits(i),
      },
    ],
  },
  {
    id: 'sec-livestock',
    short: 'Livestock',
    title: 'Livestock — Pigs, Cows, Chickens & Sheep',
    items: [
      {
        name: 'animal_pig_roam_4x4',
        label: 'Pig — Roam Walk (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalPigRoam,
      },
      {
        name: 'animal_pig_graze_4x4',
        label: 'Pig — Graze & Root (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalPigGraze,
      },
      {
        name: 'animal_pig_rest_4x4',
        label: 'Pig — Rest Loop (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalPigRest,
      },
      {
        name: 'animal_pig_flee_4x4',
        label: 'Pig — Flee Sprint (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalPigFlee,
      },
      {
        name: 'animal_pig_idle_4x4',
        label: 'Pig — Idle Alert (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalPigIdle,
      },
      {
        name: 'livestock_cow_walk_4x4',
        label: 'Cow — Heavy Walk (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawCowWalk,
      },
      {
        name: 'livestock_cow_idle_4x4',
        label: 'Cow — Idle & Chew (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawCowIdle,
      },
      {
        name: 'livestock_cow_graze_4x4',
        label: 'Cow — Graze & Tail Swish (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawCowGraze,
      },
      {
        name: 'animal_cow_rest_4x4',
        label: 'Cow — Rest Loop (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalCowRest,
      },
      {
        name: 'animal_cow_flee_4x4',
        label: 'Cow — Flee Run (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalCowFlee,
      },
      {
        name: 'animal_chicken_roam_4x4',
        label: 'Chicken — Roam Walk (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalChickenRoam,
      },
      {
        name: 'animal_chicken_graze_4x4',
        label: 'Chicken — Graze Peck (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalChickenGraze,
      },
      {
        name: 'animal_chicken_rest_4x4',
        label: 'Chicken — Rest Loop (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalChickenRest,
      },
      {
        name: 'animal_chicken_flee_4x4',
        label: 'Chicken — Flee Sprint (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalChickenFlee,
      },
      {
        name: 'animal_chicken_idle_4x4',
        label: 'Chicken — Idle Alert (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalChickenIdle,
      },
      {
        name: 'animal_sheep_roam_4x4',
        label: 'Sheep — Roam Walk (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalSheepRoam,
      },
      {
        name: 'animal_sheep_graze_4x4',
        label: 'Sheep — Graze Feed (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalSheepGraze,
      },
      {
        name: 'animal_sheep_rest_4x4',
        label: 'Sheep — Rest Loop (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalSheepRest,
      },
      {
        name: 'animal_sheep_flee_4x4',
        label: 'Sheep — Flee Bound (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalSheepFlee,
      },
      {
        name: 'animal_sheep_idle_4x4',
        label: 'Sheep — Idle Stand (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalSheepIdle,
      },
    ],
  },
  {
    id: 'sec-wildlife',
    short: 'Wildlife',
    title: 'Wildlife — Forest, Savanna, Desert & Snow Fauna',
    items: [
      {
        name: 'animal_songbird_idle_4x4',
        label: 'Songbird — Idle Alert (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalSongbirdIdle,
      },
      {
        name: 'animal_songbird_feed_4x4',
        label: 'Songbird — Feed & Peck (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalSongbirdFeed,
      },
      {
        name: 'animal_songbird_rest_4x4',
        label: 'Songbird — Rest Loop (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalSongbirdRest,
      },
      {
        name: 'animal_songbird_takeoff_4x4',
        label: 'Songbird — Takeoff (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalSongbirdTakeoff,
      },
      {
        name: 'animal_songbird_fly_4x4',
        label: 'Songbird — Flying Loop (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalSongbirdFly,
      },
      {
        name: 'animal_songbird_land_4x4',
        label: 'Songbird — Landing (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalSongbirdLand,
      },
      {
        name: 'animal_robin_idle_4x4',
        label: 'Robin — Idle Alert (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalRobinIdle,
      },
      {
        name: 'animal_robin_feed_4x4',
        label: 'Robin — Feed & Peck (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalRobinFeed,
      },
      {
        name: 'animal_robin_rest_4x4',
        label: 'Robin — Rest Loop (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalRobinRest,
      },
      {
        name: 'animal_robin_takeoff_4x4',
        label: 'Robin — Takeoff (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalRobinTakeoff,
      },
      {
        name: 'animal_robin_fly_4x4',
        label: 'Robin — Flying Loop (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalRobinFly,
      },
      {
        name: 'animal_robin_land_4x4',
        label: 'Robin — Landing (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalRobinLand,
      },
      {
        name: 'animal_bunny_snow_idle_4x4',
        label: 'Snow Bunny — Idle Alert (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalBunnyIdle,
      },
      {
        name: 'animal_bunny_snow_roam_4x4',
        label: 'Snow Bunny — Roam Hop (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalBunnyRoam,
      },
      {
        name: 'animal_bunny_snow_graze_4x4',
        label: 'Snow Bunny — Graze Nibble (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalBunnyGraze,
      },
      {
        name: 'animal_bunny_snow_rest_4x4',
        label: 'Snow Bunny — Rest Loaf (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalBunnyRest,
      },
      {
        name: 'animal_bunny_snow_flee_4x4',
        label: 'Snow Bunny — Flee Bound (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalBunnyFlee,
      },
      {
        name: 'animal_bunny_meadow_idle_4x4',
        label: 'Meadow Bunny — Idle Alert (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalBunnyMeadowIdle,
      },
      {
        name: 'animal_bunny_meadow_roam_4x4',
        label: 'Meadow Bunny — Roam Hop (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalBunnyMeadowRoam,
      },
      {
        name: 'animal_bunny_meadow_graze_4x4',
        label: 'Meadow Bunny — Graze Nibble (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalBunnyMeadowGraze,
      },
      {
        name: 'animal_bunny_meadow_rest_4x4',
        label: 'Meadow Bunny — Rest Loaf (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalBunnyMeadowRest,
      },
      {
        name: 'animal_bunny_meadow_flee_4x4',
        label: 'Meadow Bunny — Flee Bound (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalBunnyMeadowFlee,
      },
      {
        name: 'animal_bunny_sand_idle_4x4',
        label: 'Sand Bunny — Idle Alert (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalBunnySandIdle,
      },
      {
        name: 'animal_bunny_sand_roam_4x4',
        label: 'Sand Bunny — Roam Hop (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalBunnySandRoam,
      },
      {
        name: 'animal_bunny_sand_graze_4x4',
        label: 'Sand Bunny — Graze Nibble (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalBunnySandGraze,
      },
      {
        name: 'animal_bunny_sand_rest_4x4',
        label: 'Sand Bunny — Rest Loaf (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalBunnySandRest,
      },
      {
        name: 'animal_bunny_sand_flee_4x4',
        label: 'Sand Bunny — Flee Bound (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalBunnySandFlee,
      },
      {
        name: 'animal_deer_stag_roam_4x4',
        label: 'Stag — Roam Walk (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalDeerStagRoam,
      },
      {
        name: 'animal_deer_stag_graze_4x4',
        label: 'Stag — Graze Browse (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalDeerStagGraze,
      },
      {
        name: 'animal_deer_stag_rest_4x4',
        label: 'Stag — Rest Settled (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalDeerStagRest,
      },
      {
        name: 'animal_deer_stag_flee_4x4',
        label: 'Stag — Flee Gallop (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalDeerStagFlee,
      },
      {
        name: 'animal_deer_stag_idle_4x4',
        label: 'Stag — Idle Alert (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalDeerStagIdle,
      },
      {
        name: 'animal_deer_doe_roam_4x4',
        label: 'Doe — Roam Walk (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalDeerDoeRoam,
      },
      {
        name: 'animal_deer_doe_graze_4x4',
        label: 'Doe — Graze Browse (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalDeerDoeGraze,
      },
      {
        name: 'animal_deer_doe_rest_4x4',
        label: 'Doe — Rest Settled (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalDeerDoeRest,
      },
      {
        name: 'animal_deer_doe_flee_4x4',
        label: 'Doe — Flee Gallop (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalDeerDoeFlee,
      },
      {
        name: 'animal_deer_doe_idle_4x4',
        label: 'Doe — Idle Alert (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalDeerDoeIdle,
      },
      {
        name: 'animal_duck_mallard_idle_4x4',
        label: 'Mallard Duck — Land Idle (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalDuckMallardIdle,
      },
      {
        name: 'animal_duck_mallard_walk_4x4',
        label: 'Mallard Duck — Land Walk (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalDuckMallardWalk,
      },
      {
        name: 'animal_duck_mallard_float_4x4',
        label: 'Mallard Duck — Water Float (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalDuckMallardFloat,
      },
      {
        name: 'animal_duck_mallard_swim_4x4',
        label: 'Mallard Duck — Water Swim (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalDuckMallardSwim,
      },
      {
        name: 'animal_duck_mallard_feed_4x4',
        label: 'Mallard Duck — Water Dabble Feed (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalDuckMallardFeed,
      },
      {
        name: 'animal_duck_mallard_rest_4x4',
        label: 'Mallard Duck — Land Rest (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalDuckMallardRest,
      },
      {
        name: 'animal_duck_mallard_flee_4x4',
        label: 'Mallard Duck — Water Flee (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalDuckMallardFlee,
      },
      {
        name: 'animal_duck_white_idle_4x4',
        label: 'White Duck — Land Idle (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalDuckWhiteIdle,
      },
      {
        name: 'animal_duck_white_walk_4x4',
        label: 'White Duck — Land Walk (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalDuckWhiteWalk,
      },
      {
        name: 'animal_duck_white_float_4x4',
        label: 'White Duck — Water Float (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalDuckWhiteFloat,
      },
      {
        name: 'animal_duck_white_swim_4x4',
        label: 'White Duck — Water Swim (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalDuckWhiteSwim,
      },
      {
        name: 'animal_duck_white_feed_4x4',
        label: 'White Duck — Water Dabble Feed (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalDuckWhiteFeed,
      },
      {
        name: 'animal_duck_white_rest_4x4',
        label: 'White Duck — Land Rest (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalDuckWhiteRest,
      },
      {
        name: 'animal_duck_white_flee_4x4',
        label: 'White Duck — Water Flee (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalDuckWhiteFlee,
      },
      {
        name: 'animal_wolf_gray_idle_4x4',
        label: 'Gray Wolf — Idle Alert (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalWolfGrayIdle,
      },
      {
        name: 'animal_wolf_gray_roam_4x4',
        label: 'Gray Wolf — Roam Walk (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalWolfGrayRoam,
      },
      {
        name: 'animal_wolf_gray_stalk_4x4',
        label: 'Gray Wolf — Stalk Crouch (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalWolfGrayStalk,
      },
      {
        name: 'animal_wolf_gray_chase_4x4',
        label: 'Gray Wolf — Chase Gallop (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalWolfGrayChase,
      },
      {
        name: 'animal_wolf_gray_attack_4x4',
        label: 'Gray Wolf — Lunge Bite (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalWolfGrayAttack,
      },
      {
        name: 'animal_wolf_gray_feed_4x4',
        label: 'Gray Wolf — Feed Chew (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalWolfGrayFeed,
      },
      {
        name: 'animal_wolf_gray_rest_4x4',
        label: 'Gray Wolf — Rest Settled (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalWolfGrayRest,
      },
      {
        name: 'animal_wolf_gray_flee_4x4',
        label: 'Gray Wolf — Flee Retreat (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalWolfGrayFlee,
      },
      {
        name: 'animal_wolf_gray_howl_4x4',
        label: 'Gray Wolf — Howl (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalWolfGrayHowl,
      },
      {
        name: 'animal_bear_brown_idle_4x4',
        label: 'Brown Bear — Idle (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearBrownIdle,
      },
      {
        name: 'animal_bear_brown_roam_4x4',
        label: 'Brown Bear — Roam Walk (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearBrownRoam,
      },
      {
        name: 'animal_bear_brown_feed_4x4',
        label: 'Brown Bear — Forage Feed (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearBrownFeed,
      },
      {
        name: 'animal_bear_brown_rest_4x4',
        label: 'Brown Bear — Rest Settled (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearBrownRest,
      },
      {
        name: 'animal_bear_brown_flee_4x4',
        label: 'Brown Bear — Flee Bound (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearBrownFlee,
      },
      {
        name: 'animal_bear_brown_charge_4x4',
        label: 'Brown Bear — Charge Run (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearBrownCharge,
      },
      {
        name: 'animal_bear_brown_attack_4x4',
        label: 'Brown Bear — Forepaw Swipe (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearBrownAttack,
      },
      {
        name: 'animal_bear_polar_idle_4x4',
        label: 'Polar Bear — Idle (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearPolarIdle,
      },
      {
        name: 'animal_bear_polar_roam_4x4',
        label: 'Polar Bear — Roam Walk (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearPolarRoam,
      },
      {
        name: 'animal_bear_polar_feed_4x4',
        label: 'Polar Bear — Forage Feed (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearPolarFeed,
      },
      {
        name: 'animal_bear_polar_rest_4x4',
        label: 'Polar Bear — Rest Low (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearPolarRest,
      },
      {
        name: 'animal_bear_polar_flee_4x4',
        label: 'Polar Bear — Flee Run (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearPolarFlee,
      },
      {
        name: 'animal_bear_polar_charge_4x4',
        label: 'Polar Bear — Charge Run (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearPolarCharge,
      },
      {
        name: 'animal_bear_polar_attack_4x4',
        label: 'Polar Bear — Forepaw Swipe (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearPolarAttack,
      },
      {
        name: 'animal_bear_black_idle_4x4',
        label: 'Black Bear — Idle (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearBlackIdle,
      },
      {
        name: 'animal_bear_black_roam_4x4',
        label: 'Black Bear — Roam Walk (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearBlackRoam,
      },
      {
        name: 'animal_bear_black_feed_4x4',
        label: 'Black Bear — Forage Feed (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearBlackFeed,
      },
      {
        name: 'animal_bear_black_rest_4x4',
        label: 'Black Bear — Rest Seated (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearBlackRest,
      },
      {
        name: 'animal_bear_black_flee_4x4',
        label: 'Black Bear — Flee Run (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearBlackFlee,
      },
      {
        name: 'animal_bear_black_charge_4x4',
        label: 'Black Bear — Charge Run (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearBlackCharge,
      },
      {
        name: 'animal_bear_black_attack_4x4',
        label: 'Black Bear — Forepaw Swipe (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalBearBlackAttack,
      },
      {
        name: 'animal_butterfly_monarch_roam_4x4',
        label: 'Monarch Butterfly — Roam Flight (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawAnimalButterflyRoam('monarch', i),
      },
      {
        name: 'animal_butterfly_monarch_idle_4x4',
        label: 'Monarch Butterfly — Idle Perched (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawAnimalButterflyIdle('monarch', i),
      },
      {
        name: 'animal_butterfly_monarch_rest_4x4',
        label: 'Monarch Butterfly — Rest Settled (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawAnimalButterflyRest('monarch', i),
      },
      {
        name: 'animal_butterfly_monarch_takeoff_4x4',
        label: 'Monarch Butterfly — Takeoff (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawAnimalButterflyTakeoff('monarch', i),
      },
      {
        name: 'animal_butterfly_monarch_land_4x4',
        label: 'Monarch Butterfly — Land (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawAnimalButterflyLand('monarch', i),
      },
      {
        name: 'animal_butterfly_blue_roam_4x4',
        label: 'Blue Butterfly — Roam Flight (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawAnimalButterflyRoam('blue', i),
      },
      {
        name: 'animal_butterfly_blue_idle_4x4',
        label: 'Blue Butterfly — Idle Perched (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawAnimalButterflyIdle('blue', i),
      },
      {
        name: 'animal_butterfly_blue_rest_4x4',
        label: 'Blue Butterfly — Rest Settled (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawAnimalButterflyRest('blue', i),
      },
      {
        name: 'animal_butterfly_blue_takeoff_4x4',
        label: 'Blue Butterfly — Takeoff (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawAnimalButterflyTakeoff('blue', i),
      },
      {
        name: 'animal_butterfly_blue_land_4x4',
        label: 'Blue Butterfly — Land (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawAnimalButterflyLand('blue', i),
      },
      {
        name: 'animal_butterfly_sulphur_roam_4x4',
        label: 'Sulphur Butterfly — Roam Flight (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawAnimalButterflyRoam('sulphur', i),
      },
      {
        name: 'animal_butterfly_sulphur_idle_4x4',
        label: 'Sulphur Butterfly — Idle Perched (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawAnimalButterflyIdle('sulphur', i),
      },
      {
        name: 'animal_butterfly_sulphur_rest_4x4',
        label: 'Sulphur Butterfly — Rest Settled (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawAnimalButterflyRest('sulphur', i),
      },
      {
        name: 'animal_butterfly_sulphur_takeoff_4x4',
        label: 'Sulphur Butterfly — Takeoff (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawAnimalButterflyTakeoff('sulphur', i),
      },
      {
        name: 'animal_butterfly_sulphur_land_4x4',
        label: 'Sulphur Butterfly — Land (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawAnimalButterflyLand('sulphur', i),
      },
      {
        name: 'animal_lion_savannah_idle_4x4',
        label: 'Savannah Lion — Idle Alert (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalLionSavannahIdle,
      },
      {
        name: 'animal_lion_savannah_roam_4x4',
        label: 'Savannah Lion — Roam Walk (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalLionSavannahRoam,
      },
      {
        name: 'animal_lion_savannah_stalk_4x4',
        label: 'Savannah Lion — Stalk Crouch (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalLionSavannahStalk,
      },
      {
        name: 'animal_lion_savannah_chase_4x4',
        label: 'Savannah Lion — Chase Sprint (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalLionSavannahChase,
      },
      {
        name: 'animal_lion_savannah_attack_4x4',
        label: 'Savannah Lion — Pounce Attack (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalLionSavannahAttack,
      },
      {
        name: 'animal_lion_savannah_feed_4x4',
        label: 'Savannah Lion — Feed Chew (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalLionSavannahFeed,
      },
      {
        name: 'animal_lion_savannah_rest_4x4',
        label: 'Savannah Lion — Rest Settled (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalLionSavannahRest,
      },
      {
        name: 'animal_lion_savannah_flee_4x4',
        label: 'Savannah Lion — Flee Retreat (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalLionSavannahFlee,
      },
      {
        name: 'animal_lion_savannah_roar_4x4',
        label: 'Savannah Lion — Roar (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalLionSavannahRoar,
      },
      {
        name: 'animal_gazelle_idle_4x4',
        label: 'Gazelle — Idle (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalGazelleIdle,
      },
      {
        name: 'animal_gazelle_roam_4x4',
        label: 'Gazelle — Roam Walk (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalGazelleRoam,
      },
      {
        name: 'animal_gazelle_graze_4x4',
        label: 'Gazelle — Graze (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalGazelleGraze,
      },
      {
        name: 'animal_gazelle_rest_4x4',
        label: 'Gazelle — Rest (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalGazelleRest,
      },
      {
        name: 'animal_gazelle_flee_4x4',
        label: 'Gazelle — Flee Gallop (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalGazelleFlee,
      },
      {
        name: 'animal_camel_arabian_idle_4x4',
        label: 'Arabian Camel — Idle (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalCamelArabianIdle,
      },
      {
        name: 'animal_camel_arabian_roam_4x4',
        label: 'Arabian Camel — Roam Walk (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalCamelArabianRoam,
      },
      {
        name: 'animal_camel_arabian_graze_4x4',
        label: 'Arabian Camel — Graze (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalCamelArabianGraze,
      },
      {
        name: 'animal_camel_arabian_rest_4x4',
        label: 'Arabian Camel — Rest Kneeling (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalCamelArabianRest,
      },
      {
        name: 'animal_camel_arabian_flee_4x4',
        label: 'Arabian Camel — Flee Run (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalCamelArabianFlee,
      },
      {
        name: 'animal_camel_bactrian_idle_4x4',
        label: 'Bactrian Camel — Idle (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalCamelBactrianIdle,
      },
      {
        name: 'animal_camel_bactrian_roam_4x4',
        label: 'Bactrian Camel — Roam Walk (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalCamelBactrianRoam,
      },
      {
        name: 'animal_camel_bactrian_graze_4x4',
        label: 'Bactrian Camel — Graze (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalCamelBactrianGraze,
      },
      {
        name: 'animal_camel_bactrian_rest_4x4',
        label: 'Bactrian Camel — Rest Kneeling (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalCamelBactrianRest,
      },
      {
        name: 'animal_camel_bactrian_flee_4x4',
        label: 'Bactrian Camel — Flee Run (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: drawAnimalCamelBactrianFlee,
      },
      {
        name: 'animal_scorpion_idle_4x4',
        label: 'Scorpion — Idle (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalScorpionIdle,
      },
      {
        name: 'animal_scorpion_roam_4x4',
        label: 'Scorpion — Roam (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalScorpionRoam,
      },
      {
        name: 'animal_scorpion_feed_4x4',
        label: 'Scorpion — Feed (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalScorpionFeed,
      },
      {
        name: 'animal_scorpion_rest_4x4',
        label: 'Scorpion — Rest (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalScorpionRest,
      },
      {
        name: 'animal_scorpion_flee_4x4',
        label: 'Scorpion — Flee (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalScorpionFlee,
      },
      {
        name: 'animal_scorpion_attack_4x4',
        label: 'Scorpion — Attack Sting (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalScorpionAttack,
      },
      {
        name: 'animal_penguin_idle_4x4',
        label: 'Penguin — Idle (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalPenguinIdle,
      },
      {
        name: 'animal_penguin_roam_4x4',
        label: 'Penguin — Roam Waddle (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalPenguinRoam,
      },
      {
        name: 'animal_penguin_slide_4x4',
        label: 'Penguin — Slide (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalPenguinSlide,
      },
      {
        name: 'animal_penguin_feed_4x4',
        label: 'Penguin — Feed (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalPenguinFeed,
      },
      {
        name: 'animal_penguin_rest_4x4',
        label: 'Penguin — Rest (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalPenguinRest,
      },
      {
        name: 'animal_penguin_flee_4x4',
        label: 'Penguin — Flee Scurry (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalPenguinFlee,
      },
      {
        name: 'animal_penguin_swim_4x4',
        label: 'Penguin — Swim (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalPenguinSwim,
      },
      {
        name: 'animal_fox_snow_idle_4x4',
        label: 'Snow Fox — Idle (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxSnowIdle,
      },
      {
        name: 'animal_fox_snow_roam_4x4',
        label: 'Snow Fox — Roam Trot (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxSnowRoam,
      },
      {
        name: 'animal_fox_snow_rest_4x4',
        label: 'Snow Fox — Rest Curled (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxSnowRest,
      },
      {
        name: 'animal_fox_snow_flee_4x4',
        label: 'Snow Fox — Flee Run (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxSnowFlee,
      },
      {
        name: 'animal_fox_snow_feed_4x4',
        label: 'Snow Fox — Feed (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxSnowFeed,
      },
      {
        name: 'animal_fox_snow_pounce_4x4',
        label: 'Snow Fox — Pounce (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxSnowPounce,
      },
      {
        name: 'animal_fox_red_idle_4x4',
        label: 'Red Fox — Idle (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxRedIdle,
      },
      {
        name: 'animal_fox_red_roam_4x4',
        label: 'Red Fox — Roam Trot (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxRedRoam,
      },
      {
        name: 'animal_fox_red_rest_4x4',
        label: 'Red Fox — Rest Curled (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxRedRest,
      },
      {
        name: 'animal_fox_red_flee_4x4',
        label: 'Red Fox — Flee Run (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxRedFlee,
      },
      {
        name: 'animal_fox_red_feed_4x4',
        label: 'Red Fox — Feed (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxRedFeed,
      },
      {
        name: 'animal_fox_red_pounce_4x4',
        label: 'Red Fox — Pounce (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxRedPounce,
      },
      {
        name: 'animal_fox_fennec_idle_4x4',
        label: 'Fennec Fox — Idle (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxFennecIdle,
      },
      {
        name: 'animal_fox_fennec_roam_4x4',
        label: 'Fennec Fox — Roam Trot (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxFennecRoam,
      },
      {
        name: 'animal_fox_fennec_rest_4x4',
        label: 'Fennec Fox — Rest Curled (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxFennecRest,
      },
      {
        name: 'animal_fox_fennec_flee_4x4',
        label: 'Fennec Fox — Flee Run (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxFennecFlee,
      },
      {
        name: 'animal_fox_fennec_feed_4x4',
        label: 'Fennec Fox — Feed (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxFennecFeed,
      },
      {
        name: 'animal_fox_fennec_pounce_4x4',
        label: 'Fennec Fox — Pounce (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: drawAnimalFoxFennecPounce,
      },
    ],
  },
];
