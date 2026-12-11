import { CellDrawFn, PixelGrid, RGBA, hex, mulberry32 } from './core';
import {
  ANIMAL_EGGS_ITEMS,
  BEAR_BLACK_CUB_ITEMS,
  BEAR_BROWN_CUB_ITEMS,
  BEAR_POLAR_CUB_ITEMS,
  BUNNY_MEADOW_KIT_ITEMS,
  BUNNY_SAND_KIT_ITEMS,
  BUNNY_SNOW_KIT_ITEMS,
  CALF_ITEMS,
  CAMEL_ARABIAN_CALF_ITEMS,
  CAMEL_BACTRIAN_CALF_ITEMS,
  CHICK_ITEMS,
  DUCK_MALLARD_DUCKLING_ITEMS,
  DUCK_WHITE_DUCKLING_ITEMS,
  FAWN_ITEMS,
  FOX_FENNEC_KIT_ITEMS,
  FOX_RED_KIT_ITEMS,
  FOX_SNOW_KIT_ITEMS,
  GAZELLE_CALF_ITEMS,
  LAMB_ITEMS,
  LION_CUB_ITEMS,
  PENGUIN_CHICK_ITEMS,
  PIGLET_ITEMS,
  ROBIN_FLEDGLING_ITEMS,
  SCORPION_NYMPH_ITEMS,
  SONGBIRD_FLEDGLING_ITEMS,
  WOLF_PUP_ITEMS,
} from './juveniles';

export interface SpriteAssetDef {
  name: string;
  label: string;
  cellW: number;
  cellH: number;
  cols?: number;
  rows?: number;
  animated: boolean;
  singleSprite?: boolean;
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
  desertTree: {
    outline: hex('#241e14'),
    dark: hex('#42593a'),
    mid: hex('#5f7d52'),
    lit: hex('#85a672'),
    hi: hex('#add192'),
    barkDark: hex('#4a3525'),
    bark: hex('#6b4f39'),
    barkHi: hex('#8f6d52'),
    flower: hex('#f09d38'),
    flowerHi: hex('#ffe075'),
    frondDark: hex('#2f5732'),
    frondMid: hex('#497a44'),
    frondLit: hex('#6c9e59'),
    frondHi: hex('#91bf70'),
    dateDark: hex('#a65e1c'),
    dateLit: hex('#eb9e34'),
    palmBarkDark: hex('#4d3421'),
    palmBark: hex('#704d33'),
    palmBarkHi: hex('#966b49'),
    joshuaBarkDark: hex('#4f3e2d'),
    joshuaBark: hex('#755e46'),
    joshuaBarkHi: hex('#9c8265'),
    yuccaDark: hex('#28574c'),
    yuccaMid: hex('#3f7d6b'),
    yuccaLit: hex('#64ad94'),
    yuccaHi: hex('#91d6b8'),
    bloom: hex('#f2e6bd'),
    bloomGold: hex('#ffd452'),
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

export type BiomeId =
  | 'plains'
  | 'birch'
  | 'savanna'
  | 'desert'
  | 'beach'
  | 'snow'
  | 'mountain'
  | 'mountain_snow';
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
  birch: {
    low: {
      base: '#5fc486',
      sub: '#54b87a',
      litPatch: '#6ed194',
      dark: '#3f9c63',
      lit: '#82e0a5',
      lipDeep: '#2e7d4d',
      earthLit: '#966e56',
      earthMid: '#73503d',
      earthDark: '#4f3527',
    },
    normal: {
      base: '#4aad70',
      sub: '#429e65',
      litPatch: '#57ba7d',
      dark: '#328250',
      lit: '#69cc8f',
      lipDeep: '#23633b',
      earthLit: '#805b45',
      earthMid: '#5e402f',
      earthDark: '#3e281d',
    },
    high: {
      base: '#398f5a',
      sub: '#328050',
      litPatch: '#449c66',
      dark: '#25693f',
      lit: '#52ad75',
      lipDeep: '#194d2c',
      earthLit: '#694836',
      earthMid: '#4a3123',
      earthDark: '#2f1d14',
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
  beach: {
    low: {
      base: '#faf0d7',
      sub: '#f0e3c2',
      litPatch: '#fff7e6',
      dark: '#dccaa2',
      lit: '#fffcf2',
      lipDeep: '#bfa97e',
      earthLit: '#e6d1a8',
      earthMid: '#c4ab7e',
      earthDark: '#917850',
    },
    normal: {
      base: '#f2e4c2',
      sub: '#e6d4ad',
      litPatch: '#f8ecd0',
      dark: '#cbb588',
      lit: '#fcf4df',
      lipDeep: '#ab9364',
      earthLit: '#d6be90',
      earthMid: '#b09568',
      earthDark: '#7d633d',
    },
    high: {
      base: '#decba0',
      sub: '#d1bb8c',
      litPatch: '#e8d6af',
      dark: '#b59c6b',
      lit: '#efe1bf',
      lipDeep: '#91794b',
      earthLit: '#bda274',
      earthMid: '#947a4f',
      earthDark: '#634e2e',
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
  mountain: {
    low: {
      base: '#707680',
      sub: '#646a73',
      litPatch: '#7d848f',
      dark: '#4e535c',
      lit: '#8f97a3',
      lipDeep: '#3b3f47',
      earthLit: '#5b6069',
      earthMid: '#454952',
      earthDark: '#2e3138',
    },
    normal: {
      base: '#5e646e',
      sub: '#525861',
      litPatch: '#6b727d',
      dark: '#3d424a',
      lit: '#7d8591',
      lipDeep: '#2b2e35',
      earthLit: '#4b5059',
      earthMid: '#373b42',
      earthDark: '#24272c',
    },
    high: {
      base: '#4a4f57',
      sub: '#3f444c',
      litPatch: '#555b64',
      dark: '#2f333a',
      lit: '#666d78',
      lipDeep: '#202328',
      earthLit: '#3c4047',
      earthMid: '#2a2d33',
      earthDark: '#1a1c20',
    },
  },
  mountain_snow: {
    low: {
      base: '#eef5fc',
      sub: '#d7e6f5',
      litPatch: '#f7fbff',
      dark: '#b4cce3',
      lit: '#ffffff',
      lipDeep: '#2e3138',
      earthLit: '#5b6069',
      earthMid: '#454952',
      earthDark: '#2e3138',
    },
    normal: {
      base: '#e4eef8',
      sub: '#c9dced',
      litPatch: '#f3f8ff',
      dark: '#9db9d4',
      lit: '#ffffff',
      lipDeep: '#24272c',
      earthLit: '#4b5059',
      earthMid: '#373b42',
      earthDark: '#24272c',
    },
    high: {
      base: '#d2e2f0',
      sub: '#b6cce0',
      litPatch: '#e8f2fc',
      dark: '#88a4c2',
      lit: '#f7fbff',
      lipDeep: '#1a1c20',
      earthLit: '#3c4047',
      earthMid: '#2a2d33',
      earthDark: '#1a1c20',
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
    lipDeep: hex(src.lipDeep),
  };
}

type GroundCorePal = ReturnType<typeof getGroundCorePalette>;

const MOUNTAIN_MOSS = hex('#4d6142');
const BIRCH_LEAF_GOLD = hex('#d4a13b');
const BIRCH_LEAF_AMBER = hex('#bd6e33');

function paintBiomeBase(
  g: PixelGrid,
  biome: BiomeId,
  idx: number,
  elevation: ElevationTier = 'normal'
) {
  const p = getGroundCorePalette(biome, elevation);
  g.fill(p.base);
  const biomeSaltMap: Record<BiomeId, number> = {
    plains: 11,
    birch: 17,
    savanna: 23,
    desert: 37,
    beach: 41,
    snow: 53,
    mountain: 67,
    mountain_snow: 79,
  };
  const biomeSalt = biomeSaltMap[biome];
  addSoftPatches(g, p.sub, p.litPatch, 1000 + idx * 73 + biomeSalt * 19);

  if (biome === 'birch') {
    const rng = mulberry32(1600 + idx * 89);
    // Quiet woodland moss flecks & sparse fallen golden/amber birch leaves in tile interiors
    if (idx % 2 === 0) {
      const lx = 4 + Math.floor(rng() * 8);
      const ly = 4 + Math.floor(rng() * 8);
      g.set(lx, ly, idx % 4 === 0 ? BIRCH_LEAF_GOLD : BIRCH_LEAF_AMBER);
    }
    if (idx % 5 === 2) {
      const fx = 4 + Math.floor(rng() * 8);
      const fy = 4 + Math.floor(rng() * 8);
      g.set(fx, fy, p.dark);
    }
  } else if (biome === 'mountain') {
    const rng = mulberry32(2100 + idx * 97);
    // Craggy fractured stone speckles & rare highland moss flecks
    for (let i = 0; i < 6; i++) {
      const rx = 1 + Math.floor(rng() * 13);
      const ry = 1 + Math.floor(rng() * 13);
      g.set(rx, ry, i % 3 === 0 ? p.litPatch : p.dark);
    }
    if (idx % 3 === 1) {
      const mx = 2 + Math.floor(rng() * 11);
      const my = 2 + Math.floor(rng() * 11);
      g.set(mx, my, MOUNTAIN_MOSS);
    }
  } else if (biome === 'mountain_snow') {
    const rng = mulberry32(2300 + idx * 103);
    const rock = getGroundCorePalette('mountain', elevation);
    // Wind-carved glacial shadow pockets & sparse exposed slate rock flecks
    for (let i = 0; i < 5; i++) {
      const sx = 2 + Math.floor(rng() * 12);
      const sy = 2 + Math.floor(rng() * 12);
      g.set(sx, sy, i % 2 === 0 ? p.lit : p.dark);
    }
    for (let i = 0; i < 3; i++) {
      const rx = 3 + Math.floor(rng() * 10);
      const ry = 3 + Math.floor(rng() * 10);
      g.set(rx, ry, i === 0 ? rock.dark : rock.sub);
    }
  }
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

function paintRockLedgeStep(
  g: PixelGrid,
  x0: number,
  y0: number,
  len: number,
  p: GroundCorePal,
  riserH: 1 | 2 = 2
) {
  // High-elevation stepped rock shelf: sunlit rim -> shaded cliff riser -> deep fissure undercut
  for (let i = 0; i < len; i++) {
    const x = x0 + i;
    const stepDy = i === len - 1 && len >= 5 ? -1 : 0;
    const y = y0 + stepDy;
    const isEnd = i === 0 || i === len - 1;
    g.set(x, y, isEnd ? p.litPatch : p.lit);
    g.set(x, y + 1, isEnd ? p.sub : p.dark);
    if (riserH === 2 && !isEnd) {
      g.set(x, y + 2, i % 2 === 1 ? p.lipDeep : p.dark);
    }
  }
}

function paintMountainGroundElevation(
  g: PixelGrid,
  p: GroundCorePal,
  variant: number
) {
  // High-elevation stepped stone strata, shadowed cliff slopes & raised rock shelves
  switch (variant % 16) {
    case 0:
      paintRockLedgeStep(g, 3, 5, 5, p, 1);
      paintRockLedgeStep(g, 8, 10, 5, p, 2);
      break;
    case 1:
      // Left-facing shadowed slope facet + stepped horizontal cliff cracks
      for (let y = 3; y <= 12; y++) {
        const w = y < 7 ? 5 : 6;
        for (let x = 2; x < 2 + w; x++) {
          g.set(x, y, x === 2 + w - 1 ? p.sub : p.dark);
        }
      }
      paintRockLedgeStep(g, 4, 5, 5, p, 2);
      paintRockLedgeStep(g, 3, 10, 6, p, 2);
      break;
    case 2:
      // Prominent raised terraced outcrop
      paintRockLedgeStep(g, 4, 4, 7, p, 2);
      paintRockLedgeStep(g, 6, 9, 6, p, 2);
      g.set(5, 3, p.lit);
      g.set(6, 3, p.lit);
      break;
    case 3:
      // Dual-tier rocky crest & boulder hump
      paintRockLedgeStep(g, 3, 4, 6, p, 2);
      g.set(9, 10, p.lit);
      g.set(10, 10, p.lit);
      g.set(9, 11, p.dark);
      g.set(10, 11, p.dark);
      g.set(11, 11, p.dark);
      g.set(9, 12, p.lipDeep);
      g.set(10, 12, p.lipDeep);
      break;
    case 4:
      paintRockLedgeStep(g, 6, 4, 6, p, 2);
      paintRockLedgeStep(g, 3, 11, 5, p, 1);
      break;
    case 5:
      // West-shadowed ridge band with crisp strata crevices
      for (let y = 2; y <= 13; y++) {
        for (let x = 2; x <= 6; x++) {
          g.set(x, y, x === 6 ? p.sub : p.dark);
        }
      }
      g.set(3, 5, p.lipDeep);
      g.set(4, 5, p.lipDeep);
      g.set(5, 5, p.lipDeep);
      paintRockLedgeStep(g, 7, 8, 6, p, 2);
      break;
    case 6:
      paintRockLedgeStep(g, 4, 6, 8, p, 2);
      paintRockLedgeStep(g, 8, 11, 5, p, 1);
      break;
    case 7:
      // Stepped stair-like rock plateau facets
      paintRockLedgeStep(g, 3, 4, 5, p, 2);
      paintRockLedgeStep(g, 7, 7, 5, p, 2);
      paintRockLedgeStep(g, 4, 11, 6, p, 2);
      break;
    case 8:
      paintRockLedgeStep(g, 5, 5, 6, p, 1);
      paintRockLedgeStep(g, 4, 10, 7, p, 2);
      break;
    case 9:
      for (let y = 3; y <= 11; y++) {
        for (let x = 8; x <= 13; x++) {
          g.set(x, y, x === 8 ? p.litPatch : p.sub);
        }
      }
      paintRockLedgeStep(g, 3, 6, 6, p, 2);
      paintRockLedgeStep(g, 7, 11, 6, p, 2);
      break;
    case 10:
      paintRockLedgeStep(g, 3, 8, 8, p, 2);
      paintRockLedgeStep(g, 6, 4, 5, p, 1);
      break;
    case 11:
      paintRockLedgeStep(g, 4, 4, 5, p, 2);
      paintRockLedgeStep(g, 8, 9, 5, p, 2);
      g.set(4, 11, p.lit);
      g.set(5, 11, p.dark);
      g.set(4, 12, p.lipDeep);
      g.set(5, 12, p.lipDeep);
      break;
    case 12:
      paintRockLedgeStep(g, 6, 6, 6, p, 2);
      paintRockLedgeStep(g, 3, 11, 5, p, 1);
      break;
    case 13:
      for (let y = 2; y <= 13; y++) {
        for (let x = 2; x <= 5; x++) {
          g.set(x, y, p.dark);
        }
      }
      paintRockLedgeStep(g, 3, 4, 6, p, 2);
      paintRockLedgeStep(g, 6, 10, 6, p, 2);
      break;
    case 14:
      paintRockLedgeStep(g, 4, 5, 7, p, 2);
      paintRockLedgeStep(g, 5, 10, 6, p, 2);
      break;
    case 15:
      paintRockLedgeStep(g, 3, 4, 6, p, 1);
      paintRockLedgeStep(g, 7, 7, 6, p, 2);
      paintRockLedgeStep(g, 4, 11, 7, p, 2);
      break;
    default:
      break;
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

function paintSnowRockCrag(
  g: PixelGrid,
  x0: number,
  y0: number,
  w: number,
  h: number,
  snow: GroundCorePal,
  rock: GroundCorePal
) {
  // Drifted snow bank crowning a jagged dark-slate rock outcrop poking through snow
  for (let x = x0; x < x0 + w; x++) {
    const crestY = y0 + (x === x0 || x === x0 + w - 1 ? 1 : 0);
    g.set(x, crestY - 1, snow.lit);
    g.set(x, crestY, x === x0 ? snow.sub : snow.dark);
  }
  for (let dy = 1; dy <= h; dy++) {
    for (let dx = 0; dx < w; dx++) {
      const px = x0 + dx;
      const py = y0 + dy;
      if ((dx === 0 || dx === w - 1) && dy === h) continue;
      g.set(
        px,
        py,
        dy === 1
          ? dx === 0
            ? rock.base
            : rock.dark
          : dy === h
          ? rock.lipDeep
          : rock.dark
      );
    }
  }
}

function paintMountainSnowGroundElevation(
  g: PixelGrid,
  snow: GroundCorePal,
  rock: GroundCorePal,
  variant: number
) {
  // Windswept alpine snowdrifts, glacial shadow folds & exposed dark mountain crags
  switch (variant % 16) {
    case 0:
      paintSnowRockCrag(g, 3, 5, 4, 2, snow, rock);
      paintSnowRockCrag(g, 9, 10, 4, 2, snow, rock);
      break;
    case 1:
      // Exposed rocky slope pocket on left + crisp snow shelf
      paintSnowRockCrag(g, 2, 4, 5, 3, snow, rock);
      paintRockLedgeStep(g, 8, 9, 5, snow, 1);
      break;
    case 2:
      // Heavy sunlit drift ridge with small dark rock tooth
      paintRockLedgeStep(g, 4, 4, 7, snow, 2);
      paintSnowRockCrag(g, 8, 10, 3, 2, snow, rock);
      break;
    case 3:
      paintSnowRockCrag(g, 4, 4, 4, 2, snow, rock);
      paintRockLedgeStep(g, 7, 10, 6, snow, 2);
      break;
    case 4:
      // Craggy slate fissure cutting through snow cap
      paintSnowRockCrag(g, 6, 4, 5, 2, snow, rock);
      paintSnowRockCrag(g, 3, 10, 4, 2, snow, rock);
      break;
    case 5:
      // Broad windswept snow bank with dual rock outcrops
      for (let y = 3; y <= 11; y++) {
        for (let x = 2; x <= 5; x++) {
          g.set(x, y, x === 5 ? snow.sub : snow.dark);
        }
      }
      paintSnowRockCrag(g, 7, 7, 5, 3, snow, rock);
      break;
    case 6:
      paintSnowRockCrag(g, 4, 6, 5, 2, snow, rock);
      paintRockLedgeStep(g, 8, 11, 4, snow, 1);
      break;
    case 7:
      // Full-interior alpine ridge: balanced snowdrifts & dark crag crevices
      paintSnowRockCrag(g, 3, 4, 4, 2, snow, rock);
      paintRockLedgeStep(g, 7, 7, 5, snow, 2);
      paintSnowRockCrag(g, 5, 11, 4, 2, snow, rock);
      break;
    case 8:
      paintRockLedgeStep(g, 4, 5, 6, snow, 1);
      paintSnowRockCrag(g, 7, 9, 5, 2, snow, rock);
      break;
    case 9:
      paintSnowRockCrag(g, 8, 4, 4, 3, snow, rock);
      paintSnowRockCrag(g, 3, 8, 5, 2, snow, rock);
      break;
    case 10:
      paintSnowRockCrag(g, 4, 8, 6, 2, snow, rock);
      paintRockLedgeStep(g, 7, 4, 5, snow, 1);
      break;
    case 11:
      paintSnowRockCrag(g, 3, 5, 3, 2, snow, rock);
      paintSnowRockCrag(g, 9, 5, 4, 2, snow, rock);
      paintRockLedgeStep(g, 5, 11, 6, snow, 1);
      break;
    case 12:
      paintRockLedgeStep(g, 3, 5, 7, snow, 2);
      paintSnowRockCrag(g, 8, 10, 4, 2, snow, rock);
      break;
    case 13:
      paintSnowRockCrag(g, 5, 4, 5, 3, snow, rock);
      paintSnowRockCrag(g, 4, 10, 3, 2, snow, rock);
      break;
    case 14:
      paintRockLedgeStep(g, 3, 4, 5, snow, 1);
      paintSnowRockCrag(g, 7, 8, 5, 2, snow, rock);
      break;
    case 15:
      paintSnowRockCrag(g, 4, 5, 4, 2, snow, rock);
      paintRockLedgeStep(g, 6, 10, 6, snow, 2);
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
  if (biome === 'mountain') {
    paintMountainGroundElevation(g, p, v);
  } else if (biome === 'mountain_snow') {
    paintMountainSnowGroundElevation(g, p, getGroundCorePalette('mountain', elevation), v);
  } else {
    paintGroundElevationShadows(g, p, v);
  }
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

export const ROUNDED_EDGE_CONNECTIONS: Array<{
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

export function inRoundedGroundField(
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

export const MOUNTAIN_CLIFF_H = 7;

export function inMountainRoundedTop(
  conn: { n?: boolean; e?: boolean; s?: boolean; w?: boolean },
  x: number,
  y: number
): boolean {
  const xMin = conn.w ? -16 : 2;
  const xMax = conn.e ? 31 : 13;
  const yMin = conn.n ? -16 : 1;
  const yMax = conn.s ? 31 : 6;
  if (x < xMin || x > xMax || y < yMin || y > yMax) return false;

  // 3px rounded rocky bevel on exposed corners so top plateau foreshortens cleanly into tall 60° cliffs
  if (!conn.n && !conn.w) {
    const dx = x - xMin;
    const dy = y - yMin;
    if (dx < 3 && dy < 3 && (3 - dx) ** 2 + (3 - dy) ** 2 >= 10) return false;
  }
  if (!conn.n && !conn.e) {
    const dx = xMax - x;
    const dy = y - yMin;
    if (dx < 3 && dy < 3 && (3 - dx) ** 2 + (3 - dy) ** 2 >= 10) return false;
  }
  if (!conn.s && !conn.w) {
    const dx = x - xMin;
    const dy = yMax - y;
    if (dx < 3 && dy < 3 && (3 - dx) ** 2 + (3 - dy) ** 2 >= 10) return false;
  }
  if (!conn.s && !conn.e) {
    const dx = xMax - x;
    const dy = yMax - y;
    if (dx < 3 && dy < 3 && (3 - dx) ** 2 + (3 - dy) ** 2 >= 10) return false;
  }
  return true;
}

function paintMountainCliffWallPixel(
  g: PixelGrid,
  pal: ReturnType<typeof getTerracePalette>,
  x: number,
  y: number,
  d: number,
  isEastFlank: boolean,
  isInnerRecess: boolean
): void {
  // Deterministic seamless vertical fissures (depends only on x mod 4/8 so horizontal tiles join cleanly)
  const isFissure = x % 4 === 1;
  const isMinorCrack = x % 8 === 6;

  if (d === 1) {
    // Immediate undercut shadow beneath sunlit plateau rim
    g.set(
      x,
      y,
      isEastFlank || isInnerRecess || isFissure ? pal.lipDeep : pal.lipDark
    );
  } else if (d === 2) {
    // Upper protruding rock strata catching 60° overhead light
    g.set(
      x,
      y,
      isEastFlank
        ? pal.earthDark
        : isFissure
        ? pal.lipDeep
        : x % 3 === 0
        ? pal.earthLit
        : pal.earthMid
    );
  } else if (d === 3) {
    // Mid-upper sheer cliff facets
    g.set(
      x,
      y,
      isEastFlank
        ? y % 2 === 0
          ? pal.earthDark
          : pal.lipDeep
        : isFissure
        ? pal.earthDark
        : x % 5 === 2
        ? pal.earthLit
        : pal.earthMid
    );
  } else if (d === 4) {
    // Mid-cliff stepped ledge break emphasizing high elevation
    g.set(
      x,
      y,
      isEastFlank || isInnerRecess
        ? pal.lipDeep
        : x % 6 === 3
        ? pal.earthMid
        : pal.earthDark
    );
  } else if (d === 5) {
    // Lower vertical rock columns
    g.set(
      x,
      y,
      isEastFlank
        ? pal.lipDeep
        : isFissure || isMinorCrack
        ? pal.lipDeep
        : x % 3 === 1
        ? pal.earthMid
        : pal.earthDark
    );
  } else if (d === 6) {
    // Deep lower cliff shadow
    g.set(
      x,
      y,
      isEastFlank || isFissure
        ? pal.lipDeep
        : x % 4 === 0
        ? pal.earthDark
        : pal.lipDeep
    );
  } else {
    // d === 7: Craggy cliff base footing
    g.set(
      x,
      y,
      isEastFlank ? pal.lipDeep : x % 3 === 1 ? pal.earthDark : pal.lipDeep
    );
  }
}

function paintMountainSnowCliffWallPixel(
  g: PixelGrid,
  pal: ReturnType<typeof getTerracePalette>,
  x: number,
  y: number,
  d: number,
  isEastFlank: boolean,
  isInnerRecess: boolean
): void {
  // Deterministic x-only snow cap overhang thickness (0, 1, or 2px) so tiles join seamlessly
  const xm = ((x % 16) + 16) % 16;
  const snowLipDepth =
    xm % 7 === 1 || xm % 5 === 3 ? 2 : xm % 4 === 2 ? 0 : 1;

  if (!isEastFlank && !isInnerRecess && d <= snowLipDepth) {
    // Scalloped snow-cap overhang clinging to top of dark slate cliff
    if (d === 1 && snowLipDepth === 2) {
      g.set(x, y, xm % 2 === 0 ? pal.topSub : pal.lipDark);
    } else {
      g.set(x, y, xm % 3 === 0 ? pal.topSub : pal.lipDark);
    }
    return;
  }

  if (!isEastFlank && !isInnerRecess && d === snowLipDepth + 1) {
    // Crisp dark slate undercut shadow right underneath the overhanging snow drift
    g.set(x, y, pal.lipDeep);
    return;
  }

  paintMountainCliffWallPixel(g, pal, x, y, d, isEastFlank, isInnerRecess);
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

  if (biome === 'mountain' || biome === 'mountain_snow') {
    const isSnowCap = biome === 'mountain_snow';
    const pal = getTerracePalette(biome, elevation);
    const castSouth1: RGBA = overWater
      ? [10, 18, 32, 188]
      : [10, 12, 16, 168];
    const castSouth2: RGBA = overWater
      ? [10, 18, 32, 98]
      : [10, 12, 16, 76];
    const castEast1: RGBA = overWater
      ? [10, 18, 32, 86]
      : [10, 12, 16, 72];
    const castEast2: RGBA = overWater
      ? [10, 18, 32, 34]
      : [10, 12, 16, 28];

    const cliffDist = (x: number, y: number): number => {
      if (inMountainRoundedTop(conn, x, y)) return 0;
      for (let d = 1; d <= MOUNTAIN_CLIFF_H; d++) {
        if (inMountainRoundedTop(conn, x, y - d)) return d;
      }
      return 0;
    };

    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        if (inMountainRoundedTop(conn, x, y)) {
          const hasN1 = inMountainRoundedTop(conn, x, y - 1);
          const hasS1 = inMountainRoundedTop(conn, x, y + 1);
          const hasS2 = inMountainRoundedTop(conn, x, y + 2);
          const hasW1 = inMountainRoundedTop(conn, x - 1, y);
          const hasE1 = inMountainRoundedTop(conn, x + 1, y);
          const hasE2 = inMountainRoundedTop(conn, x + 2, y);

          if (!hasS1) {
            // Sunlit jagged 60° cliff crest lip (shaded along east-turning curve)
            if (!hasE1 && hasN1 && !conn.e && x >= 11) {
              g.set(x, y, pal.lipDark);
            } else if (isSnowCap && x % 4 === 2) {
              // Brief slate crag notch breaking the south snow crest
              g.set(x, y, pal.earthLit);
            } else {
              g.set(x, y, x % 5 === 2 ? pal.topQuiet : pal.lipLit);
            }
          } else if (!hasE1 && hasN1) {
            // Shaded east slope outer rim
            g.set(
              x,
              y,
              isSnowCap
                ? y % 3 === 1
                  ? pal.lipDark
                  : pal.topSub
                : y % 3 === 1
                ? pal.lipDeep
                : pal.lipDark
            );
          } else if (!hasN1 || !hasW1) {
            // Sunlit north & west plateau rims
            g.set(x, y, (x + y) % 5 === 2 ? pal.topQuiet : pal.lipLit);
          } else if (!hasE2) {
            // Inner east slope bevel
            g.set(x, y, y % 4 === 2 ? pal.lipDark : pal.topSub);
          } else if (!hasS2) {
            // 1px plateau crest transition band behind cliff rim
            g.set(x, y, x % 4 === 1 ? pal.topQuiet : readTex(x, y));
          } else {
            g.set(x, y, readTex(x, y));
          }
          continue;
        }

        const d = cliffDist(x, y);
        if (d > 0) {
          // Curved East-facing cliff flank turns away from NW light
          const isEastFlank =
            !conn.e &&
            x >= 11 &&
            !inMountainRoundedTop(conn, x + 1, y - d) &&
            !inMountainRoundedTop(conn, x + 1, y);
          if (isSnowCap) {
            paintMountainSnowCliffWallPixel(g, pal, x, y, d, isEastFlank, false);
          } else {
            paintMountainCliffWallPixel(g, pal, x, y, d, isEastFlank, false);
          }
          continue;
        }

        // Ground cast shadow below the 7px cliff wall and off the shaded East flank
        const above1 =
          inMountainRoundedTop(conn, x, y - 1) || cliffDist(x, y - 1) > 0;
        const above2 =
          inMountainRoundedTop(conn, x, y - 2) || cliffDist(x, y - 2) > 0;
        const left1 =
          inMountainRoundedTop(conn, x - 1, y) || cliffDist(x - 1, y) > 0;
        const left2 =
          inMountainRoundedTop(conn, x - 2, y) || cliffDist(x - 2, y) > 0;
        const diagNW =
          inMountainRoundedTop(conn, x - 1, y - 1) ||
          cliffDist(x - 1, y - 1) > 0;

        if (above1) {
          g.set(x, y, castSouth1);
        } else if (above2) {
          g.set(x, y, castSouth2);
        } else if (left1 || (overWater && diagNW)) {
          g.set(x, y, castEast1);
        } else if (left2) {
          g.set(x, y, castEast2);
        }
      }
    }

    if (idx === 7) {
      if (isSnowCap) {
        paintMountainSnowGroundElevation(
          g,
          p,
          getGroundCorePalette('mountain', elevation),
          7
        );
      } else {
        paintMountainGroundElevation(g, p, 7);
      }
    }
    return g.toCanvas();
  }

  // Darker extended cast shadows when rendered over water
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
  if (biome === 'mountain') {
    paintMountainGroundElevation(g, p, v);
  } else if (biome === 'mountain_snow') {
    paintMountainSnowGroundElevation(g, p, getGroundCorePalette('mountain', elevation), v);
  } else {
    paintGroundElevationShadows(g, p, v);
  }

  const clear: RGBA = [0, 0, 0, 0];
  if (biome === 'mountain' || biome === 'mountain_snow') {
    const isSnowCap = biome === 'mountain_snow';
    const pal = getTerracePalette(biome, elevation);
    const paintCliff = isSnowCap
      ? paintMountainSnowCliffWallPixel
      : paintMountainCliffWallPixel;
    const castSouth1: RGBA = overWater
      ? [10, 18, 32, 188]
      : [10, 12, 16, 168];
    const castSouth2: RGBA = overWater
      ? [10, 18, 32, 98]
      : [10, 12, 16, 76];
    const castEast1: RGBA = overWater
      ? [10, 18, 32, 86]
      : [10, 12, 16, 72];
    const castEast2: RGBA = overWater
      ? [10, 18, 32, 34]
      : [10, 12, 16, 28];

    if (notch === 'nw') {
      g.set(0, 0, clear);
      g.set(1, 0, clear);
      g.set(2, 0, pal.lipLit);
      g.set(0, 1, pal.lipLit);
      g.set(1, 1, pal.lipLit);
      g.set(2, 1, pal.lipLit);
    } else if (notch === 'ne') {
      g.set(14, 0, castEast1);
      g.set(15, 0, castEast2);
      g.set(13, 0, pal.lipDark);
      g.set(13, 1, pal.lipDark);
      g.set(14, 1, pal.lipLit);
      g.set(15, 1, pal.lipLit);
    } else if (notch === 'sw') {
      // Top plateau row 6 meets South Edge crest; rows 7..13 match 7px vertical cliff at x=0..1
      g.set(0, 6, pal.lipLit);
      g.set(1, 6, pal.lipLit);
      g.set(2, 6, pal.lipLit);
      for (let d = 1; d <= MOUNTAIN_CLIFF_H; d++) {
        const yy = 6 + d;
        paintCliff(g, pal, 0, yy, d, false, false);
        paintCliff(g, pal, 1, yy, d, false, true);
        // Sunlit west inner cliff rim along x=2..3
        g.set(2, yy, yy % 4 === 2 ? pal.topQuiet : pal.lipLit);
      }
      g.set(0, 14, castSouth1);
      g.set(1, 14, castSouth1);
      g.set(0, 15, castSouth2);
      g.set(1, 15, castSouth2);
      g.set(2, 14, pal.lipLit);
      g.set(2, 15, pal.lipLit);
    } else {
      // notch === 'se': matches South Edge on right (x=14..15) and shaded East Edge below (x=12..13)
      g.set(14, 6, pal.lipLit);
      g.set(15, 6, pal.lipLit);
      g.set(13, 6, pal.lipDark);
      for (let d = 1; d <= MOUNTAIN_CLIFF_H; d++) {
        const yy = 6 + d;
        g.set(12, yy, yy % 4 === 2 ? pal.lipDark : pal.topSub);
        g.set(
          13,
          yy,
          isSnowCap
            ? yy % 3 === 1
              ? pal.lipDark
              : pal.topSub
            : yy % 3 === 1
            ? pal.lipDeep
            : pal.lipDark
        );
        paintCliff(g, pal, 14, yy, d, false, true);
        paintCliff(g, pal, 15, yy, d, false, false);
      }
      g.set(12, 14, pal.topSub);
      g.set(12, 15, pal.topSub);
      g.set(13, 14, pal.lipDark);
      g.set(13, 15, pal.lipDark);
      g.set(14, 14, castSouth1);
      g.set(15, 14, castSouth1);
      g.set(14, 15, castSouth2);
      g.set(15, 15, castSouth2);
    }
    return g.toCanvas();
  }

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

  const isMountain = biome === 'mountain';
  const shadowMain: RGBA = overWater
    ? [10, 18, 32, 108]
    : isMountain
    ? [8, 10, 14, 128]
    : [12, 18, 10, 42];
  const shadowSoft: RGBA = overWater
    ? [10, 18, 32, 48]
    : isMountain
    ? [8, 10, 14, 54]
    : [12, 18, 10, 16];
  const softOuterRim: RGBA = [
    pal.lipDark[0],
    pal.lipDark[1],
    pal.lipDark[2],
    isMountain ? 200 : 140,
  ];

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
          // Softened South-facing crest (crisper sunlit granite lip for mountain)
          const breakLip = x % 5 === 2;
          g.set(x, y, breakLip ? surfaceBase : isMountain ? pal.lipLit : surfaceHi);
        } else if (!pN || !pW || (!pNW && idx === 8)) {
          // North & West rim highlight
          const breakRim = (x + y) % 5 === 2;
          g.set(x, y, breakRim ? surfaceBase : isMountain ? pal.lipLit : surfaceHi);
        } else if (!pE) {
          // Shaded East bevel
          const breakEast = y % 5 === 2;
          g.set(x, y, breakEast ? surfaceBase : isMountain ? pal.lipDark : surfaceAlt);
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

          if (isMountain) {
            // Sheer craggy vertical rock cliff face with strata bands and vertical fissures
            const isFissure = x % 4 === 1;
            if (southDist === 1) {
              g.set(x, y, isFissure ? pal.lipDark : surfaceAlt);
            } else if (southDist === 2) {
              g.set(x, y, isInnerCornerRecess || isFissure ? pal.earthDark : pal.earthMid);
            } else if (southDist === 3) {
              g.set(
                x,
                y,
                isInnerCornerRecess ? pal.earthMid : isFissure ? pal.earthDark : pal.earthLit
              );
            } else if (southDist === 4) {
              g.set(
                x,
                y,
                isInnerCornerRecess || x % 5 === 4 ? pal.earthDark : pal.earthMid
              );
            } else if (southDist === 5) {
              g.set(x, y, x % 3 === 0 || isFissure ? pal.earthDark : pal.lipDeep);
            } else if (southDist === 6) {
              if (idx === 10 && x === 3) {
                g.set(x, y, softOuterRim);
              } else if (idx === 11 && x === 12) {
                g.set(x, y, pal.lipDark);
              } else {
                g.set(x, y, shadowMain);
              }
            }
          } else if (southDist === 1) {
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

// =============================================================================
// TILLED GROUND TILES FOR CROPS (16x16 Seamless Rows & Rounded-Edge 4x4 Plot Kit)
// Uses Kinfield soil/dirt tones (#4a3121 .. #8f6041) matching crop soil beds
// =============================================================================

export const TILLED_SOIL_PAL = {
  furrowDark: hex('#4a3121'),
  furrowMid: hex('#5c3d29'),
  base: hex('#6b4831'),
  sub: hex('#61412b'),
  ridgeLit: hex('#7d563c'),
  ridgeHi: hex('#8f6041'),
};

function paintTilledSoilBase(g: PixelGrid, seedIdx: number, offsetX = 0, offsetY = 0): void {
  const s = TILLED_SOIL_PAL;
  const rng = mulberry32(4100 + seedIdx * 97);

  // 4 horizontal plowed furrow rows per 16x16 tile (seamless top/bottom & left/right edges)
  for (let y = 0; y < 16; y++) {
    const ry = y % 4;
    for (let x = 0; x < 16; x++) {
      let col = s.base;
      if (ry === 0) {
        // Sunlit tilled ridge crest
        col = s.ridgeLit;
      } else if (ry === 1) {
        // Upper loam slope
        col = s.base;
      } else if (ry === 2) {
        // Shaded lower slope
        col = s.furrowMid;
      } else {
        // Crisp furrow trench
        col = s.furrowDark;
      }
      g.set(offsetX + x, offsetY + y, col);
    }
  }

  // Subtle deterministic organic soil clods & damp loam variation kept away from seam edges (x=1..14)
  for (let i = 0; i < 8; i++) {
    const cx = 1 + Math.floor(rng() * 14);
    const rowIdx = Math.floor(rng() * 4);
    const ry = rowIdx * 4;
    if (i % 3 === 0) {
      g.set(offsetX + cx, offsetY + ry, s.ridgeHi);
    } else if (i % 3 === 1) {
      g.set(offsetX + cx, offsetY + ry + 1, s.sub);
      if (rng() > 0.45 && cx < 14) g.set(offsetX + cx + 1, offsetY + ry + 1, s.sub);
    } else {
      g.set(offsetX + cx, offsetY + ry + 2, s.base);
      if (rng() > 0.5) g.set(offsetX + cx, offsetY + ry + 3, s.furrowMid);
    }
  }
}

export function drawTilledSoilTile(idx: number): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  paintTilledSoilBase(g, idx % 16);
  return g.toCanvas();
}

export function drawRoundedTilledEdgeTile(idx: number): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const s = TILLED_SOIL_PAL;
  const conn = ROUNDED_EDGE_CONNECTIONS[idx] ?? {};

  const tex = new PixelGrid(16, 16);
  paintTilledSoilBase(tex, idx % 16);
  const readTex = (x: number, y: number): RGBA => {
    const k = (y * 16 + x) * 4;
    return [tex.data[k], tex.data[k + 1], tex.data[k + 2], tex.data[k + 3]];
  };

  // Match ground rounded-edge subtle cast shadows over terrain underneath
  const castSouth1: RGBA = [14, 12, 10, 105];
  const castSouth2: RGBA = [14, 12, 10, 38];
  const castEast1: RGBA = [14, 12, 10, 28];

  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      if (!inRoundedGroundField(conn, x, y)) {
        const above1 = inRoundedGroundField(conn, x, y - 1);
        const above2 = inRoundedGroundField(conn, x, y - 2);
        const left1 = inRoundedGroundField(conn, x - 1, y);
        if (above1) {
          g.set(x, y, castSouth1);
        } else if (above2) {
          g.set(x, y, castSouth2);
        } else if (left1) {
          g.set(x, y, castEast1);
        }
        continue;
      }

      const hasN1 = inRoundedGroundField(conn, x, y - 1);
      const hasS1 = inRoundedGroundField(conn, x, y + 1);
      const hasS2 = inRoundedGroundField(conn, x, y + 2);
      const hasW1 = inRoundedGroundField(conn, x - 1, y);
      const hasE1 = inRoundedGroundField(conn, x + 1, y);

      if (!hasS1) {
        // Raised south soil bed lip
        g.set(x, y, s.furrowDark);
      } else if (!hasS2) {
        g.set(x, y, s.furrowMid);
      } else if (!hasN1 || !hasW1) {
        // Top/west lit turned-earth rim
        g.set(x, y, !hasE1 && hasN1 ? readTex(x, y) : s.ridgeLit);
      } else if (!hasE1) {
        g.set(x, y, s.furrowMid);
      } else {
        g.set(x, y, readTex(x, y));
      }
    }
  }

  return g.toCanvas();
}

// =============================================================================
// SETTLEMENT PATH TILES (Plains, Birch, Savanna, Tundra — 16x16 4x4 Autotile Kits)
// Connects houses, shelters, campfires, and farms across village footprints.
// =============================================================================

export type PathBiomeId = 'plains' | 'birch' | 'savanna' | 'tundra';

export const PATH_FRAME_LABELS: string[] = [
  '00 Isolated Pad',
  '01 North End (Connect S)',
  '02 South End (Connect N)',
  '03 West End (Connect E)',
  '04 East End (Connect W)',
  '05 Straight Horizontal (W+E)',
  '06 Straight Vertical (N+S)',
  '07 4-Way Crossroads (N+E+S+W)',
  '08 Corner NW (S+E)',
  '09 Corner NE (S+W)',
  '10 Corner SW (N+E)',
  '11 Corner SE (N+W)',
  '12 T-Junction S+E+W',
  '13 T-Junction N+E+W',
  '14 T-Junction N+S+E',
  '15 T-Junction N+S+W',
];

export const PATH_ROW_SUMMARY: string[] = [
  '00–03 Ends: Pad, N, S, W',
  '04–07 Roads: E, H, V, +',
  '08–11 Bends: NW, NE, SW, SE',
  '12–15 T-Junc: S, N, E, W',
];

const PATH_BIOME_PALS: Record<
  PathBiomeId,
  {
    treadLit: RGBA;
    treadMid: RGBA;
    treadSub: RGBA;
    borderDark: RGBA;
    stoneLit: RGBA;
    stoneMid: RGBA;
    stoneDark: RGBA;
    feather: RGBA;
  }
> = {
  plains: {
    treadLit: hex('#a87854'),
    treadMid: hex('#8f6041'),
    treadSub: hex('#7a5034'),
    borderDark: hex('#5c3b24'),
    stoneLit: hex('#b4bfd4'),
    stoneMid: hex('#8994ad'),
    stoneDark: hex('#5b6478'),
    feather: [48, 72, 26, 92],
  },
  birch: {
    treadLit: hex('#916b52'),
    treadMid: hex('#785540'),
    treadSub: hex('#614231'),
    borderDark: hex('#422a1e'),
    stoneLit: hex('#dfd9cc'),
    stoneMid: hex('#ada79c'),
    stoneDark: hex('#787269'),
    feather: [35, 99, 59, 92],
  },
  savanna: {
    treadLit: hex('#cf9559'),
    treadMid: hex('#b57a43'),
    treadSub: hex('#996333'),
    borderDark: hex('#6e441f'),
    stoneLit: hex('#ebd096'),
    stoneMid: hex('#c7a569'),
    stoneDark: hex('#8c6e3f'),
    feather: [89, 82, 28, 86],
  },
  tundra: {
    treadLit: hex('#9ea8ba'),
    treadMid: hex('#7e889c'),
    treadSub: hex('#636c80'),
    borderDark: hex('#474e5e'),
    stoneLit: hex('#c4cfe0'),
    stoneMid: hex('#909cb3'),
    stoneDark: hex('#535b6e'),
    feather: [136, 174, 209, 128],
  },
};

function inSettlementPathField(
  conn: { n?: boolean; e?: boolean; s?: boolean; w?: boolean },
  x: number,
  y: number
): boolean {
  if (x < 0 || x > 15 || y < 0 || y > 15) return false;

  // Cardinal arm extensions (12px wide: 2..13)
  if (conn.n && x >= 2 && x <= 13 && y <= 2) return true;
  if (conn.s && x >= 2 && x <= 13 && y >= 13) return true;
  if (conn.w && y >= 2 && y <= 13 && x <= 2) return true;
  if (conn.e && y >= 2 && y <= 13 && x >= 13) return true;

  // 1px inner bevel fillets where perpendicular path arms meet cleanly
  if (conn.n && conn.w && x === 1 && y === 1) return true;
  if (conn.n && conn.e && x === 14 && y === 1) return true;
  if (conn.s && conn.w && x === 1 && y === 14) return true;
  if (conn.s && conn.e && x === 14 && y === 14) return true;

  // Center path hub (2..13) with 4-2-1-1 rounded outer corners when unconnected
  if (x < 2 || x > 13 || y < 2 || y > 13) return false;
  if (!conn.n && !conn.w && x < 6 && y < 6 && (6 - x) ** 2 + (6 - y) ** 2 >= 17) return false;
  if (!conn.n && !conn.e && x > 9 && y < 6 && (x - 9) ** 2 + (6 - y) ** 2 >= 17) return false;
  if (!conn.s && !conn.w && x < 6 && y > 9 && (6 - x) ** 2 + (y - 9) ** 2 >= 17) return false;
  if (!conn.s && !conn.e && x > 9 && y > 9 && (x - 9) ** 2 + (y - 9) ** 2 >= 17) return false;
  return true;
}

export function drawSettlementPathTile(
  biome: PathBiomeId,
  idx: number
): HTMLCanvasElement {
  const g = new PixelGrid(16, 16);
  const p = PATH_BIOME_PALS[biome];
  const conn = ROUNDED_EDGE_CONNECTIONS[idx] ?? {};
  const biomeSalt =
    biome === 'plains' ? 17 : biome === 'birch' ? 29 : biome === 'savanna' ? 43 : 71;
  const rng = mulberry32(6200 + idx * 131 + biomeSalt * 29);

  // 1. Base path silhouette, directional cross-section wear, and grass/snow contact feather
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      if (!inSettlementPathField(conn, x, y)) {
        const adj4 =
          inSettlementPathField(conn, x, y - 1) ||
          inSettlementPathField(conn, x, y + 1) ||
          inSettlementPathField(conn, x - 1, y) ||
          inSettlementPathField(conn, x + 1, y);
        if (adj4) {
          g.set(x, y, p.feather);
        }
        continue;
      }

      const hasN = y === 0 ? Boolean(conn.n) : inSettlementPathField(conn, x, y - 1);
      const hasS = y === 15 ? Boolean(conn.s) : inSettlementPathField(conn, x, y + 1);
      const hasW = x === 0 ? Boolean(conn.w) : inSettlementPathField(conn, x - 1, y);
      const hasE = x === 15 ? Boolean(conn.e) : inSettlementPathField(conn, x + 1, y);

      if (!hasN || !hasW) {
        // Recessed north/west edge rim
        g.set(x, y, p.borderDark);
      } else if (!hasS || !hasE) {
        // Tundra uses darker crisp border against snow; Plains/Savanna use shaded tread lip
        g.set(x, y, biome === 'tundra' ? p.borderDark : p.treadSub);
      } else {
        // Seamless longitudinal worn crown along center lanes (x=5..10 or y=5..10)
        const inVertLane = (conn.n || conn.s) && x >= 5 && x <= 10;
        const inHorizLane = (conn.w || conn.e) && y >= 5 && y <= 10;
        const inCenterHub = x >= 5 && x <= 10 && y >= 5 && y <= 10;
        if (inVertLane || inHorizLane || inCenterHub) {
          // Periodic 4x4 micro-grain that wraps seamlessly across 16x16 tile borders
          const xm = x % 4;
          const ym = y % 4;
          const grain = (xm === 1 && ym === 1) || (xm === 3 && ym === 2);
          g.set(x, y, grain ? p.treadMid : p.treadLit);
        } else {
          const xm = x % 4;
          const ym = y % 4;
          const shoulderGrain = (xm === 0 && ym === 2) || (xm === 2 && ym === 0);
          g.set(x, y, shoulderGrain ? p.treadSub : p.treadMid);
        }
      }
    }
  }

  // 2. Interior-safe pebbles, cobbles, and flagstones (kept strictly inside x=3..12, y=3..12)
  const canPlaceStoneAt = (
    sx: number,
    sy: number,
    sw: number,
    sh: number,
    margin2 = false
  ) => {
    for (let dy = 0; dy < sh; dy++) {
      for (let dx = 0; dx < sw; dx++) {
        const px = sx + dx;
        const py = sy + dy;
        const minC = margin2 ? 4 : 3;
        const maxC = margin2 ? 11 : 12;
        if (px < minC || px > maxC || py < minC || py > maxC) return false;
        if (!inSettlementPathField(conn, px, py)) return false;
        // Keep away from immediate outer 1px rim
        if (
          !inSettlementPathField(conn, px, py - 1) ||
          !inSettlementPathField(conn, px, py + 1) ||
          !inSettlementPathField(conn, px - 1, py) ||
          !inSettlementPathField(conn, px + 1, py)
        ) {
          return false;
        }
        if (
          margin2 &&
          (!inSettlementPathField(conn, px, py - 2) ||
            !inSettlementPathField(conn, px, py + 2) ||
            !inSettlementPathField(conn, px - 2, py) ||
            !inSettlementPathField(conn, px + 2, py))
        ) {
          return false;
        }
      }
    }
    return true;
  };

  if (biome === 'tundra') {
    // Packed gravel + flat frost-dusted flagstone pavers
    const stoneCandidates: Array<[number, number, number, number]> = [
      [4, 4, 3, 2],
      [9, 4, 3, 2],
      [6, 7, 4, 2],
      [4, 10, 3, 2],
      [9, 10, 3, 2],
    ];
    for (const [bx, by, bw, bh] of stoneCandidates) {
      const ox = bx + (rng() > 0.65 ? 1 : 0);
      const oy = by + (rng() > 0.7 ? -1 : 0);
      if (!canPlaceStoneAt(ox, oy, bw, bh, false)) continue;
      for (let dy = 0; dy < bh; dy++) {
        for (let dx = 0; dx < bw; dx++) {
          let col = p.stoneMid;
          if (dy === 0 && dx < bw - 1) col = p.stoneLit;
          else if (dy === bh - 1 && dx === bw - 1) col = p.stoneDark;
          g.set(ox + dx, oy + dy, col);
        }
      }
      // Subtle mortar shadow below flagstone
      if (canPlaceStoneAt(ox, oy + bh, bw - 1, 1, false)) {
        g.line(ox, oy + bh, ox + bw - 2, oy + bh, p.stoneDark);
      }
    }
  } else {
    // Plains river pebbles / Savanna sandstone stepping cobbles
    const cobbleCount = biome === 'savanna' ? 4 : 3;
    for (let i = 0; i < cobbleCount; i++) {
      const cw = i === 0 && rng() > 0.35 ? 3 : 2;
      const ch = 2;
      const cx = 4 + Math.floor(rng() * (8 - cw));
      const cy = 4 + Math.floor(rng() * (8 - ch));
      if (!canPlaceStoneAt(cx, cy, cw, ch, true)) continue;
      for (let dy = 0; dy < ch; dy++) {
        for (let dx = 0; dx < cw; dx++) {
          let col = p.stoneMid;
          if (dy === 0 && dx === 0) col = p.stoneLit;
          else if (dy === ch - 1 && dx === cw - 1) col = p.stoneDark;
          g.set(cx + dx, cy + dy, col);
        }
      }
    }
    // Subtle packed-earth rut flecks inside interior
    for (let i = 0; i < 6; i++) {
      const fx = 4 + Math.floor(rng() * 8);
      const fy = 4 + Math.floor(rng() * 8);
      if (canPlaceStoneAt(fx, fy, 1, 1, true)) {
        g.set(fx, fy, i % 2 === 0 ? p.treadSub : p.treadLit);
      }
    }
    // Sparse fallen golden/amber birch leaf specks along woodland path shoulders
    if (biome === 'birch') {
      for (let i = 0; i < 2; i++) {
        const lx = 3 + Math.floor(rng() * 10);
        const ly = 3 + Math.floor(rng() * 10);
        if (canPlaceStoneAt(lx, ly, 1, 1, false)) {
          g.set(lx, ly, (idx + i) % 2 === 0 ? BIRCH_LEAF_GOLD : BIRCH_LEAF_AMBER);
        }
      }
    }
  }

  return g.toCanvas();
}

export function drawShallowWaterTile(_idx: number): HTMLCanvasElement {
  return drawStaticWaterTile('shallow');
}

function drawOakTree(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const swayTop = Math.round(Math.sin(t) * 1.15);
  const swayMid = Math.round(Math.sin(t - 0.5) * 0.8);
  const swayBob = Math.round(Math.cos(t * 2) * 0.4);

  // Broad 60° top-down cast shadow anchored beneath trunk base (12, 20)
  out.ellipse(12, 19.3, 7.2, 3.0, [12, 20, 12, 92], true);

  paintOakReferenceBase(fg, 0, 0, swayMid, swayBob, Math.round(swayMid * 0.4), swayTop);

  fg.outline(PAL.oak.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function paintOakReferenceBase(
  fg: PixelGrid,
  ox: number,
  oy: number,
  canopyDx = 0,
  canopyDy = 0,
  trunkUpperDx = 0,
  crownTopDx = canopyDx
): void {
  const rng = mulberry32(2025);

  // Short foreshortened 60° trunk emerging from under canopy overhang (y = 15..19 + oy, bottom outline at y = 20 + oy)
  for (let y = 15; y <= 19; y++) {
    const lean = y < 17 ? trunkUpperDx : 0;
    fg.set(11 + ox + lean, y + oy, PAL.oak.barkHi);
    fg.set(12 + ox + lean, y + oy, PAL.oak.bark);
    fg.set(13 + ox + lean, y + oy, PAL.oak.barkDark);
  }
  // Flared 60° buttress roots seated on ground plane
  fg.set(10 + ox, 19 + oy, PAL.oak.bark);
  fg.set(14 + ox, 19 + oy, PAL.oak.barkDark);

  // Deep ~60° top-down multi-lobed overhead crown overhanging the trunk waist
  fg.blob(12 + ox + canopyDx, 11.8 + oy + canopyDy, 7.2, 4.3, PAL.oak, rng);
  fg.blob(8.3 + ox + canopyDx, 10.2 + oy + canopyDy, 4.4, 3.7, PAL.oak, rng);
  fg.blob(15.7 + ox + canopyDx, 10.4 + oy + canopyDy, 4.4, 3.5, PAL.oak, rng);
  fg.blob(11.8 + ox + crownTopDx, 7.5 + oy + canopyDy, 5.4, 4.1, PAL.oak, rng);

  // Subtle shadowed under-rim cast across the upper trunk collar from 60° above
  for (let dx = -2; dx <= 2; dx++) {
    const x = 12 + ox + canopyDx + dx;
    const y = 15 + oy + canopyDy;
    if (Math.abs(dx) <= 1) {
      fg.set(x, y, PAL.oak.dark);
    }
  }
}

function drawOakChopHit(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const fx = new PixelGrid(24, 24);
  const heartLit = hex('#edd09d');
  const heartMid = hex('#b8834b');

  // Broad 60° ground shadow remains anchored at (12, 19.3)
  out.ellipse(12, 19.3, 7.2, 3.0, [12, 20, 12, 92], true);

  // Frames 1–8 (idx 0..7) & Frames 14–16 (idx 13..15): exact unchanged 60° oak
  // Frames 9–12 (idx 8..11): impact at frame 9 (idx 8) + wood chips + damped canopy shake
  let canopyDx = 0;
  const canopyDy = 0;
  let trunkUpperDx = 0;

  if (frame === 8) {
    canopyDx = 1;
    trunkUpperDx = 1;
  } else if (frame === 9) {
    canopyDx = -1;
  } else if (frame === 10) {
    canopyDx = 1;
  }

  paintOakReferenceBase(fg, 0, 0, canopyDx, canopyDy, trunkUpperDx, canopyDx);

  // Crisp axe bite notch at lower exposed trunk waist (y = 18) on frames 9..12
  if (frame === 8 || frame === 9) {
    fg.set(11, 18, heartLit);
    fg.set(12, 18, heartMid);
  } else if (frame === 10 || frame === 11) {
    fg.set(11, 18, heartMid);
  }

  fg.outline(PAL.oak.outline);

  // Un-outlined wood chips & shaken leaves at impact (Frames 9–13 / idx 8..12)
  if (frame === 8) {
    fx.set(9, 17, heartLit);
    fx.set(8, 18, heartMid);
    fx.set(10, 19, heartLit);
    fx.set(15, 17, heartLit);
  } else if (frame === 9) {
    fx.set(8, 16, heartLit);
    fx.set(7, 18, heartMid);
    fx.set(9, 20, heartMid);
    fx.set(16, 16, PAL.oak.hi);
    fx.set(6, 15, PAL.oak.hi);
  } else if (frame === 10) {
    fx.set(7, 18, heartLit);
    fx.set(8, 20, heartMid);
    fx.set(17, 18, PAL.oak.hi);
    fx.set(6, 17, PAL.oak.hi);
  } else if (frame === 11) {
    fx.set(7, 20, heartMid);
    fx.set(17, 20, PAL.oak.lit);
  } else if (frame === 12) {
    fx.set(16, 20, PAL.oak.lit);
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawOakFall(frame: number): HTMLCanvasElement {
  // Equal 32×32 cell (128×128 sheet) keeping 1:1 oak pixel scale.
  // Trunk-base anchor sits at (10, 24) (offset ox = -2, oy = +4 from 24×24's (12, 20)).
  const W = 32;
  const H = 32;
  const ox = -2;
  const oy = 4;
  const out = new PixelGrid(W, H);
  const fg = new PixelGrid(W, H);
  const fx = new PixelGrid(W, H);
  const heartLit = hex('#edd09d');
  const heartMid = hex('#b8834b');

  const drawCleanStump = (withHeartwoodTop = true) => {
    // Foreshortened 60° circular-top stump anchored at (10, 24)
    for (let y = 22; y <= 23; y++) {
      fg.set(9, y, PAL.oak.barkHi);
      fg.set(10, y, PAL.oak.bark);
      fg.set(11, y, PAL.oak.barkDark);
    }
    fg.set(8, 23, PAL.oak.bark);
    fg.set(12, 23, PAL.oak.barkDark);
    if (withHeartwoodTop) {
      fg.set(9, 21, heartLit);
      fg.set(10, 21, heartLit);
      fg.set(11, 21, heartMid);
      fg.set(9, 22, heartLit);
      fg.set(10, 22, heartMid);
    }
  };

  if (frame <= 7) {
    // Frames 1–8 (idx 0..7): 60° oak stands unchanged at exact scale & anchor (10, 24)
    out.ellipse(10, 23.3, 7.2, 3.0, [12, 20, 12, 92], true);
    paintOakReferenceBase(fg, ox, oy, 0, 0, 0, 0);
  } else if (frame === 8) {
    // Frame 9 (idx 8): Final impact & visible split wedge at exposed lower waist (y = 22)
    out.ellipse(10, 23.3, 7.2, 3.0, [12, 20, 12, 92], true);
    paintOakReferenceBase(fg, ox, oy, 1, 0, 1, 1);
    fg.set(9, 22, [0, 0, 0, 0]);
    fg.set(10, 22, heartLit);
    fg.set(11, 22, heartMid);
    fg.set(10, 21, heartLit);
    fx.set(7, 21, heartLit);
    fx.set(6, 22, heartMid);
    fx.set(8, 20, heartLit);
    fx.set(14, 21, heartLit);
  } else if (frame === 9) {
    // Frame 10 (idx 9): Trunk separates; ~18° tip right in 60° overhead proportion
    out.ellipse(11.5, 23.5, 7.4, 2.9, [12, 20, 12, 92], true);
    drawCleanStump(true);

    fg.line(12, 19, 14, 15, PAL.oak.barkHi);
    fg.line(13, 19, 15, 15, PAL.oak.bark);
    fg.line(14, 19, 16, 15, PAL.oak.barkDark);
    fg.set(12, 19, heartLit);
    fg.set(13, 19, heartMid);

    const rng = mulberry32(2025);
    fg.blob(15.5, 14, 6.7, 4.1, PAL.oak, rng);
    fg.blob(12.2, 11.5, 4.1, 3.3, PAL.oak, rng);
    fg.blob(19.0, 13.5, 4.2, 3.3, PAL.oak, rng);
    fg.blob(16.5, 9.6, 5.0, 3.8, PAL.oak, rng);

    fx.set(8, 20, heartLit);
    fx.set(20, 16, PAL.oak.hi);
    fx.set(10, 15, PAL.oak.hi);
  } else if (frame === 10) {
    // Frame 11 (idx 10): ~38° tip right
    out.ellipse(13.5, 23.8, 7.8, 2.9, [12, 20, 12, 92], true);
    drawCleanStump(true);

    fg.line(13, 20, 17, 16, PAL.oak.barkHi);
    fg.line(13, 21, 18, 17, PAL.oak.bark);
    fg.line(14, 21, 18, 18, PAL.oak.barkDark);
    fg.set(13, 20, heartLit);
    fg.set(13, 21, heartMid);

    const rng = mulberry32(2025);
    fg.blob(18.5, 15.5, 6.2, 4.2, PAL.oak, rng);
    fg.blob(15.5, 12.5, 4.0, 3.2, PAL.oak, rng);
    fg.blob(22.0, 15.5, 4.1, 3.4, PAL.oak, rng);
    fg.blob(20.5, 11.8, 4.6, 3.6, PAL.oak, rng);

    fx.set(23, 18, PAL.oak.hi);
    fx.set(15, 18, PAL.oak.lit);
  } else if (frame === 11) {
    // Frame 12 (idx 11): ~58° tip right
    out.ellipse(15.5, 24.0, 8.6, 2.9, [12, 20, 12, 92], true);
    drawCleanStump(true);

    fg.line(14, 21, 19, 18, PAL.oak.barkHi);
    fg.line(14, 22, 20, 19, PAL.oak.bark);
    fg.line(15, 22, 20, 20, PAL.oak.barkDark);
    fg.set(14, 21, heartLit);
    fg.set(14, 22, heartMid);

    const rng = mulberry32(2025);
    fg.blob(21.0, 17.5, 5.6, 4.4, PAL.oak, rng);
    fg.blob(19.0, 14.5, 3.9, 3.4, PAL.oak, rng);
    fg.blob(24.5, 18.5, 4.0, 3.5, PAL.oak, rng);
    fg.blob(24.0, 15.2, 4.0, 3.2, PAL.oak, rng);

    fx.set(25, 21, PAL.oak.hi);
  } else if (frame === 12) {
    // Frame 13 (idx 12): ~78° canopy descending onto ground plane
    out.ellipse(17.5, 24.5, 9.2, 2.9, [12, 20, 12, 92], true);
    drawCleanStump(true);

    fg.line(14, 21, 19, 20, PAL.oak.barkHi);
    fg.line(14, 22, 19, 21, PAL.oak.bark);
    fg.line(14, 23, 19, 22, PAL.oak.barkDark);
    fg.set(14, 21, heartLit);
    fg.set(14, 22, heartMid);

    const rng = mulberry32(2025);
    fg.blob(22.5, 20.8, 5.2, 4.6, PAL.oak, rng);
    fg.blob(20.5, 17.8, 3.6, 3.2, PAL.oak, rng);
    fg.blob(25.5, 21.8, 3.7, 3.3, PAL.oak, rng);
    fg.blob(25.2, 18.8, 3.6, 3.1, PAL.oak, rng);

    fx.set(23, 15, PAL.oak.hi);
    fx.set(27, 23, PAL.oak.lit);
  } else if (frame === 13) {
    // Frame 14 (idx 13): Touchdown horizontal pose (~90°) hitting ground right of stump
    out.ellipse(17.5, 24.5, 9.6, 3.0, [12, 20, 12, 92], true);
    drawCleanStump(true);

    fg.line(14, 22, 19, 22, PAL.oak.barkHi);
    fg.line(14, 23, 19, 23, PAL.oak.bark);
    fg.line(14, 24, 19, 24, PAL.oak.barkDark);
    fg.set(14, 22, heartLit);
    fg.set(14, 23, heartMid);

    const rng = mulberry32(2025);
    fg.blob(23.0, 21.8, 5.2, 4.3, PAL.oak, rng);
    fg.blob(21.0, 18.8, 3.5, 3.0, PAL.oak, rng);
    fg.blob(25.5, 22.8, 3.5, 3.0, PAL.oak, rng);
    fg.blob(25.2, 19.8, 3.4, 2.8, PAL.oak, rng);

    fx.set(19, 26, heartLit);
    fx.set(26, 26, heartLit);
    fx.set(28, 24, PAL.oak.hi);
    fx.set(20, 17, PAL.oak.hi);
  } else if (frame === 14) {
    // Frame 15 (idx 14): Settled felled tree on right; clean 60° stump on left
    out.ellipse(17.5, 24.5, 9.6, 3.0, [12, 20, 12, 92], true);
    drawCleanStump(true);

    fg.line(14, 22, 19, 22, PAL.oak.barkHi);
    fg.line(14, 23, 19, 23, PAL.oak.bark);
    fg.line(14, 24, 19, 24, PAL.oak.barkDark);
    fg.set(14, 22, heartLit);
    fg.set(14, 23, heartMid);

    const rng = mulberry32(2025);
    fg.blob(23.0, 21.8, 5.0, 4.1, PAL.oak, rng);
    fg.blob(21.0, 18.8, 3.4, 2.9, PAL.oak, rng);
    fg.blob(25.5, 22.8, 3.4, 2.9, PAL.oak, rng);
    fg.blob(25.2, 19.8, 3.3, 2.7, PAL.oak, rng);

    fx.set(28, 25, PAL.oak.lit);
  } else {
    // Frame 16 (idx 15): End on clean 60° circular-top stump at (10, 24)
    out.ellipse(10, 23.6, 5.2, 2.5, [12, 20, 12, 92], true);
    drawCleanStump(true);
  }

  fg.outline(PAL.oak.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

const TREE_HEART_LIT = hex('#edd09d');
const TREE_HEART_MID = hex('#b8834b');
const TREE_FALL_ANGLES = [18, 38, 58, 78, 90, 90] as const;

function getTreeChopRecoil(frame: number): { dx: number; trunkUpperDx: number } {
  if (frame === 8) return { dx: 1, trunkUpperDx: 1 };
  if (frame === 9) return { dx: -1, trunkUpperDx: 0 };
  if (frame === 10) return { dx: 1, trunkUpperDx: 0 };
  return { dx: 0, trunkUpperDx: 0 };
}

function paintTreeChopHitFx(
  fx: PixelGrid,
  frame: number,
  leafHi: RGBA,
  leafLit: RGBA,
  chipLit: RGBA = TREE_HEART_LIT,
  chipMid: RGBA = TREE_HEART_MID,
  waistY = 18
): void {
  const dy = waistY - 18;
  if (frame === 8) {
    fx.set(9, 17 + dy, chipLit);
    fx.set(8, 18 + dy, chipMid);
    fx.set(10, 19 + dy, chipLit);
    fx.set(15, 17 + dy, chipLit);
  } else if (frame === 9) {
    fx.set(8, 16 + dy, chipLit);
    fx.set(7, 18 + dy, chipMid);
    fx.set(9, 20 + dy, chipMid);
    fx.set(16, 16 + dy, leafHi);
    fx.set(6, 15 + dy, leafHi);
  } else if (frame === 10) {
    fx.set(7, 18 + dy, chipLit);
    fx.set(8, 20 + dy, chipMid);
    fx.set(17, 18 + dy, leafHi);
    fx.set(6, 17 + dy, leafHi);
  } else if (frame === 11) {
    fx.set(7, 20 + dy, chipMid);
    fx.set(17, 20 + dy, leafLit);
  } else if (frame === 12) {
    fx.set(16, 20 + dy, leafLit);
  }
}

function paintTreeFallFx(
  fx: PixelGrid,
  frame: number,
  leafHi: RGBA,
  leafLit: RGBA,
  chipLit: RGBA = TREE_HEART_LIT,
  chipMid: RGBA = TREE_HEART_MID
): void {
  if (frame === 8) {
    fx.set(7, 21, chipLit);
    fx.set(6, 22, chipMid);
    fx.set(8, 20, chipLit);
    fx.set(14, 21, chipLit);
  } else if (frame === 9) {
    fx.set(8, 20, chipLit);
    fx.set(20, 16, leafHi);
    fx.set(10, 15, leafHi);
  } else if (frame === 10) {
    fx.set(23, 18, leafHi);
    fx.set(15, 18, leafLit);
  } else if (frame === 11) {
    fx.set(25, 21, leafHi);
  } else if (frame === 12) {
    fx.set(23, 15, leafHi);
    fx.set(27, 23, leafLit);
  } else if (frame === 13) {
    fx.set(19, 26, chipLit);
    fx.set(26, 26, chipLit);
    fx.set(28, 24, leafHi);
    fx.set(20, 17, leafHi);
  } else if (frame === 14) {
    fx.set(28, 25, leafLit);
  }
}

const ANCIENT_OAK_PAL = {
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

function paintOakAncientBase(
  fg: PixelGrid,
  ox: number,
  oy: number,
  canopyDx = 0,
  trunkUpperDx = 0,
  crownTopDx = canopyDx,
  mossSway = 0
): void {
  const rng = mulberry32(4109);
  const ancientPal = ANCIENT_OAK_PAL;

  // Short foreshortened gnarled trunk & spreading surface roots (y = 14..20 + oy)
  for (let y = 14; y <= 19; y++) {
    const lean = y < 16 ? trunkUpperDx : 0;
    fg.set(10 + ox + lean, y + oy, ancientPal.barkHi);
    fg.set(11 + ox + lean, y + oy, ancientPal.barkHi);
    fg.set(12 + ox + lean, y + oy, ancientPal.bark);
    fg.set(13 + ox + lean, y + oy, ancientPal.bark);
    fg.set(14 + ox + lean, y + oy, ancientPal.barkDark);
  }
  // Surface root flare spreading across ground plane
  fg.set(8 + ox, 20 + oy, ancientPal.barkHi);
  fg.set(9 + ox, 19 + oy, ancientPal.barkHi);
  fg.set(9 + ox, 20 + oy, ancientPal.bark);
  fg.set(10 + ox, 20 + oy, ancientPal.bark);
  fg.set(14 + ox, 20 + oy, ancientPal.barkDark);
  fg.set(15 + ox, 19 + oy, ancientPal.barkDark);
  fg.set(16 + ox, 20 + oy, ancientPal.barkDark);
  // Trunk hollow peeking below canopy rim
  fg.set(12 + ox, 17 + oy, ancientPal.hollow);
  fg.set(12 + ox, 18 + oy, ancientPal.hollow);

  // Broad multi-lobed 60° overhead ancient canopy
  fg.blob(12 + ox + canopyDx, 11.4 + oy, 8.3, 4.5, ancientPal, rng);
  fg.blob(7.2 + ox + canopyDx, 10.2 + oy, 4.5, 3.6, ancientPal, rng);
  fg.blob(16.8 + ox + canopyDx, 10.4 + oy, 4.5, 3.5, ancientPal, rng);
  fg.blob(10.0 + ox + crownTopDx, 7.2 + oy, 4.9, 3.8, ancientPal, rng);
  fg.blob(14.6 + ox + crownTopDx, 7.6 + oy, 4.6, 3.5, ancientPal, rng);

  // Under-canopy shadow collar across top of trunk
  fg.set(11 + ox + canopyDx, 15 + oy, ancientPal.dark);
  fg.set(12 + ox + canopyDx, 15 + oy, ancientPal.dark);
  fg.set(13 + ox + canopyDx, 15 + oy, ancientPal.dark);

  // Short moss tufts tucked directly beneath outer canopy skirt
  fg.set(6 + ox + mossSway + canopyDx, 14 + oy, ancientPal.lit);
  fg.set(6 + ox + mossSway + canopyDx, 15 + oy, ancientPal.dark);
  fg.set(17 + ox + mossSway + canopyDx, 14 + oy, ancientPal.mid);
  fg.set(17 + ox + mossSway + canopyDx, 15 + oy, ancientPal.dark);
}

function drawOakAncient(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const swayTop = Math.round(Math.sin(t) * 0.9);
  const swayMid = Math.round(Math.sin(t - 0.6) * 0.7);
  const mossSway = Math.round(Math.sin(t - 1.3) * 0.7);

  out.ellipse(12, 19.5, 8.2, 3.2, [10, 18, 12, 95], true);
  paintOakAncientBase(fg, 0, 0, swayMid, Math.round(swayMid * 0.3), swayTop, mossSway);

  fg.outline(ANCIENT_OAK_PAL.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawOakAncientChopHit(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const fx = new PixelGrid(24, 24);
  const { dx, trunkUpperDx } = getTreeChopRecoil(frame);

  out.ellipse(12, 19.5, 8.2, 3.2, [10, 18, 12, 95], true);
  paintOakAncientBase(fg, 0, 0, dx, trunkUpperDx, dx, 0);

  // Axe bite notch into wide gnarled trunk waist (y = 18)
  if (frame === 8 || frame === 9) {
    fg.set(10, 18, TREE_HEART_LIT);
    fg.set(11, 18, TREE_HEART_MID);
    fg.set(12, 18, TREE_HEART_MID);
  } else if (frame === 10 || frame === 11) {
    fg.set(10, 18, TREE_HEART_MID);
    fg.set(11, 18, TREE_HEART_MID);
  }

  fg.outline(ANCIENT_OAK_PAL.outline);
  paintTreeChopHitFx(fx, frame, ANCIENT_OAK_PAL.hi, ANCIENT_OAK_PAL.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawOakAncientFall(frame: number): HTMLCanvasElement {
  const ox = -2;
  const oy = 4;
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const fx = new PixelGrid(32, 32);
  const p = ANCIENT_OAK_PAL;

  const drawAncientStump = () => {
    for (let y = 22; y <= 23; y++) {
      fg.set(8, y, p.barkHi);
      fg.set(9, y, p.barkHi);
      fg.set(10, y, p.bark);
      fg.set(11, y, p.bark);
      fg.set(12, y, p.barkDark);
    }
    fg.set(6, 24, p.barkHi);
    fg.set(7, 23, p.barkHi);
    fg.set(7, 24, p.bark);
    fg.set(8, 24, p.bark);
    fg.set(12, 24, p.barkDark);
    fg.set(13, 23, p.barkDark);
    fg.set(14, 24, p.barkDark);
    // Broad circular heartwood top
    for (let x = 8; x <= 12; x++) {
      fg.set(x, 21, x <= 10 ? TREE_HEART_LIT : TREE_HEART_MID);
      fg.set(x, 22, x <= 9 ? TREE_HEART_LIT : TREE_HEART_MID);
    }
  };

  if (frame <= 7) {
    out.ellipse(10, 23.5, 8.2, 3.2, [10, 18, 12, 95], true);
    paintOakAncientBase(fg, ox, oy, 0, 0, 0, 0);
  } else if (frame === 8) {
    out.ellipse(10, 23.5, 8.2, 3.2, [10, 18, 12, 95], true);
    paintOakAncientBase(fg, ox, oy, 1, 1, 1, 0);
    fg.set(8, 22, [0, 0, 0, 0]);
    fg.set(9, 22, TREE_HEART_LIT);
    fg.set(10, 22, TREE_HEART_LIT);
    fg.set(11, 22, TREE_HEART_MID);
    fg.set(10, 21, TREE_HEART_LIT);
  } else if (frame <= 14) {
    const idx = frame - 9;
    const rad = (TREE_FALL_ANGLES[idx] * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    out.ellipse(10.5 + s * 7.2, 23.5 + s * 1.1, 8.0 + s * 2.2, 3.0, [10, 18, 12, 92], true);
    drawAncientStump();

    // Thick detached upper trunk rotating right
    const bx = 11.5 + s * 2.5;
    const by = 20 + s * 2.6;
    const tx = bx + s * 5.2;
    const ty = by - c * 4.5;
    for (let off = -1; off <= 1; off++) {
      const col = off === -1 ? p.barkHi : off === 0 ? p.bark : p.barkDark;
      fg.line(Math.round(bx), Math.round(by + off), Math.round(tx), Math.round(ty + off), col);
    }
    fg.set(Math.round(bx), Math.round(by - 1), TREE_HEART_LIT);
    fg.set(Math.round(bx), Math.round(by), TREE_HEART_MID);

    const rng = mulberry32(4109);
    const cx = tx + s * 3.8;
    const cy = ty - c * 3.8 + s * 0.2;
    const squash = 1 - s * 0.34;
    fg.blob(cx, cy, 8.2 * squash, 4.4, p, rng);
    fg.blob(cx - c * 4.2 + s * 1.4, cy - s * 2.2 - c * 0.6, 4.3 * squash, 3.4, p, rng);
    fg.blob(cx + c * 4.2 + s * 2.0, cy + s * 1.5 - c * 0.4, 4.3 * squash, 3.3, p, rng);
    fg.blob(cx + s * 3.4 - c * 1.2, cy - c * 3.2 - s * 1.0, 4.7 * squash, 3.6, p, rng);
  } else {
    out.ellipse(10, 23.8, 6.2, 2.7, [10, 18, 12, 92], true);
    drawAncientStump();
  }

  fg.outline(p.outline);
  paintTreeFallFx(fx, frame, p.hi, p.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

const APPLE_RED = hex('#de3341');
const APPLE_HI = hex('#ff99a1');
const APPLE_DARK = hex('#9e1f2b');

function paintOakAppleBase(
  fg: PixelGrid,
  ox: number,
  oy: number,
  canopyDx = 0,
  canopyDy = 0,
  trunkUpperDx = 0,
  crownTopDx = canopyDx,
  frame = 0,
  dropApples = false
): void {
  const rng = mulberry32(6317);

  for (let y = 15; y <= 19; y++) {
    const lean = y < 17 ? trunkUpperDx : 0;
    fg.set(11 + ox + lean, y + oy, PAL.oak.barkHi);
    fg.set(12 + ox + lean, y + oy, PAL.oak.bark);
    fg.set(13 + ox + lean, y + oy, PAL.oak.barkDark);
  }
  fg.set(10 + ox, 19 + oy, PAL.oak.bark);
  fg.set(14 + ox, 19 + oy, PAL.oak.barkDark);

  fg.blob(12 + ox + canopyDx, 11.8 + oy + canopyDy, 7.1, 4.3, PAL.oak, rng);
  fg.blob(8.3 + ox + canopyDx, 10.2 + oy + canopyDy, 4.3, 3.6, PAL.oak, rng);
  fg.blob(15.7 + ox + canopyDx, 10.4 + oy + canopyDy, 4.3, 3.4, PAL.oak, rng);
  fg.blob(11.8 + ox + crownTopDx, 7.5 + oy + canopyDy, 5.3, 4.0, PAL.oak, rng);

  fg.set(11 + ox + canopyDx, 15 + oy + canopyDy, PAL.oak.dark);
  fg.set(12 + ox + canopyDx, 15 + oy + canopyDy, PAL.oak.dark);
  fg.set(13 + ox + canopyDx, 15 + oy + canopyDy, PAL.oak.dark);

  const apples = [
    { x: 7 + ox + canopyDx, y: 11 + oy + canopyDy },
    { x: 11 + ox + crownTopDx, y: 7 + oy + canopyDy },
    { x: 15 + ox + canopyDx, y: 9 + oy + canopyDy },
    { x: 13 + ox + canopyDx, y: 12 + oy + canopyDy },
    { x: 9 + ox + crownTopDx, y: 8 + oy + canopyDy },
  ];
  apples.forEach((ap, idx) => {
    const glint = frame % 8 === idx % 8;
    const dropShift = dropApples && (idx === 0 || idx === 3) && frame >= 9 && frame <= 13 ? frame - 8 : 0;
    fg.set(ap.x, ap.y + dropShift, glint ? APPLE_HI : APPLE_RED);
    fg.set(ap.x, ap.y + 1 + dropShift, APPLE_DARK);
  });
}

function drawOakApple(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const swayTop = Math.round(Math.sin(t) * 1.1);
  const swayMid = Math.round(Math.sin(t - 0.5) * 0.75);
  const swayBob = Math.round(Math.cos(t * 2) * 0.4);

  out.ellipse(12, 19.3, 7.2, 3.0, [12, 20, 12, 92], true);
  paintOakAppleBase(fg, 0, 0, swayMid, swayBob, Math.round(swayMid * 0.35), swayTop, frame, false);

  fg.outline(PAL.oak.outline);

  // Drifting leaf fluttering gently to the ground
  const leafY = 14 + Math.floor((frame / 16) * 6);
  const leafX = 17 + Math.round(Math.sin(t * 2) * 1.3);
  fg.set(leafX, leafY, frame % 2 === 0 ? PAL.oak.hi : PAL.oak.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawOakAppleChopHit(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const fx = new PixelGrid(24, 24);
  const { dx, trunkUpperDx } = getTreeChopRecoil(frame);

  out.ellipse(12, 19.3, 7.2, 3.0, [12, 20, 12, 92], true);
  paintOakAppleBase(fg, 0, 0, dx, 0, trunkUpperDx, dx, frame, false);

  if (frame === 8 || frame === 9) {
    fg.set(11, 18, TREE_HEART_LIT);
    fg.set(12, 18, TREE_HEART_MID);
  } else if (frame === 10 || frame === 11) {
    fg.set(11, 18, TREE_HEART_MID);
  }

  fg.outline(PAL.oak.outline);
  paintTreeChopHitFx(fx, frame, PAL.oak.hi, PAL.oak.lit);
  // Shaken apples dropping on impact
  if (frame >= 9 && frame <= 13) {
    const dropY = 14 + (frame - 9);
    fx.set(7, dropY, APPLE_RED);
    fx.set(7, dropY + 1, APPLE_DARK);
    if (frame <= 12) {
      fx.set(15, dropY - 1, APPLE_RED);
    }
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawOakAppleFall(frame: number): HTMLCanvasElement {
  const ox = -2;
  const oy = 4;
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const fx = new PixelGrid(32, 32);

  const drawCleanStump = () => {
    for (let y = 22; y <= 23; y++) {
      fg.set(9, y, PAL.oak.barkHi);
      fg.set(10, y, PAL.oak.bark);
      fg.set(11, y, PAL.oak.barkDark);
    }
    fg.set(8, 23, PAL.oak.bark);
    fg.set(12, 23, PAL.oak.barkDark);
    fg.set(9, 21, TREE_HEART_LIT);
    fg.set(10, 21, TREE_HEART_LIT);
    fg.set(11, 21, TREE_HEART_MID);
    fg.set(9, 22, TREE_HEART_LIT);
    fg.set(10, 22, TREE_HEART_MID);
  };

  if (frame <= 7) {
    out.ellipse(10, 23.3, 7.2, 3.0, [12, 20, 12, 92], true);
    paintOakAppleBase(fg, ox, oy, 0, 0, 0, 0, 0, false);
  } else if (frame === 8) {
    out.ellipse(10, 23.3, 7.2, 3.0, [12, 20, 12, 92], true);
    paintOakAppleBase(fg, ox, oy, 1, 0, 1, 1, frame, false);
    fg.set(9, 22, [0, 0, 0, 0]);
    fg.set(10, 22, TREE_HEART_LIT);
    fg.set(11, 22, TREE_HEART_MID);
    fg.set(10, 21, TREE_HEART_LIT);
  } else if (frame <= 14) {
    const idx = frame - 9;
    const rad = (TREE_FALL_ANGLES[idx] * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    out.ellipse(11.5 + s * 6.0, 23.5 + s * 1.0, 7.4 + s * 2.2, 2.9, [12, 20, 12, 92], true);
    drawCleanStump();

    const bx = 12 + s * 2.0;
    const by = 19 + s * 3.0;
    const tx = bx + s * 5.0;
    const ty = by - c * 4.0;
    fg.line(Math.round(bx), Math.round(by), Math.round(tx), Math.round(ty), PAL.oak.barkHi);
    fg.line(Math.round(bx), Math.round(by + 1), Math.round(tx), Math.round(ty + 1), PAL.oak.bark);
    fg.line(Math.round(bx), Math.round(by + 2), Math.round(tx), Math.round(ty + 2), PAL.oak.barkDark);
    fg.set(Math.round(bx), Math.round(by), TREE_HEART_LIT);
    fg.set(Math.round(bx), Math.round(by + 1), TREE_HEART_MID);

    const rng = mulberry32(6317);
    const cx = 15.5 + s * 7.5;
    const cy = 14.0 + s * 7.8;
    const squash = 1 - s * 0.25;
    fg.blob(cx, cy, 6.7 * squash, 4.1, PAL.oak, rng);
    fg.blob(cx - 3.3 + s * 1.3, cy - 2.5 - s * 0.5, 4.1 * squash, 3.1, PAL.oak, rng);
    fg.blob(cx + 3.5 - s * 1.0, cy - 0.5 + s * 1.5, 4.1 * squash, 3.1, PAL.oak, rng);
    fg.blob(cx + 1.0 + s * 1.2, cy - 4.4 + s * 2.4, 4.9 * squash, 3.1, PAL.oak, rng);

    // Apples rotating along with the felled canopy
    const appleOffsets = [
      { dx: -3.5, dy: -1.0 },
      { dx: 0.0, dy: -4.0 },
      { dx: 3.0, dy: -2.0 },
      { dx: 1.5, dy: 0.5 },
      { dx: -1.5, dy: -3.0 },
    ];
    appleOffsets.forEach((ap, aIdx) => {
      const rx = cx + ap.dx * c - ap.dy * s;
      const ry = cy + ap.dx * s * 0.5 + ap.dy * c * 0.85;
      fg.set(Math.round(rx), Math.round(ry), aIdx === 1 ? APPLE_HI : APPLE_RED);
    });
  } else {
    out.ellipse(10, 23.6, 5.2, 2.5, [12, 20, 12, 92], true);
    drawCleanStump();
  }

  fg.outline(PAL.oak.outline);
  paintTreeFallFx(fx, frame, PAL.oak.hi, PAL.oak.lit);
  if (frame === 13 || frame === 14) {
    fx.set(22, 26, APPLE_RED);
    fx.set(26, 25, APPLE_RED);
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function paintConiferTier60(
  fg: PixelGrid,
  cx: number,
  topY: number,
  baseY: number,
  rx: number,
  ry: number,
  pal: { dark: RGBA; mid: RGBA; lit: RGBA; hi: RGBA },
  snow?: { snowLit: RGBA; snowMid: RGBA; snowDark: RGBA }
): void {
  const x0 = Math.floor(cx - rx - 1);
  const x1 = Math.ceil(cx + rx + 1);
  const y0 = Math.floor(topY);
  const y1 = Math.ceil(baseY + ry + 1);
  const coneH = Math.max(1, baseY - topY);

  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const dx = x - cx;
      const dxNorm = dx / rx;
      if (Math.abs(dxNorm) > 1.0) continue;

      // Upper cone triangle connects apex to widest base endpoints; lower bowl forms 60° curved circular skirt
      const inUpperSlope = y >= topY && y <= baseY && Math.abs(dx) <= ((y - topY) / coneH) * rx + 0.35;
      const dyNorm = (y - baseY) / ry;
      const inLowerSkirt = y >= baseY && dxNorm * dxNorm + dyNorm * dyNorm <= 1.0;

      if (!inUpperSlope && !inLowerSkirt) continue;

      const yFront = baseY + ry * Math.sqrt(Math.max(0, 1 - dxNorm * dxNorm));
      const depth = (y - topY) / Math.max(1, yFront - topY);

      let col = pal.mid;
      if (snow) {
        const isSnow = depth <= 0.48 && dxNorm <= 0.55;
        if (isSnow) {
          col =
            dxNorm < -0.1
              ? snow.snowLit
              : depth > 0.36 || dxNorm > 0.3
              ? snow.snowDark
              : snow.snowMid;
        } else if (depth > 0.87 || dxNorm > 0.42) {
          col = pal.dark;
        } else if (dxNorm < -0.22 && depth < 0.82) {
          col = pal.lit;
        }
      } else {
        if (depth > 0.87 || dxNorm > 0.42) {
          col = pal.dark;
        } else if (dxNorm < -0.25 && depth < 0.78) {
          col = pal.hi;
        } else if (dxNorm < 0.12 && depth < 0.86) {
          col = pal.lit;
        }
      }
      fg.set(x, y, col);
    }
  }
}

const PINE_SNOW_PAL = {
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

const SPRUCE_TALL_PAL = {
  outline: hex('#111f1a'),
  dark: hex('#16382b'),
  mid: hex('#204f3b'),
  lit: hex('#2e6e4f'),
  hi: hex('#439165'),
  bark: hex('#593b2c'),
  barkDark: hex('#3b251b'),
};

function paintConiferTier60Rotated(
  fg: PixelGrid,
  pivotX: number,
  pivotY: number,
  angleRad: number,
  topOff: number,
  baseOff: number,
  rx: number,
  ry: number,
  pal: { dark: RGBA; mid: RGBA; lit: RGBA; hi: RGBA },
  snow?: { snowLit: RGBA; snowMid: RGBA; snowDark: RGBA },
  alongScale = 1.0
): void {
  const c = Math.cos(angleRad);
  const s = Math.sin(angleRad);
  const coneH = Math.max(1, baseOff - topOff);

  const corners = [
    [-rx - 1, topOff - 1],
    [rx + 1, topOff - 1],
    [-rx - 1, baseOff + ry + 1],
    [rx + 1, baseOff + ry + 1],
  ];
  let minX = fg.w;
  let maxX = -1;
  let minY = fg.h;
  let maxY = -1;
  for (const [lx, ly] of corners) {
    const wx = pivotX + lx * c - ly * alongScale * s;
    const wy = pivotY + lx * s + ly * alongScale * c;
    if (wx < minX) minX = wx;
    if (wx > maxX) maxX = wx;
    if (wy < minY) minY = wy;
    if (wy > maxY) maxY = wy;
  }

  const x0 = Math.max(1, Math.floor(minX));
  const x1 = Math.min(fg.w - 2, Math.ceil(maxX));
  const y0 = Math.max(1, Math.floor(minY));
  const y1 = Math.min(fg.h - 2, Math.ceil(maxY));

  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const dxW = x - pivotX;
      const dyW = y - pivotY;
      const lx = dxW * c + dyW * s;
      const ly = (-dxW * s + dyW * c) / alongScale;

      const dxNorm = lx / rx;
      if (Math.abs(dxNorm) > 1.0) continue;

      const inUpperSlope =
        ly >= topOff && ly <= baseOff && Math.abs(lx) <= ((ly - topOff) / coneH) * rx + 0.35;
      const dyNorm = (ly - baseOff) / ry;
      const inLowerSkirt = ly >= baseOff && dxNorm * dxNorm + dyNorm * dyNorm <= 1.0;

      if (!inUpperSlope && !inLowerSkirt) continue;

      const yFront = baseOff + ry * Math.sqrt(Math.max(0, 1 - dxNorm * dxNorm));
      const depth = (ly - topOff) / Math.max(1, yFront - topOff);

      let col = pal.mid;
      if (snow) {
        const isSnow = depth <= 0.48 && dxNorm <= 0.55;
        if (isSnow) {
          col =
            dxNorm < -0.1
              ? snow.snowLit
              : depth > 0.36 || dxNorm > 0.3
              ? snow.snowDark
              : snow.snowMid;
        } else if (depth > 0.87 || dxNorm > 0.42) {
          col = pal.dark;
        } else if (dxNorm < -0.22 && depth < 0.82) {
          col = pal.lit;
        }
      } else {
        if (depth > 0.87 || dxNorm > 0.42) {
          col = pal.dark;
        } else if (dxNorm < -0.25 && depth < 0.78) {
          col = pal.hi;
        } else if (dxNorm < 0.12 && depth < 0.86) {
          col = pal.lit;
        }
      }
      fg.set(x, y, col);
    }
  }
}

function drawPineTree(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const s1 = Math.round(Math.sin(t) * 0.55);
  const s2 = Math.round(Math.sin(t - 0.5) * 0.95);
  const s3 = Math.round(Math.sin(t - 1.0) * 1.35);

  out.ellipse(12, 19.3, 6.8, 3.1, [10, 18, 14, 92], true);

  for (let y = 17; y <= 19; y++) {
    fg.set(11, y, PAL.pine.bark);
    fg.set(12, y, PAL.pine.barkDark);
  }

  paintConiferTier60(fg, 12 + s1, 10, 14.2, 6.8, 3.1, PAL.pine);
  paintConiferTier60(fg, 12 + s2, 6, 10.4, 5.4, 2.5, PAL.pine);
  paintConiferTier60(fg, 12 + s3, 2, 6.5, 3.6, 1.7, PAL.pine);

  fg.outline(PAL.pine.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawPineChopHit(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const fx = new PixelGrid(24, 24);
  const { dx } = getTreeChopRecoil(frame);

  out.ellipse(12, 19.3, 6.8, 3.1, [10, 18, 14, 92], true);

  for (let y = 17; y <= 19; y++) {
    fg.set(11, y, PAL.pine.bark);
    fg.set(12, y, PAL.pine.barkDark);
  }
  if (frame === 8 || frame === 9) {
    fg.set(11, 18, TREE_HEART_LIT);
    fg.set(12, 18, TREE_HEART_MID);
  } else if (frame === 10 || frame === 11) {
    fg.set(11, 18, TREE_HEART_MID);
  }

  paintConiferTier60(fg, 12 + dx, 10, 14.2, 6.8, 3.1, PAL.pine);
  paintConiferTier60(fg, 12 + dx, 6, 10.4, 5.4, 2.5, PAL.pine);
  paintConiferTier60(fg, 12 + dx, 2, 6.5, 3.6, 1.7, PAL.pine);

  fg.outline(PAL.pine.outline);
  paintTreeChopHitFx(fx, frame, PAL.pine.hi, PAL.pine.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawPineFall(frame: number): HTMLCanvasElement {
  const ox = -2;
  const oy = 4;
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const fx = new PixelGrid(32, 32);

  const drawPineStump = () => {
    for (let y = 22; y <= 23; y++) {
      fg.set(9, y, PAL.pine.bark);
      fg.set(10, y, PAL.pine.barkDark);
    }
    fg.set(9, 21, TREE_HEART_LIT);
    fg.set(10, 21, TREE_HEART_MID);
  };

  if (frame <= 7) {
    out.ellipse(10, 23.3, 6.8, 3.1, [10, 18, 14, 92], true);
    for (let y = 17; y <= 19; y++) {
      fg.set(11 + ox, y + oy, PAL.pine.bark);
      fg.set(12 + ox, y + oy, PAL.pine.barkDark);
    }
    paintConiferTier60(fg, 12 + ox, 10 + oy, 14.2 + oy, 6.8, 3.1, PAL.pine);
    paintConiferTier60(fg, 12 + ox, 6 + oy, 10.4 + oy, 5.4, 2.5, PAL.pine);
    paintConiferTier60(fg, 12 + ox, 2 + oy, 6.5 + oy, 3.6, 1.7, PAL.pine);
  } else if (frame === 8) {
    out.ellipse(10, 23.3, 6.8, 3.1, [10, 18, 14, 92], true);
    for (let y = 17; y <= 19; y++) {
      fg.set(11 + ox, y + oy, PAL.pine.bark);
      fg.set(12 + ox, y + oy, PAL.pine.barkDark);
    }
    fg.set(9, 22, TREE_HEART_LIT);
    fg.set(10, 22, TREE_HEART_MID);
    paintConiferTier60(fg, 13 + ox, 10 + oy, 14.2 + oy, 6.8, 3.1, PAL.pine);
    paintConiferTier60(fg, 13 + ox, 6 + oy, 10.4 + oy, 5.4, 2.5, PAL.pine);
    paintConiferTier60(fg, 13 + ox, 2 + oy, 6.5 + oy, 3.6, 1.7, PAL.pine);
  } else if (frame <= 14) {
    const idx = frame - 9;
    const rad = (TREE_FALL_ANGLES[idx] * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    out.ellipse(11.5 + s * 6.5, 23.5 + s * 1.0, 6.8 + s * 2.5, 2.9, [10, 18, 14, 92], true);
    drawPineStump();

    const px = 10 + s * 3.8;
    const py = 22.8;
    // Detached cut trunk butt separating right of stump
    fg.line(Math.round(px), Math.round(py - 1), Math.round(px + s * 3.5), Math.round(py - c * 2.5 - 1), PAL.pine.bark);
    fg.line(Math.round(px), Math.round(py), Math.round(px + s * 3.5), Math.round(py - c * 2.5), PAL.pine.barkDark);
    fg.set(Math.round(px), Math.round(py - 1), TREE_HEART_LIT);
    fg.set(Math.round(px), Math.round(py), TREE_HEART_MID);

    const scale = 1 - s * 0.14;
    paintConiferTier60Rotated(fg, px, py, rad, -9, -4.8, 6.6, 3.0, PAL.pine, undefined, scale);
    paintConiferTier60Rotated(fg, px, py, rad, -13, -8.6, 5.2, 2.4, PAL.pine, undefined, scale);
    paintConiferTier60Rotated(fg, px, py, rad, -17, -12.5, 3.5, 1.7, PAL.pine, undefined, scale);
  } else {
    out.ellipse(9.5, 23.6, 4.6, 2.3, [10, 18, 14, 92], true);
    drawPineStump();
  }

  fg.outline(PAL.pine.outline);
  paintTreeFallFx(fx, frame, PAL.pine.hi, PAL.pine.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawPineSnow(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const s1 = Math.round(Math.sin(t) * 0.5);
  const s2 = Math.round(Math.sin(t - 0.5) * 0.85);
  const s3 = Math.round(Math.sin(t - 1.0) * 1.2);

  out.ellipse(12, 19.3, 6.8, 3.1, [14, 22, 30, 90], true);

  for (let y = 17; y <= 19; y++) {
    fg.set(11, y, PINE_SNOW_PAL.bark);
    fg.set(12, y, PINE_SNOW_PAL.barkDark);
  }

  paintConiferTier60(fg, 12 + s1, 10, 14.2, 6.8, 3.1, PINE_SNOW_PAL, PINE_SNOW_PAL);
  paintConiferTier60(fg, 12 + s2, 6, 10.4, 5.4, 2.5, PINE_SNOW_PAL, PINE_SNOW_PAL);
  paintConiferTier60(fg, 12 + s3, 2, 6.5, 3.6, 1.7, PINE_SNOW_PAL, PINE_SNOW_PAL);

  fg.outline(PINE_SNOW_PAL.outline);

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

function drawPineSnowChopHit(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const fx = new PixelGrid(24, 24);
  const { dx } = getTreeChopRecoil(frame);

  out.ellipse(12, 19.3, 6.8, 3.1, [14, 22, 30, 90], true);

  for (let y = 17; y <= 19; y++) {
    fg.set(11, y, PINE_SNOW_PAL.bark);
    fg.set(12, y, PINE_SNOW_PAL.barkDark);
  }
  if (frame === 8 || frame === 9) {
    fg.set(11, 18, TREE_HEART_LIT);
    fg.set(12, 18, TREE_HEART_MID);
  } else if (frame === 10 || frame === 11) {
    fg.set(11, 18, TREE_HEART_MID);
  }

  paintConiferTier60(fg, 12 + dx, 10, 14.2, 6.8, 3.1, PINE_SNOW_PAL, PINE_SNOW_PAL);
  paintConiferTier60(fg, 12 + dx, 6, 10.4, 5.4, 2.5, PINE_SNOW_PAL, PINE_SNOW_PAL);
  paintConiferTier60(fg, 12 + dx, 2, 6.5, 3.6, 1.7, PINE_SNOW_PAL, PINE_SNOW_PAL);

  fg.outline(PINE_SNOW_PAL.outline);
  paintTreeChopHitFx(fx, frame, PINE_SNOW_PAL.snowLit, PINE_SNOW_PAL.snowMid);
  if (frame === 9 || frame === 10) {
    fx.set(8, 11 + (frame - 8), PINE_SNOW_PAL.snowLit);
    fx.set(15, 10 + (frame - 8), PINE_SNOW_PAL.snowMid);
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawPineSnowFall(frame: number): HTMLCanvasElement {
  const ox = -2;
  const oy = 4;
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const fx = new PixelGrid(32, 32);

  const drawSnowPineStump = () => {
    for (let y = 22; y <= 23; y++) {
      fg.set(9, y, PINE_SNOW_PAL.bark);
      fg.set(10, y, PINE_SNOW_PAL.barkDark);
    }
    fg.set(9, 21, TREE_HEART_LIT);
    fg.set(10, 21, TREE_HEART_MID);
  };

  if (frame <= 7) {
    out.ellipse(10, 23.3, 6.8, 3.1, [14, 22, 30, 90], true);
    for (let y = 17; y <= 19; y++) {
      fg.set(11 + ox, y + oy, PINE_SNOW_PAL.bark);
      fg.set(12 + ox, y + oy, PINE_SNOW_PAL.barkDark);
    }
    paintConiferTier60(fg, 12 + ox, 10 + oy, 14.2 + oy, 6.8, 3.1, PINE_SNOW_PAL, PINE_SNOW_PAL);
    paintConiferTier60(fg, 12 + ox, 6 + oy, 10.4 + oy, 5.4, 2.5, PINE_SNOW_PAL, PINE_SNOW_PAL);
    paintConiferTier60(fg, 12 + ox, 2 + oy, 6.5 + oy, 3.6, 1.7, PINE_SNOW_PAL, PINE_SNOW_PAL);
  } else if (frame === 8) {
    out.ellipse(10, 23.3, 6.8, 3.1, [14, 22, 30, 90], true);
    for (let y = 17; y <= 19; y++) {
      fg.set(11 + ox, y + oy, PINE_SNOW_PAL.bark);
      fg.set(12 + ox, y + oy, PINE_SNOW_PAL.barkDark);
    }
    fg.set(9, 22, TREE_HEART_LIT);
    fg.set(10, 22, TREE_HEART_MID);
    paintConiferTier60(fg, 13 + ox, 10 + oy, 14.2 + oy, 6.8, 3.1, PINE_SNOW_PAL, PINE_SNOW_PAL);
    paintConiferTier60(fg, 13 + ox, 6 + oy, 10.4 + oy, 5.4, 2.5, PINE_SNOW_PAL, PINE_SNOW_PAL);
    paintConiferTier60(fg, 13 + ox, 2 + oy, 6.5 + oy, 3.6, 1.7, PINE_SNOW_PAL, PINE_SNOW_PAL);
  } else if (frame <= 14) {
    const idx = frame - 9;
    const rad = (TREE_FALL_ANGLES[idx] * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    out.ellipse(11.5 + s * 6.5, 23.5 + s * 1.0, 6.8 + s * 2.5, 2.9, [14, 22, 30, 90], true);
    drawSnowPineStump();

    const px = 10 + s * 3.8;
    const py = 22.8;
    fg.line(Math.round(px), Math.round(py - 1), Math.round(px + s * 3.5), Math.round(py - c * 2.5 - 1), PINE_SNOW_PAL.bark);
    fg.line(Math.round(px), Math.round(py), Math.round(px + s * 3.5), Math.round(py - c * 2.5), PINE_SNOW_PAL.barkDark);
    fg.set(Math.round(px), Math.round(py - 1), TREE_HEART_LIT);
    fg.set(Math.round(px), Math.round(py), TREE_HEART_MID);

    const scale = 1 - s * 0.14;
    paintConiferTier60Rotated(fg, px, py, rad, -9, -4.8, 6.6, 3.0, PINE_SNOW_PAL, PINE_SNOW_PAL, scale);
    paintConiferTier60Rotated(fg, px, py, rad, -13, -8.6, 5.2, 2.4, PINE_SNOW_PAL, PINE_SNOW_PAL, scale);
    paintConiferTier60Rotated(fg, px, py, rad, -17, -12.5, 3.5, 1.7, PINE_SNOW_PAL, PINE_SNOW_PAL, scale);
  } else {
    out.ellipse(9.5, 23.6, 4.6, 2.3, [14, 22, 30, 90], true);
    drawSnowPineStump();
  }

  fg.outline(PINE_SNOW_PAL.outline);
  paintTreeFallFx(fx, frame, PINE_SNOW_PAL.snowLit, PINE_SNOW_PAL.snowMid);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawPineTall(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const s1 = Math.round(Math.sin(t) * 0.45);
  const s2 = Math.round(Math.sin(t - 0.4) * 0.8);
  const s3 = Math.round(Math.sin(t - 0.8) * 1.15);
  const s4 = Math.round(Math.sin(t - 1.2) * 1.5);

  out.ellipse(12, 19.5, 5.8, 2.7, [10, 18, 14, 95], true);

  for (let y = 17; y <= 19; y++) {
    fg.set(11, y, SPRUCE_TALL_PAL.bark);
    fg.set(12, y, SPRUCE_TALL_PAL.barkDark);
  }

  paintConiferTier60(fg, 12 + s1, 11.5, 14.8, 5.5, 2.5, SPRUCE_TALL_PAL);
  paintConiferTier60(fg, 12 + s2, 8.2, 11.4, 4.7, 2.1, SPRUCE_TALL_PAL);
  paintConiferTier60(fg, 12 + s3, 4.8, 8.0, 3.6, 1.7, SPRUCE_TALL_PAL);
  paintConiferTier60(fg, 12 + s4, 1.8, 4.8, 2.3, 1.1, SPRUCE_TALL_PAL);
  fg.set(12 + s4, 1, SPRUCE_TALL_PAL.hi);

  fg.outline(SPRUCE_TALL_PAL.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawPineTallChopHit(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const fx = new PixelGrid(24, 24);
  const { dx } = getTreeChopRecoil(frame);

  out.ellipse(12, 19.5, 5.8, 2.7, [10, 18, 14, 95], true);

  for (let y = 17; y <= 19; y++) {
    fg.set(11, y, SPRUCE_TALL_PAL.bark);
    fg.set(12, y, SPRUCE_TALL_PAL.barkDark);
  }
  if (frame === 8 || frame === 9) {
    fg.set(11, 18, TREE_HEART_LIT);
    fg.set(12, 18, TREE_HEART_MID);
  } else if (frame === 10 || frame === 11) {
    fg.set(11, 18, TREE_HEART_MID);
  }

  paintConiferTier60(fg, 12 + dx, 11.5, 14.8, 5.5, 2.5, SPRUCE_TALL_PAL);
  paintConiferTier60(fg, 12 + dx, 8.2, 11.4, 4.7, 2.1, SPRUCE_TALL_PAL);
  paintConiferTier60(fg, 12 + dx, 4.8, 8.0, 3.6, 1.7, SPRUCE_TALL_PAL);
  paintConiferTier60(fg, 12 + dx, 1.8, 4.8, 2.3, 1.1, SPRUCE_TALL_PAL);
  fg.set(12 + dx, 1, SPRUCE_TALL_PAL.hi);

  fg.outline(SPRUCE_TALL_PAL.outline);
  paintTreeChopHitFx(fx, frame, SPRUCE_TALL_PAL.hi, SPRUCE_TALL_PAL.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawPineTallFall(frame: number): HTMLCanvasElement {
  const ox = -2;
  const oy = 4;
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const fx = new PixelGrid(32, 32);

  const drawSpruceStump = () => {
    for (let y = 22; y <= 23; y++) {
      fg.set(9, y, SPRUCE_TALL_PAL.bark);
      fg.set(10, y, SPRUCE_TALL_PAL.barkDark);
    }
    fg.set(9, 21, TREE_HEART_LIT);
    fg.set(10, 21, TREE_HEART_MID);
  };

  if (frame <= 7) {
    out.ellipse(10, 23.5, 5.8, 2.7, [10, 18, 14, 95], true);
    for (let y = 17; y <= 19; y++) {
      fg.set(11 + ox, y + oy, SPRUCE_TALL_PAL.bark);
      fg.set(12 + ox, y + oy, SPRUCE_TALL_PAL.barkDark);
    }
    paintConiferTier60(fg, 12 + ox, 11.5 + oy, 14.8 + oy, 5.5, 2.5, SPRUCE_TALL_PAL);
    paintConiferTier60(fg, 12 + ox, 8.2 + oy, 11.4 + oy, 4.7, 2.1, SPRUCE_TALL_PAL);
    paintConiferTier60(fg, 12 + ox, 4.8 + oy, 8.0 + oy, 3.6, 1.7, SPRUCE_TALL_PAL);
    paintConiferTier60(fg, 12 + ox, 1.8 + oy, 4.8 + oy, 2.3, 1.1, SPRUCE_TALL_PAL);
    fg.set(12 + ox, 1 + oy, SPRUCE_TALL_PAL.hi);
  } else if (frame === 8) {
    out.ellipse(10, 23.5, 5.8, 2.7, [10, 18, 14, 95], true);
    for (let y = 17; y <= 19; y++) {
      fg.set(11 + ox, y + oy, SPRUCE_TALL_PAL.bark);
      fg.set(12 + ox, y + oy, SPRUCE_TALL_PAL.barkDark);
    }
    fg.set(9, 22, TREE_HEART_LIT);
    fg.set(10, 22, TREE_HEART_MID);
    paintConiferTier60(fg, 13 + ox, 11.5 + oy, 14.8 + oy, 5.5, 2.5, SPRUCE_TALL_PAL);
    paintConiferTier60(fg, 13 + ox, 8.2 + oy, 11.4 + oy, 4.7, 2.1, SPRUCE_TALL_PAL);
    paintConiferTier60(fg, 13 + ox, 4.8 + oy, 8.0 + oy, 3.6, 1.7, SPRUCE_TALL_PAL);
    paintConiferTier60(fg, 13 + ox, 1.8 + oy, 4.8 + oy, 2.3, 1.1, SPRUCE_TALL_PAL);
    fg.set(13 + ox, 1 + oy, SPRUCE_TALL_PAL.hi);
  } else if (frame <= 14) {
    const idx = frame - 9;
    const rad = (TREE_FALL_ANGLES[idx] * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    out.ellipse(11.0 + s * 7.2, 23.5 + s * 0.8, 5.8 + s * 3.0, 2.6, [10, 18, 14, 95], true);
    drawSpruceStump();

    const px = 10 + s * 3.8;
    const py = 22.8;
    fg.line(Math.round(px), Math.round(py - 1), Math.round(px + s * 3.2), Math.round(py - c * 2.5 - 1), SPRUCE_TALL_PAL.bark);
    fg.line(Math.round(px), Math.round(py), Math.round(px + s * 3.2), Math.round(py - c * 2.5), SPRUCE_TALL_PAL.barkDark);
    fg.set(Math.round(px), Math.round(py - 1), TREE_HEART_LIT);
    fg.set(Math.round(px), Math.round(py), TREE_HEART_MID);

    const scale = 1 - s * 0.16;
    paintConiferTier60Rotated(fg, px, py, rad, -7.5, -4.2, 5.3, 2.4, SPRUCE_TALL_PAL, undefined, scale);
    paintConiferTier60Rotated(fg, px, py, rad, -10.8, -7.6, 4.5, 2.0, SPRUCE_TALL_PAL, undefined, scale);
    paintConiferTier60Rotated(fg, px, py, rad, -14.2, -11.0, 3.5, 1.6, SPRUCE_TALL_PAL, undefined, scale);
    paintConiferTier60Rotated(fg, px, py, rad, -17.2, -14.2, 2.2, 1.1, SPRUCE_TALL_PAL, undefined, scale);
  } else {
    out.ellipse(9.5, 23.6, 4.2, 2.2, [10, 18, 14, 95], true);
    drawSpruceStump();
  }

  fg.outline(SPRUCE_TALL_PAL.outline);
  paintTreeFallFx(fx, frame, SPRUCE_TALL_PAL.hi, SPRUCE_TALL_PAL.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

const GOLD_BIRCH_PAL = {
  outline: hex('#33210b'),
  dark: hex('#ad7213'),
  mid: hex('#d99b1e'),
  lit: hex('#f5c538'),
  hi: hex('#fff07a'),
};

const CRIMSON_BIRCH_PAL = {
  outline: hex('#2e1013'),
  dark: hex('#731c22'),
  mid: hex('#a8292b'),
  lit: hex('#d94632'),
  hi: hex('#f77e45'),
};

interface SingleBirchSpec {
  seed: number;
  pal: { outline: RGBA; dark: RGBA; mid: RGBA; lit: RGBA; hi: RGBA };
  shadowRx: number;
  shadowRy: number;
  shadowCol: RGBA;
  slender?: boolean;
  hasRightRoot?: boolean;
}

const AUTUMN_SPEC: SingleBirchSpec = {
  seed: 7711,
  pal: PAL.autumn,
  shadowRx: 6.9,
  shadowRy: 3.0,
  shadowCol: [22, 16, 12, 90],
};

const GOLDEN_SPEC: SingleBirchSpec = {
  seed: 8123,
  pal: GOLD_BIRCH_PAL,
  shadowRx: 6.4,
  shadowRy: 2.9,
  shadowCol: [22, 18, 10, 90],
  slender: true,
};

const CRIMSON_SPEC: SingleBirchSpec = {
  seed: 9047,
  pal: CRIMSON_BIRCH_PAL,
  shadowRx: 7.0,
  shadowRy: 3.0,
  shadowCol: [24, 14, 14, 92],
  hasRightRoot: true,
};

function paintSingleBirchBase(
  fg: PixelGrid,
  spec: SingleBirchSpec,
  ox: number,
  oy: number,
  canopyDx = 0,
  canopyDy = 0,
  trunkUpperDx = 0,
  crownTopDx = canopyDx
): void {
  const rng = mulberry32(spec.seed);
  for (let y = 15; y <= 19; y++) {
    const lean = y < 17 ? trunkUpperDx : 0;
    fg.set(11 + ox + lean, y + oy, PAL.autumn.birch);
    fg.set(12 + ox + lean, y + oy, y % 2 === 0 ? PAL.autumn.birchSpot : PAL.autumn.birch);
    fg.set(13 + ox + lean, y + oy, PAL.autumn.birchShade);
  }
  fg.set(10 + ox, 19 + oy, PAL.autumn.birch);
  if (spec.hasRightRoot) fg.set(14 + ox, 19 + oy, PAL.autumn.birchShade);

  if (spec.slender) {
    fg.blob(12 + ox + canopyDx, 11.6 + oy + canopyDy, 6.0, 4.0, spec.pal, rng);
    fg.blob(9.0 + ox + canopyDx, 9.6 + oy + canopyDy, 3.9, 3.4, spec.pal, rng);
    fg.blob(15.0 + ox + canopyDx, 9.8 + oy + canopyDy, 3.9, 3.2, spec.pal, rng);
    fg.blob(12 + ox + crownTopDx, 6.8 + oy + canopyDy, 4.6, 3.6, spec.pal, rng);
    fg.set(11 + ox + canopyDx, 15 + oy + canopyDy, spec.pal.dark);
    fg.set(12 + ox + canopyDx, 15 + oy + canopyDy, spec.pal.dark);
  } else {
    fg.blob(12 + ox + canopyDx, 11.8 + oy + canopyDy, spec.hasRightRoot ? 7.0 : 6.8, 4.2, spec.pal, rng);
    fg.blob(8.4 + ox + canopyDx, 10.0 + oy + canopyDy, spec.hasRightRoot ? 4.3 : 4.2, 3.5, spec.pal, rng);
    fg.blob(15.6 + ox + canopyDx, 10.2 + oy + canopyDy, spec.hasRightRoot ? 4.3 : 4.1, 3.4, spec.pal, rng);
    fg.blob(12 + ox + crownTopDx, spec.hasRightRoot ? 7.3 + oy + canopyDy : 7.4 + oy + canopyDy, spec.hasRightRoot ? 5.2 : 5.0, 3.8, spec.pal, rng);
    fg.set(11 + ox + canopyDx, 15 + oy + canopyDy, spec.pal.dark);
    fg.set(12 + ox + canopyDx, 15 + oy + canopyDy, spec.pal.dark);
    fg.set(13 + ox + canopyDx, 15 + oy + canopyDy, spec.pal.dark);
  }
}

function drawBirchChopHit(spec: SingleBirchSpec, frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const fx = new PixelGrid(24, 24);
  const { dx, trunkUpperDx } = getTreeChopRecoil(frame);

  out.ellipse(12, 19.3, spec.shadowRx, spec.shadowRy, spec.shadowCol, true);
  paintSingleBirchBase(fg, spec, 0, 0, dx, 0, trunkUpperDx, dx);

  if (frame === 8 || frame === 9) {
    fg.set(11, 18, TREE_HEART_LIT);
    fg.set(12, 18, TREE_HEART_MID);
  } else if (frame === 10 || frame === 11) {
    fg.set(11, 18, TREE_HEART_MID);
  }

  fg.outline(spec.pal.outline);
  paintTreeChopHitFx(fx, frame, spec.pal.hi, spec.pal.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawBirchFall(spec: SingleBirchSpec, frame: number): HTMLCanvasElement {
  const ox = -2;
  const oy = 4;
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const fx = new PixelGrid(32, 32);

  const drawBirchStump = () => {
    for (let y = 22; y <= 23; y++) {
      fg.set(9, y, PAL.autumn.birch);
      fg.set(10, y, y === 23 ? PAL.autumn.birchSpot : PAL.autumn.birch);
      fg.set(11, y, PAL.autumn.birchShade);
    }
    fg.set(8, 23, PAL.autumn.birch);
    if (spec.hasRightRoot) fg.set(12, 23, PAL.autumn.birchShade);
    fg.set(9, 21, TREE_HEART_LIT);
    fg.set(10, 21, TREE_HEART_LIT);
    fg.set(11, 21, TREE_HEART_MID);
    fg.set(9, 22, TREE_HEART_LIT);
    fg.set(10, 22, TREE_HEART_MID);
  };

  if (frame <= 7) {
    out.ellipse(10, 23.3, spec.shadowRx, spec.shadowRy, spec.shadowCol, true);
    paintSingleBirchBase(fg, spec, ox, oy, 0, 0, 0, 0);
  } else if (frame === 8) {
    out.ellipse(10, 23.3, spec.shadowRx, spec.shadowRy, spec.shadowCol, true);
    paintSingleBirchBase(fg, spec, ox, oy, 1, 0, 1, 1);
    fg.set(9, 22, [0, 0, 0, 0]);
    fg.set(10, 22, TREE_HEART_LIT);
    fg.set(11, 22, TREE_HEART_MID);
    fg.set(10, 21, TREE_HEART_LIT);
  } else if (frame <= 14) {
    const idx = frame - 9;
    const rad = (TREE_FALL_ANGLES[idx] * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    out.ellipse(11.5 + s * 6.0, 23.5 + s * 1.0, 7.0 + s * 2.4, 2.9, spec.shadowCol, true);
    drawBirchStump();

    const bx = 12 + s * 2.0;
    const by = 19 + s * 3.0;
    const tx = bx + s * 5.0;
    const ty = by - c * 4.0;
    fg.line(Math.round(bx), Math.round(by), Math.round(tx), Math.round(ty), PAL.autumn.birch);
    fg.line(Math.round(bx), Math.round(by + 1), Math.round(tx), Math.round(ty + 1), PAL.autumn.birchSpot);
    fg.line(Math.round(bx), Math.round(by + 2), Math.round(tx), Math.round(ty + 2), PAL.autumn.birchShade);
    fg.set(Math.round(bx), Math.round(by), TREE_HEART_LIT);
    fg.set(Math.round(bx), Math.round(by + 1), TREE_HEART_MID);

    const rng = mulberry32(spec.seed);
    const cx = 15.5 + s * 7.5;
    const cy = 14.0 + s * 7.8;
    const squash = 1 - s * 0.25;
    const baseRx = spec.slender ? 5.9 : 6.6;
    fg.blob(cx, cy, baseRx * squash, 4.0, spec.pal, rng);
    fg.blob(cx - 3.2 + s * 1.2, cy - 2.5 - s * 0.5, 4.0 * squash, 3.0, spec.pal, rng);
    fg.blob(cx + 3.4 - s * 0.9, cy - 0.5 + s * 1.4, 4.0 * squash, 3.0, spec.pal, rng);
    fg.blob(cx + 1.0 + s * 1.3, cy - (spec.slender ? 4.8 : 4.3) + s * 2.3, 4.6 * squash, 3.1, spec.pal, rng);
  } else {
    out.ellipse(10, 23.6, 5.0, 2.4, spec.shadowCol, true);
    drawBirchStump();
  }

  fg.outline(spec.pal.outline);
  paintTreeFallFx(fx, frame, spec.pal.hi, spec.pal.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawAutumnTree(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const swayTop = Math.round(Math.sin(t) * 1.15);
  const swayMid = Math.round(Math.sin(t - 0.5) * 0.8);

  out.ellipse(12, 19.3, AUTUMN_SPEC.shadowRx, AUTUMN_SPEC.shadowRy, AUTUMN_SPEC.shadowCol, true);
  paintSingleBirchBase(fg, AUTUMN_SPEC, 0, 0, swayMid, 0, Math.round(swayMid * 0.35), swayTop);

  fg.outline(PAL.autumn.outline);

  const ly = 14 + Math.floor((frame / 16) * 6);
  const lx = 17 + Math.round(Math.sin(t * 2) * 1.4);
  fg.set(lx, ly, frame % 2 === 0 ? PAL.autumn.hi : PAL.autumn.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawAutumnChopHit(frame: number): HTMLCanvasElement {
  return drawBirchChopHit(AUTUMN_SPEC, frame);
}

function drawAutumnFall(frame: number): HTMLCanvasElement {
  return drawBirchFall(AUTUMN_SPEC, frame);
}

function drawAutumnGolden(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const swayTop = Math.round(Math.sin(t) * 1.1);
  const swayMid = Math.round(Math.sin(t - 0.5) * 0.75);

  out.ellipse(12, 19.4, GOLDEN_SPEC.shadowRx, GOLDEN_SPEC.shadowRy, GOLDEN_SPEC.shadowCol, true);
  paintSingleBirchBase(fg, GOLDEN_SPEC, 0, 0, swayMid, 0, Math.round(swayMid * 0.35), swayTop);

  fg.outline(GOLD_BIRCH_PAL.outline);

  // Two golden leaves fluttering down
  const ly1 = 13 + Math.floor((frame / 16) * 7);
  const lx1 = 7 + Math.round(Math.sin(t * 2 + 1) * 1.3);
  const ly2 = 14 + Math.floor((((frame + 8) % 16) / 16) * 6);
  const lx2 = 17 + Math.round(Math.cos(t * 2) * 1.2);
  fg.set(lx1, ly1, GOLD_BIRCH_PAL.hi);
  fg.set(lx2, ly2, GOLD_BIRCH_PAL.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawAutumnGoldenChopHit(frame: number): HTMLCanvasElement {
  return drawBirchChopHit(GOLDEN_SPEC, frame);
}

function drawAutumnGoldenFall(frame: number): HTMLCanvasElement {
  return drawBirchFall(GOLDEN_SPEC, frame);
}

function drawAutumnCrimson(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const swayTop = Math.round(Math.sin(t) * 1.05);
  const swayMid = Math.round(Math.sin(t - 0.5) * 0.75);
  const bob = Math.round(Math.cos(t * 2) * 0.4);

  out.ellipse(12, 19.3, CRIMSON_SPEC.shadowRx, CRIMSON_SPEC.shadowRy, CRIMSON_SPEC.shadowCol, true);
  paintSingleBirchBase(fg, CRIMSON_SPEC, 0, 0, swayMid, bob, Math.round(swayMid * 0.3), swayTop);

  fg.outline(CRIMSON_BIRCH_PAL.outline);

  const ly = 14 + Math.floor((frame / 16) * 6);
  const lx = 16 + Math.round(Math.sin(t * 2) * 1.4);
  fg.set(lx, ly, frame % 2 === 0 ? CRIMSON_BIRCH_PAL.hi : CRIMSON_BIRCH_PAL.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawAutumnCrimsonChopHit(frame: number): HTMLCanvasElement {
  return drawBirchChopHit(CRIMSON_SPEC, frame);
}

function drawAutumnCrimsonFall(frame: number): HTMLCanvasElement {
  return drawBirchFall(CRIMSON_SPEC, frame);
}

function paintAutumnTwinBase(
  fg: PixelGrid,
  ox: number,
  oy: number,
  swayL = 0,
  swayR = 0
): void {
  const rng = mulberry32(9511);
  // Twin short diverging white birch trunks (y = 15..19 + oy)
  for (let y = 15; y <= 19; y++) {
    const p = (19 - y) / 4;
    const lx = Math.round(11 - p * 2.0 + swayL * p * 0.35) + ox;
    const rx = Math.round(13 + p * 2.0 + swayR * p * 0.35) + ox;
    fg.set(lx, y + oy, PAL.autumn.birch);
    fg.set(lx + 1, y + oy, y % 2 === 0 ? PAL.autumn.birchSpot : PAL.autumn.birchShade);
    fg.set(rx - 1, y + oy, PAL.autumn.birch);
    fg.set(rx, y + oy, y % 2 === 1 ? PAL.autumn.birchSpot : PAL.autumn.birchShade);
  }
  fg.set(12 + ox, 19 + oy, PAL.autumn.birch);

  // Twin broad 60° overhead canopies
  fg.blob(8.5 + ox + swayL, 10.6 + oy, 4.8, 3.8, PAL.autumn, rng);
  fg.blob(7.2 + ox + swayL, 8.2 + oy, 3.6, 2.9, PAL.autumn, rng);
  fg.blob(15.5 + ox + swayR, 11.2 + oy, 4.7, 3.7, PAL.autumn, rng);
  fg.blob(16.5 + ox + swayR, 8.6 + oy, 3.6, 2.9, PAL.autumn, rng);
  fg.blob(12 + ox + swayL, 9.2 + oy, 3.9, 3.0, PAL.autumn, rng);
}

function drawAutumnTwin(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const swayL = Math.round(Math.sin(t) * 1.1);
  const swayR = Math.round(Math.sin(t - 0.7) * 1.0);

  out.ellipse(12, 19.4, 7.6, 3.1, [22, 16, 12, 90], true);
  paintAutumnTwinBase(fg, 0, 0, swayL, swayR);

  fg.outline(PAL.autumn.outline);

  const ly = 14 + Math.floor((frame / 16) * 6);
  const lx = 12 + Math.round(Math.sin(t * 2) * 1.5);
  fg.set(lx, ly, frame % 2 === 0 ? PAL.autumn.hi : PAL.autumn.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawAutumnTwinChopHit(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const fx = new PixelGrid(24, 24);
  const { dx } = getTreeChopRecoil(frame);

  out.ellipse(12, 19.4, 7.6, 3.1, [22, 16, 12, 90], true);
  paintAutumnTwinBase(fg, 0, 0, dx, dx);

  if (frame === 8 || frame === 9) {
    fg.set(11, 18, TREE_HEART_LIT);
    fg.set(12, 18, TREE_HEART_MID);
    fg.set(13, 18, TREE_HEART_LIT);
  } else if (frame === 10 || frame === 11) {
    fg.set(11, 18, TREE_HEART_MID);
    fg.set(13, 18, TREE_HEART_MID);
  }

  fg.outline(PAL.autumn.outline);
  paintTreeChopHitFx(fx, frame, PAL.autumn.hi, PAL.autumn.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawAutumnTwinFall(frame: number): HTMLCanvasElement {
  const ox = -2;
  const oy = 4;
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const fx = new PixelGrid(32, 32);

  const drawTwinStump = () => {
    for (let y = 22; y <= 23; y++) {
      fg.set(9, y, PAL.autumn.birch);
      fg.set(10, y, y === 23 ? PAL.autumn.birchSpot : PAL.autumn.birchShade);
      fg.set(11, y, PAL.autumn.birch);
      fg.set(12, y, PAL.autumn.birchShade);
    }
    fg.set(9, 21, TREE_HEART_LIT);
    fg.set(10, 21, TREE_HEART_MID);
    fg.set(11, 21, TREE_HEART_LIT);
    fg.set(12, 21, TREE_HEART_MID);
  };

  if (frame <= 7) {
    out.ellipse(10, 23.4, 7.6, 3.1, [22, 16, 12, 90], true);
    paintAutumnTwinBase(fg, ox, oy, 0, 0);
  } else if (frame === 8) {
    out.ellipse(10, 23.4, 7.6, 3.1, [22, 16, 12, 90], true);
    paintAutumnTwinBase(fg, ox, oy, 1, 1);
    fg.set(9, 22, [0, 0, 0, 0]);
    fg.set(10, 22, TREE_HEART_LIT);
    fg.set(11, 22, TREE_HEART_MID);
    fg.set(10, 21, TREE_HEART_LIT);
  } else if (frame <= 14) {
    const idx = frame - 9;
    const rad = (TREE_FALL_ANGLES[idx] * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    out.ellipse(11.5 + s * 6.5, 23.6 + s * 1.0, 7.6 + s * 2.5, 3.0, [22, 16, 12, 90], true);
    drawTwinStump();

    // Twin detached birch trunks tipping right together
    const bx = 12 + s * 2.2;
    const by = 19.5 + s * 2.5;
    const txL = bx + s * 5.0 - c * 1.5;
    const tyL = by - c * 4.5 - s * 1.2;
    const txR = bx + s * 5.2 + c * 1.5;
    const tyR = by - c * 3.8 + s * 1.4;
    fg.line(Math.round(bx), Math.round(by), Math.round(txL), Math.round(tyL), PAL.autumn.birch);
    fg.line(Math.round(bx), Math.round(by + 1), Math.round(txL), Math.round(tyL + 1), PAL.autumn.birchSpot);
    fg.line(Math.round(bx), Math.round(by + 2), Math.round(txR), Math.round(tyR), PAL.autumn.birch);
    fg.line(Math.round(bx), Math.round(by + 3), Math.round(txR), Math.round(tyR + 1), PAL.autumn.birchShade);
    fg.set(Math.round(bx), Math.round(by), TREE_HEART_LIT);
    fg.set(Math.round(bx), Math.round(by + 2), TREE_HEART_LIT);

    const rng = mulberry32(9511);
    const squash = 1 - s * 0.25;
    fg.blob(txL + s * 2.5, tyL - c * 1.5, 4.4 * squash, 3.4, PAL.autumn, rng);
    fg.blob(txL + s * 4.5, tyL - c * 2.8, 3.4 * squash, 2.7, PAL.autumn, rng);
    fg.blob(txR + s * 2.6, tyR + c * 0.4, 4.4 * squash, 3.3, PAL.autumn, rng);
    fg.blob(txR + s * 4.6, tyR - c * 0.8, 3.4 * squash, 2.7, PAL.autumn, rng);
    fg.blob((txL + txR) * 0.5 + s * 2.5, (tyL + tyR) * 0.5 - c * 1.2, 3.7 * squash, 2.8, PAL.autumn, rng);
  } else {
    out.ellipse(10.5, 23.7, 5.5, 2.5, [22, 16, 12, 90], true);
    drawTwinStump();
  }

  fg.outline(PAL.autumn.outline);
  paintTreeFallFx(fx, frame, PAL.autumn.hi, PAL.autumn.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

const PALM_FRONDS = [
  { ang: -2.65, len: 6.2, phase: 0.2 },
  { ang: -1.7, len: 4.5, phase: 0.6 },
  { ang: -0.75, len: 6.0, phase: 1.0 },
  { ang: 0.08, len: 6.4, phase: 1.3 },
  { ang: 0.88, len: 5.2, phase: 1.7 },
  { ang: 1.92, len: 4.6, phase: 2.1 },
  { ang: 2.85, len: 6.0, phase: 2.5 },
] as const;

function paintPalmRosette(
  fg: PixelGrid,
  topX: number,
  topY: number,
  t: number,
  rotRad = 0,
  frondScale = 1.0,
  swayAmp = 0.18
): void {
  for (const f of PALM_FRONDS) {
    const wave = swayAmp > 0 ? Math.sin(t + f.phase) * swayAmp : 0;
    const len = f.len * frondScale;
    for (let s = 1; s <= len; s++) {
      const p = s / len;
      const a = f.ang + rotRad + wave * p + (Math.cos(f.ang) >= 0 ? 0.2 : -0.2) * p * 0.45;
      const fx = Math.round(topX + Math.cos(a) * s);
      const fy = Math.round(topY + Math.sin(a) * s * 0.68);
      const col = p < 0.35 ? PAL.palm.hi : p < 0.7 ? PAL.palm.lit : PAL.palm.mid;
      fg.set(fx, fy, col);
      if (p < 0.85) {
        fg.set(fx, fy + 1, p > 0.55 || Math.sin(a) > 0.2 ? PAL.palm.dark : PAL.palm.mid);
        if (Math.abs(Math.sin(a)) > 0.55 && p > 0.25 && p < 0.75) {
          fg.set(fx + (Math.cos(a) >= 0 ? 1 : -1), fy, PAL.palm.lit);
        }
      }
    }
  }
  fg.set(Math.round(topX), Math.round(topY), PAL.palm.barkDark);
  fg.set(Math.round(topX) + 1, Math.round(topY), PAL.palm.bark);
  fg.set(Math.round(topX), Math.round(topY) + 1, PAL.palm.barkDark);
}

function drawPalmTree(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const sway = Math.sin(t) * 1.1;

  out.ellipse(12, 19.3, 6.8, 3.0, [25, 22, 12, 86], true);

  let topX = 12;
  let topY = 10;
  for (let i = 0; i <= 9; i++) {
    const p = i / 9;
    const x = Math.round(10.5 + Math.sin(p * 1.3) * 1.8 + sway * p * 0.7);
    const y = 19 - i;
    fg.set(x, y, i % 2 === 0 ? PAL.palm.barkHi : PAL.palm.bark);
    fg.set(x + 1, y, PAL.palm.barkDark);
    if (i === 9) {
      topX = x;
      topY = y;
    }
  }
  fg.set(10, 19, PAL.palm.bark);
  paintPalmRosette(fg, topX, topY, t, 0, 1.0, 0.18);

  fg.outline(PAL.palm.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawPalmChopHit(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const fx = new PixelGrid(24, 24);
  const { dx } = getTreeChopRecoil(frame);

  out.ellipse(12, 19.3, 6.8, 3.0, [25, 22, 12, 86], true);

  let topX = 12;
  let topY = 10;
  for (let i = 0; i <= 9; i++) {
    const p = i / 9;
    const x = Math.round(10.5 + Math.sin(p * 1.3) * 1.8 + dx * p);
    const y = 19 - i;
    fg.set(x, y, i % 2 === 0 ? PAL.palm.barkHi : PAL.palm.bark);
    fg.set(x + 1, y, PAL.palm.barkDark);
    if (i === 9) {
      topX = x;
      topY = y;
    }
  }
  fg.set(10, 19, PAL.palm.bark);

  if (frame === 8 || frame === 9) {
    fg.set(11, 18, TREE_HEART_LIT);
    fg.set(12, 18, TREE_HEART_MID);
  } else if (frame === 10 || frame === 11) {
    fg.set(11, 18, TREE_HEART_MID);
  }

  paintPalmRosette(fg, topX, topY, 0, dx * 0.14, 1.0, 0);
  fg.outline(PAL.palm.outline);
  paintTreeChopHitFx(fx, frame, PAL.palm.hi, PAL.palm.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawPalmFall(frame: number): HTMLCanvasElement {
  const ox = -2;
  const oy = 4;
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const fx = new PixelGrid(32, 32);

  const drawPalmStump = () => {
    for (let y = 22; y <= 23; y++) {
      fg.set(9, y, y % 2 === 0 ? PAL.palm.barkHi : PAL.palm.bark);
      fg.set(10, y, PAL.palm.barkDark);
    }
    fg.set(8, 23, PAL.palm.bark);
    fg.set(9, 21, TREE_HEART_LIT);
    fg.set(10, 21, TREE_HEART_MID);
  };

  if (frame <= 7 || frame === 8) {
    const recoil = frame === 8 ? 1 : 0;
    out.ellipse(10, 23.3, 6.8, 3.0, [25, 22, 12, 86], true);
    let topX = 10;
    let topY = 14;
    for (let i = 0; i <= 9; i++) {
      const p = i / 9;
      const x = Math.round(10.5 + Math.sin(p * 1.3) * 1.8 + recoil * p) + ox;
      const y = 19 - i + oy;
      fg.set(x, y, i % 2 === 0 ? PAL.palm.barkHi : PAL.palm.bark);
      fg.set(x + 1, y, PAL.palm.barkDark);
      if (i === 9) {
        topX = x;
        topY = y;
      }
    }
    fg.set(10 + ox, 19 + oy, PAL.palm.bark);
    if (frame === 8) {
      fg.set(9, 22, TREE_HEART_LIT);
      fg.set(10, 22, TREE_HEART_MID);
    }
    paintPalmRosette(fg, topX, topY, 0, recoil * 0.14, 1.0, 0);
  } else if (frame <= 14) {
    const idx = frame - 9;
    const rad = (TREE_FALL_ANGLES[idx] * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    out.ellipse(11.5 + s * 6.8, 23.5 + s * 0.9, 6.8 + s * 2.5, 2.9, [25, 22, 12, 86], true);
    drawPalmStump();

    // Curved ringed palm trunk rotating right from cut end (12..14, 22)
    const bx = 11.5 + s * 2.4;
    const by = 20.5 + s * 2.2;
    const trunkLen = 9.0 - s * 1.1;
    let hubX = bx;
    let hubY = by;
    for (let i = 0; i <= 8; i++) {
      const p = i / 8;
      const lx = Math.sin(p * 1.3) * 1.5;
      const ly = -p * trunkLen;
      const x = Math.round(bx + lx * c - ly * s);
      const y = Math.round(by + lx * s + ly * c);
      fg.set(x, y, i % 2 === 0 ? PAL.palm.barkHi : PAL.palm.bark);
      fg.set(x, y + 1, PAL.palm.barkDark);
      if (i === 8) {
        hubX = x;
        hubY = y;
      }
    }
    fg.set(Math.round(bx), Math.round(by), TREE_HEART_LIT);
    fg.set(Math.round(bx), Math.round(by + 1), TREE_HEART_MID);

    paintPalmRosette(fg, hubX, hubY, 0, rad * 0.85, 1.0 - s * 0.22, 0);
  } else {
    out.ellipse(9.5, 23.6, 4.6, 2.3, [25, 22, 12, 86], true);
    drawPalmStump();
  }

  fg.outline(PAL.palm.outline);
  paintTreeFallFx(fx, frame, PAL.palm.hi, PAL.palm.lit);
  if (frame === 13 || frame === 14) {
    fx.set(22, 26, PAL.palm.barkDark);
    fx.set(25, 26, PAL.palm.bark);
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function paintSavannaAcaciaBase(
  fg: PixelGrid,
  ox: number,
  oy: number,
  swayMid = 0,
  swayTop = swayMid,
  bob = 0
): void {
  const rng = mulberry32(4103);
  const p = PAL.savannaTree;
  for (let y = 14; y <= 19; y++) {
    const prog = (19 - y) / 5;
    const tx = Math.round(11 + Math.sin(prog * 1.3) * 1.1 + swayMid * prog * 0.35) + ox;
    fg.set(tx, y + oy, p.barkHi);
    fg.set(tx + 1, y + oy, p.bark);
    fg.set(tx + 2, y + oy, p.barkDark);
  }
  fg.set(10 + ox, 19 + oy, p.bark);
  fg.set(14 + ox, 19 + oy, p.barkDark);
  fg.line(12 + ox + swayMid, 14 + oy, 8 + ox + swayMid, 12 + oy + bob, p.bark);
  fg.line(13 + ox + swayMid, 14 + oy, 16 + ox + swayMid, 12 + oy + bob, p.barkDark);

  fg.blob(12 + ox + swayMid, 10.2 + oy + bob, 8.5, 4.1, p, rng);
  fg.blob(6.8 + ox + swayMid, 9.8 + oy + bob, 4.4, 3.0, p, rng);
  fg.blob(17.2 + ox + swayMid, 9.8 + oy + bob, 4.4, 3.0, p, rng);
  fg.blob(12 + ox + swayTop, 7.5 + oy + bob, 6.2, 3.1, p, rng);

  fg.set(11 + ox + swayMid, 14 + oy + bob, p.dark);
  fg.set(12 + ox + swayMid, 14 + oy + bob, p.dark);
  fg.set(13 + ox + swayMid, 14 + oy + bob, p.dark);
}

function drawSavannaAcacia(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const p = PAL.savannaTree;
  const t = (frame / 16) * Math.PI * 2;
  const swayTop = Math.round(Math.sin(t) * 0.95);
  const swayMid = Math.round(Math.sin(t - 0.5) * 0.65);
  const bob = Math.round(Math.cos(t * 2) * 0.3);

  out.ellipse(12, 19.4, 8.2, 3.4, [26, 20, 10, 88], true);
  paintSavannaAcaciaBase(fg, 0, 0, swayMid, swayTop, bob);

  fg.outline(p.outline);

  const ly = 13 + Math.floor((frame / 16) * 7);
  const lx = 18 + Math.round(Math.sin(t * 2) * 1.2);
  fg.set(lx, ly, frame % 2 === 0 ? p.hi : p.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawSavannaAcaciaChopHit(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const fx = new PixelGrid(24, 24);
  const p = PAL.savannaTree;
  const { dx } = getTreeChopRecoil(frame);

  out.ellipse(12, 19.4, 8.2, 3.4, [26, 20, 10, 88], true);
  paintSavannaAcaciaBase(fg, 0, 0, dx, dx, 0);

  if (frame === 8 || frame === 9) {
    fg.set(11, 18, TREE_HEART_LIT);
    fg.set(12, 18, TREE_HEART_MID);
  } else if (frame === 10 || frame === 11) {
    fg.set(11, 18, TREE_HEART_MID);
  }

  fg.outline(p.outline);
  paintTreeChopHitFx(fx, frame, p.hi, p.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawSavannaAcaciaFall(frame: number): HTMLCanvasElement {
  const ox = -2;
  const oy = 4;
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const fx = new PixelGrid(32, 32);
  const p = PAL.savannaTree;

  const drawAcaciaStump = () => {
    for (let y = 22; y <= 23; y++) {
      fg.set(9, y, p.barkHi);
      fg.set(10, y, p.bark);
      fg.set(11, y, p.barkDark);
    }
    fg.set(8, 23, p.bark);
    fg.set(12, 23, p.barkDark);
    fg.set(9, 21, TREE_HEART_LIT);
    fg.set(10, 21, TREE_HEART_MID);
    fg.set(11, 21, TREE_HEART_MID);
  };

  if (frame <= 7) {
    out.ellipse(10, 23.4, 8.2, 3.4, [26, 20, 10, 88], true);
    paintSavannaAcaciaBase(fg, ox, oy, 0, 0, 0);
  } else if (frame === 8) {
    out.ellipse(10, 23.4, 8.2, 3.4, [26, 20, 10, 88], true);
    paintSavannaAcaciaBase(fg, ox, oy, 1, 1, 0);
    fg.set(9, 22, [0, 0, 0, 0]);
    fg.set(10, 22, TREE_HEART_LIT);
    fg.set(11, 22, TREE_HEART_MID);
    fg.set(10, 21, TREE_HEART_LIT);
  } else if (frame <= 14) {
    const idx = frame - 9;
    const rad = (TREE_FALL_ANGLES[idx] * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    out.ellipse(11.5 + s * 6.8, 23.5 + s * 1.0, 8.2 + s * 2.0, 3.2, [26, 20, 10, 88], true);
    drawAcaciaStump();

    const bx = 12 + s * 2.0;
    const by = 19.5 + s * 2.5;
    const tx = bx + s * 5.2;
    const ty = by - c * 4.5;
    fg.line(Math.round(bx), Math.round(by), Math.round(tx), Math.round(ty), p.barkHi);
    fg.line(Math.round(bx), Math.round(by + 1), Math.round(tx), Math.round(ty + 1), p.bark);
    fg.line(Math.round(bx), Math.round(by + 2), Math.round(tx), Math.round(ty + 2), p.barkDark);
    fg.set(Math.round(bx), Math.round(by), TREE_HEART_LIT);
    fg.set(Math.round(bx), Math.round(by + 1), TREE_HEART_MID);

    const rng = mulberry32(4103);
    const cx = tx + s * 4.2;
    const cy = ty - c * 3.8 + s * 0.4;
    const squash = 1 - s * 0.36;
    fg.blob(cx, cy, 8.2 * squash, 4.0, p, rng);
    fg.blob(cx - c * 4.5 + s * 1.0, cy - s * 2.4, 4.2 * squash, 2.9, p, rng);
    fg.blob(cx + c * 4.5 + s * 1.8, cy + s * 2.0, 4.2 * squash, 2.9, p, rng);
    fg.blob(cx + s * 2.2, cy - c * 2.5, 5.8 * squash, 3.0, p, rng);
  } else {
    out.ellipse(10, 23.7, 5.2, 2.4, [26, 20, 10, 88], true);
    drawAcaciaStump();
  }

  fg.outline(p.outline);
  paintTreeFallFx(fx, frame, p.hi, p.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function paintSavannaBaobabBase(
  fg: PixelGrid,
  ox: number,
  oy: number,
  swayL = 0,
  swayTop = 0,
  swayR = 0
): void {
  const rng = mulberry32(4421);
  const p = PAL.savannaTree;

  for (let y = 11; y <= 19; y++) {
    const bulge = y >= 14 && y <= 18 ? 3.2 : y > 18 ? 3.8 : 2.3;
    for (let dx = -Math.round(bulge); dx <= Math.round(bulge); dx++) {
      let col = p.bark;
      if (dx <= -Math.round(bulge) + 1) col = p.barkHi;
      else if (dx >= Math.round(bulge) - 1) col = p.barkDark;
      fg.set(12 + ox + dx, y + oy, col);
    }
  }
  fg.line(10 + ox, 12 + oy, 7 + ox, 10 + oy, p.bark);
  fg.line(11 + ox, 11 + oy, 12 + ox, 8 + oy, p.barkHi);
  fg.line(14 + ox, 12 + oy, 17 + ox, 10 + oy, p.barkDark);

  fg.blob(7.2 + ox + swayL, 9.2 + oy, 4.1, 2.9, p, rng);
  fg.blob(12 + ox + swayTop, 6.7 + oy, 4.8, 3.2, p, rng);
  fg.blob(16.8 + ox + swayR, 9.4 + oy, 4.0, 2.8, p, rng);
}

function drawSavannaBaobab(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const p = PAL.savannaTree;
  const t = (frame / 16) * Math.PI * 2;
  const swayL = Math.round(Math.sin(t) * 0.75);
  const swayR = Math.round(Math.sin(t - 0.7) * 0.75);
  const swayTop = Math.round(Math.sin(t - 0.35) * 0.85);

  out.ellipse(12, 19.5, 7.4, 3.2, [26, 20, 10, 92], true);
  paintSavannaBaobabBase(fg, 0, 0, swayL, swayTop, swayR);

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawSavannaBaobabChopHit(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const fx = new PixelGrid(24, 24);
  const p = PAL.savannaTree;
  const { dx } = getTreeChopRecoil(frame);

  out.ellipse(12, 19.5, 7.4, 3.2, [26, 20, 10, 92], true);
  paintSavannaBaobabBase(fg, 0, 0, dx, dx, dx);

  if (frame === 8 || frame === 9) {
    fg.set(9, 17, TREE_HEART_LIT);
    fg.set(10, 17, TREE_HEART_MID);
    fg.set(9, 18, TREE_HEART_LIT);
    fg.set(10, 18, TREE_HEART_MID);
    fg.set(11, 18, TREE_HEART_MID);
  } else if (frame === 10 || frame === 11) {
    fg.set(9, 18, TREE_HEART_MID);
    fg.set(10, 18, TREE_HEART_MID);
  }

  fg.outline(p.outline);
  paintTreeChopHitFx(fx, frame, p.hi, p.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawSavannaBaobabFall(frame: number): HTMLCanvasElement {
  const ox = -2;
  const oy = 4;
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const fx = new PixelGrid(32, 32);
  const p = PAL.savannaTree;

  const drawBaobabStump = () => {
    for (let y = 21; y <= 23; y++) {
      const r = y === 23 ? 3 : 2;
      for (let dx = -r; dx <= r; dx++) {
        fg.set(10 + dx, y, dx <= -r + 1 ? p.barkHi : dx >= r - 1 ? p.barkDark : p.bark);
      }
    }
    fg.set(6, 23, p.barkHi);
    fg.set(14, 23, p.barkDark);
    for (let x = 8; x <= 12; x++) {
      fg.set(x, 20, x <= 10 ? TREE_HEART_LIT : TREE_HEART_MID);
      fg.set(x, 21, x <= 9 ? TREE_HEART_LIT : TREE_HEART_MID);
    }
  };

  if (frame <= 7) {
    out.ellipse(10, 23.5, 7.4, 3.2, [26, 20, 10, 92], true);
    paintSavannaBaobabBase(fg, ox, oy, 0, 0, 0);
  } else if (frame === 8) {
    out.ellipse(10, 23.5, 7.4, 3.2, [26, 20, 10, 92], true);
    paintSavannaBaobabBase(fg, ox, oy, 1, 1, 1);
    fg.set(7, 22, [0, 0, 0, 0]);
    fg.set(8, 22, TREE_HEART_LIT);
    fg.set(9, 22, TREE_HEART_LIT);
    fg.set(10, 22, TREE_HEART_MID);
    fg.set(9, 21, TREE_HEART_LIT);
  } else if (frame <= 14) {
    const idx = frame - 9;
    const rad = (TREE_FALL_ANGLES[idx] * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    out.ellipse(11.5 + s * 6.8, 23.6 + s * 1.0, 7.4 + s * 2.5, 3.1, [26, 20, 10, 92], true);
    drawBaobabStump();

    // Thick heavy bottle trunk rotating onto right side
    const bx = 12.5 + s * 2.5;
    const by = 18.5 + s * 3.0;
    const tx = bx + s * 6.5;
    const ty = by - c * 6.0;
    for (let off = -2; off <= 2; off++) {
      const col = off <= -1 ? p.barkHi : off >= 1 ? p.barkDark : p.bark;
      fg.line(Math.round(bx), Math.round(by + off), Math.round(tx), Math.round(ty + off), col);
    }
    for (let off = -1; off <= 1; off++) {
      fg.set(Math.round(bx), Math.round(by + off), off <= 0 ? TREE_HEART_LIT : TREE_HEART_MID);
    }

    const rng = mulberry32(4421);
    const squash = 1 - s * 0.25;
    const topCx = tx + s * 4.5;
    const topCy = ty - c * 4.2;
    fg.blob(topCx - c * 4.2 + s * 0.4, topCy - s * 2.3 + c * 2.0, 4.0 * squash, 2.8, p, rng);
    fg.blob(topCx, topCy, 4.7 * squash, 3.1, p, rng);
    fg.blob(topCx + c * 4.2 + s * 1.2, topCy + s * 2.3 + c * 2.1, 3.9 * squash, 2.8, p, rng);
  } else {
    out.ellipse(10, 23.8, 6.0, 2.7, [26, 20, 10, 92], true);
    drawBaobabStump();
  }

  fg.outline(p.outline);
  paintTreeFallFx(fx, frame, p.hi, p.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function paintSavannaThornBase(
  fg: PixelGrid,
  ox: number,
  oy: number,
  s1 = 0,
  s2 = 0,
  podSwing = 0
): void {
  const rng = mulberry32(4789);
  const p = PAL.savannaTree;

  for (let y = 15; y <= 19; y++) {
    const lean = y < 17 ? Math.round(s1 * 0.3) : 0;
    fg.set(11 + ox + lean, y + oy, p.feverBark);
    fg.set(12 + ox + lean, y + oy, p.feverBarkDark);
  }
  fg.set(10 + ox, 19 + oy, p.feverBark);
  fg.set(13 + ox, 19 + oy, p.feverBarkDark);
  fg.line(11 + ox + Math.round(s1 * 0.3), 15 + oy, 8 + ox + s1, 13 + oy, p.feverBark);
  fg.line(12 + ox + Math.round(s1 * 0.3), 15 + oy, 15 + ox + s1, 13 + oy, p.feverBarkDark);
  fg.line(12 + ox + Math.round(s1 * 0.3), 14 + oy, 12 + ox + s2, 9 + oy, p.feverBark);

  fg.blob(7.8 + ox + s1, 12.0 + oy, 4.2, 2.7, p, rng);
  fg.blob(16.2 + ox + s1, 12.2 + oy, 4.2, 2.7, p, rng);
  fg.blob(12 + ox + s2, 7.8 + oy, 6.0, 3.4, p, rng);

  fg.set(6 + ox + s1 + podSwing, 14 + oy, p.barkDark);
  fg.set(17 + ox + s1 + podSwing, 14 + oy, p.barkDark);
  fg.set(10 + ox + s2 + podSwing, 11 + oy, p.barkDark);
}

function drawSavannaThorn(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const p = PAL.savannaTree;
  const t = (frame / 16) * Math.PI * 2;
  const s1 = Math.round(Math.sin(t) * 0.7);
  const s2 = Math.round(Math.sin(t - 0.8) * 1.0);
  const podSwing = Math.round(Math.sin(t * 2) * 0.65);

  out.ellipse(12, 19.4, 7.2, 3.1, [26, 20, 10, 86], true);
  paintSavannaThornBase(fg, 0, 0, s1, s2, podSwing);

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawSavannaThornChopHit(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const fx = new PixelGrid(24, 24);
  const p = PAL.savannaTree;
  const { dx } = getTreeChopRecoil(frame);

  out.ellipse(12, 19.4, 7.2, 3.1, [26, 20, 10, 86], true);
  paintSavannaThornBase(fg, 0, 0, dx, dx, dx);

  if (frame === 8 || frame === 9) {
    fg.set(11, 18, TREE_HEART_LIT);
    fg.set(12, 18, TREE_HEART_MID);
  } else if (frame === 10 || frame === 11) {
    fg.set(11, 18, TREE_HEART_MID);
  }

  fg.outline(p.outline);
  paintTreeChopHitFx(fx, frame, p.hi, p.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawSavannaThornFall(frame: number): HTMLCanvasElement {
  const ox = -2;
  const oy = 4;
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const fx = new PixelGrid(32, 32);
  const p = PAL.savannaTree;

  const drawThornStump = () => {
    for (let y = 22; y <= 23; y++) {
      fg.set(9, y, p.feverBark);
      fg.set(10, y, p.feverBarkDark);
    }
    fg.set(8, 23, p.feverBark);
    fg.set(11, 23, p.feverBarkDark);
    fg.set(9, 21, TREE_HEART_LIT);
    fg.set(10, 21, TREE_HEART_MID);
  };

  if (frame <= 7) {
    out.ellipse(10, 23.4, 7.2, 3.1, [26, 20, 10, 86], true);
    paintSavannaThornBase(fg, ox, oy, 0, 0, 0);
  } else if (frame === 8) {
    out.ellipse(10, 23.4, 7.2, 3.1, [26, 20, 10, 86], true);
    paintSavannaThornBase(fg, ox, oy, 1, 1, 1);
    fg.set(9, 22, TREE_HEART_LIT);
    fg.set(10, 22, TREE_HEART_MID);
  } else if (frame <= 14) {
    const idx = frame - 9;
    const rad = (TREE_FALL_ANGLES[idx] * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    out.ellipse(11.5 + s * 6.5, 23.5 + s * 1.0, 7.2 + s * 2.2, 3.0, [26, 20, 10, 86], true);
    drawThornStump();

    const bx = 12 + s * 2.0;
    const by = 20 + s * 2.5;
    const tx = bx + s * 6.0;
    const ty = by - c * 5.0;
    fg.line(Math.round(bx), Math.round(by), Math.round(tx), Math.round(ty), p.feverBark);
    fg.line(Math.round(bx), Math.round(by + 1), Math.round(tx), Math.round(ty + 1), p.feverBarkDark);
    fg.set(Math.round(bx), Math.round(by), TREE_HEART_LIT);
    fg.set(Math.round(bx), Math.round(by + 1), TREE_HEART_MID);

    const rng = mulberry32(4789);
    const squash = 1 - s * 0.25;
    const midX = (bx + tx) * 0.5 + s * 2.0;
    const midY = (by + ty) * 0.5 - c * 1.5;
    fg.blob(midX - c * 3.8, midY - s * 2.0, 4.0 * squash, 2.7, p, rng);
    fg.blob(midX + c * 3.8 + s * 0.8, midY + s * 2.1, 4.0 * squash, 2.7, p, rng);
    fg.blob(tx + s * 4.0, ty - c * 3.5, 5.6 * squash, 3.2, p, rng);
  } else {
    out.ellipse(9.8, 23.6, 4.8, 2.3, [26, 20, 10, 86], true);
    drawThornStump();
  }

  fg.outline(p.outline);
  paintTreeFallFx(fx, frame, p.hi, p.lit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

// =============================================================================
// DESERT TREES (Date Palm, Joshua Tree, Sage Mesquite — Sway, Chop Hit & Fall)
// =============================================================================

const DESERT_DATE_FRONDS = [
  { ang: -2.75, len: 6.8, phase: 0.1 },
  { ang: -2.0, len: 5.2, phase: 0.5 },
  { ang: -1.15, len: 5.5, phase: 0.9 },
  { ang: -0.35, len: 6.6, phase: 1.3 },
  { ang: 0.35, len: 6.8, phase: 1.7 },
  { ang: 1.2, len: 5.4, phase: 2.1 },
  { ang: 2.1, len: 5.2, phase: 2.5 },
  { ang: 2.9, len: 6.4, phase: 2.9 },
] as const;

function paintDesertDateRosette(
  fg: PixelGrid,
  topX: number,
  topY: number,
  t: number,
  rotRad = 0,
  frondScale = 1.0,
  swayAmp = 0.16,
  showDates = true
): void {
  const p = PAL.desertTree;
  if (showDates) {
    const cx = Math.round(topX);
    const cy = Math.round(topY);
    const dateSway = swayAmp > 0 ? Math.round(Math.sin(t) * 0.6) : 0;
    fg.set(cx - 2 + dateSway, cy + 2, p.dateLit);
    fg.set(cx - 1 + dateSway, cy + 2, p.dateDark);
    fg.set(cx - 2 + dateSway, cy + 3, p.dateDark);
    fg.set(cx + 2 + dateSway, cy + 2, p.dateLit);
    fg.set(cx + 3 + dateSway, cy + 2, p.dateDark);
    fg.set(cx + 2 + dateSway, cy + 3, p.dateDark);
  }
  for (const f of DESERT_DATE_FRONDS) {
    const wave = swayAmp > 0 ? Math.sin(t + f.phase) * swayAmp : 0;
    const len = f.len * frondScale;
    for (let s = 1; s <= len; s++) {
      const pr = s / len;
      const a = f.ang + rotRad + wave * pr + (Math.cos(f.ang) >= 0 ? 0.24 : -0.24) * pr * 0.48;
      const fx = Math.round(topX + Math.cos(a) * s);
      const fy = Math.round(topY + Math.sin(a) * s * 0.68);
      const col = pr < 0.32 ? p.frondHi : pr < 0.68 ? p.frondLit : p.frondMid;
      fg.set(fx, fy, col);
      if (pr < 0.88) {
        fg.set(fx, fy + 1, pr > 0.52 || Math.sin(a) > 0.2 ? p.frondDark : p.frondMid);
        if (Math.abs(Math.sin(a)) > 0.5 && pr > 0.22 && pr < 0.72) {
          fg.set(fx + (Math.cos(a) >= 0 ? 1 : -1), fy, p.frondLit);
        }
      }
    }
  }
  fg.set(Math.round(topX), Math.round(topY), p.palmBarkDark);
  fg.set(Math.round(topX) + 1, Math.round(topY), p.palmBark);
  fg.set(Math.round(topX), Math.round(topY) + 1, p.palmBarkDark);
}

function drawDesertDatePalm(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const p = PAL.desertTree;
  const t = (frame / 16) * Math.PI * 2;
  const sway = Math.sin(t) * 0.95;

  out.ellipse(12, 19.4, 7.2, 3.1, [28, 22, 12, 82], true);

  let topX = 12;
  let topY = 9;
  for (let i = 0; i <= 10; i++) {
    const pr = i / 10;
    const x = Math.round(11 + Math.sin(pr * 1.15) * 1.1 + sway * pr * 0.65);
    const y = 19 - i;
    fg.set(x, y, i % 2 === 0 ? p.palmBarkHi : p.palmBark);
    fg.set(x + 1, y, p.palmBark);
    fg.set(x + 2, y, p.palmBarkDark);
    if (i === 10) {
      topX = x + 1;
      topY = y;
    }
  }
  fg.set(10, 19, p.palmBark);
  fg.set(14, 19, p.palmBarkDark);
  paintDesertDateRosette(fg, topX, topY, t, 0, 1.0, 0.16, true);

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawDesertDatePalmChopHit(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const fx = new PixelGrid(24, 24);
  const p = PAL.desertTree;
  const { dx } = getTreeChopRecoil(frame);

  out.ellipse(12, 19.4, 7.2, 3.1, [28, 22, 12, 82], true);

  let topX = 12;
  let topY = 9;
  for (let i = 0; i <= 10; i++) {
    const pr = i / 10;
    const x = Math.round(11 + Math.sin(pr * 1.15) * 1.1 + dx * pr);
    const y = 19 - i;
    fg.set(x, y, i % 2 === 0 ? p.palmBarkHi : p.palmBark);
    fg.set(x + 1, y, p.palmBark);
    fg.set(x + 2, y, p.palmBarkDark);
    if (i === 10) {
      topX = x + 1;
      topY = y;
    }
  }
  fg.set(10, 19, p.palmBark);
  fg.set(14, 19, p.palmBarkDark);

  if (frame === 8 || frame === 9) {
    fg.set(11, 18, TREE_HEART_LIT);
    fg.set(12, 18, TREE_HEART_MID);
  } else if (frame === 10 || frame === 11) {
    fg.set(11, 18, TREE_HEART_MID);
  }

  paintDesertDateRosette(fg, topX, topY, 0, dx * 0.14, 1.0, 0, true);
  fg.outline(p.outline);
  paintTreeChopHitFx(fx, frame, p.frondHi, p.frondLit);
  if (frame === 9 || frame === 10) {
    fx.set(15, 19, p.dateLit);
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawDesertDatePalmFall(frame: number): HTMLCanvasElement {
  const ox = -2;
  const oy = 4;
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const fx = new PixelGrid(32, 32);
  const p = PAL.desertTree;

  const drawDatePalmStump = () => {
    for (let y = 22; y <= 23; y++) {
      fg.set(9, y, y % 2 === 0 ? p.palmBarkHi : p.palmBark);
      fg.set(10, y, p.palmBark);
      fg.set(11, y, p.palmBarkDark);
    }
    fg.set(8, 23, p.palmBark);
    fg.set(12, 23, p.palmBarkDark);
    fg.set(9, 21, TREE_HEART_LIT);
    fg.set(10, 21, TREE_HEART_MID);
    fg.set(11, 21, TREE_HEART_MID);
  };

  if (frame <= 7 || frame === 8) {
    const recoil = frame === 8 ? 1 : 0;
    out.ellipse(10, 23.4, 7.2, 3.1, [28, 22, 12, 82], true);
    let topX = 10;
    let topY = 13;
    for (let i = 0; i <= 10; i++) {
      const pr = i / 10;
      const x = Math.round(11 + Math.sin(pr * 1.15) * 1.1 + recoil * pr) + ox;
      const y = 19 - i + oy;
      fg.set(x, y, i % 2 === 0 ? p.palmBarkHi : p.palmBark);
      fg.set(x + 1, y, p.palmBark);
      fg.set(x + 2, y, p.palmBarkDark);
      if (i === 10) {
        topX = x + 1;
        topY = y;
      }
    }
    fg.set(10 + ox, 19 + oy, p.palmBark);
    fg.set(14 + ox, 19 + oy, p.palmBarkDark);
    if (frame === 8) {
      fg.set(9, 22, TREE_HEART_LIT);
      fg.set(10, 22, TREE_HEART_MID);
    }
    paintDesertDateRosette(fg, topX, topY, 0, recoil * 0.14, 1.0, 0, true);
  } else if (frame <= 14) {
    const idx = frame - 9;
    const rad = (TREE_FALL_ANGLES[idx] * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    out.ellipse(11.5 + s * 6.8, 23.5 + s * 0.9, 7.2 + s * 2.5, 3.0, [28, 22, 12, 82], true);
    drawDatePalmStump();

    const bx = 12 + s * 2.2;
    const by = 20 + s * 2.3;
    const trunkLen = 9.5 - s * 1.1;
    let hubX = bx;
    let hubY = by;
    for (let i = 0; i <= 9; i++) {
      const pr = i / 9;
      const lx = Math.sin(pr * 1.15) * 1.0;
      const ly = -pr * trunkLen;
      const x = Math.round(bx + lx * c - ly * s);
      const y = Math.round(by + lx * s + ly * c);
      fg.set(x, y, i % 2 === 0 ? p.palmBarkHi : p.palmBark);
      fg.set(x, y + 1, p.palmBark);
      fg.set(x, y + 2, p.palmBarkDark);
      if (i === 9) {
        hubX = x;
        hubY = y + 1;
      }
    }
    fg.set(Math.round(bx), Math.round(by), TREE_HEART_LIT);
    fg.set(Math.round(bx), Math.round(by + 1), TREE_HEART_MID);

    paintDesertDateRosette(fg, hubX, hubY, 0, rad * 0.85, 1.0 - s * 0.2, 0, true);
  } else {
    out.ellipse(10, 23.7, 4.9, 2.3, [28, 22, 12, 82], true);
    drawDatePalmStump();
  }

  fg.outline(p.outline);
  paintTreeFallFx(fx, frame, p.frondHi, p.frondLit);
  if (frame === 13 || frame === 14) {
    fx.set(24, 26, p.dateLit);
    fx.set(27, 25, p.dateDark);
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function paintJoshuaRosette(
  fg: PixelGrid,
  cx: number,
  cy: number,
  scale = 1.0,
  rotRad = 0,
  withBloom = false
): void {
  const p = PAL.desertTree;
  const blades = [
    { ang: -2.4, len: 3.2 },
    { ang: -1.75, len: 3.4 },
    { ang: -1.1, len: 3.4 },
    { ang: -0.45, len: 3.2 },
    { ang: 0.2, len: 2.9 },
    { ang: 2.95, len: 2.9 },
    { ang: 0.85, len: 2.5 },
    { ang: 2.25, len: 2.5 },
  ];
  for (const b of blades) {
    const a = b.ang + rotRad;
    const len = b.len * scale;
    for (let s = 1; s <= len; s++) {
      const pr = s / len;
      const bx = Math.round(cx + Math.cos(a) * s);
      const by = Math.round(cy + Math.sin(a) * s * 0.8);
      const col =
        pr > 0.72 ? p.yuccaHi : pr > 0.38 ? p.yuccaLit : Math.sin(a) > 0.3 ? p.yuccaDark : p.yuccaMid;
      fg.set(bx, by, col);
    }
  }
  fg.set(Math.round(cx), Math.round(cy), p.yuccaDark);
  fg.set(Math.round(cx), Math.round(cy) - 1, p.yuccaMid);
  if (withBloom) {
    const bx = Math.round(cx + Math.sin(rotRad) * 1.8);
    const by = Math.round(cy - 2 * Math.cos(rotRad));
    fg.set(bx, by, p.bloomGold);
    fg.set(bx, by - 1, p.bloom);
  }
}

function paintDesertJoshuaBase(
  fg: PixelGrid,
  ox: number,
  oy: number,
  swayL = 0,
  swayTop = 0,
  swayR = 0,
  trunkUpperDx = 0
): void {
  const p = PAL.desertTree;
  // Shaggy fibrous trunk
  for (let y = 12; y <= 19; y++) {
    const lean = y < 16 ? trunkUpperDx : 0;
    fg.set(11 + ox + lean, y + oy, y % 2 === 0 ? p.joshuaBarkHi : p.joshuaBark);
    fg.set(12 + ox + lean, y + oy, y % 2 === 1 ? p.joshuaBarkDark : p.joshuaBark);
  }
  fg.set(10 + ox, 19 + oy, p.joshuaBark);
  fg.set(13 + ox, 19 + oy, p.joshuaBarkDark);

  // Forking crooked arms
  const lx = 7 + ox + swayL;
  const ly = 9 + oy;
  fg.line(11 + ox + trunkUpperDx, 13 + oy, 8 + ox + Math.round(swayL * 0.5), 12 + oy, p.joshuaBark);
  fg.line(8 + ox + Math.round(swayL * 0.5), 12 + oy, lx, ly, p.joshuaBarkHi);
  fg.line(8 + ox + Math.round(swayL * 0.5), 13 + oy, lx + 1, ly + 1, p.joshuaBarkDark);

  const rx = 17 + ox + swayR;
  const ry = 9 + oy;
  fg.line(12 + ox + trunkUpperDx, 13 + oy, 15 + ox + Math.round(swayR * 0.5), 12 + oy, p.joshuaBarkDark);
  fg.line(15 + ox + Math.round(swayR * 0.5), 12 + oy, rx, ry, p.joshuaBark);
  fg.line(15 + ox + Math.round(swayR * 0.5), 13 + oy, rx - 1, ry + 1, p.joshuaBarkDark);

  const tx = 12 + ox + swayTop;
  const ty = 7 + oy;
  fg.line(12 + ox + trunkUpperDx, 12 + oy, tx, ty, p.joshuaBarkHi);
  fg.line(13 + ox + trunkUpperDx, 12 + oy, tx + 1, ty + 1, p.joshuaBarkDark);

  // Spiky yucca rosettes + desert crown blossoms
  paintJoshuaRosette(fg, lx, ly, 0.92, swayL * 0.12, true);
  paintJoshuaRosette(fg, rx, ry, 0.92, swayR * 0.12, false);
  paintJoshuaRosette(fg, tx, ty, 1.05, swayTop * 0.14, true);
}

function drawDesertJoshua(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const p = PAL.desertTree;
  const t = (frame / 16) * Math.PI * 2;
  const swayL = Math.round(Math.sin(t) * 0.7);
  const swayR = Math.round(Math.sin(t - 0.6) * 0.7);
  const swayTop = Math.round(Math.sin(t - 0.3) * 0.9);

  out.ellipse(12, 19.4, 6.8, 3.0, [28, 22, 12, 82], true);
  paintDesertJoshuaBase(fg, 0, 0, swayL, swayTop, swayR, Math.round(swayTop * 0.35));

  fg.outline(p.outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawDesertJoshuaChopHit(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const fx = new PixelGrid(24, 24);
  const p = PAL.desertTree;
  const { dx, trunkUpperDx } = getTreeChopRecoil(frame);

  out.ellipse(12, 19.4, 6.8, 3.0, [28, 22, 12, 82], true);
  paintDesertJoshuaBase(fg, 0, 0, dx, dx, dx, trunkUpperDx);

  if (frame === 8 || frame === 9) {
    fg.set(11, 18, TREE_HEART_LIT);
    fg.set(12, 18, TREE_HEART_MID);
  } else if (frame === 10 || frame === 11) {
    fg.set(11, 18, TREE_HEART_MID);
  }

  fg.outline(p.outline);
  paintTreeChopHitFx(fx, frame, p.yuccaHi, p.yuccaLit);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawDesertJoshuaFall(frame: number): HTMLCanvasElement {
  const ox = -2;
  const oy = 4;
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const fx = new PixelGrid(32, 32);
  const p = PAL.desertTree;

  const drawJoshuaStump = () => {
    for (let y = 22; y <= 23; y++) {
      fg.set(9, y, y % 2 === 0 ? p.joshuaBarkHi : p.joshuaBark);
      fg.set(10, y, p.joshuaBarkDark);
    }
    fg.set(8, 23, p.joshuaBark);
    fg.set(11, 23, p.joshuaBarkDark);
    fg.set(9, 21, TREE_HEART_LIT);
    fg.set(10, 21, TREE_HEART_MID);
  };

  if (frame <= 7) {
    out.ellipse(10, 23.4, 6.8, 3.0, [28, 22, 12, 82], true);
    paintDesertJoshuaBase(fg, ox, oy, 0, 0, 0, 0);
  } else if (frame === 8) {
    out.ellipse(10, 23.4, 6.8, 3.0, [28, 22, 12, 82], true);
    paintDesertJoshuaBase(fg, ox, oy, 1, 1, 1, 1);
    fg.set(9, 22, TREE_HEART_LIT);
    fg.set(10, 22, TREE_HEART_MID);
  } else if (frame <= 14) {
    const idx = frame - 9;
    const rad = (TREE_FALL_ANGLES[idx] * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    out.ellipse(11.5 + s * 6.5, 23.5 + s * 0.9, 6.8 + s * 2.4, 2.9, [28, 22, 12, 82], true);
    drawJoshuaStump();

    // Rotate base->fork->3 arms smoothly around cut pivot
    const bx = 11.8 + s * 2.2;
    const by = 20.5 + s * 2.2;
    const rotPt = (lx: number, ly: number): [number, number] => [
      bx + lx * c - ly * s,
      by + lx * s + ly * c,
    ];
    const [fxPt, fyPt] = rotPt(0, -5.0);
    const [lxPt, lyPt] = rotPt(-4.2, -8.5);
    const [rxPt, ryPt] = rotPt(4.2, -8.5);
    const [txPt, tyPt] = rotPt(0, -10.5);

    fg.line(Math.round(bx), Math.round(by), Math.round(fxPt), Math.round(fyPt), p.joshuaBarkHi);
    fg.line(Math.round(bx), Math.round(by + 1), Math.round(fxPt), Math.round(fyPt + 1), p.joshuaBarkDark);
    fg.set(Math.round(bx), Math.round(by), TREE_HEART_LIT);
    fg.set(Math.round(bx), Math.round(by + 1), TREE_HEART_MID);

    fg.line(Math.round(fxPt), Math.round(fyPt), Math.round(lxPt), Math.round(lyPt), p.joshuaBark);
    fg.line(Math.round(fxPt), Math.round(fyPt), Math.round(rxPt), Math.round(ryPt), p.joshuaBarkDark);
    fg.line(Math.round(fxPt), Math.round(fyPt), Math.round(txPt), Math.round(tyPt), p.joshuaBarkHi);

    const rScale = 1.0 - s * 0.2;
    paintJoshuaRosette(fg, lxPt, lyPt, rScale * 0.9, rad * 0.85, true);
    paintJoshuaRosette(fg, rxPt, ryPt, rScale * 0.9, rad * 0.85, false);
    paintJoshuaRosette(fg, txPt, tyPt, rScale, rad * 0.85, true);
  } else {
    out.ellipse(9.8, 23.6, 4.7, 2.3, [28, 22, 12, 82], true);
    drawJoshuaStump();
  }

  fg.outline(p.outline);
  paintTreeFallFx(fx, frame, p.yuccaHi, p.yuccaLit);
  if (frame === 13 || frame === 14) {
    fx.set(24, 24, p.bloomGold);
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function paintDesertMesquiteBase(
  fg: PixelGrid,
  ox: number,
  oy: number,
  s1 = 0,
  s2 = 0,
  trunkUpperDx = 0
): void {
  const rng = mulberry32(5209);
  const p = PAL.desertTree;

  // Low twisted desert mesquite trunk & flared root base
  for (let y = 15; y <= 19; y++) {
    const lean = y < 17 ? trunkUpperDx : 0;
    fg.set(11 + ox + lean, y + oy, p.barkHi);
    fg.set(12 + ox + lean, y + oy, p.bark);
    fg.set(13 + ox + lean, y + oy, p.barkDark);
  }
  fg.set(9 + ox, 19 + oy, p.barkHi);
  fg.set(10 + ox, 19 + oy, p.bark);
  fg.set(14 + ox, 19 + oy, p.barkDark);

  // Spreading crooked boughs
  fg.line(11 + ox + trunkUpperDx, 15 + oy, 7 + ox + s1, 13 + oy, p.bark);
  fg.line(13 + ox + trunkUpperDx, 15 + oy, 16 + ox + s1, 13 + oy, p.barkDark);
  fg.line(12 + ox + trunkUpperDx, 14 + oy, 12 + ox + s2, 10 + oy, p.barkHi);

  // Airy dusty arid-sage desert canopy
  fg.blob(7.6 + ox + s1, 11.4 + oy, 4.6, 3.0, p, rng);
  fg.blob(16.4 + ox + s1, 11.5 + oy, 4.5, 2.9, p, rng);
  fg.blob(12 + ox + s2, 8.6 + oy, 5.8, 3.5, p, rng);
  fg.blob(10 + ox + s2, 10.6 + oy, 4.2, 2.8, p, rng);
  fg.blob(14.5 + ox + s2, 10.4 + oy, 4.0, 2.7, p, rng);

  // Warm golden desert blossoms
  fg.set(7 + ox + s1, 10 + oy, p.flowerHi);
  fg.set(11 + ox + s2, 7 + oy, p.flower);
  fg.set(14 + ox + s2, 9 + oy, p.flowerHi);
  fg.set(17 + ox + s1, 11 + oy, p.flower);
}

function drawDesertMesquite(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const p = PAL.desertTree;
  const t = (frame / 16) * Math.PI * 2;
  const s1 = Math.round(Math.sin(t) * 0.7);
  const s2 = Math.round(Math.sin(t - 0.5) * 0.95);

  out.ellipse(12, 19.4, 8.0, 3.3, [28, 22, 12, 82], true);
  paintDesertMesquiteBase(fg, 0, 0, s1, s2, Math.round(s1 * 0.4));

  fg.outline(p.outline);

  const by = 14 + Math.floor((frame / 16) * 6);
  const bx = 17 + Math.round(Math.sin(t * 2) * 1.1);
  fg.set(bx, by, frame % 2 === 0 ? p.hi : p.flowerHi);

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawDesertMesquiteChopHit(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const fx = new PixelGrid(24, 24);
  const p = PAL.desertTree;
  const { dx, trunkUpperDx } = getTreeChopRecoil(frame);

  out.ellipse(12, 19.4, 8.0, 3.3, [28, 22, 12, 82], true);
  paintDesertMesquiteBase(fg, 0, 0, dx, dx, trunkUpperDx);

  if (frame === 8 || frame === 9) {
    fg.set(11, 18, TREE_HEART_LIT);
    fg.set(12, 18, TREE_HEART_MID);
  } else if (frame === 10 || frame === 11) {
    fg.set(11, 18, TREE_HEART_MID);
  }

  fg.outline(p.outline);
  paintTreeChopHitFx(fx, frame, p.hi, p.lit);
  if (frame === 9 || frame === 10) {
    fx.set(16, 17, p.flowerHi);
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
  return res;
}

function drawDesertMesquiteFall(frame: number): HTMLCanvasElement {
  const ox = -2;
  const oy = 4;
  const out = new PixelGrid(32, 32);
  const fg = new PixelGrid(32, 32);
  const fx = new PixelGrid(32, 32);
  const p = PAL.desertTree;

  const drawMesquiteStump = () => {
    for (let y = 22; y <= 23; y++) {
      fg.set(9, y, p.barkHi);
      fg.set(10, y, p.bark);
      fg.set(11, y, p.barkDark);
    }
    fg.set(7, 23, p.barkHi);
    fg.set(8, 23, p.bark);
    fg.set(12, 23, p.barkDark);
    fg.set(9, 21, TREE_HEART_LIT);
    fg.set(10, 21, TREE_HEART_MID);
    fg.set(11, 21, TREE_HEART_MID);
  };

  if (frame <= 7) {
    out.ellipse(10, 23.4, 8.0, 3.3, [28, 22, 12, 82], true);
    paintDesertMesquiteBase(fg, ox, oy, 0, 0, 0);
  } else if (frame === 8) {
    out.ellipse(10, 23.4, 8.0, 3.3, [28, 22, 12, 82], true);
    paintDesertMesquiteBase(fg, ox, oy, 1, 1, 1);
    fg.set(9, 22, [0, 0, 0, 0]);
    fg.set(10, 22, TREE_HEART_LIT);
    fg.set(11, 22, TREE_HEART_MID);
    fg.set(10, 21, TREE_HEART_LIT);
  } else if (frame <= 14) {
    const idx = frame - 9;
    const rad = (TREE_FALL_ANGLES[idx] * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    out.ellipse(11.5 + s * 6.8, 23.5 + s * 1.0, 8.0 + s * 2.2, 3.1, [28, 22, 12, 82], true);
    drawMesquiteStump();

    const bx = 12 + s * 2.1;
    const by = 20 + s * 2.4;
    const tx = bx + s * 5.2;
    const ty = by - c * 4.5;
    fg.line(Math.round(bx), Math.round(by), Math.round(tx), Math.round(ty), p.barkHi);
    fg.line(Math.round(bx), Math.round(by + 1), Math.round(tx), Math.round(ty + 1), p.bark);
    fg.line(Math.round(bx), Math.round(by + 2), Math.round(tx), Math.round(ty + 2), p.barkDark);
    fg.set(Math.round(bx), Math.round(by), TREE_HEART_LIT);
    fg.set(Math.round(bx), Math.round(by + 1), TREE_HEART_MID);

    const rng = mulberry32(5209);
    const squash = 1 - s * 0.28;
    const cx = tx + s * 3.8;
    const cy = ty - c * 3.5 + s * 0.4;
    fg.blob(cx - c * 4.2, cy - s * 2.2, 4.4 * squash, 2.9, p, rng);
    fg.blob(cx + c * 4.2 + s * 1.2, cy + s * 2.1, 4.3 * squash, 2.8, p, rng);
    fg.blob(cx + s * 2.2, cy - c * 2.2, 5.5 * squash, 3.3, p, rng);
    fg.set(Math.round(cx), Math.round(cy - 1), p.flowerHi);
    fg.set(Math.round(cx + s * 3), Math.round(cy + 1), p.flower);
  } else {
    out.ellipse(10, 23.7, 5.2, 2.4, [28, 22, 12, 82], true);
    drawMesquiteStump();
  }

  fg.outline(p.outline);
  paintTreeFallFx(fx, frame, p.hi, p.lit);
  if (frame === 13 || frame === 14) {
    fx.set(27, 25, p.flowerHi);
  }

  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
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

function shadeBushUndersideRim60(
  fg: PixelGrid,
  dark: RGBA,
  mid: RGBA,
  xMin = 3,
  xMax = 12,
  yMin = 10
): void {
  for (let x = xMin; x <= xMax; x++) {
    let bottomY = -1;
    for (let y = 14; y >= yMin; y--) {
      const idx = (y * fg.w + x) * 4;
      if (fg.data[idx + 3] > 180) {
        bottomY = y;
        break;
      }
    }
    if (bottomY >= yMin) {
      fg.set(x, bottomY, dark);
      if (bottomY - 1 >= yMin && x >= xMin + 1 && x <= xMax - 1) {
        const idxAbove = ((bottomY - 1) * fg.w + x) * 4;
        // Soften bright specks near the curved lower overhang into shaded mid/dark
        if (fg.data[idxAbove] === dark[0] && fg.data[idxAbove + 1] === dark[1]) continue;
        if (Math.abs(x - 8) <= 3 && bottomY >= 11) {
          fg.set(x, bottomY - 1, mid);
        }
      }
    }
  }
}

function paintBushCanopy60(
  fg: PixelGrid,
  pal: { dark: RGBA; mid: RGBA; lit: RGBA; hi: RGBA },
  rng: () => number,
  midDx: number,
  crownDx: number,
  dy: number,
  options?: {
    rxBase?: number;
    ryBase?: number;
    rxCrown?: number;
    ryCrown?: number;
    cyBase?: number;
    cyCrown?: number;
  }
): void {
  const rxBase = options?.rxBase ?? 5.0;
  const ryBase = options?.ryBase ?? 2.8;
  const cyBase = options?.cyBase ?? 9.5;
  const rxCrown = options?.rxCrown ?? 4.0;
  const ryCrown = options?.ryCrown ?? 2.6;
  const cyCrown = options?.cyCrown ?? 6.2;

  // Anchored 60° lower-front & perimeter skirt (kept in mid/dark tones so top crown owns the sun crest)
  const skirtPal = { dark: pal.dark, mid: pal.dark, lit: pal.mid, hi: pal.mid };
  fg.blob(8, cyBase, rxBase, ryBase, skirtPal, rng);
  fg.blob(8.0 + Math.round(midDx * 0.5), cyBase + 0.5, rxBase * 0.72, ryBase * 0.72, skirtPal, rng);

  // Left & right mid-canopy cushions catching mid/lit light on their upper shoulders
  fg.blob(5.4 + midDx, 7.7 + dy, rxBase * 0.62, ryBase * 0.84, pal, rng);
  fg.blob(10.6 + midDx, 8.0 + dy, rxBase * 0.60, ryBase * 0.80, {
    dark: pal.dark,
    mid: pal.mid,
    lit: pal.lit,
    hi: pal.lit,
  }, rng);

  // Shaded curved 60° underside rim before stamping the sunlit top crown
  shadeBushUndersideRim60(fg, pal.dark, pal.mid, 3, 12, 10);

  // Prominent sunlit 60° overhead crown cap overlapping the mid canopy
  fg.blob(7.7 + crownDx, cyCrown + dy, rxCrown, ryCrown, pal, rng);
  // Crisp top-left crown highlight cluster catching 60° overhead sun
  fg.set(6 + crownDx, Math.round(cyCrown - 1 + dy), pal.hi);
  fg.set(7 + crownDx, Math.round(cyCrown - 1 + dy), pal.hi);
  fg.set(8 + crownDx, Math.round(cyCrown + dy), pal.lit);
}

function drawBushSprite(type: string, frame = 0, seed = 900): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const rng = mulberry32(seed);
  const t = (frame / 16) * Math.PI * 2;
  const midDx = Math.round(Math.sin(t - 0.45) * 0.45);
  const crownDx = Math.round(Math.sin(t) * 0.85);
  const dy = Math.round(Math.cos(t * 2) * 0.25);

  // Broad 60° oblique cast shadow + tighter contact occlusion under front rim
  out.ellipse(8.2, 11.4, 5.2, 2.5, [14, 20, 14, 78], true);
  out.ellipse(8.0, 11.7, 4.1, 1.7, [10, 16, 10, 52], true);

  if (type === 'dry') {
    const dryPal = {
      dark: PAL.bush.dryDark,
      mid: PAL.bush.dryMid,
      lit: PAL.bush.dryLit,
      hi: PAL.bush.dryLit,
    };
    paintBushCanopy60(fg, dryPal, rng, midDx, crownDx, dy, {
      rxBase: 4.5,
      ryBase: 2.7,
      rxCrown: 3.6,
      ryCrown: 2.4,
    });
    fg.set(7, 12, PAL.bush.dryDark);
    fg.set(8, 12, PAL.bush.dryDark);
  } else {
    paintBushCanopy60(fg, PAL.bush, rng, midDx, crownDx, dy);
  }

  if (type === 'flower') {
    fg.set(6 + crownDx, 5 + dy, PAL.grass.flower1);
    fg.set(10 + crownDx, 6 + dy, PAL.grass.flower2);
    fg.set(7 + midDx, 8 + dy, PAL.grass.flower3);
  } else if (type === 'red' || type === 'blue' || type === 'gold') {
    const c = type === 'red' ? PAL.bush.red : type === 'blue' ? PAL.bush.blue : PAL.bush.gold;
    const hi = type === 'red' ? PAL.bush.redHi : type === 'blue' ? PAL.bush.blueHi : PAL.bush.goldHi;
    const glint = frame % 8 === 0 || frame % 8 === 1;
    // Staggered across the 60° top & upper-front hemisphere of the crown
    const pts: Array<[number, number, number]> = [
      [6, 5, crownDx],
      [10, 6, crownDx],
      [8, 7, crownDx],
      [5, 8, midDx],
      [10, 9, midDx],
    ];
    pts.forEach(([bx, by, sx], i) => {
      fg.set(bx + sx, by + dy, glint && i === frame >> 2 ? hi : c);
    });
  } else if (type === 'rock') {
    fg.blob(10, 10.8, 2.4, 1.8, PAL.stone, rng);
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
  const midDx = Math.round(Math.sin(t - 0.45) * 0.45);
  const crownDx = Math.round(Math.sin(t) * 0.85);
  const dy = Math.round(Math.cos(t * 2) * 0.25);

  out.ellipse(8.2, 11.4, 5.2, 2.5, [16, 18, 14, 76], true);
  out.ellipse(8.0, 11.7, 4.1, 1.7, [12, 14, 10, 50], true);

  if (biome === 'savanna') {
    const p = PAL.biomeBush.savanna;
    const rng = mulberry32(6101);
    const skirtPal = { dark: p.dark, mid: p.dark, lit: p.mid, hi: p.mid };
    // Broad 60° flat-topped acacia scrub crown overhanging a tiny tucked woody root fork
    fg.blob(8.0, 9.7, 4.3, 2.2, skirtPal, rng);
    fg.blob(5.1 + midDx, 8.1 + dy, 2.8, 2.0, p, rng);
    fg.blob(10.9 + midDx, 8.3 + dy, 2.8, 2.0, {
      dark: p.dark,
      mid: p.mid,
      lit: p.lit,
      hi: p.lit,
    }, rng);
    shadeBushUndersideRim60(fg, p.dark, p.mid, 4, 11, 10);
    // Tucked foreshortened woody base right under the front lip (no side-view tall sticks)
    fg.set(7, 12, p.twig);
    fg.set(8, 12, p.twig);
    // Wide sunlit upper acacia pad viewed from 60° above
    fg.blob(7.9 + crownDx, 6.4 + dy, 4.7, 2.3, p, rng);
    const glint = frame % 8 < 2;
    fg.set(6 + crownDx, 5 + dy, glint ? p.glint : p.hi);
    fg.set(9 + crownDx, 6 + dy, glint ? p.glint : p.hi);
    fg.set(10 + crownDx, 5 + dy, p.lit);
    fg.outline(p.outline);
  } else if (biome === 'desert') {
    const p = PAL.biomeBush.desert;
    const rng = mulberry32(6203);
    paintBushCanopy60(fg, p, rng, midDx, crownDx, dy, {
      rxBase: 4.6,
      ryBase: 2.7,
      rxCrown: 3.7,
      ryCrown: 2.5,
      cyBase: 9.4,
      cyCrown: 6.2,
    });
    // Tiny gnarled woody root knot tucked under the front-center overhang
    fg.set(7, 12, p.wood);
    fg.set(8, 12, p.wood);
    fg.set(8, 11, p.wood);
    const bloom = frame % 8 < 3;
    // Marigold blooms perched across the sunlit upper crown hemisphere
    fg.set(6 + crownDx, 5 + dy, bloom ? p.flowerHi : p.flower);
    fg.set(10 + crownDx, 6 + dy, bloom ? p.flowerHi : p.flower);
    fg.set(7 + midDx, 8 + dy, bloom ? p.flower : p.flowerHi);
    fg.set(10 + midDx, 9 + dy, p.flower);
    fg.outline(p.outline);
  } else if (biome === 'snow') {
    const p = PAL.biomeBush.snow;
    const rng = mulberry32(6307);
    paintBushCanopy60(fg, p, rng, midDx, crownDx, dy);
    // Broad 60° top-down snow blanket clinging cleanly across the upper crown cap
    fg.ellipse(7.7 + crownDx, 5.9 + dy, 3.8, 2.2, p.snowMid);
    fg.ellipse(7.3 + crownDx, 5.3 + dy, 3.0, 1.6, p.snowLit);
    // Scalloped shaded lower snow lip along the front of the crown
    fg.set(5 + crownDx, 7 + dy, p.snowDark);
    fg.set(8 + crownDx, 8 + dy, p.snowDark);
    fg.set(10 + crownDx, 7 + dy, p.snowDark);
    fg.outline(p.outline);
    // Gentle falling frost motes
    const fy1 = 7 + Math.floor((frame / 16) * 6);
    if (frame % 4 < 3) out.blend(4 + crownDx, fy1, [238, 247, 255, 195]);
    if (frame > 7) out.blend(12 + crownDx, 8 + Math.floor(((frame - 7) / 9) * 5), [205, 226, 242, 180]);
  } else {
    const p = PAL.biomeBush.autumn;
    const rng = mulberry32(6409);
    paintBushCanopy60(fg, p, rng, midDx, crownDx, dy);
    const glint = frame % 8 < 2;
    const pts: Array<[number, number, number]> = [
      [6, 5, crownDx],
      [10, 6, crownDx],
      [8, 7, crownDx],
      [5, 8, midDx],
      [10, 9, midDx],
    ];
    pts.forEach(([bx, by, sx], i) => {
      fg.set(bx + sx, by + dy, glint && i === frame >> 2 ? p.berryHi : p.berry);
    });
    fg.outline(p.outline);
    const ly = 9 + Math.floor((frame / 16) * 4);
    fg.set(13 + crownDx, ly, frame % 2 === 0 ? p.hi : p.lit);
  }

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

// =============================================================================
// GROUNDCOVER & UNDERGROWTH — 60° Top-Down Detailed 4x4 Variation Sheets
// =============================================================================

function mergeShadowAndFg(out: PixelGrid, fg: PixelGrid): HTMLCanvasElement {
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

// 1. veg_grass_{plains,birch}_meadow_4x4 — Lush fanned 60° top-down meadow tufts with crisp root occlusion & sunlit tips
function drawPlainsMeadowGrass(
  variant: number,
  biome: 'plains' | 'birch' = 'plains'
): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const root = biome === 'birch' ? hex('#1c4f34') : hex('#2d611f');
  const dark = biome === 'birch' ? hex('#276b45') : hex('#3d7d28');
  const mid = biome === 'birch' ? hex('#3a8f5b') : hex('#58a334');
  const lit = biome === 'birch' ? hex('#5ec272') : hex('#79c944');
  const tip = biome === 'birch' ? hex('#8fe382') : hex('#a4e356');

  type Blade = {
    dx: number;
    dy?: number;
    h: number;
    lean?: number;
    wide?: boolean;
    bright?: boolean;
  };

  const paintCurvedBlade = (
    cx: number,
    cy: number,
    b: Blade,
    frontPass: boolean
  ) => {
    const bx = cx + b.dx;
    const by = cy + (b.dy ?? 0);
    const lean = b.lean ?? 0;
    const tx = bx + lean;
    const ty = by - b.h;
    const midX = bx + Math.round(lean * 0.35);
    const midY = by - Math.floor(b.h * 0.5);

    // Tapered 2px lower/mid thickness on fuller blades so tufts never look like 1px toothpicks
    if (b.wide && b.h >= 3) {
      const widenDir = lean < 0 ? 1 : -1;
      fg.line(bx + widenDir, by, midX + widenDir, midY, frontPass ? mid : dark);
      fg.set(bx + widenDir, by, root);
    }

    // Lower stalk -> mid -> sunlit tip
    fg.line(bx, by, midX, midY, frontPass ? mid : dark);
    fg.line(midX, midY, tx, ty, frontPass ? lit : mid);
    fg.set(bx, by, frontPass ? dark : root);

    if (b.h >= 4) {
      fg.set(midX, midY, frontPass ? lit : mid);
      fg.set(tx, ty + 1, b.bright ? lit : mid);
    }
    fg.set(tx, ty, b.bright ? tip : lit);
  };

  const paintTuft = (cx: number, cy: number, rx: number, blades: Blade[]) => {
    const halfW = Math.max(1, Math.floor(rx * 0.65));
    // Crisp root-pocket occlusion directly beneath tuft center (no blurry alpha halo)
    fg.line(cx - halfW, cy, cx + halfW, cy, root);
    if (halfW >= 2) {
      fg.line(cx - halfW + 1, cy + 1, cx + halfW - 1, cy + 1, dark);
    }

    const backBlades = blades.filter((b) => (b.dy ?? 0) <= 0);
    const frontBlades = blades.filter((b) => (b.dy ?? 0) > 0);

    backBlades.forEach((b) => paintCurvedBlade(cx, cy, b, false));
    // Warm mid-core cluster tying back and front blades together
    fg.line(cx - Math.max(1, halfW - 1), cy, cx + Math.max(1, halfW - 1), cy, dark);
    frontBlades.forEach((b) => paintCurvedBlade(cx, cy, b, true));
  };

  const recipes: Array<() => void> = [
    // 0: full 7-blade fanned meadow crown
    () =>
      paintTuft(8, 12, 4.2, [
        { dx: -3, dy: 0, h: 3, lean: -2 },
        { dx: -2, dy: -1, h: 4, lean: -1, wide: true, bright: true },
        { dx: 0, dy: -1, h: 5, wide: true, bright: true },
        { dx: 2, dy: -1, h: 4, lean: 1, wide: true },
        { dx: 3, dy: 0, h: 3, lean: 2, bright: true },
        { dx: -1, dy: 1, h: 3, lean: -1, bright: true },
        { dx: 1, dy: 1, h: 3, lean: 1 },
      ]),
    // 1: twin lush fanned tufts (back-left + front-right)
    () => {
      paintTuft(5, 8, 2.4, [
        { dx: -1, dy: 0, h: 3, lean: -1 },
        { dx: 0, dy: -1, h: 4, wide: true, bright: true },
        { dx: 2, dy: 0, h: 3, lean: 1 },
        { dx: 0, dy: 1, h: 2, bright: true },
      ]);
      paintTuft(10, 12, 2.9, [
        { dx: -2, dy: 0, h: 3, lean: -1 },
        { dx: 0, dy: -1, h: 4, wide: true, bright: true },
        { dx: 2, dy: 0, h: 3, lean: 1, bright: true },
        { dx: -1, dy: 1, h: 2, bright: true },
        { dx: 1, dy: 1, h: 2 },
      ]);
    },
    // 2: twin lush fanned tufts (back-right + front-left)
    () => {
      paintTuft(10, 8, 2.4, [
        { dx: -2, dy: 0, h: 3, lean: -1 },
        { dx: 0, dy: -1, h: 4, wide: true, bright: true },
        { dx: 1, dy: 0, h: 3, lean: 1 },
        { dx: 0, dy: 1, h: 2 },
      ]);
      paintTuft(5, 12, 2.9, [
        { dx: -2, dy: 0, h: 3, lean: -1, bright: true },
        { dx: 0, dy: -1, h: 4, wide: true, bright: true },
        { dx: 2, dy: 0, h: 3, lean: 1 },
        { dx: -1, dy: 1, h: 2 },
        { dx: 1, dy: 1, h: 2, bright: true },
      ]);
    },
    // 3: wind-swept right meadow fan
    () =>
      paintTuft(7, 12, 4.0, [
        { dx: -2, dy: 0, h: 3, lean: 0 },
        { dx: -1, dy: -1, h: 4, lean: 1, wide: true, bright: true },
        { dx: 1, dy: -1, h: 5, lean: 2, wide: true, bright: true },
        { dx: 3, dy: 0, h: 3, lean: 2 },
        { dx: 0, dy: 1, h: 3, lean: 1, bright: true },
        { dx: 2, dy: 1, h: 2, lean: 1 },
      ]),
    // 4: wind-swept left meadow fan
    () =>
      paintTuft(9, 12, 4.0, [
        { dx: -3, dy: 0, h: 3, lean: -2 },
        { dx: -1, dy: -1, h: 5, lean: -2, wide: true, bright: true },
        { dx: 1, dy: -1, h: 4, lean: -1, wide: true },
        { dx: 2, dy: 0, h: 3, lean: 0, bright: true },
        { dx: -2, dy: 1, h: 2, lean: -1 },
        { dx: 0, dy: 1, h: 3, lean: -1, bright: true },
      ]),
    // 5: 3-point clustered meadow turf triangle
    () => {
      paintTuft(8, 7, 2.2, [
        { dx: -1, dy: 0, h: 3, lean: -1 },
        { dx: 0, dy: 0, h: 3, wide: true, bright: true },
        { dx: 1, dy: 0, h: 3, lean: 1 },
      ]);
      paintTuft(5, 12, 2.3, [
        { dx: -1, dy: 0, h: 3, lean: -1, bright: true },
        { dx: 0, dy: 0, h: 3, wide: true },
        { dx: 1, dy: 0, h: 2, lean: 1, bright: true },
      ]);
      paintTuft(11, 12, 2.3, [
        { dx: -1, dy: 0, h: 2, lean: -1 },
        { dx: 0, dy: 0, h: 3, wide: true, bright: true },
        { dx: 1, dy: 0, h: 3, lean: 1 },
      ]);
    },
    // 6: broad low ground-hugging clover-turf cushion
    () =>
      paintTuft(8, 12, 4.8, [
        { dx: -4, dy: 0, h: 2, lean: -1, bright: true },
        { dx: -2, dy: -1, h: 3, lean: -1, wide: true },
        { dx: 0, dy: -1, h: 3, wide: true, bright: true },
        { dx: 2, dy: -1, h: 3, lean: 1, wide: true },
        { dx: 4, dy: 0, h: 2, lean: 1, bright: true },
        { dx: -2, dy: 1, h: 2, bright: true },
        { dx: 0, dy: 1, h: 2 },
        { dx: 2, dy: 1, h: 2, bright: true },
      ]),
    // 7: tall central spire with flared side wings
    () =>
      paintTuft(8, 12, 3.8, [
        { dx: -3, dy: 0, h: 3, lean: -2 },
        { dx: -1, dy: -1, h: 4, lean: -1, wide: true },
        { dx: 0, dy: -1, h: 6, wide: true, bright: true },
        { dx: 2, dy: -1, h: 4, lean: 1, wide: true },
        { dx: 3, dy: 0, h: 3, lean: 2 },
        { dx: -1, dy: 1, h: 2, bright: true },
        { dx: 1, dy: 1, h: 2, bright: true },
      ]),
    // 8: paired balanced 4-blade rosettes
    () => {
      paintTuft(5, 11, 2.3, [
        { dx: -1, dy: 0, h: 3, lean: -1 },
        { dx: 0, dy: -1, h: 4, wide: true, bright: true },
        { dx: 1, dy: 0, h: 3, lean: 1 },
        { dx: 0, dy: 1, h: 2, bright: true },
      ]);
      paintTuft(11, 11, 2.3, [
        { dx: -1, dy: 0, h: 3, lean: -1 },
        { dx: 0, dy: -1, h: 4, wide: true, bright: true },
        { dx: 1, dy: 0, h: 3, lean: 1 },
        { dx: 0, dy: 1, h: 2, bright: true },
      ]);
    },
    // 9: lush wide meadow band
    () =>
      paintTuft(8, 12, 4.6, [
        { dx: -3, dy: 0, h: 3, lean: -2 },
        { dx: -1, dy: -1, h: 4, lean: -1, wide: true, bright: true },
        { dx: 1, dy: -1, h: 4, lean: 1, wide: true, bright: true },
        { dx: 3, dy: 0, h: 3, lean: 2 },
        { dx: -2, dy: 1, h: 2, lean: -1, bright: true },
        { dx: 0, dy: 1, h: 3, bright: true },
        { dx: 2, dy: 1, h: 2, lean: 1 },
      ]),
    // 10: tall-left + low-right nested pair
    () => {
      paintTuft(6, 11, 2.7, [
        { dx: -2, dy: 0, h: 3, lean: -1, bright: true },
        { dx: 0, dy: -1, h: 5, wide: true, bright: true },
        { dx: 2, dy: 0, h: 3, lean: 1 },
        { dx: 0, dy: 1, h: 2 },
      ]);
      paintTuft(11, 13, 2.0, [
        { dx: -1, dy: 0, h: 2, lean: -1, bright: true },
        { dx: 0, dy: 0, h: 3, wide: true },
        { dx: 1, dy: 0, h: 2, lean: 1 },
      ]);
    },
    // 11: low-left + tall-right nested pair
    () => {
      paintTuft(5, 13, 2.0, [
        { dx: -1, dy: 0, h: 2, lean: -1 },
        { dx: 0, dy: 0, h: 3, wide: true, bright: true },
        { dx: 1, dy: 0, h: 2, lean: 1 },
      ]);
      paintTuft(10, 11, 2.7, [
        { dx: -2, dy: 0, h: 3, lean: -1 },
        { dx: 0, dy: -1, h: 5, wide: true, bright: true },
        { dx: 2, dy: 0, h: 3, lean: 1, bright: true },
        { dx: 0, dy: 1, h: 2 },
      ]);
    },
    // 12: deep two-tier 60° turf bank
    () =>
      paintTuft(8, 12, 4.1, [
        { dx: -3, dy: -1, h: 3, lean: -2 },
        { dx: -1, dy: -1, h: 4, wide: true, bright: true },
        { dx: 1, dy: -1, h: 4, wide: true },
        { dx: 3, dy: -1, h: 3, lean: 2 },
        { dx: -2, dy: 1, h: 3, lean: -1, bright: true },
        { dx: 0, dy: 1, h: 3, bright: true },
        { dx: 2, dy: 1, h: 3, lean: 1 },
      ]),
    // 13: diagonal twin meadow tufts
    () => {
      paintTuft(6, 12, 2.4, [
        { dx: -1, dy: 0, h: 3, lean: -1, bright: true },
        { dx: 0, dy: -1, h: 4, wide: true },
        { dx: 1, dy: 0, h: 3, lean: 1, bright: true },
      ]);
      paintTuft(10, 8, 2.4, [
        { dx: -1, dy: 0, h: 3, lean: -1 },
        { dx: 0, dy: -1, h: 4, wide: true, bright: true },
        { dx: 1, dy: 0, h: 3, lean: 1 },
      ]);
    },
    // 14: low broad grazed lawn mound
    () =>
      paintTuft(8, 12, 4.3, [
        { dx: -3, dy: 0, h: 2, lean: -1, bright: true },
        { dx: -1, dy: -1, h: 3, wide: true },
        { dx: 1, dy: -1, h: 3, wide: true, bright: true },
        { dx: 3, dy: 0, h: 2, lean: 1, bright: true },
        { dx: -1, dy: 1, h: 2 },
        { dx: 1, dy: 1, h: 2, bright: true },
      ]),
    // 15: compact crisp 5-blade sprout
    () =>
      paintTuft(8, 12, 2.8, [
        { dx: -2, dy: 0, h: 3, lean: -1 },
        { dx: -1, dy: -1, h: 4, wide: true, bright: true },
        { dx: 1, dy: -1, h: 4, lean: 1, wide: true },
        { dx: 2, dy: 0, h: 2, lean: 1 },
        { dx: 0, dy: 1, h: 2, bright: true },
      ]),
  ];

  recipes[variant % recipes.length]();
  return fg.toCanvas();
}

// 2. veg_grass_savanna_bunchgrass_4x4 — Fanned 60° top-down dry olive & golden straw clumps
function drawSavannaBunchgrass(variant: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const root = hex('#4f4c1a');
  const olive = hex('#6b6625');
  const ochre = hex('#948c36');
  const straw = hex('#bfa94b');
  const tip = hex('#dec768');
  const head = hex('#f0dca0');

  type Stalk = { dx: number; topY: number; lean?: number; wide?: boolean; plume?: boolean };

  const paintBunch = (
    cx: number,
    cy: number,
    rx: number,
    stalks: Stalk[],
    frontBlades: Array<{ dx: number; lean?: number; h?: number }>
  ) => {
    const halfW = Math.max(1, Math.floor(rx * 0.65));
    fg.line(cx - halfW, cy, cx + halfW, cy, root);
    if (halfW >= 2) fg.line(cx - halfW + 1, cy + 1, cx + halfW - 1, cy + 1, olive);

    for (const s of stalks) {
      const bx = cx + s.dx;
      const lean = s.lean ?? 0;
      const tx = bx + lean;
      const h = Math.max(2, cy - s.topY);
      const midX = bx + Math.round(lean * 0.35);
      const midY = cy - Math.floor(h * 0.5);

      if (s.wide && h >= 4) {
        const wDir = lean < 0 ? 1 : -1;
        fg.line(bx + wDir, cy, midX + wDir, midY, olive);
        fg.set(bx + wDir, cy, root);
      }

      for (let step = 0; step <= h; step++) {
        const p = step / h;
        const x = Math.round(bx + lean * Math.pow(p, 1.3));
        fg.set(
          x,
          cy - step,
          step === 0 ? root : p < 0.32 ? olive : p < 0.66 ? ochre : p < 0.92 ? straw : tip
        );
      }
      if (s.plume) {
        fg.set(tx, s.topY, head);
        fg.set(tx + (lean < 0 ? -1 : 1), s.topY, tip);
        fg.set(tx, s.topY + 1, tip);
      }
    }

    for (const fb of frontBlades) {
      const fx = cx + fb.dx;
      const fh = fb.h ?? 2;
      const fl = fb.lean ?? 0;
      fg.set(fx, cy + 1, olive);
      fg.set(fx, cy, ochre);
      fg.set(fx + fl, cy - 1, straw);
      if (fh >= 3) fg.set(fx + fl, cy - 2, tip);
    }
  };

  const recipes: Array<() => void> = [
    () =>
      paintBunch(8, 12, 4.0, [
        { dx: -3, topY: 7, lean: -1 },
        { dx: -1, topY: 5, lean: -1, wide: true, plume: true },
        { dx: 1, topY: 6, lean: 1, wide: true, plume: true },
        { dx: 3, topY: 8, lean: 1 },
      ], [{ dx: -2, lean: -1 }, { dx: 0, h: 3 }, { dx: 2, lean: 1 }]),
    () =>
      paintBunch(8, 12, 3.6, [
        { dx: -2, topY: 8, lean: -1, wide: true },
        { dx: 0, topY: 5, wide: true, plume: true },
        { dx: 2, topY: 8, lean: 1, wide: true },
      ], [{ dx: -1, lean: -1, h: 3 }, { dx: 1, lean: 1, h: 3 }]),
    () =>
      paintBunch(8, 12, 4.2, [
        { dx: -3, topY: 8, lean: -2 },
        { dx: -1, topY: 6, lean: -1, wide: true },
        { dx: 1, topY: 6, lean: 1, wide: true },
        { dx: 3, topY: 8, lean: 2 },
      ], [{ dx: -2, lean: -1 }, { dx: 0, h: 3 }, { dx: 2, lean: 1 }]),
    () =>
      paintBunch(8, 12, 4.0, [
        { dx: -3, topY: 7, lean: -1, plume: true },
        { dx: 0, topY: 5, wide: true, plume: true },
        { dx: 3, topY: 7, lean: 1, plume: true },
      ], [{ dx: -1, lean: -1 }, { dx: 1, lean: 1, h: 3 }]),
    () =>
      paintBunch(7, 12, 3.8, [
        { dx: -2, topY: 8, lean: 0 },
        { dx: 0, topY: 6, lean: 2, wide: true, plume: true },
        { dx: 2, topY: 7, lean: 2, plume: true },
      ], [{ dx: -1 }, { dx: 1, lean: 1, h: 3 }]),
    () =>
      paintBunch(9, 12, 3.8, [
        { dx: -2, topY: 7, lean: -2, plume: true },
        { dx: 0, topY: 6, lean: -2, wide: true, plume: true },
        { dx: 2, topY: 8, lean: 0 },
      ], [{ dx: -1, lean: -1, h: 3 }, { dx: 1 }]),
    () => {
      paintBunch(5, 9, 2.2, [
        { dx: -1, topY: 5, lean: -1, plume: true },
        { dx: 1, topY: 6, lean: 1, wide: true },
      ], [{ dx: 0 }]);
      paintBunch(10, 13, 2.5, [
        { dx: -1, topY: 9, lean: -1 },
        { dx: 1, topY: 8, lean: 1, wide: true, plume: true },
      ], [{ dx: 0, h: 3 }]);
    },
    () =>
      paintBunch(8, 12, 4.4, [
        { dx: -3, topY: 7, lean: -1, plume: true },
        { dx: 0, topY: 8, wide: true },
        { dx: 3, topY: 7, lean: 1, plume: true },
      ], [{ dx: -2, lean: -1 }, { dx: 0, h: 3 }, { dx: 2, lean: 1 }]),
    () =>
      paintBunch(8, 12, 3.4, [
        { dx: -2, topY: 8, lean: -1 },
        { dx: 0, topY: 5, wide: true, plume: true },
        { dx: 2, topY: 8, lean: 1 },
      ], [{ dx: -1, lean: -1 }, { dx: 1, lean: 1 }]),
    () => {
      paintBunch(5, 12, 2.2, [
        { dx: -1, topY: 6, lean: -1, plume: true },
        { dx: 1, topY: 8, lean: 1 },
      ], [{ dx: 0 }]);
      paintBunch(11, 12, 2.2, [
        { dx: -1, topY: 8, lean: -1 },
        { dx: 1, topY: 6, lean: 1, plume: true },
      ], [{ dx: 0 }]);
    },
    () =>
      paintBunch(8, 12, 3.8, [
        { dx: -2, topY: 8, lean: -1, wide: true },
        { dx: 0, topY: 5, wide: true, plume: true },
        { dx: 2, topY: 8, lean: 1, wide: true },
      ], [{ dx: -2, lean: -1 }, { dx: 1, lean: 1, h: 3 }]),
    () =>
      paintBunch(8, 12, 4.2, [
        { dx: -3, topY: 8, lean: -2 },
        { dx: 0, topY: 6, wide: true, plume: true },
        { dx: 3, topY: 8, lean: 2 },
      ], [{ dx: -2, lean: -1 }, { dx: 0, h: 3 }, { dx: 2, lean: 1 }]),
    () =>
      paintBunch(8, 12, 3.6, [
        { dx: -2, topY: 8, lean: 0 },
        { dx: 0, topY: 6, lean: 1, wide: true, plume: true },
        { dx: 2, topY: 6, lean: 2, plume: true },
      ], [{ dx: -1 }, { dx: 2, lean: 1 }]),
    () =>
      paintBunch(8, 12, 4.0, [
        { dx: -3, topY: 8, lean: -1 },
        { dx: -1, topY: 6, wide: true, plume: true },
        { dx: 1, topY: 7, lean: 1, wide: true },
        { dx: 3, topY: 8, lean: 1 },
      ], [{ dx: -2, lean: -1 }, { dx: 2, lean: 1 }]),
    () =>
      paintBunch(8, 12, 3.4, [
        { dx: -2, topY: 6, lean: -1, wide: true, plume: true },
        { dx: 2, topY: 7, lean: 1, wide: true, plume: true },
      ], [{ dx: -1, lean: -1 }, { dx: 1, lean: 1 }]),
    () => {
      paintBunch(5, 11, 2.1, [
        { dx: -1, topY: 7, lean: -1, plume: true },
        { dx: 1, topY: 8, lean: 1 },
      ], [{ dx: 0 }]);
      paintBunch(11, 12, 2.1, [
        { dx: 0, topY: 8, wide: true },
        { dx: 2, topY: 9, lean: 1 },
      ], [{ dx: 1 }]);
    },
  ];

  recipes[variant % recipes.length]();
  return fg.toCanvas();
}

// 3. veg_undergrowth_woodland_fern_4x4 — Clean, low-contrast 60° top-down ferns & simple broadleaf rosettes
function drawWoodlandFern(variant: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const sh: RGBA = [12, 20, 12, 46];
  const dark = hex('#345427');
  const mid = hex('#486e34');
  const lit = hex('#5e8745');
  const autumn = hex('#78693c');

  const drawSimpleFrond = (
    cx: number,
    cy: number,
    ang: number,
    len: number,
    autumnTip = false
  ) => {
    const ux = Math.cos(ang);
    const uy = Math.sin(ang) * 0.62;
    const isFront = Math.sin(ang) > 0.1;

    for (let s = 1; s <= len; s++) {
      const p = s / len;
      const fx = Math.round(cx + ux * s);
      const fy = Math.round(cy + uy * s);
      let col = isFront ? lit : mid;
      if (p < 0.32) col = dark;
      else if (s === len && autumnTip) col = autumn;
      fg.set(fx, fy, col);
      // Clean 2px frond breadth in middle without noisy jagged spikes
      if (s >= 2 && s < len) {
        fg.set(fx + (Math.abs(ux) < 0.5 ? 1 : 0), fy + (Math.abs(ux) >= 0.5 ? 1 : 0), isFront ? mid : dark);
      }
    }
  };

  const drawSimpleLeaf = (
    cx: number,
    cy: number,
    ang: number,
    len: number,
    autumnEdge = false
  ) => {
    const ux = Math.cos(ang);
    const uy = Math.sin(ang) * 0.62;
    const nx = -Math.sin(ang);
    const ny = Math.cos(ang) * 0.62;
    const isFront = Math.sin(ang) >= 0;

    for (let s = 1; s <= len; s++) {
      const p = s / len;
      const w = p > 0.25 && p < 0.85 ? 1 : 0;
      for (let side = -w; side <= w; side++) {
        const lx = Math.round(cx + ux * s + nx * side);
        const ly = Math.round(cy + uy * s + ny * side);
        let col = isFront ? lit : mid;
        if (p < 0.3) col = dark;
        else if (autumnEdge && p > 0.78) col = autumn;
        else if (side > 0) col = mid;
        fg.set(lx, ly, col);
      }
    }
  };

  const paintFern = (cx: number, cy: number, rx: number, angles: number[], len: number, aut = false) => {
    out.ellipse(cx, cy + 0.5, rx, rx * 0.54, sh, true);
    fg.ellipse(cx, cy, 1.4, 0.9, dark);
    const sorted = [...angles].sort((a, b) => Math.sin(a) - Math.sin(b));
    sorted.forEach((a, i) => drawSimpleFrond(cx, cy, a, len, aut && i % 3 === 0));
    fg.set(cx, cy, dark);
  };

  const paintRosette = (cx: number, cy: number, rx: number, angles: number[], len: number, aut = false) => {
    out.ellipse(cx, cy + 0.5, rx, rx * 0.54, sh, true);
    fg.ellipse(cx, cy, 1.5, 0.9, dark);
    const sorted = [...angles].sort((a, b) => Math.sin(a) - Math.sin(b));
    sorted.forEach((a, i) => drawSimpleLeaf(cx, cy, a, len, aut && i % 2 === 1));
    fg.set(cx, cy, dark);
  };

  const recipes: Array<() => void> = [
    () => paintFern(8, 9, 4.4, [-2.5, -1.5, -0.5, 0.5, 1.6, 2.6], 4.8),
    () => paintRosette(8, 9, 4.3, [-2.4, -1.2, 0.0, 1.2, 2.4], 4.2),
    () => paintFern(8, 9, 4.7, [-2.8, -1.8, -0.7, 0.4, 2.3], 5.0, true),
    () => paintRosette(8, 9, 3.8, [-2.2, -0.9, 0.4, 1.9], 3.9),
    () => paintFern(8, 9, 4.4, [-2.6, -1.4, -0.3, 0.9, 2.2], 4.6, true),
    () => {
      paintFern(5, 8, 2.8, [-2.4, -1.1, 0.4, 2.1], 3.3);
      paintFern(11, 11, 2.8, [-2.5, -1.0, 0.5, 2.2], 3.3, true);
    },
    () => paintRosette(8, 9, 4.4, [-2.6, -1.6, -0.5, 0.6, 1.8], 4.2, true),
    () => paintFern(8, 10, 4.5, [-2.8, -1.7, -0.6, 0.6], 4.8),
    () => paintRosette(8, 9, 4.5, [-2.9, -1.9, -0.8, 0.3, 1.5, 2.5], 4.3),
    () => {
      paintRosette(5, 10, 2.7, [-2.2, -0.8, 0.8, 2.3], 3.2, true);
      paintFern(10, 8, 2.9, [-2.4, -1.1, 0.3, 1.9], 3.5);
    },
    () => paintFern(7, 9, 4.3, [-2.7, -1.5, -0.4, 0.8, 2.1], 4.6, true),
    () => paintRosette(8, 9, 4.2, [-2.6, -1.7, -0.8, 0.2, 1.2, 2.2], 4.0),
    () => paintFern(8, 9, 4.4, [-2.8, -2.0, -1.1, -0.2, 0.9, 2.1], 4.3),
    () => paintRosette(8, 9, 4.2, [-2.3, -0.7, 0.8, 2.3], 4.3, true),
    () => paintFern(8, 10, 3.6, [-2.5, -1.3, -0.2, 1.4], 3.9),
    () => {
      paintRosette(6, 8, 2.6, [-2.3, -0.9, 0.6, 2.1], 3.1);
      paintRosette(10, 11, 2.7, [-2.4, -0.8, 0.7, 2.2], 3.2, true);
    },
  ];

  recipes[variant % recipes.length]();
  return mergeShadowAndFg(out, fg);
}

// 3b–3d. veg_undergrowth_{savanna_scrub,birch_fern,tundra_lichen}_4x4 — Biome-specific 60° top-down ferns & rosettes
function drawBiomeUndergrowth(
  biome: 'savanna' | 'birch' | 'tundra',
  variant: number
): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const pal =
    biome === 'savanna'
      ? {
          root: hex('#4f4c1a'),
          dark: hex('#6b6625'),
          mid: hex('#8f8034'),
          lit: hex('#bfa94b'),
          accent: hex('#a65a2e'),
        }
      : biome === 'birch'
      ? {
          root: hex('#1c4f34'),
          dark: hex('#296944'),
          mid: hex('#42945e'),
          lit: hex('#75cf78'),
          accent: hex('#c78838'),
        }
      : {
          root: hex('#2a3a38'),
          dark: hex('#435952'),
          mid: hex('#688276'),
          lit: hex('#b8bfa3'),
          accent: hex('#ebf3fa'),
        };

  const drawFrond = (
    cx: number,
    cy: number,
    ang: number,
    len: number,
    tipped = false
  ) => {
    const ux = Math.cos(ang);
    const uy = Math.sin(ang) * 0.62;
    const isFront = Math.sin(ang) > 0.1;

    for (let s = 1; s <= len; s++) {
      const p = s / len;
      const fx = Math.round(cx + ux * s);
      const fy = Math.round(cy + uy * s);
      let col = isFront ? pal.lit : pal.mid;
      if (p < 0.34) col = pal.dark;
      else if (s === len && tipped) col = pal.accent;
      fg.set(fx, fy, col);
      if (s >= 2 && s < len) {
        fg.set(
          fx + (Math.abs(ux) < 0.5 ? 1 : 0),
          fy + (Math.abs(ux) >= 0.5 ? 1 : 0),
          isFront ? pal.mid : pal.dark
        );
      }
    }
  };

  const drawRosetteLeaf = (
    cx: number,
    cy: number,
    ang: number,
    len: number,
    tipped = false
  ) => {
    const ux = Math.cos(ang);
    const uy = Math.sin(ang) * 0.62;
    const nx = -Math.sin(ang);
    const ny = Math.cos(ang) * 0.62;
    const isFront = Math.sin(ang) >= 0;

    for (let s = 1; s <= len; s++) {
      const p = s / len;
      const w = p > 0.25 && p < 0.85 ? 1 : 0;
      for (let side = -w; side <= w; side++) {
        const lx = Math.round(cx + ux * s + nx * side);
        const ly = Math.round(cy + uy * s + ny * side);
        let col = isFront ? pal.lit : pal.mid;
        if (p < 0.32) col = pal.dark;
        else if (tipped && p > 0.78) col = pal.accent;
        else if (side > 0) col = pal.mid;
        fg.set(lx, ly, col);
      }
    }
  };

  const paintFern = (
    cx: number,
    cy: number,
    angles: number[],
    len: number,
    tipped = false
  ) => {
    fg.line(cx - 2, cy, cx + 2, cy, pal.root);
    fg.line(cx - 1, cy + 1, cx + 1, cy + 1, pal.dark);
    const sorted = [...angles].sort((a, b) => Math.sin(a) - Math.sin(b));
    sorted.forEach((a, i) => drawFrond(cx, cy, a, len, tipped && i % 2 === 0));
    fg.set(cx, cy, pal.root);
  };

  const paintRosette = (
    cx: number,
    cy: number,
    angles: number[],
    len: number,
    tipped = false
  ) => {
    fg.line(cx - 2, cy, cx + 2, cy, pal.root);
    fg.line(cx - 1, cy + 1, cx + 1, cy + 1, pal.dark);
    const sorted = [...angles].sort((a, b) => Math.sin(a) - Math.sin(b));
    sorted.forEach((a, i) => drawRosetteLeaf(cx, cy, a, len, tipped && i % 2 === 1));
    fg.set(cx, cy, pal.root);
  };

  const recipes: Array<() => void> = [
    () => paintFern(8, 9, [-2.5, -1.5, -0.5, 0.5, 1.6, 2.6], 4.7, biome !== 'birch'),
    () => paintRosette(8, 9, [-2.4, -1.2, 0.0, 1.2, 2.4], 4.1, biome === 'tundra'),
    () => paintFern(8, 9, [-2.8, -1.8, -0.7, 0.4, 2.3], 4.9, true),
    () => paintRosette(8, 9, [-2.2, -0.9, 0.4, 1.9], 3.8, true),
    () => paintFern(8, 9, [-2.6, -1.4, -0.3, 0.9, 2.2], 4.5, true),
    () => {
      paintFern(5, 8, [-2.4, -1.1, 0.4, 2.1], 3.2, biome === 'tundra');
      paintFern(11, 11, [-2.5, -1.0, 0.5, 2.2], 3.2, true);
    },
    () => paintRosette(8, 9, [-2.6, -1.6, -0.5, 0.6, 1.8], 4.1, true),
    () => paintFern(8, 10, [-2.8, -1.7, -0.6, 0.6], 4.7, biome === 'savanna'),
    () => paintRosette(8, 9, [-2.9, -1.9, -0.8, 0.3, 1.5, 2.5], 4.2, biome === 'tundra'),
    () => {
      paintRosette(5, 10, [-2.2, -0.8, 0.8, 2.3], 3.1, true);
      paintFern(10, 8, [-2.4, -1.1, 0.3, 1.9], 3.4);
    },
    () => paintFern(7, 9, [-2.7, -1.5, -0.4, 0.8, 2.1], 4.5, true),
    () => paintRosette(8, 9, [-2.6, -1.7, -0.8, 0.2, 1.2, 2.2], 3.9, biome !== 'birch'),
    () => paintFern(8, 9, [-2.8, -2.0, -1.1, -0.2, 0.9, 2.1], 4.2),
    () => paintRosette(8, 9, [-2.3, -0.7, 0.8, 2.3], 4.2, true),
    () => paintFern(8, 10, [-2.5, -1.3, -0.2, 1.4], 3.8, biome === 'tundra'),
    () => {
      paintRosette(6, 8, [-2.3, -0.9, 0.6, 2.1], 3.0);
      paintRosette(10, 11, [-2.4, -0.8, 0.7, 2.2], 3.1, true);
    },
  ];

  recipes[variant % recipes.length]();
  return fg.toCanvas();
}

// 4. veg_flowers_{plains,birch}_wildflower_4x4 — Crisp 60° top-down wildflowers rooted in leafy tufts
function drawPlainsWildflower(
  variant: number,
  biome: 'plains' | 'birch' = 'plains'
): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const leafDark = biome === 'birch' ? hex('#1c4f34') : hex('#2d611f');
  const leafMid = biome === 'birch' ? hex('#388a57') : hex('#529934');
  const leafLit = biome === 'birch' ? hex('#75cf78') : hex('#88d149');
  const creamSh = biome === 'birch' ? hex('#cfc9b8') : hex('#d4cbb0');
  const cream = biome === 'birch' ? hex('#f2efe4') : hex('#f5efdb');
  const warmSh = biome === 'birch' ? hex('#6f85b8') : hex('#b88946');
  const warm = biome === 'birch' ? hex('#a5bce8') : hex('#ebd078');
  const eye = biome === 'birch' ? hex('#c48633') : hex('#a66e26');

  const paintBase = (cx: number, cy: number, w = 2) => {
    fg.line(cx - w, cy, cx + w, cy, leafDark);
    fg.set(cx - 1, cy - 1, leafMid);
    fg.set(cx + 1, cy - 1, leafMid);
    fg.set(cx - w, cy - 1, leafLit);
    fg.set(cx + w, cy - 1, leafLit);
  };

  const paintBloom = (bx: number, by: number, sx: number, sy: number, kind: 'cream' | 'warm', cross = false) => {
    fg.line(sx, sy, bx, by + 1, leafMid);
    const main = kind === 'cream' ? cream : warm;
    const shade = kind === 'cream' ? creamSh : warmSh;
    if (cross) {
      fg.set(bx, by - 1, main);
      fg.set(bx - 1, by, main);
      fg.set(bx + 1, by, shade);
      fg.set(bx, by + 1, shade);
      fg.set(bx, by, eye);
    } else {
      fg.set(bx, by, main);
      fg.set(bx + 1, by, shade);
    }
  };

  const recipes: Array<() => void> = [
    () => { paintBase(8, 12, 2); paintBloom(7, 8, 8, 11, 'cream', true); },
    () => { paintBase(8, 12, 3); paintBloom(5, 8, 6, 11, 'cream', false); paintBloom(10, 9, 9, 11, 'cream', false); },
    () => { paintBase(8, 12, 2); paintBloom(9, 8, 8, 11, 'warm', true); },
    () => { paintBase(8, 12, 3); paintBloom(8, 7, 8, 10, 'warm', false); paintBloom(5, 10, 6, 12, 'cream', false); paintBloom(11, 10, 10, 12, 'cream', false); },
    () => { paintBase(5, 12, 1); paintBase(11, 12, 1); paintBloom(5, 8, 5, 11, 'cream', false); paintBloom(11, 9, 11, 11, 'warm', false); },
    () => { paintBase(8, 12, 3); paintBloom(6, 10, 7, 12, 'cream', false); paintBloom(10, 10, 9, 12, 'cream', false); },
    () => { paintBase(7, 12, 2); paintBloom(10, 8, 8, 11, 'warm', true); },
    () => { paintBase(8, 12, 2); paintBloom(6, 9, 7, 11, 'cream', false); paintBloom(10, 9, 9, 11, 'warm', false); },
    () => { paintBase(8, 12, 3); paintBloom(5, 9, 6, 11, 'warm', false); paintBloom(8, 8, 8, 11, 'cream', true); paintBloom(11, 9, 10, 11, 'warm', false); },
    () => { paintBase(8, 12, 2); paintBloom(7, 7, 8, 11, 'cream', true); },
    () => { paintBase(5, 12, 1); paintBase(11, 11, 1); paintBloom(5, 8, 5, 11, 'warm', false); paintBloom(11, 8, 11, 10, 'cream', false); },
    () => { paintBase(8, 12, 2); paintBloom(8, 9, 8, 11, 'cream', true); },
    () => { paintBase(8, 12, 3); paintBloom(6, 8, 7, 11, 'warm', true); paintBloom(11, 10, 10, 12, 'cream', false); },
    () => { paintBase(8, 12, 2); paintBloom(6, 9, 7, 11, 'cream', false); paintBloom(9, 9, 9, 11, 'cream', false); },
    () => { paintBase(8, 12, 3); paintBloom(5, 10, 6, 12, 'warm', false); paintBloom(8, 9, 8, 12, 'warm', false); paintBloom(11, 10, 10, 12, 'warm', false); },
    () => { paintBase(8, 12, 3); paintBloom(10, 8, 9, 11, 'warm', false); paintBloom(6, 10, 7, 12, 'cream', true); },
  ];

  recipes[variant % recipes.length]();
  return fg.toCanvas();
}

// 5. veg_groundcover_desert_dry_stems_4x4 — Clean sparse 60° top-down dry stems
function drawDesertDryStems(variant: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const sh: RGBA = [36, 26, 12, 40];
  const bark = hex('#7d603b');
  const mid = hex('#9e7e51');
  const lit = hex('#bfa172');

  type Twig = { dx: number; dy: number; front?: boolean };

  const paintStems = (cx: number, cy: number, rx: number, twigs: Twig[]) => {
    out.ellipse(cx, cy + 0.4, rx, rx * 0.45, sh, true);
    fg.set(cx, cy, bark);
    for (const tw of twigs) {
      const tx = cx + tw.dx;
      const ty = cy + tw.dy;
      const mx = cx + Math.round(tw.dx * 0.55);
      const my = cy + Math.round(tw.dy * 0.55);
      fg.line(cx, cy, mx, my, bark);
      fg.set(mx, my, mid);
      fg.set(tx, ty, tw.front ? mid : lit);
    }
  };

  const recipes: Array<() => void> = [
    () => paintStems(8, 12, 3.0, [{ dx: -3, dy: -3 }, { dx: 2, dy: -4 }, { dx: 2, dy: 1, front: true }]),
    () => paintStems(7, 12, 2.8, [{ dx: -2, dy: -3 }, { dx: 3, dy: -4 }, { dx: 1, dy: 1, front: true }]),
    () => paintStems(8, 12, 3.0, [{ dx: -3, dy: -2 }, { dx: 2, dy: -3 }, { dx: -2, dy: 1, front: true }, { dx: 2, dy: 1, front: true }]),
    () => paintStems(8, 12, 3.2, [{ dx: -3, dy: -3 }, { dx: 0, dy: -3 }, { dx: 3, dy: -2 }]),
    () => paintStems(7, 12, 2.8, [{ dx: -2, dy: -4 }, { dx: 2, dy: -2 }, { dx: 3, dy: 1, front: true }]),
    () => {
      paintStems(5, 12, 1.8, [{ dx: -1, dy: -3 }, { dx: 1, dy: -2 }]);
      paintStems(11, 11, 1.8, [{ dx: 0, dy: -2 }, { dx: 2, dy: -1 }]);
    },
    () => paintStems(8, 12, 3.1, [{ dx: -2, dy: -3 }, { dx: 0, dy: -4 }, { dx: 3, dy: -2 }, { dx: 1, dy: 1, front: true }]),
    () => paintStems(8, 12, 2.6, [{ dx: -2, dy: -2 }, { dx: 2, dy: -2 }, { dx: 0, dy: 1, front: true }]),
    () => paintStems(8, 12, 2.9, [{ dx: 2, dy: -4 }, { dx: -2, dy: -2 }, { dx: 2, dy: 1, front: true }]),
    () => paintStems(8, 12, 3.1, [{ dx: -3, dy: -3 }, { dx: 0, dy: -3 }, { dx: 3, dy: -3 }]),
    () => paintStems(8, 12, 2.4, [{ dx: 2, dy: -3 }, { dx: -1, dy: -2 }, { dx: 1, dy: 1, front: true }]),
    () => {
      paintStems(5, 11, 1.7, [{ dx: -1, dy: -3 }, { dx: 1, dy: -1 }]);
      paintStems(11, 12, 1.7, [{ dx: 0, dy: -3 }, { dx: 1, dy: 1, front: true }]);
    },
    () => paintStems(8, 11, 3.4, [{ dx: -3, dy: -2 }, { dx: 3, dy: -2 }, { dx: -2, dy: 2, front: true }, { dx: 2, dy: 2, front: true }]),
    () => paintStems(9, 12, 2.7, [{ dx: -3, dy: -3 }, { dx: -1, dy: -2 }, { dx: 1, dy: 1, front: true }]),
    () => paintStems(8, 12, 3.0, [{ dx: -1, dy: -4 }, { dx: -3, dy: -2 }, { dx: 3, dy: -1 }, { dx: 1, dy: 1, front: true }]),
    () => paintStems(8, 12, 2.5, [{ dx: -2, dy: -3 }, { dx: 2, dy: -2 }, { dx: 0, dy: 1, front: true }]),
  ];

  recipes[variant % recipes.length]();
  return mergeShadowAndFg(out, fg);
}

// 6. veg_groundcover_tundra_tussock_4x4 — Fanned 60° top-down snow-dusted alpine tussocks
function drawTundraTussock(variant: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const root = hex('#3a4a45');
  const sageDark = hex('#4e635b');
  const sageMid = hex('#6b8579');
  const cream = hex('#c2c7ad');
  const snow = hex('#ebf3fa');

  type Spike = {
    dx: number;
    dy?: number;
    h: number;
    lean?: number;
    wide?: boolean;
    cream?: boolean;
    frost?: boolean;
  };

  const paintTussock = (cx: number, cy: number, rx: number, spikes: Spike[], snowTop = true) => {
    const halfW = Math.max(1, Math.floor(rx * 0.65));
    fg.line(cx - halfW, cy, cx + halfW, cy, root);
    if (halfW >= 2) fg.line(cx - halfW + 1, cy + 1, cx + halfW - 1, cy + 1, sageDark);

    const drawSpike = (s: Spike, front: boolean) => {
      const bx = cx + s.dx;
      const by = cy + (s.dy ?? 0);
      const lean = s.lean ?? 0;
      const tx = bx + lean;
      const ty = by - s.h;
      const mx = bx + Math.round(lean * 0.35);
      const my = by - Math.floor(s.h * 0.5);

      if (s.wide && s.h >= 3) {
        const wDir = lean < 0 ? 1 : -1;
        fg.line(bx + wDir, by, mx + wDir, my, sageDark);
        fg.set(bx + wDir, by, root);
      }

      fg.line(bx, by, mx, my, front ? sageMid : sageDark);
      fg.line(mx, my, tx, ty, s.cream ? cream : sageMid);
      fg.set(bx, by, front ? sageDark : root);
      fg.set(tx, ty, s.frost ? snow : s.cream ? cream : sageMid);
    };

    spikes.filter((s) => (s.dy ?? 0) <= 0).forEach((s) => drawSpike(s, false));
    if (snowTop) {
      fg.set(cx - 1, cy, snow);
      fg.set(cx, cy, snow);
      fg.set(cx + 1, cy, sageMid);
    }
    spikes.filter((s) => (s.dy ?? 0) > 0).forEach((s) => drawSpike(s, true));
  };

  const recipes: Array<() => void> = [
    () => paintTussock(8, 12, 4.0, [{ dx: -3, h: 3, lean: -2, frost: true }, { dx: -1, dy: -1, h: 4, lean: -1, wide: true, cream: true, frost: true }, { dx: 1, dy: -1, h: 4, lean: 1, wide: true }, { dx: 3, h: 3, lean: 2 }, { dx: 0, dy: 1, h: 3, cream: true }]),
    () => paintTussock(8, 12, 3.8, [{ dx: -2, h: 3, lean: -1, frost: true }, { dx: 0, dy: -1, h: 5, wide: true, cream: true }, { dx: 3, h: 3, lean: 1, frost: true }, { dx: -1, dy: 1, h: 3, lean: -1 }, { dx: 2, dy: 1, h: 2, cream: true }]),
    () => paintTussock(8, 12, 3.8, [{ dx: -3, h: 3, lean: -2, frost: true }, { dx: 0, dy: -1, h: 4, wide: true, frost: true }, { dx: 3, h: 3, lean: 2, cream: true }, { dx: -1, dy: 1, h: 2, cream: true }, { dx: 2, dy: 1, h: 2 }], false),
    () => paintTussock(8, 12, 3.6, [{ dx: -2, h: 3, lean: -1, cream: true }, { dx: 0, dy: -1, h: 5, wide: true, frost: true }, { dx: 2, h: 3, lean: 1, frost: true }, { dx: -1, dy: 1, h: 2 }, { dx: 1, dy: 1, h: 2, cream: true }]),
    () => {
      paintTussock(5, 10, 2.3, [{ dx: -1, h: 3, lean: -1, frost: true }, { dx: 0, dy: -1, h: 3, wide: true, cream: true }, { dx: 1, h: 2, lean: 1 }], false);
      paintTussock(11, 13, 2.3, [{ dx: -1, h: 2, lean: -1, frost: true }, { dx: 0, dy: -1, h: 3, wide: true, cream: true }, { dx: 1, h: 2, lean: 1 }]);
    },
    () => paintTussock(8, 12, 3.5, [{ dx: -2, h: 3, lean: -1, cream: true, frost: true }, { dx: 0, dy: -1, h: 4, wide: true }, { dx: 2, h: 3, lean: 1, cream: true }, { dx: -1, dy: 1, h: 2, cream: true }, { dx: 1, dy: 1, h: 2 }]),
    () => paintTussock(8, 12, 4.0, [{ dx: -3, h: 2, lean: -1, frost: true }, { dx: -1, dy: -1, h: 4, wide: true, cream: true }, { dx: 1, dy: -1, h: 4, wide: true, frost: true }, { dx: 3, h: 2, lean: 1 }, { dx: 0, dy: 1, h: 2 }], false),
    () => paintTussock(8, 12, 4.2, [{ dx: -3, h: 3, lean: -2, frost: true }, { dx: 0, dy: -1, h: 4, wide: true, cream: true, frost: true }, { dx: 3, h: 3, lean: 2 }, { dx: -2, dy: 1, h: 2, cream: true }, { dx: 2, dy: 1, h: 2 }]),
    () => paintTussock(8, 12, 3.8, [{ dx: -3, h: 3, lean: -1, cream: true }, { dx: 0, dy: -1, h: 4, wide: true, cream: true, frost: true }, { dx: 3, h: 2, lean: 1, cream: true }, { dx: -1, dy: 1, h: 2, cream: true }, { dx: 2, dy: 1, h: 2 }], false),
    () => paintTussock(8, 12, 3.8, [{ dx: -3, h: 3, lean: -2, frost: true }, { dx: -1, dy: -1, h: 4, lean: -1, wide: true, cream: true, frost: true }, { dx: 2, h: 3, lean: 1 }, { dx: -2, dy: 1, h: 2 }, { dx: 1, dy: 1, h: 2, cream: true }]),
    () => paintTussock(8, 12, 3.0, [{ dx: -2, h: 3, lean: -1, frost: true }, { dx: 0, dy: -1, h: 4, wide: true, cream: true }, { dx: 2, h: 3, lean: 1 }, { dx: 0, dy: 1, h: 2 }], false),
    () => paintTussock(8, 12, 3.9, [{ dx: -3, h: 3, lean: -2, cream: true }, { dx: 0, dy: -1, h: 4, wide: true, frost: true }, { dx: 3, h: 3, lean: 2, cream: true }, { dx: -2, dy: 1, h: 2 }, { dx: 2, dy: 1, h: 2, cream: true }]),
    () => paintTussock(8, 12, 3.6, [{ dx: -2, h: 4, lean: -1, wide: true, frost: true }, { dx: 0, dy: -1, h: 4, cream: true }, { dx: 2, h: 4, lean: 1, wide: true, frost: true }, { dx: -1, dy: 1, h: 2, cream: true }, { dx: 1, dy: 1, h: 2, cream: true }]),
    () => paintTussock(8, 12, 3.8, [{ dx: -3, h: 3, lean: -1, cream: true }, { dx: 1, dy: -1, h: 4, wide: true, frost: true }, { dx: 3, h: 3, lean: 1, cream: true }, { dx: -1, dy: 1, h: 2 }, { dx: 2, dy: 1, h: 2, cream: true }], false),
    () => paintTussock(8, 12, 4.1, [{ dx: -3, h: 3, lean: -2, frost: true }, { dx: 0, dy: -1, h: 4, wide: true, cream: true, frost: true }, { dx: 3, h: 3, lean: 2, frost: true }, { dx: -2, dy: 1, h: 2 }, { dx: 2, dy: 1, h: 2 }]),
    () => paintTussock(8, 12, 3.5, [{ dx: -2, h: 3, lean: -1, frost: true }, { dx: 0, dy: -1, h: 5, wide: true, cream: true, frost: true }, { dx: 2, h: 3, lean: 1 }, { dx: -1, dy: 1, h: 2, cream: true }, { dx: 1, dy: 1, h: 2 }]),
  ];

  recipes[variant % recipes.length]();
  return fg.toCanvas();
}

// 7–10. veg_grass_{plains,birch,savanna,tundra}_sway_4x4 — Fanned, crisp-rooted 60° animated grass with curved breeze shimmer
function drawBiomeGrassSway(
  biome: 'plains' | 'birch' | 'savanna' | 'tundra',
  frame: number
): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const t = (frame / 16) * Math.PI * 2;

  const pal =
    biome === 'plains'
      ? {
          root: hex('#2d611f'),
          dark: hex('#3d7d28'),
          mid: hex('#58a334'),
          lit: hex('#79c944'),
          tip: hex('#a4e356'),
          accent: hex('#bdf06e'),
        }
      : biome === 'birch'
      ? {
          root: hex('#1c4f34'),
          dark: hex('#276b45'),
          mid: hex('#3a8f5b'),
          lit: hex('#5ec272'),
          tip: hex('#8fe382'),
          accent: hex('#bbf299'),
        }
      : biome === 'savanna'
      ? {
          root: hex('#4f4c1a'),
          dark: hex('#6b6625'),
          mid: hex('#948c36'),
          lit: hex('#bfa94b'),
          tip: hex('#dec768'),
          accent: hex('#f0dca0'),
        }
      : {
          root: hex('#3a4a45'),
          dark: hex('#4e635b'),
          mid: hex('#6b8579'),
          lit: hex('#93ab97'),
          tip: hex('#c2c7ad'),
          accent: hex('#ebf3fa'),
        };

  // Tight crisp root pocket grounding the clump without fuzzy alpha drop-shadow
  fg.line(5, 12, 11, 12, pal.root);
  fg.line(6, 13, 10, 13, pal.dark);

  const drawFannedSwayBlade = (
    bx: number,
    by: number,
    height: number,
    baseLean: number,
    phase: number,
    swayAmp: number,
    opts: { front?: boolean; wide?: boolean; frosted?: boolean; plume?: boolean } = {}
  ) => {
    const breeze = Math.sin(t + phase);
    const wave = Math.round(breeze * swayAmp);
    const tipBend = baseLean + wave;
    const dipY = Math.abs(wave) >= 1 && height >= 5 ? 1 : 0;
    const ty = by - height + dipY;
    const tx = bx + tipBend;
    const mx = bx + Math.round(tipBend * 0.35);
    const my = Math.round((by + ty) * 0.5);

    if (opts.wide && height >= 4) {
      const wDir = tipBend < 0 ? 1 : -1;
      fg.line(bx + wDir, by, mx + wDir, my, opts.front ? pal.mid : pal.dark);
      fg.set(bx + wDir, by, pal.root);
    }

    fg.line(bx, by, mx, my, opts.front ? pal.mid : pal.dark);
    fg.line(mx, my, tx, ty, opts.front ? pal.lit : pal.mid);
    fg.set(bx, by, opts.front ? pal.dark : pal.root);

    const sunCrest = breeze > 0.55;
    fg.set(
      tx,
      ty,
      opts.frosted
        ? pal.accent
        : sunCrest
        ? pal.accent
        : opts.front
        ? pal.tip
        : pal.lit
    );

    if (opts.plume) {
      fg.set(tx + (tipBend < 0 ? -1 : 1), ty, pal.accent);
      fg.set(tx, ty + 1, pal.tip);
    }
  };

  if (biome === 'plains' || biome === 'birch') {
    // 7-blade overlapping fanned meadow clump (back fan -> core -> bright front shoots)
    drawFannedSwayBlade(5, 11, 3, -2, 0.0, 0.7);
    drawFannedSwayBlade(7, 11, 5, -1, 0.35, 0.85, { wide: true });
    drawFannedSwayBlade(9, 11, 5, 1, 0.7, 0.85, { wide: true });
    drawFannedSwayBlade(11, 11, 3, 2, 1.05, 0.7);
    fg.line(6, 12, 10, 12, pal.dark);
    drawFannedSwayBlade(6, 13, 3, -1, 0.25, 0.7, { front: true });
    drawFannedSwayBlade(8, 13, 4, 0, 0.6, 0.75, { front: true, wide: true });
    drawFannedSwayBlade(10, 13, 3, 1, 0.95, 0.7, { front: true });
  } else if (biome === 'savanna') {
    drawFannedSwayBlade(5, 11, 4, -2, 0.0, 0.7);
    drawFannedSwayBlade(8, 11, 6, 0, 0.45, 0.9, { wide: true, plume: true });
    drawFannedSwayBlade(10, 11, 5, 2, 0.85, 0.85, { wide: true, plume: true });
    fg.line(6, 12, 10, 12, pal.dark);
    drawFannedSwayBlade(6, 13, 3, -1, 0.3, 0.65, { front: true });
    drawFannedSwayBlade(9, 13, 4, 1, 0.75, 0.7, { front: true });
  } else {
    drawFannedSwayBlade(5, 11, 3, -2, 0.0, 0.65, { frosted: true });
    drawFannedSwayBlade(8, 11, 5, 0, 0.45, 0.8, { wide: true, frosted: true });
    drawFannedSwayBlade(11, 11, 3, 2, 0.9, 0.65);
    fg.set(7, 12, pal.accent);
    fg.set(9, 12, pal.accent);
    drawFannedSwayBlade(6, 13, 3, -1, 0.35, 0.6, { front: true });
    drawFannedSwayBlade(10, 13, 3, 1, 0.8, 0.6, { front: true, frosted: true });
  }

  return fg.toCanvas();
}

// 11–14. veg_grass_{plains,birch,savanna,tundra}_tall_4x4 — Lush 24×24 60° top-down fanned tall grass with arching tips
function drawBiomeTallGrassSway(
  biome: 'plains' | 'birch' | 'savanna' | 'tundra',
  frame: number
): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;

  const pal =
    biome === 'plains'
      ? {
          root: hex('#2d611f'),
          dark: hex('#3d7d28'),
          mid: hex('#58a334'),
          lit: hex('#79c944'),
          tip: hex('#a4e356'),
          accent: hex('#bdf06e'),
        }
      : biome === 'birch'
      ? {
          root: hex('#1c4f34'),
          dark: hex('#276b45'),
          mid: hex('#3a8f5b'),
          lit: hex('#5ec272'),
          tip: hex('#8fe382'),
          accent: hex('#bbf299'),
        }
      : biome === 'savanna'
      ? {
          root: hex('#4f4c1a'),
          dark: hex('#6b6625'),
          mid: hex('#948c36'),
          lit: hex('#bfa94b'),
          tip: hex('#dec768'),
          accent: hex('#f0dca0'),
        }
      : {
          root: hex('#3a4a45'),
          dark: hex('#4e635b'),
          mid: hex('#6b8579'),
          lit: hex('#93ab97'),
          tip: hex('#c2c7ad'),
          accent: hex('#ebf3fa'),
        };

  // Crisp grounded root cluster without blurred drop shadow
  fg.line(7, 19, 17, 19, pal.root);
  fg.line(8, 20, 16, 20, pal.dark);

  const drawArchingTallBlade = (
    bx: number,
    by: number,
    height: number,
    baseLean: number,
    phase: number,
    swayAmp: number,
    opts: { front?: boolean; frosted?: boolean; plume?: boolean; thick?: boolean } = {}
  ) => {
    const breeze = Math.sin(t + phase);
    const wave = Math.round(breeze * swayAmp);
    const tipLean = baseLean + wave;
    const dipY = Math.abs(wave) >= 1 && height >= 10 ? 1 : 0;
    const ty = by - height + dipY;
    const tx = bx + tipLean;
    const my = Math.round((by + ty) * 0.5);
    const mx = bx + Math.round(tipLean * 0.3);

    if (opts.thick) {
      const wDir = tipLean < 0 ? 1 : -1;
      fg.line(bx + wDir, by, mx + wDir, my, opts.front ? pal.mid : pal.dark);
      fg.set(bx + wDir, by, pal.root);
    }
    fg.line(bx, by, mx, my, opts.front ? pal.mid : pal.dark);
    fg.line(mx, my, tx, ty, opts.front ? pal.lit : pal.mid);
    fg.set(bx, by, opts.front ? pal.dark : pal.root);
    fg.set(mx, my, opts.front ? pal.lit : pal.mid);

    const sunCrest = breeze > 0.5;
    fg.set(
      tx,
      ty,
      opts.frosted
        ? pal.accent
        : sunCrest
        ? pal.accent
        : opts.front
        ? pal.tip
        : pal.lit
    );
    fg.set(tx, ty + 1, opts.front ? pal.lit : pal.mid);

    if (opts.plume) {
      fg.set(tx + (tipLean < 0 ? -1 : 1), ty, pal.accent);
      fg.set(tx, ty + 1, pal.tip);
      fg.set(tx + (tipLean < 0 ? -1 : 1), ty + 1, pal.lit);
    }
  };

  if (biome === 'plains' || biome === 'birch') {
    // 7 fanning arched blades: back outer sweep -> tall center stalks -> crisp front cluster
    drawArchingTallBlade(7, 18, 8, -3, 0.0, 0.85, { thick: true });
    drawArchingTallBlade(10, 18, 12, -1, 0.35, 1.0, { thick: true });
    drawArchingTallBlade(13, 18, 11, 1, 0.75, 1.0, { thick: true });
    drawArchingTallBlade(16, 18, 8, 3, 1.15, 0.85, { thick: true });
    fg.line(8, 19, 16, 19, pal.dark);
    drawArchingTallBlade(9, 20, 7, -2, 0.45, 0.75, { front: true, thick: true });
    drawArchingTallBlade(12, 20, 9, 0, 0.8, 0.85, { front: true, thick: true });
    drawArchingTallBlade(15, 20, 7, 2, 1.1, 0.75, { front: true });
  } else if (biome === 'savanna') {
    drawArchingTallBlade(7, 18, 8, -3, 0.0, 0.85, { thick: true });
    drawArchingTallBlade(10, 18, 12, -1, 0.4, 1.05, { thick: true, plume: true });
    drawArchingTallBlade(14, 18, 11, 2, 0.85, 1.0, { thick: true, plume: true });
    drawArchingTallBlade(17, 18, 8, 3, 1.25, 0.85);
    fg.line(8, 19, 16, 19, pal.dark);
    drawArchingTallBlade(9, 20, 7, -1, 0.55, 0.75, { front: true });
    drawArchingTallBlade(13, 20, 8, 1, 1.0, 0.8, { front: true, thick: true });
  } else {
    drawArchingTallBlade(7, 18, 8, -3, 0.0, 0.8, { thick: true, frosted: true });
    drawArchingTallBlade(10, 18, 12, -1, 0.4, 0.95, { thick: true, frosted: true });
    drawArchingTallBlade(14, 18, 11, 1, 0.85, 0.95, { thick: true, frosted: true });
    drawArchingTallBlade(17, 18, 8, 3, 1.25, 0.8);
    fg.line(9, 19, 14, 19, pal.accent);
    drawArchingTallBlade(9, 20, 7, -1, 0.55, 0.75, { front: true });
    drawArchingTallBlade(13, 20, 8, 1, 1.0, 0.8, { front: true, frosted: true });
  }

  return fg.toCanvas();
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

// =============================================================================
// CROPS & SUGAR CANES (Animated 4x4)
// =============================================================================

function paintCropRootAnchor(
  base: PixelGrid,
  x: number,
  y: number,
  w = 2
): void {
  const rootShadow: RGBA = [12, 16, 22, 90];
  for (let dx = 0; dx < w; dx++) {
    const px = x + dx;
    if (px >= 0 && px < base.w && y >= 0 && y < base.h) {
      base.set(px, y, rootShadow);
    }
  }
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

  // 6 thick blocky golden wheat sheaves arranged in 2 staggered 60° depth rows
  const sheaves = [
    { bx: 4, yRoot: 7, phase: 0.0 },
    { bx: 8, yRoot: 7, phase: 0.7 },
    { bx: 12, yRoot: 7, phase: 1.4 },
    { bx: 3, yRoot: 14, phase: 0.4 },
    { bx: 7, yRoot: 14, phase: 1.1 },
    { bx: 12, yRoot: 14, phase: 1.8 },
  ];

  sheaves.forEach((st, idx) => {
    const sway = Math.round(Math.sin(t + st.phase) * 0.8);
    const gx = st.bx + sway;
    const headTopY = st.yRoot - 5;

    paintCropRootAnchor(out, st.bx - 1, st.yRoot, 4);

    // Thick 2px stalk trunk + chunky side leaves
    fg.rect(st.bx, st.yRoot - 2, 2, 3, stalk);
    fg.set(st.bx - 1, st.yRoot - 1, goldDark);
    fg.set(st.bx + 2, st.yRoot - 1, goldDark);

    // Blocky 3x3 golden grain head viewed from 60° above
    fg.rect(gx - 1, headTopY + 1, 3, 2, goldMid);
    fg.rect(gx, headTopY, 2, 2, goldLit);
    fg.set(gx, headTopY, (frame + idx * 3) % 16 < 4 ? goldHi : goldLit);
    fg.set(gx + 1, headTopY + 2, goldDark);
    fg.set(gx - 1, headTopY + 2, goldDark);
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
  const leafDark = hex('#2d6124');
  const leafMid = hex('#489135');
  const leafLit = hex('#6fc24c');
  const cobMid = hex('#ebb836');
  const cobHi = hex('#ffe98a');
  const tassel = hex('#ebd68a');

  // 2 staggered depth rows in bottom-center 16x16 footprint (x=4..19, y=8..23)
  const stalks = [
    { bx: 6, yRoot: 14, h: 10, cobSide: -2, phase: 0.0 },
    { bx: 11, yRoot: 13, h: 11, cobSide: 2, phase: 0.7 },
    { bx: 16, yRoot: 14, h: 10, cobSide: 2, phase: 1.4 },
    { bx: 8, yRoot: 21, h: 10, cobSide: -2, phase: 0.4 },
    { bx: 14, yRoot: 21, h: 10, cobSide: 2, phase: 1.1 },
  ];

  stalks.forEach((s, idx) => {
    const sway = Math.round(Math.sin(t + s.phase) * 0.95);
    const midSway = Math.round(sway * 0.5);
    const topY = s.yRoot - s.h;

    paintCropRootAnchor(out, s.bx - 1, s.yRoot, 4);

    // Thick 2px sturdy corn stalk
    const midY = s.yRoot - Math.floor(s.h * 0.5);
    for (let y = s.yRoot; y >= topY + 2; y--) {
      const frac = (s.yRoot - y) / s.h;
      const sx = s.bx + (frac > 0.65 ? sway : frac > 0.3 ? midSway : 0);
      fg.set(sx, y, y <= midY ? leafLit : leafMid);
      fg.set(sx + 1, y, leafDark);
    }

    // Thick 2px-tall chunky broad leaves fanning left & right
    const leafY1 = s.yRoot - Math.floor(s.h * 0.42);
    fg.rect(s.bx + midSway - 3, leafY1, 3, 2, leafDark);
    fg.line(s.bx + midSway - 3, leafY1, s.bx + midSway - 1, leafY1, leafMid);
    fg.set(s.bx + midSway - 2, leafY1 - 1, leafLit);

    const leafY2 = s.yRoot - Math.floor(s.h * 0.68);
    fg.rect(s.bx + sway + 1, leafY2, 3, 2, leafMid);
    fg.line(s.bx + sway + 1, leafY2, s.bx + sway + 3, leafY2, leafLit);
    fg.set(s.bx + sway + 3, leafY2 + 1, leafDark);

    // Chunky 2x3 golden corn cob nestled against stalk
    const cobY = s.yRoot - Math.floor(s.h * 0.58);
    const cobX = s.bx + midSway + s.cobSide;
    fg.rect(cobX, cobY, 2, 3, cobMid);
    fg.set(cobX, cobY, (frame + idx * 4) % 16 < 4 ? cobHi : cobMid);
    fg.set(cobX + 1, cobY, cobHi);
    fg.rect(cobX, cobY + 2, 2, 1, leafDark);

    // Blocky 4x2 golden tassel crown viewed from 60° above
    fg.rect(s.bx + sway - 1, topY, 4, 2, tassel);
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

  // 4 chunky top-down carrots in 2 staggered garden rows
  const spots = [
    { bx: 3, yRoot: 6, phase: 0.0 },
    { bx: 10, yRoot: 6, phase: 0.9 },
    { bx: 4, yRoot: 13, phase: 0.5 },
    { bx: 10, yRoot: 13, phase: 1.5 },
  ];

  spots.forEach((sp, idx) => {
    const sway = Math.round(Math.sin(t + sp.phase) * 0.75);
    const bob = Math.round(Math.cos(t * 2 + sp.phase) * 0.3);

    paintCropRootAnchor(out, sp.bx, sp.yRoot + 1, 4);

    // Chunky 3x2 plump carrot shoulder poking from soil
    fg.rect(sp.bx, sp.yRoot - 1, 3, 2, carrotMid);
    fg.line(sp.bx, sp.yRoot - 1, sp.bx + 1, sp.yRoot - 1, carrotLit);
    fg.line(sp.bx + 1, sp.yRoot, sp.bx + 2, sp.yRoot, carrotDark);

    // Thick blocky 4x3 feathery green leaf cluster
    const fx = sp.bx + sway;
    const fy = sp.yRoot - 3 + bob;
    fg.rect(fx, fy + 1, 3, 1, leafDark);
    fg.rect(fx - 1, fy, 4, 2, leafMid);
    fg.rect(fx, fy - 1, 3, 2, leafLit);
    fg.set(fx, fy - 1, (frame + idx * 5) % 16 < 3 ? leafHi : leafLit);
    fg.set(fx + 2, fy + 1, leafDark);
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
  const rustle = Math.round(Math.sin(t) * 0.7);
  const outline = hex('#211711');
  const vineDark = hex('#214f22');
  const vineMid = hex('#3a8234');
  const vineLit = hex('#5cb346');
  const pumpDark = hex('#9e3c14');
  const pumpMid = hex('#d9601e');
  const pumpLit = hex('#f58b2c');
  const pumpHi = hex('#ffc163');
  const stem = hex('#5c3e24');

  // Thick blocky rambling vines & chunky leaf pads
  fg.rect(2, 10, 11, 2, vineDark);
  fg.rect(5, 5, 2, 7, vineDark);
  fg.rect(2, 4 + rustle, 3, 3, vineMid);
  fg.rect(2, 4 + rustle, 2, 1, vineLit);
  fg.rect(10 + rustle, 10, 4, 3, vineMid);
  fg.rect(11 + rustle, 10, 2, 1, vineLit);

  // Back-right chunky ribbed pumpkin (x=9..14, y=2..7)
  paintCropRootAnchor(out, 9, 7, 6);
  fg.rect(9, 3, 6, 4, pumpMid);
  fg.line(10, 2, 13, 2, pumpLit);
  fg.line(10, 7, 13, 7, pumpDark);
  fg.line(9, 4, 9, 6, pumpDark);
  fg.line(14, 4, 14, 6, pumpDark);
  fg.line(12, 4, 12, 6, pumpDark);
  fg.rect(10, 3, 2, 2, pumpHi);
  fg.rect(11, 3, 2, 1, stem);

  // Front-left bold hero pumpkin (x=2..9, y=7..14)
  paintCropRootAnchor(out, 3, 14, 6);
  fg.rect(2, 8, 8, 5, pumpMid);
  fg.line(3, 7, 8, 7, pumpLit);
  fg.line(3, 13, 8, 13, pumpDark);
  fg.line(2, 9, 2, 12, pumpDark);
  fg.line(9, 9, 9, 12, pumpDark);
  fg.line(5, 9, 5, 13, pumpDark);
  fg.line(6, 9, 6, 13, pumpDark);
  fg.rect(3, 8, 2, 2, frame % 8 < 3 ? pumpHi : pumpLit);
  fg.rect(7, 8, 2, 2, pumpLit);
  fg.rect(5, 7, 2, 2, stem);
  fg.set(7 + rustle, 7, vineLit);

  fg.outline(outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawCropTomato(frame: number): HTMLCanvasElement {
  const out = new PixelGrid(16, 16);
  const fg = new PixelGrid(16, 16);
  const t = (frame / 16) * Math.PI * 2;
  const sway = Math.round(Math.sin(t) * 0.7);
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

  // 3 chunky staked tomato bushes (back-left, back-right, front-center)
  const bushes = [
    { cx: 5, yRoot: 6, phase: 0.0, fruitOff: [-2, 0] },
    { cx: 11, yRoot: 6, phase: 0.8, fruitOff: [1, -2] },
    { cx: 8, yRoot: 13, phase: 1.5, fruitOff: [-2, 1] },
  ];

  bushes.forEach((b, bIdx) => {
    const bSway = bIdx === 2 ? sway : Math.round(Math.sin(t + b.phase) * 0.65);
    paintCropRootAnchor(out, b.cx - 2, b.yRoot + 1, 5);

    // Chunky 2px wooden stake anchored in base
    fg.rect(b.cx, b.yRoot - 5, 2, 6, stake);
    fg.line(b.cx, b.yRoot - 5, b.cx + 1, b.yRoot - 5, stakeLit);

    // Thick blocky 6x4 leafy shrub dome
    const rx = b.cx + bSway;
    const ry = b.yRoot - 4;
    fg.rect(rx - 3, ry + 1, 6, 3, leafMid);
    fg.rect(rx - 2, ry, 4, 4, leafLit);
    fg.line(rx - 2, ry + 3, rx + 2, ry + 3, leafDark);
    fg.set(rx - 3, ry + 3, leafDark);
    fg.set(rx + 2, ry + 3, leafDark);

    // Plump 2x2 glossy tomatoes + bright blossom
    const fx1 = rx + b.fruitOff[0];
    const fx2 = rx + b.fruitOff[1];
    fg.rect(fx1, ry + 1, 2, 2, tomMid);
    fg.set(fx1, ry + 1, (frame + bIdx * 4) % 16 < 3 ? tomHi : tomMid);
    fg.set(fx1 + 1, ry + 2, tomDark);

    fg.rect(fx2, ry + 2, 2, 2, tomMid);
    fg.set(fx2, ry + 2, tomHi);
    fg.set(fx2 + 1, ry + 3, tomDark);
    fg.set(rx, ry, blossom);
  });

  fg.outline(outline);
  const res = out.toCanvas();
  res.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return res;
}

function drawCropSugarCane(
  variant: 'lush' | 'plume',
  frame: number
): HTMLCanvasElement {
  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const t = (frame / 16) * Math.PI * 2;
  const outline = hex('#162417');

  const caneDark = variant === 'lush' ? hex('#28612b') : hex('#3a692b');
  const caneMid = variant === 'lush' ? hex('#44963e') : hex('#639c3e');
  const caneLit = variant === 'lush' ? hex('#72c752') : hex('#98bf4b');
  const caneNode = hex('#d9f5a6');
  const leafDark = hex('#255c27');
  const leafLit = hex('#6cc44f');
  const leafHi = hex('#a9eb75');
  const plumeMid = hex('#ded3b4');
  const plumeLit = hex('#fff7e0');

  // 2 depth rows of thick chunky cane stalks anchored in bottom-center 16x16 (x=4..19, y=8..23)
  const stalks = [
    { bx: 5, yRoot: 14, h: 9, phase: 0.0 },
    { bx: 11, yRoot: 14, h: 10, phase: 0.6 },
    { bx: 16, yRoot: 14, h: 9, phase: 1.2 },
    { bx: 7, yRoot: 21, h: 10, phase: 0.9 },
    { bx: 13, yRoot: 21, h: 10, phase: 1.7 },
  ];

  stalks.forEach((st, idx) => {
    const swayTop = Math.round(Math.sin(t + st.phase) * 1.05);
    const swayMid = Math.round(swayTop * 0.5);
    const topY = st.yRoot - st.h;

    paintCropRootAnchor(out, st.bx, st.yRoot, 3);

    // Chunky 3px-wide segmented bamboo/cane column
    for (let dy = 0; dy <= st.h; dy++) {
      const y = st.yRoot - dy;
      const frac = dy / st.h;
      const x = st.bx + (frac > 0.68 ? swayTop : frac > 0.34 ? swayMid : 0);
      const isNode = dy > 0 && dy < st.h && dy % 3 === 0;

      fg.set(x, y, isNode ? caneNode : caneLit);
      fg.set(x + 1, y, isNode ? caneNode : caneMid);
      fg.set(x + 2, y, isNode ? caneLit : caneDark);
    }

    // Thick 2px-tall chunky leaf clusters fanning outward
    const tipX = st.bx + swayTop;
    const leafCol = (frame + idx * 4) % 16 < 3 ? leafHi : leafLit;
    const sideDir = idx % 2 === 0 ? -1 : 1;
    const lx1 = sideDir < 0 ? tipX - 3 : tipX + 2;
    fg.rect(lx1, topY + 2, 3, 2, leafCol);
    fg.line(lx1, topY + 3, lx1 + 2, topY + 3, leafDark);

    const lx2 = sideDir < 0 ? tipX + 2 : tipX - 2;
    fg.rect(lx2, topY + 5, 3, 2, leafLit);
    fg.set(lx2 + 1, topY + 6, leafDark);

    if (variant === 'plume') {
      // Bold blocky flowering reed plume
      fg.rect(tipX, topY - 2, 3, 3, plumeMid);
      fg.rect(tipX, topY - 2, 2, 2, plumeLit);
      if (idx === 1 || idx === 4) {
        fg.rect(tipX, topY - 3, 2, 1, plumeLit);
      }
    } else {
      fg.rect(tipX, topY - 1, 3, 2, leafCol);
      fg.set(tipX + 2, topY, leafDark);
    }
  });

  fg.outline(outline);

  // Subtle dew / pollen motes
  const moteX = Math.round(12 + Math.sin(t) * 5);
  const moteY = 3 + ((frame * 2) % 7);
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

// =============================================================================
// SHARED CIVILIZATION STOCKPILE (24x24 aligned base + disjoint food/wood overlays)
// Ground contact y = 21 (bottom #1f1510 outline at y = 22), zero baked shadows
// =============================================================================

function drawStockpileBase(): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WOOD_PALS.oak;

  // Low timber runners grounded at y = 21 (bottom outline sits at y = 22)
  fg.rect(4, 20, 3, 2, p.barkDark);
  fg.set(4, 20, p.barkMid);
  fg.rect(17, 20, 3, 2, p.barkDark);
  fg.set(19, 20, p.barkMid);
  fg.line(7, 20, 16, 20, p.barkDark);

  // Low back rail & corner stakes so empty stockpile reads clearly
  fg.rect(4, 15, 2, 4, p.barkMid);
  fg.set(4, 15, p.heartLit);
  fg.set(5, 15, p.heartMid);
  fg.rect(18, 15, 2, 4, p.barkMid);
  fg.set(18, 15, p.heartLit);
  fg.set(19, 15, p.heartMid);
  fg.line(6, 17, 17, 17, p.barkDark);
  fg.line(7, 17, 16, 17, p.barkMid);

  // Rough-hewn horizontal plank platform (y = 18..19)
  fg.rect(4, 18, 16, 2, p.barkMid);
  fg.line(4, 18, 19, 18, p.barkLit);
  fg.line(4, 19, 19, 19, p.barkDark);
  // Subtle bay divider notch & cross-cleat grain
  fg.set(11, 17, p.barkDark);
  fg.set(11, 18, p.barkDark);
  fg.set(12, 18, p.barkDark);
  fg.set(6, 19, p.heartDark);
  fg.set(17, 19, p.heartDark);
  fg.set(8, 18, p.heartMid);
  fg.set(15, 18, p.heartMid);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawStockpileFoodOverlay(): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const outline = WOOD_PALS.oak.outline;
  // Disjoint Left Bay (interior x = 5..10, outline x = 4..11; never reaches x >= 12)
  const rootDark = hex('#5c4330');
  const rootMid = hex('#856346');
  const rootLit = hex('#ad8762');
  const leafDark = hex('#426e2c');
  const leafLit = hex('#5f943c');
  const seedGold = hex('#cca849');
  const seedLit = hex('#ebd075');
  const berryRed = hex('#9e3b42');
  const berryLit = hex('#bd5959');
  const berryPlum = hex('#6b395c');

  // Resting neatly on deck y = 18
  fg.set(5, 18, rootDark);
  fg.set(6, 18, rootMid);
  fg.set(7, 18, rootLit);
  fg.set(8, 18, leafDark);
  fg.set(9, 18, leafLit);
  fg.set(10, 18, rootMid);

  fg.set(5, 17, rootMid);
  fg.set(6, 17, rootLit);
  fg.set(7, 17, berryRed);
  fg.set(8, 17, seedGold);
  fg.set(9, 17, leafLit);
  fg.set(10, 17, berryPlum);

  fg.set(5, 16, leafDark);
  fg.set(6, 16, leafLit);
  fg.set(7, 16, berryLit);
  fg.set(8, 16, seedLit);
  fg.set(9, 16, berryRed);

  fg.set(6, 15, leafLit);
  fg.set(7, 15, berryLit);
  fg.set(8, 15, seedGold);

  fg.outline(outline);
  return fg.toCanvas();
}

function drawStockpileWoodOverlay(): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WOOD_PALS.oak;
  const twineLit = hex('#d4b475');
  const twineDark = hex('#9e744b');

  // Disjoint Right Bay (interior x = 13..18, outline x = 12..19; never reaches x <= 11)
  // Bottom log resting on deck (y = 17..18)
  fg.rect(13, 17, 4, 2, p.barkMid);
  fg.line(13, 17, 16, 17, p.barkLit);
  fg.line(13, 18, 16, 18, p.barkDark);
  fg.set(17, 17, p.heartLit);
  fg.set(18, 17, p.heartMid);
  fg.set(17, 18, p.heartMid);
  fg.set(18, 18, p.heartDark);

  // Middle log staggered slightly up-back (y = 15..16)
  fg.rect(13, 15, 4, 2, p.barkMid);
  fg.line(13, 15, 16, 15, p.barkLit);
  fg.line(13, 16, 16, 16, p.barkDark);
  fg.set(17, 15, p.heartLit);
  fg.set(18, 15, p.heartMid);
  fg.set(17, 16, p.heartMid);
  fg.set(18, 16, p.heartDark);

  // Top stacked log (y = 14)
  fg.line(14, 14, 16, 14, p.barkLit);
  fg.set(17, 14, p.heartLit);

  // Cord strap binding the small bundle
  fg.set(15, 14, twineLit);
  fg.set(15, 15, twineLit);
  fg.set(15, 16, twineDark);
  fg.set(15, 17, twineLit);
  fg.set(15, 18, twineDark);

  fg.outline(p.outline);
  return fg.toCanvas();
}

// =============================================================================
// KINFIELD ITEM PACK (24x24 Individual Transparent Sprites, No Baked Shadows)
// =============================================================================

function drawItemRawGame(): HTMLCanvasElement {
  // Extracted directly from food_raw_4x4 cell 0 (Raw Beef Steak) with no baked shadow, visually centered in 24x24
  const fg = new PixelGrid(24, 24);
  const outline = hex('#211717');
  const dark = hex('#8c2029');
  const mid = hex('#c4333d');
  const lit = hex('#e35959');
  const fat = hex('#fae8e3');
  const bone = hex('#f2eadc');

  fg.rect(8, 10, 8, 5, mid);
  fg.rect(9, 9, 6, 1, lit);
  fg.line(8, 14, 15, 14, dark);
  fg.line(9, 11, 13, 11, fat);
  fg.set(14, 12, fat);
  fg.rect(13, 12, 2, 2, bone);

  fg.outline(outline);
  return fg.toCanvas();
}

function drawItemWoodLog(): HTMLCanvasElement {
  // One short oak log with readable bark grain and concentric cut end, visually centered in 24x24
  const fg = new PixelGrid(24, 24);
  const p = WOOD_PALS.oak;

  fg.rect(6, 10, 8, 3, p.barkMid);
  fg.line(7, 9, 14, 9, p.barkLit);
  fg.line(7, 13, 13, 13, p.barkDark);
  fg.set(10, 9, p.barkMid);
  fg.set(8, 10, p.barkLit);
  fg.set(9, 10, p.barkLit);
  fg.set(11, 10, p.barkDark);
  fg.set(8, 11, p.barkDark);
  fg.set(9, 11, p.barkDark);
  fg.set(10, 12, p.barkDark);
  fg.set(11, 12, p.barkDark);
  fg.line(13, 10, 13, 12, p.barkDark);

  // Readable cut end facing 3/4 right
  fg.rect(14, 10, 3, 3, p.heartMid);
  fg.line(14, 9, 15, 9, p.heartDark);
  fg.line(14, 13, 15, 13, p.heartDark);
  fg.line(17, 10, 17, 12, p.heartDark);
  fg.set(14, 10, p.heartLit);
  fg.set(15, 10, p.heartLit);
  fg.set(14, 11, p.heartLit);
  fg.set(15, 11, p.heartDark);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawPropWoodBundle(): HTMLCanvasElement {
  // Three compact short oak logs bound with twine, sized to fit cleanly in front of an adult's torso
  // Grip point (from top-left): (11, 13)
  const fg = new PixelGrid(24, 24);
  const p = WOOD_PALS.oak;
  const twineLit = hex('#d4b475');
  const twineDark = hex('#9e744b');

  // Bottom-front log (y = 12..13)
  fg.rect(8, 12, 4, 2, p.barkMid);
  fg.line(8, 12, 11, 12, p.barkLit);
  fg.line(8, 13, 11, 13, p.barkDark);
  fg.set(12, 12, p.heartLit);
  fg.set(13, 12, p.heartMid);
  fg.set(12, 13, p.heartMid);
  fg.set(13, 13, p.heartDark);

  // Bottom-back log (y = 11..12, staggered 1px right & up)
  fg.rect(9, 11, 4, 1, p.barkMid);
  fg.set(13, 11, p.heartLit);
  fg.set(14, 11, p.heartMid);
  fg.set(14, 12, p.heartDark);

  // Top stacked log (y = 9..10)
  fg.rect(8, 9, 5, 2, p.barkMid);
  fg.line(8, 9, 12, 9, p.barkLit);
  fg.line(8, 10, 12, 10, p.barkDark);
  fg.set(13, 9, p.heartLit);
  fg.set(14, 9, p.heartMid);
  fg.set(13, 10, p.heartMid);
  fg.set(14, 10, p.heartDark);

  // Twine binding cord
  fg.set(10, 9, twineLit);
  fg.set(10, 10, twineLit);
  fg.set(10, 11, twineDark);
  fg.set(10, 12, twineLit);
  fg.set(10, 13, twineDark);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawItemStoneHatchet(): HTMLCanvasElement {
  // Compact stone-headed hatchet with short wooden handle
  // Grip point (from top-left): (9, 14)
  const fg = new PixelGrid(24, 24);
  const outline = hex('#171315');
  const haftDark = hex('#59391f');
  const haftMid = hex('#875c36');
  const haftLit = hex('#b58457');
  const twineLit = hex('#d4b475');
  const twineDark = hex('#9e744b');
  const stoneDark = hex('#51596b');
  const stoneMid = hex('#737d91');
  const stoneLit = hex('#99a4b8');
  const stoneHi = hex('#c7d0e0');

  // Short 2px-thick wooden handle
  fg.set(7, 16, haftDark);
  fg.set(8, 16, haftMid);
  fg.set(8, 15, haftMid);
  fg.set(9, 15, haftDark);
  fg.set(9, 14, haftLit);
  fg.set(10, 14, haftDark);
  fg.set(10, 13, haftMid);
  fg.set(11, 13, haftDark);
  fg.set(11, 12, haftLit);
  fg.set(12, 12, haftDark);
  fg.set(12, 11, haftMid);

  // Compact chipped stone wedge head
  fg.set(10, 9, stoneDark);
  fg.set(11, 9, stoneMid);
  fg.set(11, 10, stoneMid);
  fg.set(12, 8, stoneMid);
  fg.set(12, 9, stoneMid);
  fg.set(13, 8, stoneLit);
  fg.set(13, 9, stoneLit);
  fg.set(13, 10, stoneMid);
  fg.set(14, 8, stoneLit);
  fg.set(14, 9, stoneLit);
  fg.set(14, 10, stoneLit);
  fg.set(14, 11, stoneDark);
  fg.set(15, 7, stoneLit);
  fg.set(15, 8, stoneHi);
  fg.set(15, 9, stoneHi);
  fg.set(15, 10, stoneLit);
  fg.set(15, 11, stoneDark);
  fg.set(16, 8, stoneHi);
  fg.set(16, 9, stoneHi);
  fg.set(16, 10, stoneHi);
  fg.set(16, 11, stoneMid);

  // Twine socket lashing
  fg.set(11, 11, twineLit);
  fg.set(12, 10, twineLit);
  fg.set(12, 11, twineDark);
  fg.set(13, 10, twineDark);

  fg.outline(outline);
  return fg.toCanvas();
}

function drawItemWoodenMallet(): HTMLCanvasElement {
  // Chunky wooden mallet with wide T-block silhouette distinct from hatchet
  // Grip point (from top-left): (11, 14)
  const fg = new PixelGrid(24, 24);
  const outline = hex('#171315');
  const p = WOOD_PALS.oak;
  const haftDark = hex('#59391f');
  const haftMid = hex('#875c36');
  const haftLit = hex('#b58457');
  const twineLit = hex('#d4b475');
  const twineDark = hex('#9e744b');

  // Chunky cylindrical timber mallet head (x = 6..17, y = 6..10)
  fg.rect(8, 6, 8, 5, p.barkMid);
  fg.line(7, 6, 16, 6, p.barkLit);
  fg.line(9, 7, 13, 7, p.barkLit);
  fg.line(7, 10, 16, 10, p.barkDark);
  fg.line(8, 9, 15, 9, p.barkDark);
  fg.set(11, 6, p.heartMid);
  fg.set(12, 6, p.heartMid);
  fg.set(11, 8, p.barkDark);
  fg.set(12, 8, p.barkDark);

  // Left & right cut end-grain faces
  fg.rect(6, 7, 2, 3, p.heartMid);
  fg.set(6, 7, p.heartLit);
  fg.set(7, 7, p.heartLit);
  fg.set(6, 9, p.heartDark);
  fg.set(7, 9, p.heartDark);

  fg.rect(16, 7, 2, 3, p.heartMid);
  fg.set(16, 7, p.heartLit);
  fg.set(17, 8, p.heartDark);
  fg.set(16, 9, p.heartDark);
  fg.set(17, 9, p.heartDark);

  // Central sturdy vertical handle
  fg.line(11, 11, 11, 16, haftLit);
  fg.line(12, 11, 12, 16, haftMid);
  fg.set(11, 11, twineLit);
  fg.set(12, 11, twineDark);
  fg.set(10, 17, haftMid);
  fg.set(11, 17, haftMid);
  fg.set(12, 17, haftDark);
  fg.set(13, 17, haftDark);

  fg.outline(outline);
  return fg.toCanvas();
}

// =============================================================================
// TIERED HOUSES — 60° TOP-DOWN OBLIQUE PERSPECTIVE (32x32 Single Sprites)
// Tier 1: Thatch Hut · Tier 2: Timber Cabin · Tier 3: Stone & Slate Homestead
// Elevated ~60° top-down camera: foreshortened horizontal front walls (4–6 px),
// deep rectangular ground footprints, and broad pitched roofs seen from above,
// grounded at y=28 (outline y=29).
// =============================================================================

const HOUSE_TIER_PAL = {
  ...WOOD_PALS.oak,
  // Tier 1 golden straw thatch
  thatchHi: hex('#f0b84a'),
  thatchLit: hex('#d99532'),
  thatchMid: hex('#b06e1e'),
  thatchDark: hex('#7d4710'),
  thatchShadow: hex('#522c09'),
  // Tier 2 cedar shingles
  cedarHi: hex('#cc8f4d'),
  cedarLit: hex('#ad7036'),
  cedarMid: hex('#875024'),
  cedarDark: hex('#5e3415'),
  // Dressed masonry & chimneys
  stoneHi: hex('#cfd8e8'),
  stoneLit: hex('#9aa5ba'),
  stoneMid: hex('#727c91'),
  stoneDark: hex('#4d5569'),
  stoneMortar: hex('#363c4a'),
  // Tier 3 half-timber plaster & slate-blue roof
  plasterLit: hex('#e8dcc5'),
  plasterMid: hex('#cbbba0'),
  plasterDark: hex('#9e8d73'),
  slateHi: hex('#789bc7'),
  slateLit: hex('#5c7da8'),
  slateMid: hex('#435e82'),
  slateDark: hex('#2d405c'),
  // Subtle mossy stone trim
  mossLit: hex('#6d8c45'),
  mossDark: hex('#49612d'),
  // Shared openings & lashing
  doorDeep: hex('#21140c'),
  doorMid: hex('#422717'),
  windowGlass: hex('#273447'),
  windowGlint: hex('#4e688a'),
  twineLit: hex('#d4b475'),
  twineDark: hex('#9e744b'),
};

function drawPerspectiveStake(
  fg: PixelGrid,
  x: number,
  yBottom: number,
  lit = true
): void {
  const c = HOUSE_TIER_PAL;
  fg.rect(x, yBottom - 2, 1, 3, lit ? c.barkMid : c.barkDark);
  fg.set(x, yBottom - 3, lit ? c.heartLit : c.heartMid);
}

// -----------------------------------------------------------------------------
// TIER 1: THATCH HUT (60° top-down footprint x=8..23, y=15..28)
// -----------------------------------------------------------------------------

function drawHouseTier1Site(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  const c = HOUSE_TIER_PAL;

  // Deep 60° top-down rectangular plot stakes & cord (x=8..23, y=15..28)
  drawPerspectiveStake(fg, 8, 15, false);
  drawPerspectiveStake(fg, 23, 15, false);

  fg.line(8, 15, 23, 15, c.twineDark);
  fg.line(8, 28, 23, 28, c.twineDark);
  fg.line(8, 16, 8, 27, c.twineDark);
  fg.line(23, 16, 23, 27, c.twineDark);

  // Stacked oak poles in upper-left of deep plot (x=10..15, y=18..25)
  fg.rect(10, 21, 6, 4, c.barkMid);
  fg.line(10, 21, 14, 21, c.barkLit);
  fg.line(10, 24, 15, 24, c.barkDark);
  fg.set(15, 21, c.heartLit);
  fg.set(15, 22, c.heartMid);
  fg.set(15, 23, c.heartMid);

  fg.rect(10, 18, 5, 3, c.barkMid);
  fg.line(10, 18, 13, 18, c.barkLit);
  fg.set(14, 18, c.heartLit);
  fg.set(14, 19, c.heartMid);

  // Bundled golden thatch sheaves on lower-right (x=16..22, y=19..27)
  fg.rect(16, 22, 6, 4, c.thatchMid);
  fg.line(16, 22, 21, 22, c.thatchLit);
  fg.line(16, 25, 21, 25, c.thatchDark);
  fg.set(18, 22, c.thatchHi);
  fg.line(19, 22, 19, 25, c.twineLit);

  fg.rect(17, 18, 4, 4, c.thatchLit);
  fg.line(17, 18, 19, 18, c.thatchHi);
  fg.line(19, 19, 19, 21, c.twineDark);

  // Ridge pole laid diagonally across the plot
  fg.line(10, 26, 20, 17, c.barkLit);
  fg.line(11, 26, 21, 17, c.barkMid);

  // Front stakes
  drawPerspectiveStake(fg, 8, 28, true);
  drawPerspectiveStake(fg, 23, 28, true);

  fg.outline(c.outline);
  return fg.toCanvas();
}

function drawHouseTier1Frame(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  const c = HOUSE_TIER_PAL;

  // Deep 60° rear sill & shorter rear wall frame (x=9..22, y=12..16)
  fg.line(9, 16, 22, 16, c.barkDark);
  fg.rect(9, 12, 1, 4, c.barkDark);
  fg.rect(22, 12, 1, 4, c.barkDark);
  fg.line(9, 12, 22, 12, c.barkDark);

  // Top-down side ground sills & receding side wall-plates (y=16..28, y=12..23)
  fg.line(8, 16, 8, 28, c.barkMid);
  fg.line(23, 16, 23, 28, c.barkMid);
  fg.line(8, 23, 9, 12, c.barkMid);
  fg.line(23, 23, 22, 12, c.barkMid);

  // Exposed overhead ridge & rafters seen steeply from above (ridge x=10..21, y=13..14)
  fg.line(10, 13, 21, 13, c.barkLit);
  fg.line(10, 14, 21, 14, c.barkMid);
  fg.line(10, 13, 8, 23, c.barkLit);
  fg.line(13, 14, 12, 23, c.barkMid);
  fg.line(18, 14, 19, 23, c.barkMid);
  fg.line(21, 13, 23, 23, c.barkDark);
  fg.line(10, 13, 9, 12, c.barkDark);
  fg.line(21, 13, 22, 12, c.barkDark);

  // Foreshortened horizontal front sill & doorway frame (x=13..18, y=25..28)
  fg.line(8, 28, 23, 28, c.barkDark);
  fg.line(9, 27, 22, 27, c.barkMid);
  fg.line(13, 25, 13, 28, c.barkLit);
  fg.line(18, 25, 18, 28, c.barkMid);
  fg.line(13, 25, 18, 25, c.barkLit);

  // Short foreshortened front corner posts (y=23..28)
  fg.rect(8, 23, 2, 6, c.barkMid);
  fg.line(8, 23, 8, 28, c.barkDark);
  fg.line(9, 24, 9, 28, c.barkLit);

  fg.rect(22, 23, 2, 6, c.barkMid);
  fg.line(22, 23, 22, 28, c.barkLit);
  fg.line(23, 24, 23, 28, c.barkDark);

  // Front horizontal eave plate
  fg.line(8, 23, 23, 23, c.barkLit);
  fg.set(9, 23, c.twineLit);
  fg.set(22, 23, c.twineLit);
  fg.set(15, 13, c.twineLit);

  fg.outline(c.outline);
  return fg.toCanvas();
}

function drawHouseTier1Complete(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  const c = HOUSE_TIER_PAL;

  // 1. Foreshortened horizontal front timber wall at 60° (x=8..23, y=24..28)
  fg.rect(8, 24, 16, 5, c.heartMid);
  fg.line(8, 24, 23, 24, c.barkDark);
  fg.line(8, 26, 23, 26, c.barkDark);
  fg.line(8, 28, 23, 28, c.barkDark);
  fg.line(9, 25, 22, 25, c.heartLit);
  fg.line(9, 27, 22, 27, c.heartLit);

  // Corner posts
  fg.line(8, 24, 8, 28, c.barkMid);
  fg.line(23, 24, 23, 28, c.barkDark);

  // Compact doorway (x=14..17, y=25..28) + small shutter windows (x=10..11 & x=20..21)
  fg.rect(14, 25, 4, 4, c.doorDeep);
  fg.rect(15, 26, 2, 3, c.doorMid);
  fg.line(14, 25, 17, 25, c.barkMid);

  fg.rect(10, 25, 2, 2, c.windowGlass);
  fg.set(10, 25, c.windowGlint);
  fg.rect(20, 25, 2, 2, c.windowGlass);
  fg.set(20, 25, c.windowGlint);

  // 2. Broad 60° top-down golden-straw thatch canopy (y=9..24, x=6..25)
  // Upper-back thatch roof strip behind main ridge (y=9..11) for strong 60° tilt!
  for (let y = 9; y <= 11; y++) {
    const t = (11 - y) / 2;
    const xLeft = Math.round(9 + t * 2);
    const xRight = Math.round(22 - t * 2);
    for (let x = xLeft; x <= xRight; x++) {
      const col = y === 9 ? c.thatchDark : y === 10 ? c.thatchMid : c.thatchLit;
      fg.set(x, y, col);
    }
  }

  // Deep front-facing & hipped golden thatch slope sweeping down to y=24
  for (let y = 12; y <= 24; y++) {
    const t = (y - 12) / 12;
    const xLeft = Math.round(9 - t * 3); // 9 -> 6
    const xRight = Math.round(22 + t * 3); // 22 -> 25
    for (let x = xLeft; x <= xRight; x++) {
      let col = x <= 15 ? c.thatchLit : c.thatchMid;
      if (y <= 15 && x <= 16) col = c.thatchHi;
      if (x <= xLeft + 2 && y <= 20) col = c.thatchHi;
      if (x >= xRight - 1) col = c.thatchDark;
      if ((x + (y % 2 === 0 ? 0 : 1)) % 3 === 0 && col === c.thatchMid) {
        col = c.thatchDark;
      }
      if (x % 4 === 1 && y >= 16 && col === c.thatchLit) {
        col = c.thatchHi;
      }
      fg.set(x, y, col);
    }
  }

  // Compact foreshortened front gable peek at the lower eave (x=12..19, y=20..24)
  for (let y = 20; y <= 23; y++) {
    const hw = y - 19; // 1..4
    for (let x = 15 - hw; x <= 16 + hw; x++) {
      fg.set(x, y, y <= 21 ? c.barkDark : c.heartMid);
    }
  }
  fg.rect(15, 22, 2, 2, c.doorDeep);
  for (let i = 0; i <= 4; i++) {
    fg.set(15 - i, 19 + i, c.thatchHi);
    fg.set(16 + i, 19 + i, c.thatchDark);
  }
  // Ragged thatch lower eave shadow
  fg.line(6, 24, 11, 24, c.thatchDark);
  fg.line(20, 24, 25, 24, c.thatchShadow);
  fg.set(7, 25, c.thatchDark);
  fg.set(24, 25, c.thatchShadow);

  // Wide horizontal ridge cap at y=11..12
  fg.line(9, 11, 22, 11, c.thatchHi);
  fg.line(9, 12, 22, 12, c.thatchLit);

  fg.outline(c.outline);
  return fg.toCanvas();
}

// -----------------------------------------------------------------------------
// TIER 2: TIMBER CABIN (60° top-down footprint x=5..26, y=13..28)
// -----------------------------------------------------------------------------

function drawTier2CornerFootings(fg: PixelGrid): void {
  const c = HOUSE_TIER_PAL;
  // Foreshortened front-left stone corner footing (x=5..8, y=26..28)
  fg.rect(5, 26, 4, 3, c.stoneMid);
  fg.line(5, 26, 8, 26, c.stoneLit);
  fg.line(5, 28, 8, 28, c.stoneDark);
  fg.set(5, 26, c.stoneHi);

  // Foreshortened front-right stone corner footing (x=23..26, y=26..28)
  fg.rect(23, 26, 4, 3, c.stoneMid);
  fg.line(23, 26, 25, 26, c.stoneLit);
  fg.line(23, 28, 26, 28, c.stoneDark);
  fg.set(26, 27, c.stoneDark);
}

function drawHouseTier2Site(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  const c = HOUSE_TIER_PAL;

  // Deep 60° rectangular plot stakes & cord (x=5..26, y=13..28)
  drawPerspectiveStake(fg, 5, 13, false);
  drawPerspectiveStake(fg, 26, 13, false);

  fg.line(5, 13, 26, 13, c.twineDark);
  fg.line(5, 28, 26, 28, c.twineDark);
  fg.line(5, 14, 5, 27, c.twineDark);
  fg.line(26, 14, 26, 27, c.twineDark);

  // Left pile: stacked sawn oak wall planks in deep plot (x=7..14, y=17..26)
  fg.rect(7, 22, 8, 5, c.heartMid);
  fg.line(7, 22, 13, 22, c.heartLit);
  fg.line(7, 26, 14, 26, c.barkDark);
  fg.rect(13, 22, 2, 5, c.heartLit);

  fg.rect(8, 18, 6, 4, c.heartMid);
  fg.line(8, 18, 12, 18, c.heartLit);
  fg.set(13, 19, c.heartLit);

  // Center pile: heavy squared timber beams & ridge log (x=14..21, y=15..25)
  fg.rect(15, 21, 6, 4, c.barkMid);
  fg.line(15, 21, 19, 21, c.barkLit);
  fg.rect(19, 21, 2, 4, c.heartMid);
  fg.rect(16, 17, 5, 4, c.barkMid);
  fg.line(16, 17, 19, 17, c.barkLit);
  fg.line(14, 16, 21, 14, c.barkLit);

  // Right pile: cut granite footing & chimney blocks (x=21..25, y=18..26)
  fg.rect(21, 21, 4, 5, c.stoneMid);
  fg.line(21, 21, 24, 21, c.stoneLit);
  fg.line(21, 24, 24, 24, c.stoneMortar);
  fg.rect(22, 18, 3, 3, c.stoneLit);
  fg.set(22, 18, c.stoneHi);

  // Front stakes
  drawPerspectiveStake(fg, 5, 28, true);
  drawPerspectiveStake(fg, 26, 28, true);

  fg.outline(c.outline);
  return fg.toCanvas();
}

function drawHouseTier2Frame(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  const c = HOUSE_TIER_PAL;

  // Deep 60° rear sill & short rear wall frame (x=7..24, y=9..13)
  fg.line(7, 13, 24, 13, c.barkDark);
  fg.rect(7, 9, 1, 4, c.barkDark);
  fg.rect(24, 9, 1, 4, c.barkDark);
  fg.line(7, 9, 24, 9, c.barkDark);

  // Side ground sills & side wall-plates receding deeply up (y=13..27, y=9..22)
  fg.line(6, 13, 6, 27, c.barkMid);
  fg.line(25, 13, 25, 27, c.barkMid);
  fg.line(6, 22, 7, 9, c.barkMid);
  fg.line(25, 22, 24, 9, c.barkMid);

  // Broad overhead roof ridge & 60° rafters spanning down into floor frame
  fg.rect(8, 8, 16, 2, c.barkMid);
  fg.line(8, 8, 23, 8, c.barkLit);
  fg.line(8, 8, 5, 22, c.barkLit);
  fg.line(12, 9, 10, 22, c.barkMid);
  fg.line(19, 9, 21, 22, c.barkMid);
  fg.line(23, 8, 26, 22, c.barkDark);
  fg.line(8, 8, 7, 9, c.barkDark);
  fg.line(23, 8, 24, 9, c.barkDark);

  // Foreshortened front cross-gable truss (x=11..20, peak y=16)
  fg.line(15, 16, 11, 22, c.barkLit);
  fg.line(16, 16, 20, 22, c.barkMid);
  fg.line(15, 16, 15, 9, c.barkMid);

  // Foreshortened front ground sill & stone corner footings
  fg.line(9, 27, 22, 27, c.barkMid);
  fg.line(9, 28, 22, 28, c.barkDark);
  drawTier2CornerFootings(fg);

  // Short upright front corner posts (y=22..28) & doorway frame (x=14..17, y=24..28)
  fg.rect(5, 22, 2, 5, c.barkMid);
  fg.line(5, 22, 5, 26, c.barkDark);
  fg.line(6, 23, 6, 26, c.barkLit);

  fg.rect(25, 22, 2, 5, c.barkMid);
  fg.line(25, 22, 25, 26, c.barkLit);
  fg.line(26, 23, 26, 26, c.barkDark);

  fg.line(14, 24, 14, 28, c.barkLit);
  fg.line(17, 24, 17, 28, c.barkMid);
  fg.line(14, 24, 17, 24, c.barkLit);

  // Front eave plate & joint markers
  fg.line(5, 22, 26, 22, c.barkLit);
  fg.set(6, 22, c.twineLit);
  fg.set(25, 22, c.twineLit);
  fg.set(15, 16, c.twineLit);

  fg.outline(c.outline);
  return fg.toCanvas();
}

function drawHouseTier2Complete(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  const c = HOUSE_TIER_PAL;

  // 1. Foreshortened horizontal front plank wall at 60° (x=6..25, y=23..28)
  fg.rect(6, 23, 20, 6, c.heartMid);
  for (const py of [23, 25, 27, 28]) {
    fg.line(6, py, 25, py, c.barkDark);
  }
  fg.line(7, 24, 24, 24, c.heartLit);
  fg.line(7, 26, 13, 26, c.heartLit);
  fg.line(18, 26, 24, 26, c.heartLit);

  // Short corner posts & stone footings
  fg.rect(5, 23, 2, 4, c.barkMid);
  fg.line(6, 23, 6, 26, c.barkLit);
  fg.rect(25, 23, 2, 4, c.barkMid);
  fg.line(25, 23, 25, 26, c.barkLit);
  drawTier2CornerFootings(fg);

  // Compact stone doorstep + recessed doorway (x=14..17, y=24..28)
  fg.rect(13, 27, 6, 2, c.stoneLit);
  fg.line(13, 28, 18, 28, c.stoneDark);
  fg.rect(14, 24, 4, 4, c.doorDeep);
  fg.rect(15, 25, 2, 3, c.doorMid);
  fg.set(17, 26, c.heartLit);
  fg.line(14, 24, 17, 24, c.barkMid);

  // Compact wide windows (x=9..11 & x=20..22, y=24..25)
  for (const wx of [9, 20]) {
    fg.rect(wx, 24, 3, 2, c.windowGlass);
    fg.set(wx, 24, c.windowGlint);
    fg.line(wx, 26, wx + 2, 26, c.barkLit);
  }

  // 2. Expansive 60° top-down cedar-shingled roof (y=6..24, x=4..27)
  // Visible upper-back cedar slope behind ridge (y=6..8) for unmistakable 60° pitch
  for (let y = 6; y <= 8; y++) {
    const inset = 8 - y;
    for (let x = 7 + inset; x <= 24 - inset; x++) {
      fg.set(x, y, y === 6 ? c.cedarDark : c.cedarMid);
    }
  }

  // Deep front-facing cedar roof slope (y=9..23)
  for (let y = 9; y <= 23; y++) {
    const t = (y - 9) / 14;
    const xLeft = Math.round(7 - t * 3); // 7 -> 4
    const xRight = Math.round(24 + t * 3); // 24 -> 27
    for (let x = xLeft; x <= xRight; x++) {
      let col = x <= 15 ? c.cedarLit : c.cedarMid;
      if (y <= 12 && x <= 16) col = c.cedarHi;
      if (x <= xLeft + 2 && y <= 19) col = c.cedarHi;
      if (y >= 20) col = c.cedarDark;
      if (y % 2 === 0 && (x + y) % 3 === 0) col = c.cedarDark;
      if (x === xLeft || x === xRight) col = c.barkMid;
      fg.set(x, y, col);
    }
  }

  // Wide horizontal ridge beam cap (x=7..24, y=8..9)
  fg.line(7, 8, 24, 8, c.cedarHi);
  fg.line(7, 9, 24, 9, c.barkLit);

  // Foreshortened front cross-gable at center eave (x=11..20, peak y=16, y=16..23)
  for (let y = 17; y <= 23; y++) {
    const hw = Math.min(5, y - 16);
    for (let x = 15 - hw; x <= 16 + hw; x++) {
      fg.set(x, y, y <= 18 ? c.barkDark : c.heartMid);
    }
  }
  fg.rect(15, 20, 2, 2, c.doorDeep);
  fg.line(11, 22, 20, 22, c.barkDark);
  for (let i = 0; i <= 5; i++) {
    fg.set(15 - i, 16 + i, c.heartLit);
    fg.set(16 + i, 16 + i, c.barkMid);
    if (i > 0 && i < 5) {
      fg.set(15 - i, 17 + i, c.barkMid);
      fg.set(16 + i, 17 + i, c.barkDark);
    }
  }
  fg.line(4, 23, 10, 23, c.barkDark);
  fg.line(21, 23, 27, 23, c.barkDark);

  // 3. Stone chimney rising cleanly from upper-right roof slope (x=20..22, y=3..10)
  fg.rect(20, 3, 3, 7, c.stoneMid);
  fg.line(20, 3, 20, 9, c.stoneLit);
  fg.line(22, 3, 22, 9, c.stoneDark);
  fg.set(20, 3, c.stoneHi);
  fg.set(21, 4, c.stoneMortar);
  fg.set(21, 7, c.stoneMortar);
  fg.line(20, 10, 22, 10, c.cedarDark);

  fg.outline(c.outline);
  return fg.toCanvas();
}

// -----------------------------------------------------------------------------
// TIER 3: STONE & SLATE HOMESTEAD (60° top-down twin-wing front homestead,
// main left hall x=3..18 y=4..28 + attached right wing x=18..28 y=4..26)
// -----------------------------------------------------------------------------

function drawTier3StonePlinth(fg: PixelGrid): void {
  const c = HOUSE_TIER_PAL;
  // Foreshortened main left hall stone lower wall (x=3..18, y=24..28)
  fg.rect(3, 24, 16, 5, c.stoneMid);
  fg.line(3, 24, 18, 24, c.stoneLit);
  fg.line(3, 28, 18, 28, c.stoneDark);
  fg.set(4, 25, c.stoneHi);
  fg.set(10, 25, c.stoneHi);
  fg.set(16, 25, c.stoneHi);
  fg.line(3, 26, 18, 26, c.stoneMortar);

  // Subtle planter / mossy trim along main front edge (x=5..16, y=27..28)
  fg.line(5, 27, 16, 27, c.mossLit);
  fg.line(4, 28, 17, 28, c.plasterMid);

  // Foreshortened right wing stone base (x=19..28, y=22..26) + courtyard box (x=21..26, y=26..28)
  fg.rect(19, 22, 10, 4, c.stoneMid);
  fg.line(19, 22, 28, 22, c.stoneLit);
  fg.line(19, 25, 28, 25, c.stoneDark);
  fg.line(23, 23, 23, 25, c.stoneMortar);

  fg.rect(21, 26, 6, 3, c.stoneLit);
  fg.line(21, 28, 26, 28, c.stoneDark);
  fg.rect(22, 26, 4, 2, c.mossLit);
  fg.set(24, 27, c.mossDark);
}

function drawHouseTier3Site(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  const c = HOUSE_TIER_PAL;

  // Deep 60° twin-wing perimeter stakes & cord (left hall y=12..28, right wing y=11..26)
  drawPerspectiveStake(fg, 3, 12, false);
  drawPerspectiveStake(fg, 28, 11, false);

  fg.line(3, 12, 18, 12, c.twineDark);
  fg.line(18, 11, 28, 11, c.twineDark);
  fg.line(3, 13, 3, 27, c.twineDark);
  fg.line(3, 28, 18, 28, c.twineDark);
  fg.line(19, 26, 28, 26, c.twineDark);
  fg.line(28, 12, 28, 25, c.twineDark);
  fg.line(21, 28, 26, 28, c.twineDark);

  // Left pile: dressed granite blocks inside deep plot (x=5..12, y=16..26)
  fg.rect(5, 21, 8, 5, c.stoneMid);
  fg.line(5, 21, 12, 21, c.stoneLit);
  fg.line(5, 25, 12, 25, c.stoneDark);
  fg.line(9, 21, 9, 25, c.stoneMortar);
  fg.set(6, 21, c.stoneHi);

  fg.rect(6, 17, 6, 4, c.stoneLit);
  fg.line(6, 20, 11, 20, c.stoneMid);
  fg.rect(7, 15, 4, 2, c.stoneLit);
  fg.set(7, 15, c.stoneHi);

  // Center pile: heavy squared oak timbers (x=13..20, y=15..25)
  fg.rect(13, 20, 7, 5, c.barkMid);
  fg.line(13, 20, 18, 20, c.barkLit);
  fg.rect(18, 20, 2, 5, c.heartMid);
  fg.rect(14, 16, 5, 4, c.heartMid);
  fg.line(14, 16, 18, 16, c.heartLit);

  // Right pile: blue slate roof tiles (x=21..26, y=15..24)
  fg.rect(21, 18, 5, 5, c.slateMid);
  fg.line(21, 18, 25, 18, c.slateLit);
  fg.line(21, 22, 25, 22, c.slateDark);
  fg.rect(22, 15, 3, 3, c.slateHi);

  // Front stakes
  drawPerspectiveStake(fg, 3, 28, true);
  drawPerspectiveStake(fg, 18, 28, true);

  fg.outline(c.outline);
  return fg.toCanvas();
}

function drawHouseTier3Frame(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  const c = HOUSE_TIER_PAL;

  // Deep 60° rear wall frames for left hall & right wing (y=8..13)
  fg.line(4, 12, 17, 12, c.barkDark);
  fg.rect(4, 8, 1, 4, c.barkDark);
  fg.rect(17, 8, 1, 4, c.barkDark);
  fg.line(4, 8, 17, 8, c.barkDark);

  fg.line(19, 10, 27, 10, c.barkDark);
  fg.rect(27, 7, 1, 3, c.barkDark);
  fg.line(19, 7, 27, 7, c.barkDark);

  // Deep top-down roof rafters from broad ridges (left ridge x=6..15, y=6; right x=20..26, y=5)
  fg.rect(6, 6, 10, 2, c.barkMid);
  fg.line(6, 6, 15, 6, c.barkLit);
  fg.line(6, 6, 3, 21, c.barkLit);
  fg.line(10, 7, 9, 21, c.barkMid);
  fg.line(15, 6, 18, 21, c.barkMid);
  fg.line(6, 6, 4, 8, c.barkDark);
  fg.line(15, 6, 17, 8, c.barkDark);

  fg.rect(20, 5, 7, 2, c.barkMid);
  fg.line(20, 5, 26, 5, c.barkLit);
  fg.line(20, 5, 19, 19, c.barkLit);
  fg.line(26, 5, 28, 19, c.barkDark);
  fg.line(26, 5, 27, 7, c.barkDark);

  // Foreshortened front gable trusses
  fg.line(10, 15, 4, 21, c.barkLit);
  fg.line(11, 15, 17, 21, c.barkMid);
  fg.line(23, 13, 20, 19, c.barkLit);
  fg.line(23, 13, 26, 19, c.barkMid);

  // Stone plinth & courtyard
  drawTier3StonePlinth(fg);

  // Short upright timber posts on main hall (y=21..25) & doorway frame
  fg.rect(3, 21, 2, 4, c.barkMid);
  fg.line(4, 21, 4, 24, c.barkLit);
  fg.rect(17, 21, 2, 4, c.barkMid);
  fg.line(17, 21, 17, 24, c.barkLit);
  fg.line(3, 21, 18, 21, c.barkLit);
  fg.line(9, 24, 9, 28, c.barkLit);
  fg.line(12, 24, 12, 28, c.barkMid);

  // Right wing short posts & doorway frame (y=19..26)
  fg.rect(27, 19, 2, 4, c.barkDark);
  fg.line(18, 19, 28, 19, c.barkMid);
  fg.line(22, 22, 22, 26, c.barkLit);
  fg.line(25, 22, 25, 26, c.barkMid);

  fg.set(10, 6, c.twineLit);
  fg.set(23, 5, c.twineLit);

  fg.outline(c.outline);
  return fg.toCanvas();
}

function drawHouseTier3Complete(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  const c = HOUSE_TIER_PAL;

  // 1. Foreshortened stone lower walls & courtyard at 60° (main y=24..28, right y=22..26)
  drawTier3StonePlinth(fg);

  // Main hall compact wooden doorway (x=9..12, y=25..27) & windows
  fg.rect(9, 25, 4, 3, c.doorDeep);
  fg.rect(10, 26, 2, 2, c.doorMid);
  fg.line(9, 25, 12, 25, c.barkMid);
  fg.rect(5, 25, 2, 2, c.windowGlass);
  fg.set(5, 25, c.windowGlint);
  fg.rect(14, 25, 2, 2, c.windowGlass);
  fg.set(14, 25, c.windowGlint);

  // Right wing compact plaster/timber front wall (y=19..22) & arched doorway (y=22..25)
  fg.rect(19, 19, 9, 3, c.plasterLit);
  fg.line(19, 19, 27, 19, c.barkDark);
  fg.line(19, 21, 27, 21, c.barkMid);
  fg.line(27, 19, 27, 22, c.barkDark);
  fg.rect(22, 22, 4, 4, c.doorDeep);
  fg.rect(23, 23, 2, 3, c.doorMid);
  fg.line(22, 22, 25, 22, c.barkMid);

  // 2. Right wing broad 60° top-down slate-blue pitched roof (x=17..29, y=4..19)
  // Top back slope strip (y=4..6) + broad front-facing slate roof slope (y=7..18)
  for (let y = 4; y <= 6; y++) {
    const inset = 6 - y;
    for (let x = 20 + inset; x <= 26 - inset; x++) {
      fg.set(x, y, y === 4 ? c.slateDark : c.slateMid);
    }
  }
  for (let y = 7; y <= 18; y++) {
    const t = (y - 7) / 11;
    const xLeft = Math.max(17, Math.round(20 - t * 3)); // 20 -> 17
    const xRight = Math.min(29, Math.round(26 + t * 3)); // 26 -> 29
    for (let x = xLeft; x <= xRight; x++) {
      let col = x <= 23 ? c.slateHi : c.slateMid;
      if (x <= 23 && y >= 13) col = c.slateLit;
      if (x > 23 && y <= 10) col = c.slateLit;
      if (y >= 16 && x > 23) col = c.slateDark;
      if ((x + y) % 3 === 0 && col === c.slateMid) col = c.slateDark;
      if (x === xLeft || x === xRight) col = c.barkMid;
      fg.set(x, y, col);
    }
  }
  fg.line(20, 6, 26, 6, c.heartLit);
  fg.line(20, 7, 26, 7, c.barkMid);

  // Right wing foreshortened front gable (x=20..26, peak y=13, y=13..19)
  for (let y = 14; y <= 18; y++) {
    const hw = Math.min(3, y - 13);
    for (let x = 23 - hw; x <= 23 + hw; x++) {
      fg.set(x, y, y <= 15 ? c.barkDark : c.plasterMid);
    }
  }
  fg.rect(22, 15, 2, 2, c.doorDeep);
  fg.line(20, 18, 27, 18, c.barkMid);
  for (let i = 0; i <= 3; i++) {
    fg.set(23 - i, 13 + i, c.heartLit);
    fg.set(23 + i, 13 + i, c.barkMid);
  }

  // 3. Main left hall expansive 60° top-down slate-blue roof (x=2..19, y=4..21)
  // Upper back slope behind ridge (y=4..6) so roof clearly pitches away at ~60°
  for (let y = 4; y <= 6; y++) {
    const inset = 6 - y;
    for (let x = 6 + inset; x <= 15 - inset; x++) {
      fg.set(x, y, y === 4 ? c.slateDark : c.slateMid);
    }
  }
  // Wide front slate roof plane sweeping broadly down (y=7..20)
  for (let y = 7; y <= 20; y++) {
    const t = (y - 7) / 13;
    const xLeft = Math.round(6 - t * 4); // 6 -> 2
    const xRight = Math.round(15 + t * 4); // 15 -> 19
    for (let x = xLeft; x <= xRight; x++) {
      let col = x <= 10 ? c.slateHi : c.slateMid;
      if (x <= 10 && y >= 14) col = c.slateLit;
      if (x > 10 && y <= 11) col = c.slateLit;
      if (x >= xRight - 2 && y >= 13) col = c.slateDark;
      if ((x + y * 2) % 4 === 0 && col === c.slateMid) col = c.slateDark;
      if (x === xLeft || x === xRight) col = c.barkMid;
      fg.set(x, y, col);
    }
  }
  // Wide horizontal timber ridge cap (x=6..15, y=6..7)
  fg.line(6, 6, 15, 6, c.heartLit);
  fg.line(6, 7, 15, 7, c.barkMid);

  // 4. Foreshortened front-facing half-timber gable under main roof (x=4..17, peak y=15, y=15..24)
  for (let y = 16; y <= 23; y++) {
    const hw = Math.min(6, y - 15);
    for (let x = 10 - hw; x <= 11 + hw; x++) {
      const col = y <= 18 ? c.barkDark : y <= 20 ? c.plasterMid : c.plasterLit;
      fg.set(x, y, col);
    }
  }
  // Horizontal tie beam & compact attic window
  fg.line(4, 23, 17, 23, c.barkMid);
  fg.rect(10, 19, 2, 2, c.doorDeep);
  fg.line(8, 22, 13, 22, c.stoneDark);

  // Sloping brown timber gable trim framing the foreshortened front triangle
  for (let i = 0; i <= 5; i++) {
    fg.set(10 - i, 15 + i, c.heartLit);
    fg.set(11 + i, 15 + i, c.barkMid);
    if (i > 0 && i < 5) {
      fg.set(10 - i, 16 + i, c.barkMid);
      fg.set(11 + i, 16 + i, c.barkDark);
    }
  }
  // Subtle mossy vine accent on right gable trim
  fg.set(14, 18, c.mossLit);
  fg.set(15, 19, c.mossLit);
  fg.set(15, 20, c.mossDark);

  // Lower eave dark trim
  fg.line(2, 21, 5, 21, c.barkDark);
  fg.line(16, 21, 19, 21, c.barkDark);

  fg.outline(c.outline);
  return fg.toCanvas();
}

// =============================================================================
// TIERED TOWN HALLS — 60° TOP-DOWN OBLIQUE PERSPECTIVE (48x48 Single Sprites)
// Tier 1: Chieftain Longhouse · Tier 2: Cedar Guildhall · Tier 3: Stone Citadel Hall
// Grounded consistently at y=43 (bottom #1f1510 outline at y=44), sized as a
// grand 3x3 civic centerpiece beside 32x32 houses and 24x24 villagers.
// =============================================================================

const TOWN_HALL_PAL = {
  ...HOUSE_TIER_PAL,
  goldHi: hex('#ffe885'),
  goldLit: hex('#f2c44e'),
  goldMid: hex('#c98e28'),
  goldDark: hex('#8c5b14'),
  bannerRedHi: hex('#eb6e5e'),
  bannerRedMid: hex('#bf3d34'),
  bannerRedDark: hex('#7d211d'),
  bannerBlueHi: hex('#68a0eb'),
  bannerBlueMid: hex('#376bb8'),
  bannerBlueDark: hex('#1e3f73'),
  lanternCore: hex('#ffe99c'),
  lanternGlow: hex('#f0a63a'),
};

function drawTownHallCobbleApron(
  fg: PixelGrid,
  x0: number,
  x1: number,
  y0: number,
  y1: number
): void {
  const c = TOWN_HALL_PAL;
  fg.rect(x0, y0, x1 - x0 + 1, y1 - y0 + 1, c.stoneMid);
  fg.line(x0, y0, x1, y0, c.stoneLit);
  fg.line(x0, y1, x1, y1, c.stoneDark);
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      if ((x + y * 3) % 5 === 0) fg.set(x, y, c.stoneLit);
      else if ((x * 2 + y) % 7 === 0) fg.set(x, y, c.stoneMortar);
    }
  }
  fg.set(x0 + 1, y0, c.stoneHi);
  fg.set(x1 - 1, y0, c.stoneHi);
}

// -----------------------------------------------------------------------------
// TIER 1 TOWN HALL: CHIEFTAIN LONGHOUSE (48x48, footprint x=7..40, y=20..43)
// -----------------------------------------------------------------------------

function drawTownHallTier1Site(): HTMLCanvasElement {
  const fg = new PixelGrid(48, 48);
  const c = TOWN_HALL_PAL;

  // Deep 60° staked rectangular plot + stepped porch spur (x=18..29, y=41..43)
  drawPerspectiveStake(fg, 7, 20, false);
  drawPerspectiveStake(fg, 40, 20, false);

  fg.line(7, 20, 40, 20, c.twineDark);
  fg.line(7, 42, 17, 42, c.twineDark);
  fg.line(30, 42, 40, 42, c.twineDark);
  fg.line(7, 21, 7, 41, c.twineDark);
  fg.line(40, 21, 40, 41, c.twineDark);
  fg.line(17, 43, 30, 43, c.twineDark);
  fg.set(17, 42, c.twineDark);
  fg.set(30, 42, c.twineDark);

  // Left pile: heavy oak longhouse timber posts & logs (x=9..18, y=24..39)
  fg.rect(9, 32, 9, 6, c.barkMid);
  fg.line(9, 32, 16, 32, c.barkLit);
  fg.line(9, 37, 17, 37, c.barkDark);
  fg.rect(16, 32, 2, 6, c.heartMid);
  fg.set(16, 33, c.heartLit);
  fg.set(16, 35, c.heartLit);

  fg.rect(10, 25, 8, 5, c.barkMid);
  fg.line(10, 25, 16, 25, c.barkLit);
  fg.rect(16, 25, 2, 5, c.heartMid);
  fg.set(16, 26, c.heartLit);

  // Center front: rough fieldstone hearth & threshold slabs (x=19..28, y=35..41)
  drawTownHallCobbleApron(fg, 19, 28, 37, 41);
  fg.rect(21, 34, 6, 3, c.stoneLit);
  fg.line(21, 34, 26, 34, c.stoneHi);
  fg.line(24, 34, 24, 36, c.stoneMortar);

  // Right pile: large golden thatch bundles bound with twine (x=29..38, y=24..39)
  fg.rect(29, 32, 9, 6, c.thatchMid);
  fg.line(29, 32, 37, 32, c.thatchLit);
  fg.line(29, 37, 37, 37, c.thatchDark);
  fg.set(31, 32, c.thatchHi);
  fg.set(35, 32, c.thatchHi);
  fg.line(33, 32, 33, 37, c.twineLit);

  fg.rect(30, 25, 7, 6, c.thatchLit);
  fg.line(30, 25, 35, 25, c.thatchHi);
  fg.line(30, 30, 36, 30, c.thatchDark);
  fg.line(33, 25, 33, 30, c.twineDark);

  // Long main ridge pole laid across upper plot (x=11..36, y=21..23)
  fg.rect(11, 21, 25, 2, c.barkMid);
  fg.line(11, 21, 35, 21, c.barkLit);
  fg.set(36, 21, c.heartLit);
  fg.set(36, 22, c.heartMid);

  // Front stakes
  drawPerspectiveStake(fg, 7, 42, true);
  drawPerspectiveStake(fg, 40, 42, true);
  drawPerspectiveStake(fg, 17, 43, true);
  drawPerspectiveStake(fg, 30, 43, true);

  fg.outline(c.outline);
  return fg.toCanvas();
}

function drawTownHallTier1Frame(): HTMLCanvasElement {
  const fg = new PixelGrid(48, 48);
  const c = TOWN_HALL_PAL;

  // Stone entry apron (x=17..30, y=41..43)
  drawTownHallCobbleApron(fg, 17, 30, 41, 43);

  // Deep 60° rear sill & short rear wall frame (x=9..38, y=15..20)
  fg.line(9, 20, 38, 20, c.barkDark);
  fg.rect(9, 15, 1, 5, c.barkDark);
  fg.rect(38, 15, 1, 5, c.barkDark);
  fg.line(9, 15, 38, 15, c.barkDark);

  // Side sills & receding side wall plates (y=20..42, y=15..35)
  fg.line(7, 20, 7, 42, c.barkMid);
  fg.line(40, 20, 40, 42, c.barkMid);
  fg.line(7, 35, 9, 15, c.barkMid);
  fg.line(40, 35, 38, 15, c.barkMid);

  // Main overhead ridge beam (x=10..37, y=15..16) + crossed timber gable horns
  fg.rect(10, 15, 28, 2, c.barkMid);
  fg.line(10, 15, 37, 15, c.barkLit);
  // Left & right crossed ridge horn finials
  fg.line(11, 16, 8, 12, c.heartLit);
  fg.line(9, 15, 11, 13, c.barkLit);
  fg.line(36, 16, 39, 12, c.barkMid);
  fg.line(38, 15, 36, 13, c.heartLit);

  // Steep 60° roof rafters from ridge to front eave plate (y=35)
  fg.line(10, 15, 7, 35, c.barkLit);
  fg.line(16, 16, 14, 35, c.barkMid);
  fg.line(23, 16, 23, 35, c.barkMid);
  fg.line(24, 16, 24, 35, c.barkMid);
  fg.line(31, 16, 33, 35, c.barkMid);
  fg.line(37, 15, 40, 35, c.barkDark);
  fg.line(10, 15, 9, 15, c.barkDark);
  fg.line(37, 15, 38, 15, c.barkDark);

  // Projecting central front porch gable truss (x=18..29, peak y=24)
  fg.line(23, 24, 18, 35, c.barkLit);
  fg.line(24, 24, 29, 35, c.barkMid);
  fg.line(23, 24, 23, 16, c.barkLit);

  // Foreshortened horizontal front sill & upright posts (y=35..43)
  fg.line(7, 42, 17, 42, c.barkDark);
  fg.line(30, 42, 40, 42, c.barkDark);
  fg.line(7, 35, 40, 35, c.barkLit);

  // Corner posts + intermediate framing posts
  for (const px of [7, 13, 33, 39]) {
    fg.rect(px, 35, 2, 8, c.barkMid);
    fg.line(px, 35, px, 42, px < 24 ? c.barkLit : c.barkDark);
  }
  // Porch twin posts & wide double doorway frame (x=21..26)
  fg.rect(18, 35, 2, 8, c.barkMid);
  fg.line(18, 35, 18, 42, c.barkLit);
  fg.rect(28, 35, 2, 8, c.barkMid);
  fg.line(29, 35, 29, 42, c.barkDark);

  fg.line(21, 37, 21, 42, c.barkLit);
  fg.line(26, 37, 26, 42, c.barkMid);
  fg.line(21, 37, 26, 37, c.barkLit);

  fg.set(23, 24, c.twineLit);
  fg.set(18, 35, c.twineLit);
  fg.set(29, 35, c.twineLit);

  fg.outline(c.outline);
  return fg.toCanvas();
}

function drawTownHallTier1Complete(): HTMLCanvasElement {
  const fg = new PixelGrid(48, 48);
  const c = TOWN_HALL_PAL;

  // 1. Cobble entry apron (x=17..30, y=41..43)
  drawTownHallCobbleApron(fg, 17, 30, 41, 43);

  // 2. Foreshortened horizontal front timber wall at 60° (x=7..40, y=36..42)
  fg.rect(7, 36, 34, 7, c.heartMid);
  for (const py of [36, 38, 40, 42]) {
    fg.line(7, py, 40, py, c.barkDark);
  }
  fg.line(8, 37, 39, 37, c.heartLit);
  fg.line(8, 39, 39, 39, c.heartLit);
  fg.line(8, 41, 17, 41, c.heartLit);
  fg.line(30, 41, 39, 41, c.heartLit);

  // Heavy corner & bay posts
  fg.rect(7, 36, 2, 7, c.barkMid);
  fg.line(7, 36, 7, 42, c.barkLit);
  fg.rect(39, 36, 2, 7, c.barkMid);
  fg.line(40, 36, 40, 42, c.barkDark);

  // Shuttered windows (x=10..13 & x=34..37, y=37..39)
  for (const wx of [10, 34]) {
    fg.rect(wx, 37, 4, 3, c.windowGlass);
    fg.line(wx, 37, wx + 1, 37, c.windowGlint);
    fg.line(wx, 40, wx + 3, 40, c.barkLit);
    fg.line(wx + 1, 37, wx + 2, 39, c.barkMid);
  }

  // Warm flanking porch lanterns (x=16 & x=31, y=38..39)
  for (const lx of [16, 31]) {
    fg.set(lx, 37, c.barkDark);
    fg.set(lx, 38, c.lanternCore);
    fg.set(lx, 39, c.lanternGlow);
  }

  // Wide central double hall doors (x=21..26, y=37..41) + porch pillars
  fg.rect(20, 36, 8, 6, c.doorDeep);
  fg.rect(21, 37, 2, 5, c.doorMid);
  fg.rect(25, 37, 2, 5, c.doorMid);
  fg.line(23, 37, 24, 41, c.doorDeep);
  fg.set(22, 39, c.goldLit);
  fg.set(25, 39, c.goldLit);
  fg.line(20, 36, 27, 36, c.barkLit);

  fg.rect(18, 35, 2, 8, c.barkMid);
  fg.line(18, 35, 18, 42, c.heartLit);
  fg.rect(28, 35, 2, 8, c.barkMid);
  fg.line(29, 35, 29, 42, c.barkDark);

  // 3. Expansive 60° top-down golden thatch longhouse roof (y=12..35, x=5..42)
  // Upper-back thatch slope behind ridge (y=12..14)
  for (let y = 12; y <= 14; y++) {
    const t = (14 - y) / 2;
    const xLeft = Math.round(10 + t * 2);
    const xRight = Math.round(37 - t * 2);
    for (let x = xLeft; x <= xRight; x++) {
      fg.set(x, y, y === 12 ? c.thatchDark : y === 13 ? c.thatchMid : c.thatchLit);
    }
  }

  // Deep front-facing golden thatch roof slope (y=15..35)
  for (let y = 15; y <= 35; y++) {
    const t = (y - 15) / 20;
    const xLeft = Math.round(10 - t * 5); // 10 -> 5
    const xRight = Math.round(37 + t * 5); // 37 -> 42
    for (let x = xLeft; x <= xRight; x++) {
      let col = x <= 23 ? c.thatchLit : c.thatchMid;
      if (y <= 19 && x <= 25) col = c.thatchHi;
      if (x <= xLeft + 3 && y <= 29) col = c.thatchHi;
      if (x >= xRight - 2) col = c.thatchDark;
      if ((x + (y % 2 === 0 ? 0 : 1)) % 4 === 0 && col === c.thatchMid) col = c.thatchDark;
      if (x % 5 === 1 && y >= 21 && col === c.thatchLit) col = c.thatchHi;
      if (y >= 34) col = c.thatchDark;
      fg.set(x, y, col);
    }
  }

  // Subtle moss patches on right roof slope
  fg.rect(31, 20, 3, 2, c.mossLit);
  fg.set(33, 21, c.mossDark);
  fg.set(13, 29, c.mossLit);

  // Ridge cap (x=10..37, y=14..15) & crossed timber horn finials
  fg.line(10, 14, 37, 14, c.thatchHi);
  fg.line(10, 15, 37, 15, c.thatchLit);
  fg.line(11, 15, 8, 11, c.heartLit);
  fg.line(9, 14, 11, 12, c.barkMid);
  fg.line(36, 15, 39, 11, c.barkMid);
  fg.line(38, 14, 36, 12, c.heartLit);

  // 4. Projecting front entrance porch gable (x=17..30, peak y=24, eave y=35)
  for (let y = 25; y <= 35; y++) {
    const hw = Math.min(6, y - 24);
    for (let x = 23 - hw; x <= 24 + hw; x++) {
      const col = y <= 27 ? c.barkDark : y <= 31 ? c.heartMid : c.heartLit;
      fg.set(x, y, col);
    }
  }
  // Porch gable shield crest & recessed loft shutter
  fg.rect(23, 29, 2, 2, c.goldLit);
  fg.set(23, 29, c.goldHi);
  fg.set(24, 30, c.goldMid);
  fg.line(18, 34, 29, 34, c.barkDark);

  for (let i = 0; i <= 7; i++) {
    fg.set(23 - i, 24 + i, c.thatchHi);
    fg.set(24 + i, 24 + i, c.thatchDark);
    if (i > 0 && i < 7) {
      fg.set(23 - i, 25 + i, c.heartLit);
      fg.set(24 + i, 25 + i, c.barkMid);
    }
  }
  // Ragged eave shadow trim
  fg.line(5, 35, 16, 35, c.thatchShadow);
  fg.line(31, 35, 42, 35, c.thatchShadow);

  fg.outline(c.outline);
  return fg.toCanvas();
}

// -----------------------------------------------------------------------------
// TIER 2 TOWN HALL: CEDAR GUILDHALL WITH BELFRY (48x48, footprint x=5..42, y=17..43)
// -----------------------------------------------------------------------------

function drawTownHallTier2Site(): HTMLCanvasElement {
  const fg = new PixelGrid(48, 48);
  const c = TOWN_HALL_PAL;

  // Deep 60° T-footprint staked perimeter (x=5..42, y=17..43)
  drawPerspectiveStake(fg, 5, 17, false);
  drawPerspectiveStake(fg, 42, 17, false);
  fg.line(5, 17, 42, 17, c.twineDark);
  fg.line(5, 41, 16, 41, c.twineDark);
  fg.line(31, 41, 42, 41, c.twineDark);
  fg.line(5, 18, 5, 40, c.twineDark);
  fg.line(42, 18, 42, 40, c.twineDark);
  fg.line(16, 43, 31, 43, c.twineDark);

  // Left pile: dressed granite plinth blocks (x=7..16, y=22..38)
  fg.rect(7, 32, 9, 6, c.stoneMid);
  fg.line(7, 32, 15, 32, c.stoneLit);
  fg.line(7, 37, 15, 37, c.stoneDark);
  fg.line(11, 32, 11, 37, c.stoneMortar);
  fg.set(8, 32, c.stoneHi);
  fg.rect(8, 25, 7, 6, c.stoneLit);
  fg.line(8, 30, 14, 30, c.stoneMid);
  fg.set(9, 25, c.stoneHi);

  // Center pile: heavy squared oak beams & portico steps (x=17..30, y=22..42)
  drawTownHallCobbleApron(fg, 17, 30, 38, 42);
  fg.rect(18, 28, 11, 5, c.barkMid);
  fg.line(18, 28, 27, 28, c.barkLit);
  fg.rect(27, 28, 2, 5, c.heartMid);
  fg.rect(19, 22, 9, 5, c.heartMid);
  fg.line(19, 22, 27, 22, c.heartLit);

  // Right pile: cedar shingles, crimson banner bolt & bronze bell crate (x=31..40, y=22..39)
  fg.rect(31, 32, 9, 6, c.cedarMid);
  fg.line(31, 32, 39, 32, c.cedarLit);
  fg.line(31, 37, 39, 37, c.cedarDark);
  fg.set(33, 32, c.cedarHi);

  fg.rect(32, 24, 6, 6, c.barkMid);
  fg.rect(33, 25, 4, 4, c.goldLit);
  fg.set(34, 25, c.goldHi);
  fg.set(36, 28, c.goldDark);
  // Crimson cloth roll beside crate
  fg.rect(38, 25, 2, 5, c.bannerRedMid);
  fg.set(38, 25, c.bannerRedHi);

  // Front stakes
  drawPerspectiveStake(fg, 5, 41, true);
  drawPerspectiveStake(fg, 42, 41, true);
  drawPerspectiveStake(fg, 16, 43, true);
  drawPerspectiveStake(fg, 31, 43, true);

  fg.outline(c.outline);
  return fg.toCanvas();
}

function drawTownHallTier2Frame(): HTMLCanvasElement {
  const fg = new PixelGrid(48, 48);
  const c = TOWN_HALL_PAL;

  // Dressed stone perimeter foundation & wide steps (x=5..42, y=39..43)
  fg.rect(5, 39, 38, 3, c.stoneMid);
  fg.line(5, 39, 42, 39, c.stoneLit);
  fg.line(5, 41, 42, 41, c.stoneDark);
  drawTownHallCobbleApron(fg, 16, 31, 40, 43);

  // Deep 60° rear wall & side frames (x=7..40, y=12..17)
  fg.line(7, 17, 40, 17, c.barkDark);
  fg.rect(7, 12, 1, 5, c.barkDark);
  fg.rect(40, 12, 1, 5, c.barkDark);
  fg.line(7, 12, 40, 12, c.barkDark);
  fg.line(5, 33, 7, 12, c.barkMid);
  fg.line(42, 33, 40, 12, c.barkMid);

  // Broad 60° roof ridge & rafters (ridge x=8..39, y=11..12)
  fg.rect(8, 11, 32, 2, c.barkMid);
  fg.line(8, 11, 39, 11, c.barkLit);
  fg.line(8, 11, 5, 33, c.barkLit);
  fg.line(14, 12, 12, 33, c.barkMid);
  fg.line(33, 12, 35, 33, c.barkMid);
  fg.line(39, 11, 42, 33, c.barkDark);

  // Central open wooden belfry cupola scaffold rising from ridge (x=19..28, y=4..12)
  fg.rect(19, 7, 1, 5, c.barkLit);
  fg.rect(28, 7, 1, 5, c.barkDark);
  fg.rect(22, 8, 1, 4, c.barkMid);
  fg.rect(25, 8, 1, 4, c.barkMid);
  fg.line(19, 7, 28, 7, c.barkLit);
  fg.line(23, 4, 19, 7, c.heartLit);
  fg.line(24, 4, 28, 7, c.barkMid);
  fg.line(23, 2, 23, 4, c.goldLit);

  // Central cross-gable truss (x=16..31, peak y=21)
  fg.line(23, 21, 16, 33, c.barkLit);
  fg.line(24, 21, 31, 33, c.barkMid);
  fg.line(23, 21, 23, 12, c.barkMid);

  // Short upright front timber posts & cross-braced gallery (y=33..39)
  fg.line(5, 33, 42, 33, c.barkLit);
  for (const px of [5, 11, 16, 30, 35, 41]) {
    fg.rect(px, 33, 2, 7, c.barkMid);
    fg.line(px, 33, px, 39, px < 24 ? c.barkLit : c.barkDark);
  }
  // Arched double doorway frame (x=21..26, y=35..40)
  fg.line(21, 35, 21, 40, c.barkLit);
  fg.line(26, 35, 26, 40, c.barkMid);
  fg.line(21, 35, 26, 35, c.barkLit);

  fg.set(23, 21, c.twineLit);
  fg.set(19, 7, c.twineLit);
  fg.set(28, 7, c.twineLit);

  fg.outline(c.outline);
  return fg.toCanvas();
}

function drawTownHallTier2Complete(): HTMLCanvasElement {
  const fg = new PixelGrid(48, 48);
  const c = TOWN_HALL_PAL;

  // 1. Dressed stone foundation plinth (x=5..42, y=39..42) & wide stone steps (x=16..31, y=40..43)
  fg.rect(5, 39, 38, 4, c.stoneMid);
  fg.line(5, 39, 42, 39, c.stoneLit);
  fg.line(5, 42, 42, 42, c.stoneDark);
  for (let x = 8; x <= 40; x += 5) {
    fg.line(x, 40, x, 41, c.stoneMortar);
  }
  drawTownHallCobbleApron(fg, 16, 31, 40, 43);
  fg.line(17, 41, 30, 41, c.stoneHi);
  fg.line(17, 42, 30, 42, c.stoneLit);

  // 2. Foreshortened plank & half-timber front facade at 60° (x=5..42, y=33..39)
  fg.rect(5, 33, 38, 6, c.heartMid);
  for (const py of [33, 35, 37, 38]) {
    fg.line(5, py, 42, py, c.barkDark);
  }
  fg.line(6, 34, 41, 34, c.heartLit);
  fg.line(6, 36, 41, 36, c.heartLit);

  // Corner timber posts
  fg.rect(5, 33, 2, 7, c.barkMid);
  fg.line(5, 33, 5, 39, c.barkLit);
  fg.rect(41, 33, 2, 7, c.barkMid);
  fg.line(42, 33, 42, 39, c.barkDark);

  // Flanking mullioned windows (x=9..12 & x=35..38, y=35..37)
  for (const wx of [9, 35]) {
    fg.rect(wx, 35, 4, 3, c.windowGlass);
    fg.line(wx, 35, wx + 1, 35, c.windowGlint);
    fg.line(wx, 38, wx + 3, 38, c.barkLit);
    fg.line(wx + 2, 35, wx + 2, 37, c.barkMid);
  }

  // Twin crimson & gold civic banners flanking the portico (x=15..16 & x=31..32, y=34..40)
  for (const bx of [15, 31]) {
    fg.line(bx, 33, bx + 1, 33, c.goldLit);
    fg.rect(bx, 34, 2, 5, c.bannerRedMid);
    fg.line(bx, 34, bx, 37, c.bannerRedHi);
    fg.line(bx + 1, 35, bx + 1, 38, c.bannerRedDark);
    fg.set(bx, 39, c.goldLit);
    fg.set(bx + 1, 39, c.goldDark);
  }

  // Portico columns & arched double oak guild doors (x=20..27, y=35..40)
  fg.rect(18, 33, 2, 7, c.stoneLit);
  fg.line(18, 33, 18, 39, c.stoneHi);
  fg.rect(28, 33, 2, 7, c.stoneLit);
  fg.line(29, 33, 29, 39, c.stoneDark);

  fg.rect(20, 35, 8, 6, c.doorDeep);
  fg.rect(21, 36, 2, 5, c.doorMid);
  fg.rect(25, 36, 2, 5, c.doorMid);
  fg.line(21, 35, 26, 35, c.barkLit);
  fg.set(22, 38, c.goldLit);
  fg.set(25, 38, c.goldLit);

  // 3. Expansive 60° top-down cedar-shingled roof (y=10..33, x=4..43)
  for (let y = 10; y <= 12; y++) {
    const inset = 12 - y;
    for (let x = 8 + inset; x <= 39 - inset; x++) {
      fg.set(x, y, y === 10 ? c.cedarDark : c.cedarMid);
    }
  }
  for (let y = 13; y <= 33; y++) {
    const t = (y - 13) / 20;
    const xLeft = Math.round(8 - t * 4); // 8 -> 4
    const xRight = Math.round(39 + t * 4); // 39 -> 43
    for (let x = xLeft; x <= xRight; x++) {
      let col = x <= 23 ? c.cedarLit : c.cedarMid;
      if (y <= 17 && x <= 25) col = c.cedarHi;
      if (x <= xLeft + 3 && y <= 27) col = c.cedarHi;
      if (y >= 30) col = c.cedarDark;
      if (y % 2 === 0 && (x + y) % 3 === 0) col = c.cedarDark;
      if (x === xLeft || x === xRight) col = c.barkMid;
      fg.set(x, y, col);
    }
  }
  // Wide ridge cap
  fg.line(8, 12, 39, 12, c.cedarHi);
  fg.line(8, 13, 39, 13, c.barkLit);

  // 4. Central projecting front cross-gable (x=16..31, peak y=21, eave y=33)
  for (let y = 22; y <= 33; y++) {
    const hw = Math.min(7, y - 21);
    for (let x = 23 - hw; x <= 24 + hw; x++) {
      fg.set(x, y, y <= 24 ? c.barkDark : c.plasterLit);
    }
  }
  // Half-timber cross beams & round attic guild window
  fg.line(17, 32, 30, 32, c.barkMid);
  fg.line(23, 22, 23, 32, c.barkMid);
  fg.line(24, 22, 24, 32, c.barkDark);
  fg.rect(22, 26, 4, 4, c.windowGlass);
  fg.set(22, 26, c.windowGlint);
  fg.set(23, 27, c.goldLit);

  for (let i = 0; i <= 7; i++) {
    fg.set(23 - i, 21 + i, c.heartLit);
    fg.set(24 + i, 21 + i, c.barkMid);
    if (i > 0 && i < 7) {
      fg.set(23 - i, 22 + i, c.barkMid);
      fg.set(24 + i, 22 + i, c.barkDark);
    }
  }
  fg.line(4, 33, 15, 33, c.barkDark);
  fg.line(32, 33, 43, 33, c.barkDark);

  // 5. Stone chimney on left upper roof slope (x=10..12, y=7..15)
  fg.rect(10, 7, 3, 8, c.stoneMid);
  fg.line(10, 7, 10, 14, c.stoneLit);
  fg.line(12, 7, 12, 14, c.stoneDark);
  fg.set(10, 7, c.stoneHi);
  fg.set(11, 9, c.stoneMortar);
  fg.set(11, 12, c.stoneMortar);
  fg.line(10, 15, 12, 15, c.cedarDark);

  // 6. Central wooden belfry cupola rising above main ridge (x=19..28, y=2..14)
  // Cupola lower skirt resting on ridge (x=19..28, y=12..14)
  fg.rect(19, 12, 10, 3, c.barkMid);
  fg.line(19, 12, 28, 12, c.heartLit);
  fg.line(19, 14, 28, 14, c.cedarDark);
  // Open belfry chamber (x=20..27, y=8..11) with hanging bronze town bell
  fg.rect(20, 8, 8, 4, c.doorDeep);
  fg.line(20, 8, 20, 11, c.heartLit);
  fg.line(27, 8, 27, 11, c.barkDark);
  // Bronze bell
  fg.rect(23, 8, 2, 1, c.goldDark);
  fg.rect(22, 9, 4, 2, c.goldLit);
  fg.set(22, 9, c.goldHi);
  fg.set(25, 10, c.goldDark);
  fg.line(22, 11, 25, 11, c.goldMid);
  // Steep pointed cedar cupola roof (y=4..7) + gold finial (y=2..3)
  for (let y = 4; y <= 7; y++) {
    const hw = y - 3; // 1..4 -> x=23-hw..24+hw
    for (let x = 23 - hw; x <= 24 + hw; x++) {
      fg.set(x, y, x <= 23 ? c.cedarHi : c.cedarMid);
      if (x === 24 + hw) fg.set(x, y, c.cedarDark);
    }
  }
  fg.line(19, 7, 28, 7, c.barkLit);
  fg.set(23, 2, c.goldHi);
  fg.set(24, 2, c.goldLit);
  fg.set(23, 3, c.goldLit);
  fg.set(24, 3, c.goldMid);

  fg.outline(c.outline);
  return fg.toCanvas();
}

// -----------------------------------------------------------------------------
// TIER 3 TOWN HALL: GRAND STONE CITADEL HALL (48x48, footprint x=3..44, y=14..43)
// -----------------------------------------------------------------------------

function drawTownHallTier3Site(): HTMLCanvasElement {
  const fg = new PixelGrid(48, 48);
  const c = TOWN_HALL_PAL;

  // Deep 60° winged citadel staked plot (x=4..43, y=14..43) + cobble plaza spur (x=15..32, y=41..43)
  drawPerspectiveStake(fg, 4, 14, false);
  drawPerspectiveStake(fg, 43, 14, false);
  fg.line(4, 14, 43, 14, c.twineDark);
  fg.line(4, 15, 4, 41, c.twineDark);
  fg.line(43, 15, 43, 41, c.twineDark);
  fg.line(4, 41, 14, 41, c.twineDark);
  fg.line(33, 41, 43, 41, c.twineDark);
  fg.line(15, 43, 32, 43, c.twineDark);

  // Left pile: cut ashlar granite masonry blocks (x=6..15, y=20..38)
  fg.rect(6, 31, 9, 7, c.stoneMid);
  fg.line(6, 31, 14, 31, c.stoneLit);
  fg.line(6, 37, 14, 37, c.stoneDark);
  fg.line(10, 31, 10, 37, c.stoneMortar);
  fg.set(7, 31, c.stoneHi);
  fg.rect(7, 23, 7, 7, c.stoneLit);
  fg.line(7, 29, 13, 29, c.stoneDark);
  fg.line(10, 23, 10, 29, c.stoneMortar);
  fg.set(8, 23, c.stoneHi);

  // Center: paved plaza slabs, heavy oak trusses & gilded finial crate (x=15..32, y=20..42)
  drawTownHallCobbleApron(fg, 15, 32, 38, 42);
  fg.rect(18, 27, 11, 6, c.barkMid);
  fg.line(18, 27, 27, 27, c.barkLit);
  fg.rect(27, 27, 2, 6, c.heartMid);
  fg.rect(20, 20, 7, 5, c.goldMid);
  fg.line(20, 20, 25, 20, c.goldHi);
  fg.rect(22, 21, 3, 2, c.bannerBlueMid);

  // Right pile: blue slate roof tiles & turret cap stones (x=32..41, y=20..38)
  fg.rect(32, 30, 9, 7, c.slateMid);
  fg.line(32, 30, 40, 30, c.slateLit);
  fg.line(32, 36, 40, 36, c.slateDark);
  fg.set(34, 30, c.slateHi);
  fg.rect(33, 22, 7, 7, c.slateLit);
  fg.line(33, 22, 38, 22, c.slateHi);
  fg.line(33, 28, 39, 28, c.slateDark);

  // Front stakes
  drawPerspectiveStake(fg, 4, 41, true);
  drawPerspectiveStake(fg, 43, 41, true);
  drawPerspectiveStake(fg, 15, 43, true);
  drawPerspectiveStake(fg, 32, 43, true);

  fg.outline(c.outline);
  return fg.toCanvas();
}

function drawTownHallTier3Frame(): HTMLCanvasElement {
  const fg = new PixelGrid(48, 48);
  const c = TOWN_HALL_PAL;

  // Cobble plaza & grand ashlar lower plinth (x=4..43, y=35..43)
  drawTownHallCobbleApron(fg, 15, 32, 40, 43);
  fg.rect(4, 36, 40, 5, c.stoneMid);
  fg.line(4, 36, 43, 36, c.stoneLit);
  fg.line(4, 40, 43, 40, c.stoneDark);
  // Flanking turret stone bases (x=4..9 & x=38..43, y=26..40)
  fg.rect(4, 27, 6, 14, c.stoneMid);
  fg.line(4, 27, 4, 40, c.stoneLit);
  fg.rect(38, 27, 6, 14, c.stoneMid);
  fg.line(43, 27, 43, 40, c.stoneDark);

  // Deep 60° rear hall wall & upper half-timber frame (x=9..38, y=10..15)
  fg.line(9, 14, 38, 14, c.barkDark);
  fg.rect(9, 10, 1, 4, c.barkDark);
  fg.rect(38, 10, 1, 4, c.barkDark);
  fg.line(9, 10, 38, 10, c.barkDark);

  // Main slate roof timber ridge & 60° rafters (ridge x=10..37, y=10..11)
  fg.rect(10, 10, 28, 2, c.barkMid);
  fg.line(10, 10, 37, 10, c.barkLit);
  fg.line(10, 10, 8, 30, c.barkLit);
  fg.line(15, 11, 14, 30, c.barkMid);
  fg.line(32, 11, 33, 30, c.barkMid);
  fg.line(37, 10, 39, 30, c.barkDark);

  // Flanking turret cone rafters (peaks at y=16)
  fg.line(6, 17, 4, 27, c.barkLit);
  fg.line(7, 17, 9, 27, c.barkDark);
  fg.line(40, 17, 38, 27, c.barkLit);
  fg.line(41, 17, 43, 27, c.barkDark);

  // Central stone clock/bell tower frame rising above ridge (x=19..28, y=3..17)
  fg.rect(19, 8, 2, 10, c.stoneMid);
  fg.line(19, 8, 19, 17, c.stoneLit);
  fg.rect(27, 8, 2, 10, c.stoneMid);
  fg.line(28, 8, 28, 17, c.stoneDark);
  fg.line(19, 8, 28, 8, c.stoneHi);
  fg.line(19, 12, 28, 12, c.stoneLit);
  fg.line(23, 3, 19, 8, c.barkLit);
  fg.line(24, 3, 28, 8, c.barkDark);
  fg.line(23, 1, 23, 3, c.goldHi);

  // Upper gallery posts & central cross-gable truss (y=30..36)
  fg.line(8, 30, 39, 30, c.barkLit);
  fg.line(23, 20, 17, 30, c.barkLit);
  fg.line(24, 20, 30, 30, c.barkMid);
  for (const px of [10, 16, 30, 36]) {
    fg.rect(px, 30, 2, 6, c.barkMid);
  }
  // Grand arched stone doorway frame (x=19..28, y=34..40)
  fg.rect(19, 35, 2, 6, c.stoneLit);
  fg.rect(27, 35, 2, 6, c.stoneLit);
  fg.line(20, 34, 27, 34, c.stoneHi);

  fg.set(23, 20, c.twineLit);

  fg.outline(c.outline);
  return fg.toCanvas();
}

function drawTownHallTier3Complete(): HTMLCanvasElement {
  const fg = new PixelGrid(48, 48);
  const c = TOWN_HALL_PAL;

  // 1. Wide cobblestone plaza & grand steps (x=15..32, y=40..43)
  drawTownHallCobbleApron(fg, 15, 32, 40, 43);
  fg.line(17, 40, 30, 40, c.stoneHi);
  fg.line(16, 41, 31, 41, c.stoneLit);

  // 2. Ashlar stone ground walls (x=8..39, y=35..41)
  fg.rect(8, 35, 32, 7, c.stoneMid);
  fg.line(8, 35, 39, 35, c.stoneLit);
  fg.line(8, 41, 39, 41, c.stoneDark);
  fg.line(8, 38, 39, 38, c.stoneMortar);
  for (let x = 11; x <= 37; x += 4) {
    fg.set(x, 36, c.stoneHi);
    fg.line(x + 1, 36, x + 1, 40, c.stoneMortar);
  }

  // 3. Upper half-timber & pale plaster gallery (x=8..39, y=30..35)
  fg.rect(8, 30, 32, 5, c.plasterLit);
  fg.line(8, 30, 39, 30, c.barkDark);
  fg.line(8, 34, 39, 34, c.barkMid);
  // Tall leaded-glass gallery windows (x=12..14 & x=33..35, y=31..33)
  for (const wx of [12, 33]) {
    fg.rect(wx, 31, 3, 3, c.windowGlass);
    fg.set(wx, 31, c.windowGlint);
    fg.set(wx + 1, 31, c.windowGlint);
    fg.line(wx, 34, wx + 2, 34, c.stoneLit);
  }

  // Royal-blue & gold civic banners (x=17..18 & x=29..30, y=31..39)
  for (const bx of [17, 29]) {
    fg.line(bx, 30, bx + 1, 30, c.goldLit);
    fg.rect(bx, 31, 2, 7, c.bannerBlueMid);
    fg.line(bx, 31, bx, 36, c.bannerBlueHi);
    fg.line(bx + 1, 32, bx + 1, 37, c.bannerBlueDark);
    fg.set(bx, 38, c.goldHi);
    fg.set(bx + 1, 38, c.goldMid);
  }

  // Grand arched stone doorway & iron-banded double oak doors (x=20..27, y=34..40)
  fg.rect(19, 34, 10, 7, c.stoneLit);
  fg.line(20, 33, 27, 33, c.stoneHi);
  fg.line(19, 34, 19, 40, c.stoneHi);
  fg.line(28, 34, 28, 40, c.stoneDark);
  fg.rect(21, 35, 6, 6, c.doorDeep);
  fg.rect(22, 36, 1, 5, c.doorMid);
  fg.rect(25, 36, 1, 5, c.doorMid);
  fg.set(22, 38, c.goldHi);
  fg.set(25, 38, c.goldHi);

  // Twin entrance braziers (x=15 & x=32, y=39..40)
  for (const fx of [15, 32]) {
    fg.set(fx, 40, c.stoneDark);
    fg.set(fx, 39, c.lanternGlow);
    fg.set(fx, 38, c.lanternCore);
  }

  // 4. Expansive 60° top-down slate-blue main roof (x=8..39, y=9..30)
  for (let y = 9; y <= 11; y++) {
    const inset = 11 - y;
    for (let x = 10 + inset; x <= 37 - inset; x++) {
      fg.set(x, y, y === 9 ? c.slateDark : c.slateMid);
    }
  }
  for (let y = 12; y <= 30; y++) {
    const t = (y - 12) / 18;
    const xLeft = Math.round(10 - t * 3); // 10 -> 7
    const xRight = Math.round(37 + t * 3); // 37 -> 40
    for (let x = xLeft; x <= xRight; x++) {
      let col = x <= 23 ? c.slateHi : c.slateMid;
      if (x <= 23 && y >= 21) col = c.slateLit;
      if (x > 23 && y <= 16) col = c.slateLit;
      if (x >= xRight - 2 && y >= 20) col = c.slateDark;
      if ((x + y * 2) % 4 === 0 && col === c.slateMid) col = c.slateDark;
      if (x === xLeft || x === xRight) col = c.barkMid;
      fg.set(x, y, col);
    }
  }
  // Ornate gold-trimmed ridge cresting (x=10..37, y=11..12)
  fg.line(10, 11, 37, 11, c.goldLit);
  fg.line(10, 12, 37, 12, c.barkMid);

  // Projecting central front gable over portico (x=17..30, peak y=21, eave y=30)
  for (let y = 22; y <= 30; y++) {
    const hw = Math.min(6, y - 21);
    for (let x = 23 - hw; x <= 24 + hw; x++) {
      fg.set(x, y, y <= 24 ? c.barkDark : c.plasterLit);
    }
  }
  fg.line(18, 29, 29, 29, c.barkMid);
  fg.rect(22, 25, 4, 3, c.windowGlass);
  fg.set(22, 25, c.windowGlint);
  fg.set(23, 25, c.goldHi);
  for (let i = 0; i <= 6; i++) {
    fg.set(23 - i, 21 + i, c.heartLit);
    fg.set(24 + i, 21 + i, c.barkMid);
    if (i > 0 && i < 6) {
      fg.set(23 - i, 22 + i, c.barkMid);
      fg.set(24 + i, 22 + i, c.barkDark);
    }
  }

  // 5. Symmetrical flanking corner turrets (left x=3..9, right x=38..44, y=15..41)
  for (const side of ['left', 'right'] as const) {
    const tx = side === 'left' ? 4 : 38;
    // Ashlar stone shaft (6px wide, y=26..41)
    fg.rect(tx, 26, 6, 16, c.stoneMid);
    fg.line(tx, 26, tx, 41, side === 'left' ? c.stoneHi : c.stoneLit);
    fg.line(tx + 5, 26, tx + 5, 41, c.stoneDark);
    fg.line(tx, 34, tx + 5, 34, c.stoneMortar);
    fg.line(tx, 41, tx + 5, 41, c.stoneDark);
    // Turret arrow-slit windows
    fg.rect(tx + 2, 29, 2, 3, c.windowGlass);
    fg.set(tx + 2, 29, c.windowGlint);
    fg.rect(tx + 2, 36, 2, 2, c.windowGlass);

    // 60° conical slate turret roof (y=17..26, flared eave tx-1..tx+6)
    for (let y = 17; y <= 25; y++) {
      const hw = Math.min(4, Math.floor((y - 16) * 0.52));
      const cx = tx + 2;
      for (let x = cx - hw; x <= cx + 1 + hw; x++) {
        let col = x <= cx ? c.slateHi : c.slateMid;
        if (y >= 23 && x > cx) col = c.slateDark;
        fg.set(x, y, col);
      }
    }
    fg.line(tx - 1, 25, tx + 6, 25, c.slateDark);
    fg.line(tx, 26, tx + 5, 26, c.stoneDark);
    // Gold turret finial
    fg.set(tx + 2, 15, c.goldHi);
    fg.set(tx + 3, 15, c.goldLit);
    fg.set(tx + 2, 16, c.goldLit);
    fg.set(tx + 3, 16, c.goldMid);
  }

  // 6. Central grand stone bell & clock tower (x=19..28, y=1..18)
  fg.rect(19, 8, 10, 11, c.stoneMid);
  fg.line(19, 8, 19, 18, c.stoneHi);
  fg.line(28, 8, 28, 18, c.stoneDark);
  fg.line(19, 12, 28, 12, c.stoneLit);
  fg.line(19, 18, 28, 18, c.slateDark);
  // Open arched belfry with bronze bell (x=21..26, y=8..11)
  fg.rect(21, 8, 6, 4, c.doorDeep);
  fg.rect(22, 9, 4, 2, c.goldLit);
  fg.set(22, 9, c.goldHi);
  fg.set(25, 10, c.goldDark);
  fg.line(22, 11, 25, 11, c.goldMid);
  // Gilded circular town clock face (x=22..25, y=13..16)
  fg.rect(22, 13, 4, 4, c.goldDark);
  fg.rect(22, 14, 4, 2, c.plasterLit);
  fg.rect(23, 13, 2, 4, c.plasterLit);
  fg.set(23, 14, c.outline);
  fg.set(24, 14, c.outline);
  fg.set(23, 15, c.goldMid);
  // Steep central slate spire (y=3..7) + gleaming golden finial (y=1..2)
  for (let y = 3; y <= 7; y++) {
    const hw = Math.min(5, y - 2);
    for (let x = 23 - hw; x <= 24 + hw; x++) {
      fg.set(x, y, x <= 23 ? c.slateHi : x >= 23 + hw ? c.slateDark : c.slateMid);
    }
  }
  fg.line(18, 7, 29, 7, c.slateDark);
  fg.set(23, 1, c.goldHi);
  fg.set(24, 1, c.goldLit);
  fg.set(23, 2, c.goldLit);
  fg.set(24, 2, c.goldMid);

  fg.outline(c.outline);
  return fg.toCanvas();
}

// =============================================================================
// ROUGH WOODEN SHEEP-PEN FENCES (32x32 Edge-Aligned Seamless Sprites)
// Shared edge rail seams:
//   North: y=2 upper rail, y=6 lower rail (posts y=1..6, outline y=0..7)
//   South: y=26 upper rail, y=30 lower rail (posts y=25..30, outline y=24..31)
//   West:  x=2..3 vertical rail (posts x=1..3, outline x=0..4)
//   East:  x=28..29 vertical rail (posts x=28..30, outline x=27..31)
// =============================================================================

const FENCE_PAL = {
  ...WOOD_PALS.oak,
  twineLit: hex('#d4b475'),
  twineDark: hex('#9e744b'),
};

function drawRoughHorizRails(
  fg: PixelGrid,
  x0: number,
  x1: number,
  upperY: number,
  lowerY: number,
  isSouth: boolean
): void {
  const c = FENCE_PAL;
  for (let x = x0; x <= x1; x++) {
    // Subtle natural split-rail grain variation (deterministic by x so seams match smoothly)
    const notch = (x + (isSouth ? 2 : 0)) % 7 === 0;
    const knot = x % 11 === 5;
    fg.set(x, upperY, knot ? c.heartMid : notch ? c.barkMid : c.barkLit);
    fg.set(x, lowerY, isSouth ? (notch ? c.barkDark : c.barkMid) : (knot ? c.barkMid : c.barkDark));
  }
}

function drawRoughVertRail(
  fg: PixelGrid,
  xLeft: number,
  y0: number,
  y1: number,
  isEast: boolean
): void {
  const c = FENCE_PAL;
  for (let y = y0; y <= y1; y++) {
    const notch = (y + (isEast ? 3 : 1)) % 6 === 0;
    const knot = y % 13 === 6;
    if (!isEast) {
      fg.set(xLeft, y, knot ? c.heartMid : notch ? c.barkMid : c.barkLit);
      fg.set(xLeft + 1, y, notch ? c.barkDark : c.barkMid);
    } else {
      fg.set(xLeft, y, knot ? c.heartMid : notch ? c.barkMid : c.barkLit);
      fg.set(xLeft + 1, y, notch ? c.barkDark : c.barkDark);
    }
  }
}

function drawHorizFencePost(
  fg: PixelGrid,
  cx: number,
  topY: number,
  height: number,
  isSouth: boolean,
  isGatePost = false
): void {
  const c = FENCE_PAL;
  const x0 = cx - 1;
  fg.rect(x0, topY, 3, height, c.barkMid);
  // Left-lit vertical bark shading
  fg.line(x0, topY + 1, x0, topY + height - 1, c.barkLit);
  fg.line(x0 + 2, topY + 1, x0 + 2, topY + height - 1, c.barkDark);
  // Cut top end-grain cap
  fg.set(x0, topY, c.heartLit);
  fg.set(x0 + 1, topY, c.heartMid);
  fg.set(x0 + 2, topY, c.heartDark);

  if (isGatePost) {
    // Slightly beefier gate post top + wooden peg / twine lashing
    fg.set(x0 + 1, topY + 2, isSouth ? c.heartLit : c.twineLit);
    fg.set(x0 + 1, topY + height - 2, isSouth ? c.twineDark : c.twineLit);
  } else {
    // Rail mortise / twine tie on front face
    fg.set(x0 + 1, topY + 1, isSouth ? c.heartMid : c.twineLit);
    fg.set(x0 + 1, topY + height - 1, c.barkDark);
  }
}

function drawVertFencePost(
  fg: PixelGrid,
  xLeft: number,
  topY: number,
  height: number,
  isEast: boolean,
  isGatePost = false
): void {
  const c = FENCE_PAL;
  fg.rect(xLeft, topY, 3, height, c.barkMid);
  fg.line(xLeft, topY + 1, xLeft, topY + height - 1, isEast ? c.barkLit : c.barkLit);
  fg.line(xLeft + 2, topY + 1, xLeft + 2, topY + height - 1, c.barkDark);
  // Cut end-grain cap at top of post
  fg.set(xLeft, topY, c.heartLit);
  fg.set(xLeft + 1, topY, c.heartMid);
  fg.set(xLeft + 2, topY, c.heartDark);
  fg.set(xLeft + 1, topY + height - 1, c.barkDark);

  if (isGatePost) {
    fg.set(xLeft + 1, topY + 2, c.twineLit);
    fg.set(xLeft + 1, topY + 4, c.twineDark);
  } else {
    fg.set(xLeft + 1, topY + 2, c.twineDark);
  }
}

function drawFenceNorth(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  drawRoughHorizRails(fg, 0, 31, 2, 6, false);
  drawHorizFencePost(fg, 8, 1, 6, false);
  drawHorizFencePost(fg, 24, 1, 6, false);
  fg.outline(FENCE_PAL.outline);
  return fg.toCanvas();
}

function drawFenceSouth(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  drawRoughHorizRails(fg, 0, 31, 26, 30, true);
  drawHorizFencePost(fg, 8, 25, 6, true);
  drawHorizFencePost(fg, 24, 25, 6, true);
  fg.outline(FENCE_PAL.outline);
  return fg.toCanvas();
}

function drawFenceWest(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  drawRoughVertRail(fg, 2, 0, 31, false);
  drawVertFencePost(fg, 1, 6, 6, false);
  drawVertFencePost(fg, 1, 22, 6, false);
  fg.outline(FENCE_PAL.outline);
  return fg.toCanvas();
}

function drawFenceEast(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  drawRoughVertRail(fg, 28, 0, 31, true);
  drawVertFencePost(fg, 28, 6, 6, true);
  drawVertFencePost(fg, 28, 22, 6, true);
  fg.outline(FENCE_PAL.outline);
  return fg.toCanvas();
}

function drawFenceCornerNW(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  drawRoughHorizRails(fg, 3, 31, 2, 6, false);
  drawRoughVertRail(fg, 2, 5, 31, false);
  drawHorizFencePost(fg, 20, 1, 6, false);
  drawVertFencePost(fg, 1, 17, 6, false);
  // Corner junction post (x=1..3, y=1..6)
  drawHorizFencePost(fg, 2, 1, 6, false, true);
  fg.outline(FENCE_PAL.outline);
  return fg.toCanvas();
}

function drawFenceCornerNE(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  drawRoughHorizRails(fg, 0, 28, 2, 6, false);
  drawRoughVertRail(fg, 28, 5, 31, true);
  drawHorizFencePost(fg, 11, 1, 6, false);
  drawVertFencePost(fg, 28, 17, 6, true);
  // Corner junction post (x=28..30, y=1..6)
  drawHorizFencePost(fg, 29, 1, 6, false, true);
  fg.outline(FENCE_PAL.outline);
  return fg.toCanvas();
}

function drawFenceCornerSW(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  drawRoughHorizRails(fg, 3, 31, 26, 30, true);
  drawRoughVertRail(fg, 2, 0, 26, false);
  drawHorizFencePost(fg, 20, 25, 6, true);
  drawVertFencePost(fg, 1, 9, 6, false);
  // Corner junction post (x=1..3, y=25..30)
  drawHorizFencePost(fg, 2, 25, 6, true, true);
  fg.outline(FENCE_PAL.outline);
  return fg.toCanvas();
}

function drawFenceCornerSE(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  drawRoughHorizRails(fg, 0, 28, 26, 30, true);
  drawRoughVertRail(fg, 28, 0, 26, true);
  drawHorizFencePost(fg, 11, 25, 6, true);
  drawVertFencePost(fg, 28, 9, 6, true);
  // Corner junction post (x=28..30, y=25..30)
  drawHorizFencePost(fg, 29, 25, 6, true, true);
  fg.outline(FENCE_PAL.outline);
  return fg.toCanvas();
}

function drawFenceGateNorth(open: boolean): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  const c = FENCE_PAL;
  // Neighboring rail stubs
  drawRoughHorizRails(fg, 0, 5, 2, 6, false);
  drawRoughHorizRails(fg, 26, 31, 2, 6, false);

  if (!open) {
    // Closed gate leaf spanning x=8..23 between identical posts
    fg.line(8, 2, 23, 2, c.heartMid);
    fg.line(8, 5, 23, 5, c.barkMid);
    fg.rect(8, 2, 2, 4, c.barkLit);
    fg.rect(22, 2, 2, 4, c.barkMid);
    fg.line(10, 5, 19, 2, c.heartLit); // diagonal gate brace
    fg.set(15, 3, c.barkLit);
    fg.set(15, 4, c.barkDark);
    fg.set(23, 3, c.twineLit); // latch pin
  } else {
    // Gate leaf swung inward (down-right into pen) from hinge pivot (7, 2..5)
    fg.line(7, 3, 14, 12, c.heartLit);
    fg.line(7, 4, 14, 13, c.heartMid);
    fg.line(7, 6, 14, 15, c.barkDark);
    fg.rect(8, 4, 2, 3, c.barkLit);
    fg.rect(13, 12, 2, 4, c.barkMid);
    fg.line(9, 5, 13, 13, c.heartLit);
  }

  // Identical left hinge post (cx=6, x=5..7) and right latch post (cx=25, x=24..26)
  drawHorizFencePost(fg, 6, 1, 6, false, true);
  drawHorizFencePost(fg, 25, 1, 6, false, true);
  // Identical hinge pivot pin on left post & latch notch on right post
  fg.set(7, 2, c.twineLit);
  fg.set(7, 5, c.twineDark);
  fg.set(24, 3, c.twineLit);

  fg.outline(c.outline);
  return fg.toCanvas();
}

function drawFenceGateSouth(open: boolean): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  const c = FENCE_PAL;
  // Neighboring rail stubs
  drawRoughHorizRails(fg, 0, 5, 26, 30, true);
  drawRoughHorizRails(fg, 26, 31, 26, 30, true);

  if (!open) {
    // Closed gate leaf spanning x=8..23 between identical posts
    fg.line(8, 26, 23, 26, c.heartMid);
    fg.line(8, 29, 23, 29, c.barkMid);
    fg.rect(8, 26, 2, 4, c.barkLit);
    fg.rect(22, 26, 2, 4, c.barkMid);
    fg.line(10, 29, 19, 26, c.heartLit); // diagonal brace
    fg.set(15, 27, c.barkLit);
    fg.set(15, 28, c.barkDark);
    fg.set(23, 27, c.twineLit); // latch pin
  } else {
    // Gate leaf swung inward (up-right into pen interior) from hinge pivot (7, 26..29)
    fg.line(7, 26, 14, 16, c.heartLit);
    fg.line(7, 27, 14, 17, c.heartMid);
    fg.line(7, 29, 14, 19, c.barkDark);
    fg.rect(8, 25, 2, 3, c.barkLit);
    fg.rect(13, 16, 2, 4, c.barkMid);
    fg.line(9, 27, 13, 18, c.heartLit);
  }

  // Identical left hinge post (cx=6, x=5..7) and right latch post (cx=25, x=24..26)
  drawHorizFencePost(fg, 6, 24, 7, true, true);
  drawHorizFencePost(fg, 25, 24, 7, true, true);
  fg.set(7, 26, c.twineLit);
  fg.set(7, 29, c.twineDark);
  fg.set(24, 27, c.twineLit);

  fg.outline(c.outline);
  return fg.toCanvas();
}

function drawFenceGateWest(open: boolean): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  const c = FENCE_PAL;
  // Top and bottom continuous rail stubs
  drawRoughVertRail(fg, 2, 0, 5, false);
  drawRoughVertRail(fg, 2, 26, 31, false);

  if (!open) {
    // Closed vertical gate leaf spanning y=10..21 between top/bottom posts
    fg.line(2, 11, 2, 20, c.heartLit);
    fg.line(3, 11, 3, 20, c.heartMid);
    fg.set(1, 13, c.heartMid);
    fg.set(1, 16, c.heartMid);
    fg.set(1, 19, c.barkLit);
    fg.set(3, 14, c.barkDark);
    fg.set(3, 17, c.barkDark);
    fg.set(3, 20, c.twineLit); // bottom latch pin
  } else {
    // Gate leaf swung inward (rightward into pen interior) from top hinge pivot (3, 9)
    fg.line(3, 9, 14, 12, c.heartLit);
    fg.line(3, 10, 14, 13, c.heartMid);
    fg.line(3, 12, 14, 15, c.barkMid);
    fg.line(3, 13, 14, 16, c.barkDark);
    fg.rect(14, 12, 1, 5, c.barkMid);
    fg.line(5, 11, 12, 14, c.heartLit);
  }

  // Identical top hinge gate post (x=1..3, y=5..10) and bottom latch gate post (x=1..3, y=21..26)
  drawVertFencePost(fg, 1, 5, 6, false, true);
  drawVertFencePost(fg, 1, 21, 6, false, true);
  fg.set(3, 9, c.twineLit);
  fg.set(3, 22, c.twineLit);

  fg.outline(c.outline);
  return fg.toCanvas();
}

function drawFenceGateEast(open: boolean): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  const c = FENCE_PAL;
  // Top and bottom continuous rail stubs
  drawRoughVertRail(fg, 28, 0, 5, true);
  drawRoughVertRail(fg, 28, 26, 31, true);

  if (!open) {
    // Closed vertical gate leaf spanning y=10..21 between top/bottom posts
    fg.line(28, 11, 28, 20, c.heartLit);
    fg.line(29, 11, 29, 20, c.heartMid);
    fg.set(30, 13, c.heartMid);
    fg.set(30, 16, c.heartMid);
    fg.set(30, 19, c.barkDark);
    fg.set(29, 14, c.barkDark);
    fg.set(29, 17, c.barkDark);
    fg.set(28, 20, c.twineLit);
  } else {
    // Gate leaf swung inward (leftward into pen interior) from top hinge pivot (28, 9)
    fg.line(28, 9, 17, 12, c.heartLit);
    fg.line(28, 10, 17, 13, c.heartMid);
    fg.line(28, 12, 17, 15, c.barkMid);
    fg.line(28, 13, 17, 16, c.barkDark);
    fg.rect(17, 12, 1, 5, c.barkMid);
    fg.line(26, 11, 19, 14, c.heartLit);
  }

  // Identical top hinge gate post (x=28..30, y=5..10) and bottom latch gate post (x=28..30, y=21..26)
  drawVertFencePost(fg, 28, 5, 6, true, true);
  drawVertFencePost(fg, 28, 21, 6, true, true);
  fg.set(28, 9, c.twineLit);
  fg.set(28, 22, c.twineLit);

  fg.outline(c.outline);
  return fg.toCanvas();
}

// =============================================================================
// COOKING CAMPFIRE (32x32 Unlit + 192x32 6x1 Lit Loop, Ground Anchor = (16, 20))
// Stones, split logs, and wooden cooking support remain pixel-identical across all states
// =============================================================================

const CAMPFIRE_PAL = {
  outline: hex('#1c1716'),
  stoneDark: hex('#51596b'),
  stoneMid: hex('#737d91'),
  stoneLit: hex('#99a4b8'),
  stoneHi: hex('#c7d0e0'),
  ashDark: hex('#2b2423'),
  ashMid: hex('#423937'),
  ashLit: hex('#5c514e'),
  barkDark: hex('#4f311f'),
  barkMid: hex('#734a30'),
  barkLit: hex('#996745'),
  heartMid: hex('#cca06c'),
  heartLit: hex('#edd09d'),
  twineLit: hex('#d4b475'),
  twineDark: hex('#9e744b'),
  emberDark: hex('#9e2918'),
  emberLit: hex('#db4f1f'),
  flameRed: hex('#d64720'),
  flameOrange: hex('#eb7e26'),
  flameGold: hex('#f5bc42'),
  flameCore: hex('#fff1a8'),
};

function drawCampfireRearRingAndHearth(fg: PixelGrid): void {
  const c = CAMPFIRE_PAL;

  // Hearth ash bed centered on ground-contact point (16, 20)
  fg.ellipse(16, 20, 6, 3, c.ashDark);
  fg.ellipse(16, 20, 4, 2, c.ashMid);
  fg.set(14, 19, c.ashLit);
  fg.set(17, 20, c.ashLit);

  // Rear & side stones of the fire ring (centered around (16, 20))
  // Back-left stone (x=10..12, y=16..17)
  fg.rect(10, 16, 3, 2, c.stoneMid);
  fg.line(10, 16, 12, 16, c.stoneLit);
  fg.set(10, 16, c.stoneHi);
  fg.set(12, 17, c.stoneDark);

  // Back-center stone (x=14..18, y=15..17)
  fg.rect(14, 15, 5, 2, c.stoneMid);
  fg.line(14, 15, 17, 15, c.stoneLit);
  fg.set(15, 15, c.stoneHi);
  fg.line(14, 16, 18, 16, c.stoneDark);

  // Back-right stone (x=20..22, y=16..17)
  fg.rect(20, 16, 3, 2, c.stoneMid);
  fg.line(20, 16, 21, 16, c.stoneLit);
  fg.set(22, 17, c.stoneDark);

  // Far-left outer ring stone (x=8..10, y=18..20)
  fg.rect(8, 18, 3, 3, c.stoneMid);
  fg.line(8, 18, 9, 18, c.stoneLit);
  fg.set(8, 18, c.stoneHi);
  fg.line(8, 20, 10, 20, c.stoneDark);

  // Far-right outer ring stone (x=22..24, y=18..20)
  fg.rect(22, 18, 3, 3, c.stoneMid);
  fg.line(22, 18, 23, 18, c.stoneLit);
  fg.line(22, 20, 24, 20, c.stoneDark);
}

function drawCampfireLogsAndFrontRing(fg: PixelGrid): void {
  const c = CAMPFIRE_PAL;

  // Crossed split oak logs resting on (16, 20)
  // Left-to-center log (11, 21) -> (18, 18)
  fg.line(11, 21, 18, 18, c.barkDark);
  fg.line(11, 20, 18, 17, c.barkMid);
  fg.line(12, 19, 17, 17, c.barkLit);
  // Split heartwood cut end on left log
  fg.set(11, 20, c.heartLit);
  fg.set(11, 21, c.heartMid);

  // Right-to-center log (20, 21) -> (13, 18)
  fg.line(14, 18, 21, 21, c.barkDark);
  fg.line(14, 17, 21, 20, c.barkMid);
  fg.line(15, 17, 20, 19, c.heartMid);
  fg.set(21, 20, c.heartLit);
  fg.set(21, 21, c.barkDark);

  // Front-left stone (x=9..12, y=21..23)
  fg.rect(9, 21, 4, 3, c.stoneMid);
  fg.line(9, 21, 11, 21, c.stoneLit);
  fg.set(10, 21, c.stoneHi);
  fg.line(9, 23, 12, 23, c.stoneDark);

  // Front-center stone (x=14..18, y=22..24)
  fg.rect(14, 22, 5, 3, c.stoneMid);
  fg.line(14, 22, 17, 22, c.stoneLit);
  fg.set(15, 22, c.stoneHi);
  fg.line(14, 24, 18, 24, c.stoneDark);

  // Front-right stone (x=20..23, y=21..23)
  fg.rect(20, 21, 4, 3, c.stoneMid);
  fg.line(20, 21, 22, 21, c.stoneLit);
  fg.set(20, 21, c.stoneHi);
  fg.line(20, 23, 23, 23, c.stoneDark);
}

function drawCampfireCookingSupport(fg: PixelGrid): void {
  const c = CAMPFIRE_PAL;

  // Left forked upright wooden stake grounded beside ring (x=5..6, y=7..21)
  fg.rect(5, 7, 2, 15, c.barkMid);
  fg.line(5, 7, 5, 21, c.barkLit);
  fg.line(6, 8, 6, 21, c.barkDark);
  fg.set(5, 7, c.heartLit);
  fg.set(7, 7, c.barkMid); // small Y-fork prong
  fg.set(7, 6, c.heartMid);

  // Right forked upright wooden stake grounded beside ring (x=25..26, y=7..21)
  fg.rect(25, 7, 2, 15, c.barkMid);
  fg.line(25, 7, 25, 21, c.barkLit);
  fg.line(26, 8, 26, 21, c.barkDark);
  fg.set(26, 7, c.heartLit);
  fg.set(24, 7, c.barkMid); // small Y-fork prong
  fg.set(24, 6, c.heartMid);

  // Horizontal wooden cooking crossbar spanning forked posts (x=4..27, y=8..9)
  fg.rect(4, 8, 24, 2, c.barkMid);
  fg.line(4, 8, 26, 8, c.barkLit);
  fg.line(5, 9, 27, 9, c.barkDark);
  fg.set(4, 8, c.heartLit);
  fg.set(27, 8, c.heartLit);
  // Central twine wrap on crossbar (kept clear above rising flames/sparks)
  fg.set(15, 8, c.twineLit);
  fg.set(16, 9, c.twineDark);

  // Twine lashings tying crossbar to stakes
  fg.set(6, 8, c.twineLit);
  fg.set(6, 9, c.twineDark);
  fg.set(25, 8, c.twineLit);
  fg.set(25, 9, c.twineDark);
}

function drawCampfireUnlit(): HTMLCanvasElement {
  const fg = new PixelGrid(32, 32);
  drawCampfireRearRingAndHearth(fg);
  drawCampfireLogsAndFrontRing(fg);
  drawCampfireCookingSupport(fg);
  fg.outline(CAMPFIRE_PAL.outline);
  return fg.toCanvas();
}

function drawCampfireLitFrame(index: number): HTMLCanvasElement {
  const f = ((index % 6) + 6) % 6;
  const fg = new PixelGrid(32, 32);
  const c = CAMPFIRE_PAL;

  // 1. Fixed rear stones & hearth
  drawCampfireRearRingAndHearth(fg);

  // 2. Glowing ember bed strictly inside stone ring (never moves stones/logs/support)
  const emberShift = f % 2;
  fg.set(13 + emberShift, 19, c.emberDark);
  fg.set(15, 19, c.emberLit);
  fg.set(16, 19, c.emberLit);
  fg.set(18 - emberShift, 19, c.emberDark);
  fg.set(14, 20, c.emberLit);
  fg.set(17, 20, c.emberDark);

  // 3. Fixed front split logs & front stones
  drawCampfireLogsAndFrontRing(fg);

  // 4. Animated flames licking upward from center of logs (y=12..19, strictly below crossbar outline y=10)
  // Smooth 6-frame swaying silhouette (returns seamlessly from f=5 to f=0)
  const sway = [0, 1, 1, 0, -1, -1][f];
  const tipH = [13, 12, 13, 14, 13, 12][f];
  const sideY = [15, 14, 15, 14, 15, 16][f];

  // Outer flame red/orange body
  fg.rect(14, 16, 4, 3, c.flameRed);
  fg.rect(13, 17, 6, 2, c.flameRed);
  fg.set(13, 16, sway <= 0 ? c.flameOrange : c.flameRed);
  fg.set(18, 16, sway >= 0 ? c.flameOrange : c.flameRed);

  // Mid flame orange plume
  fg.rect(14 + sway, 14, 3, 3, c.flameOrange);
  fg.line(15 + sway, tipH + 1, 15 + sway, 16, c.flameOrange);
  fg.set(15 + sway, tipH, c.flameGold);
  // Secondary flickering side lick
  const secX = sway >= 0 ? 13 : 18;
  fg.set(secX, sideY, c.flameOrange);
  fg.set(secX, sideY + 1, c.flameRed);

  // Inner bright golden-yellow & white-gold core
  fg.rect(15, 16, 2, 2, c.flameGold);
  fg.set(15 + (f % 2 === 0 ? 0 : sway), 14, c.flameGold);
  fg.set(15, 17, c.flameCore);
  if (f % 2 === 0) fg.set(16, 17, c.flameCore);

  // Two subtle wrapping 1px ember sparks drifting strictly inside tile & below crossbar (x=13..18, y=12..14)
  const sparkA = [
    { x: 14, y: 13, col: c.flameGold },
    { x: 14, y: 12, col: c.flameOrange },
    { x: 15, y: 12, col: c.flameRed },
    null,
    null,
    { x: 14, y: 14, col: c.flameCore },
  ][f];
  const sparkB = [
    null,
    null,
    { x: 18, y: 14, col: c.flameCore },
    { x: 18, y: 13, col: c.flameGold },
    { x: 17, y: 12, col: c.flameOrange },
    { x: 17, y: 12, col: c.flameRed },
  ][f];
  if (sparkA) fg.set(sparkA.x, sparkA.y, sparkA.col);
  if (sparkB) fg.set(sparkB.x, sparkB.y, sparkB.col);

  // 5. Fixed wooden cooking support drawn last so crossbar & stakes never shift
  drawCampfireCookingSupport(fg);

  fg.outline(c.outline);
  return fg.toCanvas();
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

export const WORLD_SECTIONS: SpriteSectionDef[] = [
  {
    id: 'sec-terrain',
    short: 'Terrain',
    title: 'Environment — Ground, Rounded Edges, Water & Terraces',
    description:
      '3-tier elevation palettes (Low, Normal, High) for every biome ground, rounded-edge mask, connected terrace kit, tilled soil, settlement paths, and animated water.',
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

      // Birch Woods (Ground, Rounded Edges, Terrace Kit — Low / Normal / High)
      {
        name: 'terrain_biome_birch_low',
        label: 'Birch Woods — Ground · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('birch', i, 'low'),
      },
      {
        name: 'terrain_biome_birch',
        label: 'Birch Woods — Ground · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('birch', i, 'normal'),
      },
      {
        name: 'terrain_biome_birch_high',
        label: 'Birch Woods — Ground · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('birch', i, 'high'),
      },
      {
        name: 'terrain_edges_birch_low_4x4',
        label: 'Birch Woods — Rounded Edges · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('birch', i, { elevation: 'low' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_edges_birch_4x4',
        label: 'Birch Woods — Rounded Edges · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('birch', i, { elevation: 'normal' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_edges_birch_high_4x4',
        label: 'Birch Woods — Rounded Edges · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('birch', i, { elevation: 'high' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_terrace_birch_low_4x4',
        label: 'Birch Woods — Terrace Kit · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('birch', i, { elevation: 'low' }),
        frameLabels: TERRACE_FRAME_LABELS,
      },
      {
        name: 'terrain_terrace_birch_4x4',
        label: 'Birch Woods — Terrace Kit · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('birch', i, { elevation: 'normal' }),
        frameLabels: TERRACE_FRAME_LABELS,
      },
      {
        name: 'terrain_terrace_birch_high_4x4',
        label: 'Birch Woods — Terrace Kit · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('birch', i, { elevation: 'high' }),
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

      // Beach (Ground, Rounded Edges, Terrace Kit — Low / Normal / High)
      {
        name: 'terrain_biome_beach_low',
        label: 'Beach — Ground · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('beach', i, 'low'),
      },
      {
        name: 'terrain_biome_beach',
        label: 'Beach — Ground · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('beach', i, 'normal'),
      },
      {
        name: 'terrain_biome_beach_high',
        label: 'Beach — Ground · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('beach', i, 'high'),
      },
      {
        name: 'terrain_edges_beach_low_4x4',
        label: 'Beach — Rounded Edges · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('beach', i, { elevation: 'low' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_edges_beach_4x4',
        label: 'Beach — Rounded Edges · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('beach', i, { elevation: 'normal' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_edges_beach_high_4x4',
        label: 'Beach — Rounded Edges · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('beach', i, { elevation: 'high' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_terrace_beach_low_4x4',
        label: 'Beach — Terrace Kit · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('beach', i, { elevation: 'low' }),
        frameLabels: TERRACE_FRAME_LABELS,
      },
      {
        name: 'terrain_terrace_beach_4x4',
        label: 'Beach — Terrace Kit · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('beach', i, { elevation: 'normal' }),
        frameLabels: TERRACE_FRAME_LABELS,
      },
      {
        name: 'terrain_terrace_beach_high_4x4',
        label: 'Beach — Terrace Kit · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTerraceKitTile('beach', i, { elevation: 'high' }),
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

      // Mountain Rock (High-Elevation Stepped Slate Ground & 60° Tall Rounded Cliff Edges — Low / Normal / High)
      {
        name: 'terrain_biome_mountain_low',
        label: 'Mountain Rock — Ground · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('mountain', i, 'low'),
      },
      {
        name: 'terrain_biome_mountain',
        label: 'Mountain Rock — Ground · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('mountain', i, 'normal'),
      },
      {
        name: 'terrain_biome_mountain_high',
        label: 'Mountain Rock — Ground · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('mountain', i, 'high'),
      },
      {
        name: 'terrain_edges_mountain_low_4x4',
        label: 'Mountain Rock — Rounded Cliff Edges · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('mountain', i, { elevation: 'low' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_edges_mountain_4x4',
        label: 'Mountain Rock — Rounded Cliff Edges · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('mountain', i, { elevation: 'normal' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_edges_mountain_high_4x4',
        label: 'Mountain Rock — Rounded Cliff Edges · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('mountain', i, { elevation: 'high' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },

      // Mountain Snow (Snow-Capped Peaks & 60° Tall Snow-Overhang Cliff Edges — Low / Normal / High)
      {
        name: 'terrain_biome_mountain_snow_low',
        label: 'Mountain Snow — Ground · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('mountain_snow', i, 'low'),
      },
      {
        name: 'terrain_biome_mountain_snow',
        label: 'Mountain Snow — Ground · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('mountain_snow', i, 'normal'),
      },
      {
        name: 'terrain_biome_mountain_snow_high',
        label: 'Mountain Snow — Ground · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeGroundVariant('mountain_snow', i, 'high'),
      },
      {
        name: 'terrain_edges_mountain_snow_low_4x4',
        label: 'Mountain Snow — Rounded Cliff Edges · Low Elevation (Lighter)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('mountain_snow', i, { elevation: 'low' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_edges_mountain_snow_4x4',
        label: 'Mountain Snow — Rounded Cliff Edges · Normal Elevation',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('mountain_snow', i, { elevation: 'normal' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },
      {
        name: 'terrain_edges_mountain_snow_high_4x4',
        label: 'Mountain Snow — Rounded Cliff Edges · High Elevation (Darker)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedGroundEdgeTile('mountain_snow', i, { elevation: 'high' }),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },

      // Tilled Ground Soil for Crops (Seamless Full Tiles + Rounded-Edge Plot Kit)
      {
        name: 'terrain_tilled_soil',
        label: 'Tilled Soil — Crop Furrows (16×16 · 4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawTilledSoilTile(i),
      },
      {
        name: 'terrain_edges_tilled_4x4',
        label: 'Tilled Soil — Rounded Plot Edges (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawRoundedTilledEdgeTile(i),
        frameLabels: ROUNDED_EDGE_FRAME_LABELS,
        frameRowLabels: ROUNDED_EDGE_ROW_SUMMARY,
      },

      // Settlement Paths (Plains, Birch, Savanna, Tundra — 16×16 4×4 Autotile Kits)
      {
        name: 'terrain_path_plains_4x4',
        label: 'Plains — Settlement Path (16×16 · 4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawSettlementPathTile('plains', i),
        frameLabels: PATH_FRAME_LABELS,
        frameRowLabels: PATH_ROW_SUMMARY,
      },
      {
        name: 'terrain_path_birch_4x4',
        label: 'Birch Woods — Settlement Path (16×16 · 4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawSettlementPathTile('birch', i),
        frameLabels: PATH_FRAME_LABELS,
        frameRowLabels: PATH_ROW_SUMMARY,
      },
      {
        name: 'terrain_path_savanna_4x4',
        label: 'Savanna — Settlement Path (16×16 · 4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawSettlementPathTile('savanna', i),
        frameLabels: PATH_FRAME_LABELS,
        frameRowLabels: PATH_ROW_SUMMARY,
      },
      {
        name: 'terrain_path_tundra_4x4',
        label: 'Tundra — Settlement Path (16×16 · 4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawSettlementPathTile('tundra', i),
        frameLabels: PATH_FRAME_LABELS,
        frameRowLabels: PATH_ROW_SUMMARY,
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
      'Swaying trees, bushes, and low-contrast 60° top-down grass, tall grass, and groundcover (meadow tufts, bunchgrass, woodland ferns, wildflowers, desert stems, and tundra tussocks) exported with explicit hex fills.',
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
        name: 'veg_trees_oak_chop_hit_4x4',
        label: 'Oak Tree — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawOakChopHit(i),
      },
      {
        name: 'veg_trees_oak_fall_4x4',
        label: 'Oak Tree — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawOakFall(i),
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
        name: 'veg_trees_oak_ancient_chop_hit_4x4',
        label: 'Ancient Gnarled Oak — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawOakAncientChopHit(i),
      },
      {
        name: 'veg_trees_oak_ancient_fall_4x4',
        label: 'Ancient Gnarled Oak — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawOakAncientFall(i),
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
        name: 'veg_trees_oak_apple_chop_hit_4x4',
        label: 'Apple Oak — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawOakAppleChopHit(i),
      },
      {
        name: 'veg_trees_oak_apple_fall_4x4',
        label: 'Apple Oak — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawOakAppleFall(i),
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
        name: 'veg_trees_pine_chop_hit_4x4',
        label: 'Pine Tree — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawPineChopHit(i),
      },
      {
        name: 'veg_trees_pine_fall_4x4',
        label: 'Pine Tree — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawPineFall(i),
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
        name: 'veg_trees_pine_snow_chop_hit_4x4',
        label: 'Snowy Alpine Pine — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawPineSnowChopHit(i),
      },
      {
        name: 'veg_trees_pine_snow_fall_4x4',
        label: 'Snowy Alpine Pine — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawPineSnowFall(i),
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
        name: 'veg_trees_pine_tall_chop_hit_4x4',
        label: 'Tall Slender Spruce — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawPineTallChopHit(i),
      },
      {
        name: 'veg_trees_pine_tall_fall_4x4',
        label: 'Tall Slender Spruce — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawPineTallFall(i),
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
        name: 'veg_trees_autumn_chop_hit_4x4',
        label: 'Autumn Birch — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawAutumnChopHit(i),
      },
      {
        name: 'veg_trees_autumn_fall_4x4',
        label: 'Autumn Birch — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawAutumnFall(i),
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
        name: 'veg_trees_autumn_golden_chop_hit_4x4',
        label: 'Golden Aspen Birch — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawAutumnGoldenChopHit(i),
      },
      {
        name: 'veg_trees_autumn_golden_fall_4x4',
        label: 'Golden Aspen Birch — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawAutumnGoldenFall(i),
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
        name: 'veg_trees_autumn_crimson_chop_hit_4x4',
        label: 'Crimson Maple Birch — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawAutumnCrimsonChopHit(i),
      },
      {
        name: 'veg_trees_autumn_crimson_fall_4x4',
        label: 'Crimson Maple Birch — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawAutumnCrimsonFall(i),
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
        name: 'veg_trees_autumn_twin_chop_hit_4x4',
        label: 'Twin-Trunk Birch Grove — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawAutumnTwinChopHit(i),
      },
      {
        name: 'veg_trees_autumn_twin_fall_4x4',
        label: 'Twin-Trunk Birch Grove — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawAutumnTwinFall(i),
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
        name: 'veg_trees_palm_chop_hit_4x4',
        label: 'Palm Tree — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawPalmChopHit(i),
      },
      {
        name: 'veg_trees_palm_fall_4x4',
        label: 'Palm Tree — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawPalmFall(i),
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
        name: 'veg_trees_savanna_acacia_chop_hit_4x4',
        label: 'Savanna Umbrella Acacia — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawSavannaAcaciaChopHit(i),
      },
      {
        name: 'veg_trees_savanna_acacia_fall_4x4',
        label: 'Savanna Umbrella Acacia — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawSavannaAcaciaFall(i),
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
        name: 'veg_trees_savanna_baobab_chop_hit_4x4',
        label: 'Savanna Baobab Tree — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawSavannaBaobabChopHit(i),
      },
      {
        name: 'veg_trees_savanna_baobab_fall_4x4',
        label: 'Savanna Baobab Tree — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawSavannaBaobabFall(i),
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
        name: 'veg_trees_savanna_thorn_chop_hit_4x4',
        label: 'Savanna Fever Thorn Tree — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawSavannaThornChopHit(i),
      },
      {
        name: 'veg_trees_savanna_thorn_fall_4x4',
        label: 'Savanna Fever Thorn Tree — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawSavannaThornFall(i),
      },
      {
        name: 'veg_trees_desert_date_palm_4x4',
        label: 'Desert Date Palm (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawDesertDatePalm(i),
      },
      {
        name: 'veg_trees_desert_date_palm_chop_hit_4x4',
        label: 'Desert Date Palm — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawDesertDatePalmChopHit(i),
      },
      {
        name: 'veg_trees_desert_date_palm_fall_4x4',
        label: 'Desert Date Palm — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawDesertDatePalmFall(i),
      },
      {
        name: 'veg_trees_desert_joshua_4x4',
        label: 'Desert Joshua Tree (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawDesertJoshua(i),
      },
      {
        name: 'veg_trees_desert_joshua_chop_hit_4x4',
        label: 'Desert Joshua Tree — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawDesertJoshuaChopHit(i),
      },
      {
        name: 'veg_trees_desert_joshua_fall_4x4',
        label: 'Desert Joshua Tree — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawDesertJoshuaFall(i),
      },
      {
        name: 'veg_trees_desert_mesquite_4x4',
        label: 'Desert Sage Mesquite Tree (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawDesertMesquite(i),
      },
      {
        name: 'veg_trees_desert_mesquite_chop_hit_4x4',
        label: 'Desert Sage Mesquite Tree — Chop Hit (Synced 4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawDesertMesquiteChopHit(i),
      },
      {
        name: 'veg_trees_desert_mesquite_fall_4x4',
        label: 'Desert Sage Mesquite Tree — Final Hit & Fall (Synced 4×4)',
        cellW: 32,
        cellH: 32,
        animated: true,
        fn: (i) => drawDesertMesquiteFall(i),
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
        name: 'veg_grass_plains_sway_4x4',
        label: 'Plains — Grass Sway (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawBiomeGrassSway('plains', i),
      },
      {
        name: 'veg_grass_birch_sway_4x4',
        label: 'Birch — Woodland Grass Sway (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawBiomeGrassSway('birch', i),
      },
      {
        name: 'veg_grass_savanna_sway_4x4',
        label: 'Savanna — Golden Grass Sway (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawBiomeGrassSway('savanna', i),
      },
      {
        name: 'veg_grass_tundra_sway_4x4',
        label: 'Tundra — Frosted Grass Sway (4×4)',
        cellW: 16,
        cellH: 16,
        animated: true,
        fn: (i) => drawBiomeGrassSway('tundra', i),
      },
      {
        name: 'veg_grass_plains_tall_4x4',
        label: 'Plains — Tall Grass Sway (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawBiomeTallGrassSway('plains', i),
      },
      {
        name: 'veg_grass_birch_tall_4x4',
        label: 'Birch — Tall Woodland Grass Sway (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawBiomeTallGrassSway('birch', i),
      },
      {
        name: 'veg_grass_savanna_tall_4x4',
        label: 'Savanna — Tall Grass Sway (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawBiomeTallGrassSway('savanna', i),
      },
      {
        name: 'veg_grass_tundra_tall_4x4',
        label: 'Tundra — Tall Grass Sway (4×4)',
        cellW: 24,
        cellH: 24,
        animated: true,
        fn: (i) => drawBiomeTallGrassSway('tundra', i),
      },
      {
        name: 'veg_grass_plains_meadow_4x4',
        label: 'Plains — Meadow Grass Tufts (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawPlainsMeadowGrass(i, 'plains'),
      },
      {
        name: 'veg_grass_birch_meadow_4x4',
        label: 'Birch — Woodland Grass Tufts (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawPlainsMeadowGrass(i, 'birch'),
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
        name: 'veg_undergrowth_birch_fern_4x4',
        label: 'Birch — Woodland Ferns & Rosettes (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeUndergrowth('birch', i),
      },
      {
        name: 'veg_undergrowth_savanna_scrub_4x4',
        label: 'Savanna — Dry Ferns & Scrub Rosettes (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeUndergrowth('savanna', i),
      },
      {
        name: 'veg_undergrowth_tundra_lichen_4x4',
        label: 'Tundra — Alpine Frost Ferns & Lichen (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawBiomeUndergrowth('tundra', i),
      },
      {
        name: 'veg_flowers_plains_wildflower_4x4',
        label: 'Plains — Muted Wildflowers (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawPlainsWildflower(i, 'plains'),
      },
      {
        name: 'veg_flowers_birch_wildflower_4x4',
        label: 'Birch — Muted Wildflowers (4×4)',
        cellW: 16,
        cellH: 16,
        animated: false,
        fn: (i) => drawPlainsWildflower(i, 'birch'),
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
    id: 'sec-crops',
    short: 'Crops',
    title: 'Crops — Farm Plots, Harvestables & Sugar Cane',
    description:
      'Animated 4×4 swaying transparent farm crops (Wheat, Corn, Carrots, Pumpkins, Tomatoes) plus lush and plumed Sugar Cane in 60° top-down front-facing perspective for layering over tilled ground tiles.',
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
      {
        name: 'stockpile_base',
        label: 'Stockpile — Base Rack (24×24 Single)',
        cellW: 24,
        cellH: 24,
        animated: false,
        singleSprite: true,
        fn: () => drawStockpileBase(),
      },
      {
        name: 'stockpile_food_overlay',
        label: 'Stockpile — Food Overlay (24×24 Single)',
        cellW: 24,
        cellH: 24,
        animated: false,
        singleSprite: true,
        fn: () => drawStockpileFoodOverlay(),
      },
      {
        name: 'stockpile_wood_overlay',
        label: 'Stockpile — Wood Overlay (24×24 Single)',
        cellW: 24,
        cellH: 24,
        animated: false,
        singleSprite: true,
        fn: () => drawStockpileWoodOverlay(),
      },
      {
        name: 'item_raw_game',
        label: 'Item — Raw Game (24×24 Single)',
        cellW: 24,
        cellH: 24,
        animated: false,
        singleSprite: true,
        fn: () => drawItemRawGame(),
      },
      {
        name: 'item_wood_log',
        label: 'Item — Wood Log (24×24 Single)',
        cellW: 24,
        cellH: 24,
        animated: false,
        singleSprite: true,
        fn: () => drawItemWoodLog(),
      },
      {
        name: 'prop_wood_bundle',
        label: 'Prop — Wood Bundle (24×24 Single)',
        cellW: 24,
        cellH: 24,
        animated: false,
        singleSprite: true,
        fn: () => drawPropWoodBundle(),
      },
      {
        name: 'item_stone_hatchet',
        label: 'Tool — Stone Hatchet (24×24 Single)',
        cellW: 24,
        cellH: 24,
        animated: false,
        singleSprite: true,
        fn: () => drawItemStoneHatchet(),
      },
      {
        name: 'item_wooden_mallet',
        label: 'Tool — Wooden Mallet (24×24 Single)',
        cellW: 24,
        cellH: 24,
        animated: false,
        singleSprite: true,
        fn: () => drawItemWoodenMallet(),
      },
    ],
  },
  {
    id: 'sec-food',
    short: 'Food',
    title: 'Food — Wild Forage Patches (Static)',
    description:
      'Static 4×4 food sprite sheets featuring 16-variant wild animal forage patches (clover, seeds, roots, and berries).',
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
      ...PIGLET_ITEMS,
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
      ...CALF_ITEMS,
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
      ...CHICK_ITEMS,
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
      ...LAMB_ITEMS,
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
      ...SONGBIRD_FLEDGLING_ITEMS,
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
      ...ROBIN_FLEDGLING_ITEMS,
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
      ...BUNNY_SNOW_KIT_ITEMS,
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
      ...BUNNY_MEADOW_KIT_ITEMS,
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
      ...BUNNY_SAND_KIT_ITEMS,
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
      ...FAWN_ITEMS,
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
      ...DUCK_MALLARD_DUCKLING_ITEMS,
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
      ...DUCK_WHITE_DUCKLING_ITEMS,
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
      ...WOLF_PUP_ITEMS,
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
      ...BEAR_BROWN_CUB_ITEMS,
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
      ...BEAR_POLAR_CUB_ITEMS,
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
      ...BEAR_BLACK_CUB_ITEMS,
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
      ...LION_CUB_ITEMS,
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
      ...GAZELLE_CALF_ITEMS,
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
      ...CAMEL_ARABIAN_CALF_ITEMS,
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
      ...CAMEL_BACTRIAN_CALF_ITEMS,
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
      ...SCORPION_NYMPH_ITEMS,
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
      ...PENGUIN_CHICK_ITEMS,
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
      ...FOX_SNOW_KIT_ITEMS,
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
      ...FOX_RED_KIT_ITEMS,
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
      ...FOX_FENNEC_KIT_ITEMS,
      ...ANIMAL_EGGS_ITEMS,
    ],
  },
  {
    id: 'sec-buildings',
    short: 'Buildings',
    title: 'Tiered Houses & Town Halls — Tiers 1–3 Construction Stages (32×32 & 48×48 Single)',
    description:
      'WorldBox-inspired top-down front-oblique 3-tier housing progression (32×32, grounded at y=28) and Tier 1–3 Town Halls (48×48, grounded at y=43) with Site, Frame, and Complete stages.',
    items: [
      {
        name: 'house_tier_1_site',
        label: 'House Tier 1 — Thatch Hut Site (32×32 Single)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawHouseTier1Site(),
      },
      {
        name: 'house_tier_1_frame',
        label: 'House Tier 1 — Thatch Hut Frame (32×32 Single)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawHouseTier1Frame(),
      },
      {
        name: 'house_tier_1_complete',
        label: 'House Tier 1 — Thatch Hut Complete (32×32 Single)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawHouseTier1Complete(),
      },
      {
        name: 'house_tier_2_site',
        label: 'House Tier 2 — Timber Cabin Site (32×32 Single)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawHouseTier2Site(),
      },
      {
        name: 'house_tier_2_frame',
        label: 'House Tier 2 — Timber Cabin Frame (32×32 Single)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawHouseTier2Frame(),
      },
      {
        name: 'house_tier_2_complete',
        label: 'House Tier 2 — Timber Cabin Complete (32×32 Single)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawHouseTier2Complete(),
      },
      {
        name: 'house_tier_3_site',
        label: 'House Tier 3 — Stone Homestead Site (32×32 Single)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawHouseTier3Site(),
      },
      {
        name: 'house_tier_3_frame',
        label: 'House Tier 3 — Stone Homestead Frame (32×32 Single)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawHouseTier3Frame(),
      },
      {
        name: 'house_tier_3_complete',
        label: 'House Tier 3 — Stone Homestead Complete (32×32 Single)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawHouseTier3Complete(),
      },
      {
        name: 'town_hall_tier_1_site',
        label: 'Town Hall Tier 1 — Chieftain Longhouse Site (48×48 Single)',
        cellW: 48,
        cellH: 48,
        animated: false,
        singleSprite: true,
        fn: () => drawTownHallTier1Site(),
      },
      {
        name: 'town_hall_tier_1_frame',
        label: 'Town Hall Tier 1 — Chieftain Longhouse Frame (48×48 Single)',
        cellW: 48,
        cellH: 48,
        animated: false,
        singleSprite: true,
        fn: () => drawTownHallTier1Frame(),
      },
      {
        name: 'town_hall_tier_1_complete',
        label: 'Town Hall Tier 1 — Chieftain Longhouse Complete (48×48 Single)',
        cellW: 48,
        cellH: 48,
        animated: false,
        singleSprite: true,
        fn: () => drawTownHallTier1Complete(),
      },
      {
        name: 'town_hall_tier_2_site',
        label: 'Town Hall Tier 2 — Cedar Guildhall Site (48×48 Single)',
        cellW: 48,
        cellH: 48,
        animated: false,
        singleSprite: true,
        fn: () => drawTownHallTier2Site(),
      },
      {
        name: 'town_hall_tier_2_frame',
        label: 'Town Hall Tier 2 — Cedar Guildhall Frame (48×48 Single)',
        cellW: 48,
        cellH: 48,
        animated: false,
        singleSprite: true,
        fn: () => drawTownHallTier2Frame(),
      },
      {
        name: 'town_hall_tier_2_complete',
        label: 'Town Hall Tier 2 — Cedar Guildhall Complete (48×48 Single)',
        cellW: 48,
        cellH: 48,
        animated: false,
        singleSprite: true,
        fn: () => drawTownHallTier2Complete(),
      },
      {
        name: 'town_hall_tier_3_site',
        label: 'Town Hall Tier 3 — Stone Citadel Hall Site (48×48 Single)',
        cellW: 48,
        cellH: 48,
        animated: false,
        singleSprite: true,
        fn: () => drawTownHallTier3Site(),
      },
      {
        name: 'town_hall_tier_3_frame',
        label: 'Town Hall Tier 3 — Stone Citadel Hall Frame (48×48 Single)',
        cellW: 48,
        cellH: 48,
        animated: false,
        singleSprite: true,
        fn: () => drawTownHallTier3Frame(),
      },
      {
        name: 'town_hall_tier_3_complete',
        label: 'Town Hall Tier 3 — Stone Citadel Hall Complete (48×48 Single)',
        cellW: 48,
        cellH: 48,
        animated: false,
        singleSprite: true,
        fn: () => drawTownHallTier3Complete(),
      },
    ],
  },
  {
    id: 'sec-fences-campfires',
    short: 'Fences & Fire',
    title: 'Sheep-Pen Fences & Cooking Campfire (32×32 Native)',
    description:
      'Edge-aligned rough timber sheep-pen fences (4 straights, 4 corners, 8 open/closed gates) plus unlit 32×32 and 6-frame 192×32 cooking campfire anchored at (16, 20).',
    items: [
      {
        name: 'fence_north',
        label: 'Fence — North Edge (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawFenceNorth(),
      },
      {
        name: 'fence_east',
        label: 'Fence — East Edge (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawFenceEast(),
      },
      {
        name: 'fence_south',
        label: 'Fence — South Edge (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawFenceSouth(),
      },
      {
        name: 'fence_west',
        label: 'Fence — West Edge (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawFenceWest(),
      },
      {
        name: 'fence_corner_nw',
        label: 'Fence — Corner NW (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawFenceCornerNW(),
      },
      {
        name: 'fence_corner_ne',
        label: 'Fence — Corner NE (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawFenceCornerNE(),
      },
      {
        name: 'fence_corner_se',
        label: 'Fence — Corner SE (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawFenceCornerSE(),
      },
      {
        name: 'fence_corner_sw',
        label: 'Fence — Corner SW (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawFenceCornerSW(),
      },
      {
        name: 'fence_gate_closed_north',
        label: 'Fence Gate — Closed North (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawFenceGateNorth(false),
      },
      {
        name: 'fence_gate_open_north',
        label: 'Fence Gate — Open North (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawFenceGateNorth(true),
      },
      {
        name: 'fence_gate_closed_east',
        label: 'Fence Gate — Closed East (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawFenceGateEast(false),
      },
      {
        name: 'fence_gate_open_east',
        label: 'Fence Gate — Open East (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawFenceGateEast(true),
      },
      {
        name: 'fence_gate_closed_south',
        label: 'Fence Gate — Closed South (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawFenceGateSouth(false),
      },
      {
        name: 'fence_gate_open_south',
        label: 'Fence Gate — Open South (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawFenceGateSouth(true),
      },
      {
        name: 'fence_gate_closed_west',
        label: 'Fence Gate — Closed West (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawFenceGateWest(false),
      },
      {
        name: 'fence_gate_open_west',
        label: 'Fence Gate — Open West (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawFenceGateWest(true),
      },
      {
        name: 'campfire_unlit',
        label: 'Campfire — Unlit (32×32)',
        cellW: 32,
        cellH: 32,
        animated: false,
        singleSprite: true,
        fn: () => drawCampfireUnlit(),
      },
      {
        name: 'campfire_lit_6x1',
        label: 'Campfire — Lit Loop (6×1 · 192×32 · 6 FPS)',
        cellW: 32,
        cellH: 32,
        cols: 6,
        rows: 1,
        animated: true,
        fn: (i) => drawCampfireLitFrame(i),
      },
    ],
  },
];
