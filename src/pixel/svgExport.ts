import { RGBA } from './core';
import {
  AXE_BLADE,
  AXE_HI,
  CANE_DARK,
  CANE_LIT,
  CHIP_LIT,
  CHIP_MID,
  DUST_DARK,
  DUST_LIT,
  DUST_MID,
  ELDER_SILVER_DARK,
  ELDER_SILVER_LIT,
  ELDER_SILVER_MID,
  EYE_DARK,
  EYE_WHITE,
  GATHER_DARK,
  GATHER_GOLD,
  GATHER_LEAF,
  HAIR_COLORS,
  HAMMER_DARK,
  HAMMER_HEAD,
  HAMMER_HI,
  HAMMER_WOOD,
  HEAL_LIT,
  HEAL_MID,
  HumanAppearance,
  HumanArchetype,
  OUTFIT_PRESETS,
  OUTLINE_BLACK,
  REST_MOTE,
  SKIN_TONES,
  SPARK_HI,
  SPARK_MID,
} from './humans';
import {
  BiomeId,
  ElevationTier,
  TERRAIN_ELEVATION_HEX_PRESETS,
} from './worldSuite';

export interface SvgPaletteVar {
  name: string;
  label: string;
  hex: string;
}

export interface SvgVariationPreset {
  id: string;
  label: string;
  className: string;
  previewHex: string;
  overrides: Record<string, string>;
}

export interface SvgExportResult {
  svgText: string;
  width: number;
  height: number;
  rectCount: number;
  variables: SvgPaletteVar[];
  variations: SvgVariationPreset[];
  defaultClass: string;
}

function toHex(r: number, g: number, b: number): string {
  const h = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, '0');
  return `#${h(r)}${h(g)}${h(b)}`;
}

function rgbaToHex(col: RGBA): string {
  return toHex(col[0], col[1], col[2]);
}

interface MergedRect {
  x: number;
  y: number;
  w: number;
  h: number;
  hex: string;
  alpha: number;
}

/**
 * Performs 2D greedy run-length encoding on pixel data to merge identical
 * adjacent pixels horizontally and vertically into minimal <rect> elements.
 */
function extractMergedRects(canvas: HTMLCanvasElement): MergedRect[] {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext('2d')!;
  const data = ctx.getImageData(0, 0, w, h).data;

  interface Span {
    x: number;
    y: number;
    w: number;
    h: number;
    key: string;
    hex: string;
    alpha: number;
  }

  let activeSpans = new Map<string, Span>();
  const completed: MergedRect[] = [];

  for (let y = 0; y < h; y++) {
    const rowSpans = new Map<string, Span>();
    let x = 0;
    while (x < w) {
      const idx = (y * w + x) * 4;
      const a = data[idx + 3];
      if (a === 0) {
        x++;
        continue;
      }
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const hex = toHex(r, g, b);
      // Quantize alpha to 2 decimals to keep groups clean
      const alpha = Math.round((a / 255) * 100) / 100;
      const colorKey = `${hex}:${alpha}`;

      let runEnd = x + 1;
      while (runEnd < w) {
        const nIdx = (y * w + runEnd) * 4;
        const na = data[nIdx + 3];
        if (na === 0) break;
        const nHex = toHex(data[nIdx], data[nIdx + 1], data[nIdx + 2]);
        const nAlpha = Math.round((na / 255) * 100) / 100;
        if (`${nHex}:${nAlpha}` !== colorKey) break;
        runEnd++;
      }

      const spanW = runEnd - x;
      const spanKey = `${x}:${spanW}:${colorKey}`;
      const prev = activeSpans.get(spanKey);
      if (prev) {
        prev.h += 1;
        rowSpans.set(spanKey, prev);
        activeSpans.delete(spanKey);
      } else {
        rowSpans.set(spanKey, {
          x,
          y,
          w: spanW,
          h: 1,
          key: colorKey,
          hex,
          alpha,
        });
      }
      x = runEnd;
    }

    for (const leftover of activeSpans.values()) {
      completed.push({
        x: leftover.x,
        y: leftover.y,
        w: leftover.w,
        h: leftover.h,
        hex: leftover.hex,
        alpha: leftover.alpha,
      });
    }
    activeSpans = rowSpans;
  }

  for (const leftover of activeSpans.values()) {
    completed.push({
      x: leftover.x,
      y: leftover.y,
      w: leftover.w,
      h: leftover.h,
      hex: leftover.hex,
      alpha: leftover.alpha,
    });
  }

  return completed;
}

function buildHumanSemanticMap(
  appearance: HumanAppearance,
  archetype: HumanArchetype
): {
  hexToVar: Map<string, { name: string; label: string }>;
  variations: SvgVariationPreset[];
} {
  const skin = SKIN_TONES.find((s) => s.id === appearance.skinId) ?? SKIN_TONES[0];
  const hair = HAIR_COLORS.find((h) => h.id === appearance.hairId) ?? HAIR_COLORS[0];
  const outfit = OUTFIT_PRESETS.find((o) => o.id === appearance.outfitId) ?? OUTFIT_PRESETS[0];
  const isFemale =
    archetype === 'female' ||
    archetype === 'child_female' ||
    archetype === 'elder_female';
  const isElder = archetype === 'elder_male' || archetype === 'elder_female';

  const activeHairDark = isElder ? ELDER_SILVER_DARK : hair.dark;

  const entries: Array<{ col: RGBA; name: string; label: string }> = [
    { col: OUTLINE_BLACK, name: '--outline', label: 'Outline & Seams' },
    { col: EYE_WHITE, name: '--eye-white', label: 'Eye Sclera' },
    { col: EYE_DARK, name: '--eye', label: 'Eye Iris' },
    { col: skin.lit, name: '--skin-lit', label: 'Skin Highlight' },
    { col: skin.mid, name: '--skin-mid', label: 'Skin Base' },
    { col: skin.dark, name: '--skin-dark', label: 'Skin Shadow' },
    {
      col: isElder ? ELDER_SILVER_LIT : hair.lit,
      name: '--hair-lit',
      label: 'Hair Highlight',
    },
    {
      col: isElder ? ELDER_SILVER_MID : hair.mid,
      name: '--hair-mid',
      label: 'Hair Base',
    },
    {
      col: activeHairDark,
      name: '--hair-dark',
      label: 'Hair Shadow',
    },
    {
      col: isFemale ? outfit.femaleTunicLit : outfit.maleTunicLit,
      name: '--tunic-lit',
      label: 'Tunic Highlight',
    },
    {
      col: isFemale ? outfit.femaleTunicMid : outfit.maleTunicMid,
      name: '--tunic-mid',
      label: 'Tunic Base',
    },
    {
      col: isFemale ? outfit.femaleTunicDark : outfit.maleTunicDark,
      name: '--tunic-dark',
      label: 'Tunic Shadow',
    },
    { col: outfit.pantsMid, name: '--pants-mid', label: 'Leggings Base' },
    { col: outfit.pantsDark, name: '--pants-dark', label: 'Leggings Shadow' },
    { col: outfit.belt, name: '--belt', label: 'Belt' },
    { col: outfit.buckle, name: '--buckle', label: 'Buckle' },
    { col: outfit.bootMid, name: '--boot-mid', label: 'Boots Base' },
    { col: outfit.bootDark, name: '--boot-dark', label: 'Boots Shadow' },
    { col: outfit.trim, name: '--trim', label: 'Collar & Trim' },
    { col: CANE_LIT, name: '--cane-lit', label: 'Cane Highlight' },
    { col: CANE_DARK, name: '--cane-dark', label: 'Cane Wood' },
    { col: DUST_LIT, name: '--dust-lit', label: 'Dust Highlight' },
    { col: DUST_MID, name: '--dust-mid', label: 'Dust Midtone' },
    { col: DUST_DARK, name: '--dust-dark', label: 'Dust Shadow' },
    { col: HAMMER_WOOD, name: '--hammer-wood', label: 'Hammer Handle' },
    { col: HAMMER_DARK, name: '--hammer-dark', label: 'Hammer Edge' },
    { col: HAMMER_HEAD, name: '--hammer-head', label: 'Hammer Steel' },
    { col: HAMMER_HI, name: '--hammer-hi', label: 'Hammer Highlight' },
    { col: AXE_BLADE, name: '--axe-blade', label: 'Axe Steel' },
    { col: AXE_HI, name: '--axe-hi', label: 'Axe Highlight' },
    { col: CHIP_LIT, name: '--chip-lit', label: 'Wood Chip Light' },
    { col: CHIP_MID, name: '--chip-mid', label: 'Wood Chip Mid' },
    { col: SPARK_HI, name: '--spark-hi', label: 'Spark Core' },
    { col: SPARK_MID, name: '--spark-mid', label: 'Spark Glow' },
    { col: REST_MOTE, name: '--rest-mote', label: 'Rest Breath Mote' },
    { col: GATHER_LEAF, name: '--gather-leaf', label: 'Gather Foliage' },
    { col: GATHER_DARK, name: '--gather-dark', label: 'Gather Shadow' },
    { col: GATHER_GOLD, name: '--gather-gold', label: 'Harvest Accent' },
    { col: HEAL_LIT, name: '--heal-lit', label: 'Recovery Sparkle' },
    { col: HEAL_MID, name: '--heal-mid', label: 'Recovery Glow' },
  ];

  const hexToVar = new Map<string, { name: string; label: string }>();
  for (const e of entries) {
    const h = rgbaToHex(e.col);
    if (!hexToVar.has(h)) {
      hexToVar.set(h, { name: e.name, label: e.label });
    }
  }

  const variations: SvgVariationPreset[] = [
    ...OUTFIT_PRESETS.map((o) => ({
      id: `outfit-${o.id}`,
      label: o.label,
      className: `outfit-${o.id}`,
      previewHex: o.swatch,
      overrides: {
        '--tunic-lit': rgbaToHex(isFemale ? o.femaleTunicLit : o.maleTunicLit),
        '--tunic-mid': rgbaToHex(isFemale ? o.femaleTunicMid : o.maleTunicMid),
        '--tunic-dark': rgbaToHex(isFemale ? o.femaleTunicDark : o.maleTunicDark),
        '--pants-mid': rgbaToHex(o.pantsMid),
        '--pants-dark': rgbaToHex(o.pantsDark),
        '--belt': rgbaToHex(o.belt),
        '--buckle': rgbaToHex(o.buckle),
        '--boot-mid': rgbaToHex(o.bootMid),
        '--boot-dark': rgbaToHex(o.bootDark),
        '--trim': rgbaToHex(o.trim),
      },
    })),
    ...SKIN_TONES.map((s) => ({
      id: `skin-${s.id}`,
      label: `${s.label} Skin`,
      className: `skin-${s.id}`,
      previewHex: s.swatch,
      overrides: {
        '--skin-lit': rgbaToHex(s.lit),
        '--skin-mid': rgbaToHex(s.mid),
        '--skin-dark': rgbaToHex(s.dark),
      },
    })),
    ...HAIR_COLORS.map((hr) => ({
      id: `hair-${hr.id}`,
      label: `${hr.label} Hair`,
      className: `hair-${hr.id}`,
      previewHex: hr.swatch,
      overrides: {
        '--hair-lit': rgbaToHex(hr.lit),
        '--hair-mid': rgbaToHex(hr.mid),
        '--hair-dark': rgbaToHex(hr.dark),
      },
    })),
  ];

  return { hexToVar, variations };
}

function buildCategoryVariations(
  assetName: string,
  variables: SvgPaletteVar[]
): SvgVariationPreset[] {
  const varsByHex = new Map(variables.map((v) => [v.hex.toLowerCase(), v.name]));

  // Detect foliage trees & bushes for seasonal/biome palette presets inside 1 SVG
  if (
    assetName.startsWith('veg_trees_oak') ||
    assetName.startsWith('veg_trees_autumn') ||
    assetName.startsWith('veg_trees_savanna') ||
    assetName.startsWith('veg_tree_chop_oak') ||
    assetName.startsWith('veg_tree_chop_autumn') ||
    assetName.startsWith('veg_tree_chop_savanna') ||
    assetName.startsWith('veg_bushes') ||
    assetName.startsWith('veg_leaf_pile_')
  ) {
    const springPalette = ['#9ee35b', '#73c445', '#529c34', '#377026'];
    const autumnPalette = ['#f7ad45', '#e37830', '#bd4b28', '#8a3021'];
    const crimsonPalette = ['#f77e45', '#d94632', '#a8292b', '#731c22'];
    const savannaPalette = ['#e3e66c', '#c4ca49', '#9ca332', '#6e7521'];
    const desertPalette = ['#add192', '#85a672', '#5f7d52', '#42593a'];
    const frostPalette = ['#d4edf7', '#9acbe3', '#5c97b8', '#386382'];

    // Match green, autumn, savanna, desert, pine, scrub, or frost foliage tokens present in the sheet
    const greenKeys = ['#86c449', '#5ea33b', '#437d31', '#2e5926'];
    const ancientKeys = ['#72ad42', '#4c8a32', '#346628', '#22471e'];
    const springKeys = ['#9ee35b', '#73c445', '#529c34', '#377026'];
    const autumnKeys = ['#f7ad45', '#e37830', '#bd4b28', '#8a3021'];
    const goldKeys = ['#fff07a', '#f5c538', '#d99b1e', '#ad7213'];
    const crimsonKeys = ['#f77e45', '#d94632', '#a8292b', '#731c22'];
    const bushKeys = ['#78b54c', '#56943c', '#3e732f', '#2b5224'];
    const snowBushKeys = ['#519c8b', '#397a6e', '#275952', '#1b3d3b'];
    const pineKeys = ['#4c9c6b', '#347855', '#255941', '#1b4031'];
    const desertScrubKeys = ['#e3c98d', '#a69254', '#826f3c', '#5e4e2a'];

    const candidateSets = [
      greenKeys,
      ancientKeys,
      springKeys,
      autumnKeys,
      goldKeys,
      crimsonKeys,
      savannaPalette,
      desertPalette,
      bushKeys,
      snowBushKeys,
      pineKeys,
      desertScrubKeys,
    ];
    const matched = candidateSets.find((set) => set.some((h) => varsByHex.has(h)));

    if (matched) {
      const makeOverrides = (target: string[]) => {
        const out: Record<string, string> = {};
        matched.forEach((srcHex, i) => {
          const vName = varsByHex.get(srcHex);
          if (vName) out[vName] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'season-summer',
          label: 'Lush Plains',
          className: 'season-summer',
          previewHex: '#5ea33b',
          overrides: makeOverrides(greenKeys),
        },
        {
          id: 'season-spring',
          label: 'Spring Bloom',
          className: 'season-spring',
          previewHex: '#73c445',
          overrides: makeOverrides(springPalette),
        },
        {
          id: 'season-savanna',
          label: 'Golden Savanna',
          className: 'season-savanna',
          previewHex: '#9ca332',
          overrides: makeOverrides(savannaPalette),
        },
        {
          id: 'season-desert',
          label: 'Arid Sage',
          className: 'season-desert',
          previewHex: '#5f7d52',
          overrides: makeOverrides(desertPalette),
        },
        {
          id: 'season-autumn',
          label: 'Amber Autumn',
          className: 'season-autumn',
          previewHex: '#e37830',
          overrides: makeOverrides(autumnPalette),
        },
        {
          id: 'season-crimson',
          label: 'Crimson Maple',
          className: 'season-crimson',
          previewHex: '#d94632',
          overrides: makeOverrides(crimsonPalette),
        },
        {
          id: 'season-frost',
          label: 'Winter Frost',
          className: 'season-frost',
          previewHex: '#9acbe3',
          overrides: makeOverrides(frostPalette),
        },
      ];
    }
  }

  if (
    assetName.startsWith('veg_trees_pine') ||
    assetName.startsWith('veg_tree_chop_pine')
  ) {
    const pineKeys = ['#4c9c6b', '#347855', '#255941', '#1b4031'];
    const snowKeys = ['#519c8b', '#397a6e', '#275952', '#1b3d3b'];
    const tallKeys = ['#439165', '#2e6e4f', '#204f3b', '#16382b'];
    const sapKeys = ['#71cc7c', '#4ba15f', '#34784a', '#235436'];
    const matched = [pineKeys, snowKeys, tallKeys, sapKeys].find((s) =>
      s.some((h) => varsByHex.has(h))
    );
    if (matched) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        matched.forEach((srcHex, i) => {
          const vn = varsByHex.get(srcHex);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'pine-classic',
          label: 'Forest Pine',
          className: 'pine-classic',
          previewHex: '#347855',
          overrides: mk(pineKeys),
        },
        {
          id: 'pine-boreal',
          label: 'Boreal Blue',
          className: 'pine-boreal',
          previewHex: '#397a6e',
          overrides: mk(['#69b0c7', '#44859e', '#2d5e73', '#1d3f4f']),
        },
        {
          id: 'pine-emerald',
          label: 'Spring Needle',
          className: 'pine-emerald',
          previewHex: '#4ba15f',
          overrides: mk(sapKeys),
        },
        {
          id: 'pine-frost',
          label: 'Frosted Ice',
          className: 'pine-frost',
          previewHex: '#b3def2',
          overrides: mk(['#e8f6fc', '#b3def2', '#6fa6c4', '#436e8a']),
        },
      ];
    }
  }

  if (
    assetName.startsWith('terrain_terrace_') ||
    assetName.startsWith('terrain_biome_') ||
    assetName.startsWith('terrain_edges_')
  ) {
    const biomeLabels: Record<BiomeId, string> = {
      plains: 'Plains Grass & Earth',
      savanna: 'Savanna & Dry Soil',
      desert: 'Desert & Sandstone',
      snow: 'Tundra & Muted Earth',
    };
    const elevLabels: Record<ElevationTier, string> = {
      low: 'Low Elevation (Lighter)',
      normal: 'Normal Elevation',
      high: 'High Elevation (Darker)',
    };

    const toKeyLists = (biome: BiomeId, elevation: ElevationTier) => {
      const p = TERRAIN_ELEVATION_HEX_PRESETS[biome][elevation];
      return {
        biome,
        elevation,
        previewHex: p.base,
        top: [p.base, p.sub, p.litPatch, p.lit, p.dark, p.lipDeep],
        earth: [p.earthLit, p.earthMid, p.earthDark],
      };
    };

    const allCombos = (['plains', 'savanna', 'desert', 'snow'] as BiomeId[]).flatMap(
      (b) =>
        (['low', 'normal', 'high'] as ElevationTier[]).map((e) =>
          toKeyLists(b, e)
        )
    );

    let matchedSrc: ReturnType<typeof toKeyLists> | null = null;
    let bestScore = 0;
    for (const cfg of allCombos) {
      const score =
        cfg.top.filter((h) => varsByHex.has(h)).length +
        cfg.earth.filter((h) => varsByHex.has(h)).length;
      if (score > bestScore) {
        bestScore = score;
        matchedSrc = cfg;
      }
    }

    if (matchedSrc) {
      const src = matchedSrc;
      const mk = (target: ReturnType<typeof toKeyLists>) => {
        const out: Record<string, string> = {};
        src.top.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target.top[i];
        });
        src.earth.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target.earth[i];
        });
        return out;
      };

      const elevPresets: SvgVariationPreset[] = (
        ['low', 'normal', 'high'] as ElevationTier[]
      ).map((e) => {
        const target = toKeyLists(src.biome, e);
        return {
          id: `elev-${e}`,
          label: elevLabels[e],
          className: `elev-${e}`,
          previewHex: target.previewHex,
          overrides: mk(target),
        };
      });

      const biomePresets: SvgVariationPreset[] = (
        ['plains', 'savanna', 'desert', 'snow'] as BiomeId[]
      ).map((b) => {
        const target = toKeyLists(b, src.elevation);
        return {
          id: `biome-${b}`,
          label: biomeLabels[b],
          className: `biome-${b}`,
          previewHex: target.previewHex,
          overrides: mk(target),
        };
      });

      return [...elevPresets, ...biomePresets];
    }
  }

  if (assetName.startsWith('terrain_water_')) {
    const waterDepths = [
      {
        id: 'water-shallow',
        label: 'Shallow Water',
        className: 'water-shallow',
        previewHex: '#4bb3f2',
        keys: ['#4bb3f2', '#59bdf7', '#8ad9ff', '#d6f3ff'],
      },
      {
        id: 'water-deep',
        label: 'Deep Water',
        className: 'water-deep',
        previewHex: '#3482d9',
        keys: ['#3482d9', '#4192e8', '#6bb7f5', '#ccecff'],
      },
      {
        id: 'water-very-deep',
        label: 'Very Deep Water',
        className: 'water-very-deep',
        previewHex: '#266bc2',
        keys: ['#266bc2', '#2d74cf', '#4c94e0', '#a8d9ff'],
      },
    ];
    const matchedSrc = waterDepths.find((w) =>
      w.keys.some((h) => varsByHex.has(h))
    );
    if (matchedSrc) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        matchedSrc.keys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return waterDepths.map((w) => ({
        id: w.id,
        label: w.label,
        className: w.className,
        previewHex: w.previewHex,
        overrides: mk(w.keys),
      }));
    }
  }

  if (assetName.startsWith('wildlife_bunny') || assetName.startsWith('animal_bunny')) {
    const srcKeys = ['#f7f5fa', '#ded8e6', '#b8b0c4', '#f299ad', '#2a2530'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'bunny-white',
          label: 'Snow White',
          className: 'bunny-white',
          previewHex: '#f7f5fa',
          overrides: mk(srcKeys),
        },
        {
          id: 'bunny-wild',
          label: 'Wild Brown',
          className: 'bunny-wild',
          previewHex: '#966440',
          overrides: mk(['#ba8357', '#966440', '#6e462b', '#de9b8e', '#261a14']),
        },
        {
          id: 'bunny-ginger',
          label: 'Honey Ginger',
          className: 'bunny-ginger',
          previewHex: '#cf893e',
          overrides: mk(['#f0b367', '#cf893e', '#9e5d24', '#f2a29d', '#2b1b12']),
        },
        {
          id: 'bunny-charcoal',
          label: 'Charcoal Slate',
          className: 'bunny-charcoal',
          previewHex: '#5d6475',
          overrides: mk(['#868d9e', '#5d6475', '#3d424f', '#dba0ae', '#1c1e26']),
        },
      ];
    }
  }

  if (assetName.startsWith('wildlife_butterfly')) {
    const srcKeys = ['#ffbf47', '#f58220', '#d95e1a', '#fff7eb', '#1f1b24', '#1f161b'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'butterfly-monarch',
          label: 'Monarch Orange',
          className: 'butterfly-monarch',
          previewHex: '#f58220',
          overrides: mk(srcKeys),
        },
        {
          id: 'butterfly-morpho',
          label: 'Blue Morpho',
          className: 'butterfly-morpho',
          previewHex: '#2b87eb',
          overrides: mk(['#5ed0ff', '#2b87eb', '#1f5ec2', '#d6f6ff', '#182442', '#141c2e']),
        },
        {
          id: 'butterfly-emerald',
          label: 'Emerald Swallowtail',
          className: 'butterfly-emerald',
          previewHex: '#4ac449',
          overrides: mk(['#94f26b', '#4ac449', '#258735', '#f5ffe8', '#17291c', '#101f14']),
        },
        {
          id: 'butterfly-amethyst',
          label: 'Amethyst Dusk',
          className: 'butterfly-amethyst',
          previewHex: '#b95ee6',
          overrides: mk(['#f09eff', '#b95ee6', '#7e30b5', '#fff0ff', '#261733', '#1d1026']),
        },
      ];
    }
  }

  if (assetName.startsWith('veg_desert_')) {
    const cactusKeys = ['#8bcc6e', '#5ea358', '#3c7d46', '#275933'];
    const agaveKeys = ['#91d6b8', '#64ad94', '#3f7d6b', '#28574c'];
    const scrubKeys = ['#a69254', '#826f3c', '#5e4e2a', '#262115'];
    const matched = [cactusKeys, agaveKeys, scrubKeys].find((s) =>
      s.some((h) => varsByHex.has(h))
    );
    if (matched) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        matched.forEach((srcHex, i) => {
          const vn = varsByHex.get(srcHex);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'desert-emerald',
          label: 'Oasis Green',
          className: 'desert-emerald',
          previewHex: '#3c7d46',
          overrides: mk(cactusKeys),
        },
        {
          id: 'desert-blue-agave',
          label: 'Blue Agave',
          className: 'desert-blue-agave',
          previewHex: '#3f7d6b',
          overrides: mk(agaveKeys),
        },
        {
          id: 'desert-sun-parched',
          label: 'Sun-Parched Olive',
          className: 'desert-sun-parched',
          previewHex: '#9ca332',
          overrides: mk(['#d4d660', '#9ca332', '#707524', '#4a4d16']),
        },
        {
          id: 'desert-dusk-mesa',
          label: 'Mesa Sage',
          className: 'desert-dusk-mesa',
          previewHex: '#638c7e',
          overrides: mk(['#a8cfbe', '#7da896', '#567a6c', '#365247']),
        },
      ];
    }
  }

  if (assetName.startsWith('livestock_pig')) {
    const srcKeys = ['#fab7bf', '#e3919b', '#b86872', '#f2798b', '#2b191c'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'pig-rosy',
          label: 'Rosy Pink',
          className: 'pig-rosy',
          previewHex: '#e3919b',
          overrides: mk(srcKeys),
        },
        {
          id: 'pig-berkshire',
          label: 'Berkshire Dark',
          className: 'pig-berkshire',
          previewHex: '#4f4448',
          overrides: mk(['#6e6166', '#4f4448', '#332b2e', '#d68992', '#1c1719']),
        },
        {
          id: 'pig-tamworth',
          label: 'Ginger Tamworth',
          className: 'pig-tamworth',
          previewHex: '#cc723d',
          overrides: mk(['#eb965e', '#cc723d', '#964b22', '#e88b76', '#29170e']),
        },
        {
          id: 'pig-muddy',
          label: 'Mud-Dust Boar',
          className: 'pig-muddy',
          previewHex: '#946e59',
          overrides: mk(['#b88f78', '#946e59', '#6b4d3d', '#d6828b', '#241a15']),
        },
      ];
    }
  }

  if (assetName.startsWith('livestock_cow') || assetName.startsWith('animal_cow')) {
    const srcKeys = ['#ffffff', '#ede8df', '#b8b2a8', '#4f403b', '#362c29'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'cow-holstein',
          label: 'Holstein',
          className: 'cow-holstein',
          previewHex: '#ede8df',
          overrides: mk(srcKeys),
        },
        {
          id: 'cow-brown-swiss',
          label: 'Brown Swiss',
          className: 'cow-brown-swiss',
          previewHex: '#946748',
          overrides: mk(['#b88561', '#946748', '#6b4730', '#543522', '#3d2517']),
        },
        {
          id: 'cow-jersey',
          label: 'Golden Jersey',
          className: 'cow-jersey',
          previewHex: '#d49955',
          overrides: mk(['#f0ba78', '#d49955', '#a36e33', '#754c21', '#523415']),
        },
        {
          id: 'cow-highland',
          label: 'Highland Red',
          className: 'cow-highland',
          previewHex: '#a64d2b',
          overrides: mk(['#cc6a43', '#a64d2b', '#783319', '#592310', '#3b1509']),
        },
      ];
    }
  }

  if (assetName.startsWith('livestock_chicken') || assetName.startsWith('animal_chicken')) {
    const srcKeys = ['#ffffff', '#e6dfd3', '#b8ad9c', '#de3838'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'chicken-leghorn',
          label: 'White Leghorn',
          className: 'chicken-leghorn',
          previewHex: '#e6dfd3',
          overrides: mk(srcKeys),
        },
        {
          id: 'chicken-rhode',
          label: 'Rhode Island Red',
          className: 'chicken-rhode',
          previewHex: '#ab4e30',
          overrides: mk(['#cf6c4a', '#ab4e30', '#7a331d', '#eb3b3b']),
        },
        {
          id: 'chicken-buff',
          label: 'Golden Buff',
          className: 'chicken-buff',
          previewHex: '#e0a848',
          overrides: mk(['#f7ca72', '#e0a848', '#ad7926', '#de3838']),
        },
        {
          id: 'chicken-charcoal',
          label: 'Charcoal Hen',
          className: 'chicken-charcoal',
          previewHex: '#4f5461',
          overrides: mk(['#767d8f', '#4f5461', '#313540', '#eb4444']),
        },
      ];
    }
  }

  if (assetName.startsWith('livestock_sheep') || assetName.startsWith('animal_sheep')) {
    const srcKeys = ['#ffffff', '#ede9e1', '#d6d0c5', '#aba398'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'sheep-cream',
          label: 'Cream Wool',
          className: 'sheep-cream',
          previewHex: '#ede9e1',
          overrides: mk(srcKeys),
        },
        {
          id: 'sheep-charcoal',
          label: 'Blackface Slate',
          className: 'sheep-charcoal',
          previewHex: '#636875',
          overrides: mk(['#8a909e', '#636875', '#4b505c', '#333640']),
        },
        {
          id: 'sheep-golden',
          label: 'Golden Fleece',
          className: 'sheep-golden',
          previewHex: '#edd07b',
          overrides: mk(['#fff3b0', '#edd07b', '#cfa948', '#a37f29']),
        },
      ];
    }
  }

  if (assetName.startsWith('weather_cloud_cumulus')) {
    const srcKeys = ['#ffffff', '#e3eef7', '#b6cde3', '#849fbd', '#4a6280'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'cloud-daylight',
          label: 'Daylight White',
          className: 'cloud-daylight',
          previewHex: '#e3eef7',
          overrides: mk(srcKeys),
        },
        {
          id: 'cloud-sunset',
          label: 'Sunset Peach',
          className: 'cloud-sunset',
          previewHex: '#ffcca8',
          overrides: mk(['#fff4e0', '#ffcca8', '#e3967b', '#b56767', '#613946']),
        },
        {
          id: 'cloud-twilight',
          label: 'Twilight Lavender',
          className: 'cloud-twilight',
          previewHex: '#c4b8e8',
          overrides: mk(['#efeaff', '#c4b8e8', '#8d80bf', '#5c528f', '#312b54']),
        },
      ];
    }
  }

  if (assetName.startsWith('weather_drought_heat')) {
    const srcKeys = ['#fff8c4', '#ffd65c', '#f29833', '#eb862d'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'drought-amber',
          label: 'Solar Amber',
          className: 'drought-amber',
          previewHex: '#f29833',
          overrides: mk(srcKeys),
        },
        {
          id: 'drought-crimson',
          label: 'Crimson Scorch',
          className: 'drought-crimson',
          previewHex: '#e04f26',
          overrides: mk(['#ffdfa6', '#ff8c42', '#e04f26', '#ad2b1a']),
        },
      ];
    }
  }

  if (
    assetName.startsWith('bld_construct_') ||
    (assetName.startsWith('bld_house_') && assetName.includes('_plains_'))
  ) {
    const srcKeys = ['#e06e4d', '#c45339', '#8c3523', '#d94141', '#ff8a7a'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'roof-terracotta',
          label: 'Terracotta Red',
          className: 'roof-terracotta',
          previewHex: '#c45339',
          overrides: mk(srcKeys),
        },
        {
          id: 'roof-cobalt',
          label: 'Royal Blue',
          className: 'roof-cobalt',
          previewHex: '#3b78bd',
          overrides: mk(['#5b9be0', '#3b78bd', '#265082', '#3b78bd', '#87c3ff']),
        },
        {
          id: 'roof-moss',
          label: 'Forest Moss',
          className: 'roof-moss',
          previewHex: '#4c8a3b',
          overrides: mk(['#6cb056', '#4c8a3b', '#2f5c23', '#4c8a3b', '#9be082']),
        },
        {
          id: 'roof-slate',
          label: 'Slate Charcoal',
          className: 'roof-slate',
          previewHex: '#4f5a6e',
          overrides: mk(['#717e96', '#4f5a6e', '#323a4a', '#c99738', '#ffe07a']),
        },
      ];
    }
  }

  if (assetName.startsWith('bld_tent_traveler')) {
    const srcKeys = ['#f5eedc', '#e3d7be', '#c2b293', '#8f7e63'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'tent-canvas',
          label: 'Natural Canvas',
          className: 'tent-canvas',
          previewHex: '#e3d7be',
          overrides: mk(srcKeys),
        },
        {
          id: 'tent-ranger',
          label: 'Forest Ranger',
          className: 'tent-ranger',
          previewHex: '#448052',
          overrides: mk(['#73b07f', '#579464', '#448052', '#2b5435']),
        },
        {
          id: 'tent-teal',
          label: 'Oasis Teal',
          className: 'tent-teal',
          previewHex: '#3b94ab',
          overrides: mk(['#7acae0', '#50adc7', '#3b94ab', '#245e6e']),
        },
      ];
    }
  }

  if (assetName.startsWith('bld_tent_nomad')) {
    const srcKeys = ['#eb7e36', '#bd472b', '#ffcf54'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'nomad-saffron',
          label: 'Saffron Ember',
          className: 'nomad-saffron',
          previewHex: '#eb7e36',
          overrides: mk(srcKeys),
        },
        {
          id: 'nomad-oasis',
          label: 'Oasis Teal',
          className: 'nomad-oasis',
          previewHex: '#3b94ab',
          overrides: mk(['#4eb5cf', '#286f85', '#7be0f5']),
        },
        {
          id: 'nomad-ranger',
          label: 'Emerald Banner',
          className: 'nomad-ranger',
          previewHex: '#448052',
          overrides: mk(['#60ad70', '#31613c', '#ffd65e']),
        },
      ];
    }
  }

  if (assetName.startsWith('crop_wheat')) {
    const srcKeys = ['#9e6d1c', '#cfa02d', '#f2cf4e', '#fff2a6'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'wheat-gold',
          label: 'Ripe Gold',
          className: 'wheat-gold',
          previewHex: '#f2cf4e',
          overrides: mk(srcKeys),
        },
        {
          id: 'wheat-green',
          label: 'Young Sprout',
          className: 'wheat-green',
          previewHex: '#69bf4d',
          overrides: mk(['#2d6126', '#4a963a', '#78cc54', '#b4f288']),
        },
        {
          id: 'wheat-rye',
          label: 'Amber Rye',
          className: 'wheat-rye',
          previewHex: '#d97f2e',
          overrides: mk(['#8c4216', '#bf6222', '#e88b3a', '#ffd085']),
        },
      ];
    }
  }

  if (assetName.startsWith('crop_sugarcane')) {
    const srcKeys = ['#28612b', '#44963e', '#72c752', '#d9f5a6'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'cane-lush',
          label: 'Lush Emerald',
          className: 'cane-lush',
          previewHex: '#72c752',
          overrides: mk(srcKeys),
        },
        {
          id: 'cane-golden',
          label: 'Sunlit Harvest',
          className: 'cane-golden',
          previewHex: '#bfbd3d',
          overrides: mk(['#5e611c', '#8c942a', '#bfbd3d', '#f5eba6']),
        },
        {
          id: 'cane-jade',
          label: 'River Jade',
          className: 'cane-jade',
          previewHex: '#3fa88c',
          overrides: mk(['#1a5448', '#2c826d', '#47b897', '#b5f2dc']),
        },
      ];
    }
  }

  if (assetName.startsWith('res_wood')) {
    const srcKeys = ['#4f311f', '#734a30', '#996745', '#cca06c', '#edd09d'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'wood-natural',
          label: 'Mixed Timber',
          className: 'wood-natural',
          previewHex: '#734a30',
          overrides: mk(srcKeys),
        },
        {
          id: 'wood-cedar',
          label: 'Warm Cedar',
          className: 'wood-cedar',
          previewHex: '#9e4d33',
          overrides: mk(['#5c281c', '#8a3e2b', '#b5563c', '#de9c6f', '#f7cca6']),
        },
        {
          id: 'wood-drift',
          label: 'Bleached Driftwood',
          className: 'wood-drift',
          previewHex: '#a39d91',
          overrides: mk(['#5c5850', '#857f74', '#aba498', '#cfc8ba', '#ebe5d8']),
        },
      ];
    }
  }

  if (assetName.startsWith('res_stone')) {
    const srcKeys = ['#51596b', '#737d91', '#99a4b8', '#c7d0e0'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'stone-natural',
          label: 'Biome Stone',
          className: 'stone-natural',
          previewHex: '#737d91',
          overrides: mk(srcKeys),
        },
        {
          id: 'stone-obsidian',
          label: 'Basalt Charcoal',
          className: 'stone-obsidian',
          previewHex: '#434957',
          overrides: mk(['#242730', '#383d4a', '#535a6b', '#7e889e']),
        },
        {
          id: 'stone-marble',
          label: 'Pale Limestone',
          className: 'stone-marble',
          previewHex: '#d4cfc3',
          overrides: mk(['#8a8579', '#b0aa9c', '#d4cfc3', '#f2ede2']),
        },
      ];
    }
  }

  if (assetName.startsWith('food_cooked')) {
    const srcKeys = ['#8f5424', '#cf863c', '#f2b663'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'bake-golden',
          label: 'Golden Bake',
          className: 'bake-golden',
          previewHex: '#cf863c',
          overrides: mk(srcKeys),
        },
        {
          id: 'bake-rye',
          label: 'Dark Rye',
          className: 'bake-rye',
          previewHex: '#6e4226',
          overrides: mk(['#4a2a16', '#6e4226', '#9c663b']),
        },
        {
          id: 'bake-brioche',
          label: 'Honey Brioche',
          className: 'bake-brioche',
          previewHex: '#ebae4b',
          overrides: mk(['#a86e1e', '#ebae4b', '#ffd878']),
        },
      ];
    }
  }

  if (assetName.startsWith('food_fruits')) {
    const srcKeys = ['#4ea83e', '#2c6b26'];
    if (srcKeys.some((h) => varsByHex.has(h))) {
      const mk = (target: string[]) => {
        const out: Record<string, string> = {};
        srcKeys.forEach((h, i) => {
          const vn = varsByHex.get(h);
          if (vn) out[vn] = target[i];
        });
        return out;
      };
      return [
        {
          id: 'fruit-fresh',
          label: 'Fresh Orchard',
          className: 'fruit-fresh',
          previewHex: '#4ea83e',
          overrides: mk(srcKeys),
        },
        {
          id: 'fruit-autumn',
          label: 'Autumn Harvest',
          className: 'fruit-autumn',
          previewHex: '#c48f2b',
          overrides: mk(['#c48f2b', '#875718']),
        },
        {
          id: 'fruit-frost',
          label: 'Frost Glazed',
          className: 'fruit-frost',
          previewHex: '#5ab8a8',
          overrides: mk(['#5ab8a8', '#337570']),
        },
      ];
    }
  }

  return [];
}

export function canvasToSvg(
  canvas: HTMLCanvasElement,
  assetName: string,
  humanContext?: { archetype: HumanArchetype; appearance: HumanAppearance }
): SvgExportResult {
  const rects = extractMergedRects(canvas);

  const useExplicitFills =
    assetName.startsWith('veg_grass_') ||
    assetName.startsWith('veg_undergrowth_') ||
    assetName.startsWith('veg_flowers_') ||
    assetName.startsWith('veg_groundcover_') ||
    assetName.startsWith('animal_pig_') ||
    assetName.startsWith('animal_sheep_') ||
    assetName.startsWith('animal_robin_') ||
    assetName.startsWith('animal_songbird_') ||
    assetName.startsWith('animal_bunny_') ||
    assetName.startsWith('animal_deer_stag_') ||
    assetName.startsWith('animal_deer_doe_') ||
    assetName.startsWith('animal_duck_mallard_') ||
    assetName.startsWith('animal_duck_white_') ||
    assetName.startsWith('animal_wolf_gray_') ||
    assetName.startsWith('animal_bear_brown_') ||
    assetName.startsWith('animal_lion_savannah_') ||
    assetName.startsWith('animal_camel_arabian_') ||
    assetName.startsWith('food_forage_');

  const hexToVar = new Map<string, { name: string; label: string }>();
  let predefinedVariations: SvgVariationPreset[] = [];

  if (humanContext) {
    const humanMap = buildHumanSemanticMap(
      humanContext.appearance,
      humanContext.archetype
    );
    for (const [h, info] of humanMap.hexToVar.entries()) {
      hexToVar.set(h.toLowerCase(), info);
    }
    predefinedVariations = humanMap.variations;
  }

  // Register every unique hex in order of appearance
  const variables: SvgPaletteVar[] = [];
  const seenVarNames = new Set<string>();
  let autoIndex = 1;

  // Group rects by (varName + alpha)
  const groups = new Map<
    string,
    { varName: string; hex: string; alpha: number; rects: MergedRect[] }
  >();

  for (const r of rects) {
    const h = r.hex.toLowerCase();
    let varInfo = hexToVar.get(h);
    if (!varInfo) {
      let varName = `--c-${autoIndex}`;
      let label = `Color ${autoIndex}`;
      if (r.alpha < 0.65 && (r.hex === '#0c1016' || r.hex === '#10121a' || r.hex === '#0a120e')) {
        varName = '--shadow';
        label = 'Ground Shadow';
      } else {
        autoIndex++;
      }
      while (seenVarNames.has(varName)) {
        varName = `--c-${autoIndex++}`;
      }
      varInfo = { name: varName, label };
      hexToVar.set(h, varInfo);
    }

    if (!seenVarNames.has(varInfo.name)) {
      seenVarNames.add(varInfo.name);
      variables.push({
        name: varInfo.name,
        label: varInfo.label,
        hex: h,
      });
    }

    const groupKey = `${varInfo.name}|${r.alpha}`;
    let grp = groups.get(groupKey);
    if (!grp) {
      grp = { varName: varInfo.name, hex: h, alpha: r.alpha, rects: [] };
      groups.set(groupKey, grp);
    }
    grp.rects.push(r);
  }

  const variations = useExplicitFills
    ? []
    : predefinedVariations.length > 0
      ? predefinedVariations
      : buildCategoryVariations(assetName, variables);

  // Build CSS <style> block containing :root defaults + embedded variation classes
  const rootLines = variables
    .map((v) => `      ${v.name}: ${v.hex};`)
    .join('\n');

  const variationRules = variations
    .map((vp) => {
      const props = Object.entries(vp.overrides)
        .filter(([k]) => seenVarNames.has(k))
        .map(([k, val]) => `${k}: ${val};`)
        .join(' ');
      if (!props) return '';
      return `    svg.${vp.className} { ${props} }`;
    })
    .filter(Boolean)
    .join('\n');

  const styleBlock = [
    `  <style>`,
    `    :root {`,
    rootLines,
    `    }`,
    variationRules ? variationRules : '',
    `  </style>`,
  ]
    .filter(Boolean)
    .join('\n');

  const groupMarkup = Array.from(groups.values())
    .map((grp) => {
      const opacityAttr =
        grp.alpha < 1 ? ` fill-opacity="${grp.alpha}"` : '';
      const fillAttr = useExplicitFills ? grp.hex : `var(${grp.varName})`;
      const rectNodes = grp.rects
        .map(
          (rc) =>
            `    <rect x="${rc.x}" y="${rc.y}" width="${rc.w}" height="${rc.h}"/>`
        )
        .join('\n');
      return `  <g fill="${fillAttr}"${opacityAttr}>\n${rectNodes}\n  </g>`;
    })
    .join('\n');

  const commentHint =
    !useExplicitFills && variations.length > 0
      ? `<!-- Add variation class(es) to <svg class="..."> or override CSS variables in :root. Available classes: ${variations
          .map((v) => v.className)
          .join(', ')} -->\n`
      : '';

  const svgText = useExplicitFills
    ? [
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${canvas.width} ${canvas.height}" width="${canvas.width}" height="${canvas.height}" shape-rendering="crispEdges">`,
        groupMarkup,
        `</svg>`,
      ].join('\n')
    : [
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${canvas.width} ${canvas.height}" width="${canvas.width}" height="${canvas.height}" shape-rendering="crispEdges">`,
        commentHint + styleBlock,
        groupMarkup,
        `</svg>`,
      ].join('\n');

  return {
    svgText,
    width: canvas.width,
    height: canvas.height,
    rectCount: rects.length,
    variables,
    variations,
    defaultClass: '',
  };
}

export function applyOverridesToSvgText(
  baseSvgText: string,
  overrides: Record<string, string>,
  activeClasses: string[] = []
): string {
  let out = baseSvgText;
  if (activeClasses.length > 0) {
    out = out.replace(
      '<svg ',
      `<svg class="${activeClasses.join(' ')}" `
    );
  }
  for (const [varName, hexVal] of Object.entries(overrides)) {
    const escaped = varName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(${escaped}:\\s*)#[0-9a-fA-F]{6}(;)`, 'g');
    out = out.replace(re, `$1${hexVal}$2`);
  }
  return out;
}

export function downloadSvg(svgText: string, filename: string): void {
  const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
