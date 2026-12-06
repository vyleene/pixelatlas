import { PixelGrid, RGBA, hex } from './core';

export type HumanArchetype =
  | 'male'
  | 'female'
  | 'child_male'
  | 'child_female'
  | 'elder_male'
  | 'elder_female';

export type HumanMotion = 'idle' | 'walk' | 'run' | 'build' | 'chop' | 'rest' | 'gather' | 'recover';

export interface HumanAppearance {
  skinId: string;
  hairId: string;
  outfitId: string;
}

export interface SwatchOption {
  id: string;
  label: string;
  swatch: string;
  dark: RGBA;
  mid: RGBA;
  lit: RGBA;
}

export interface OutfitOption {
  id: string;
  label: string;
  swatch: string;
  maleTunicDark: RGBA;
  maleTunicMid: RGBA;
  maleTunicLit: RGBA;
  femaleTunicDark: RGBA;
  femaleTunicMid: RGBA;
  femaleTunicLit: RGBA;
  pantsDark: RGBA;
  pantsMid: RGBA;
  belt: RGBA;
  buckle: RGBA;
  bootDark: RGBA;
  bootMid: RGBA;
  trim: RGBA;
}

export const SKIN_TONES: SwatchOption[] = [
  {
    id: 'fair',
    label: 'Fair',
    swatch: '#f59c7d',
    dark: hex('#cf5e3c'),
    mid: hex('#f59c7d'),
    lit: hex('#ffb8ab'),
  },
  {
    id: 'warm',
    label: 'Warm Tan',
    swatch: '#d99162',
    dark: hex('#a65c33'),
    mid: hex('#d99162'),
    lit: hex('#f0b284'),
  },
  {
    id: 'olive',
    label: 'Olive',
    swatch: '#ba7f52',
    dark: hex('#824e2b'),
    mid: hex('#ba7f52'),
    lit: hex('#d69c6d'),
  },
  {
    id: 'deep',
    label: 'Deep Brown',
    swatch: '#7d4d34',
    dark: hex('#522e1c'),
    mid: hex('#7d4d34'),
    lit: hex('#9c6648'),
  },
];

export const HAIR_COLORS: SwatchOption[] = [
  {
    id: 'chestnut',
    label: 'Chestnut',
    swatch: '#8f4f22',
    dark: hex('#593012'),
    mid: hex('#8f4f22'),
    lit: hex('#b57748'),
  },
  {
    id: 'obsidian',
    label: 'Raven',
    swatch: '#382936',
    dark: hex('#211721'),
    mid: hex('#382936'),
    lit: hex('#594254'),
  },
  {
    id: 'golden',
    label: 'Golden',
    swatch: '#dba33d',
    dark: hex('#99691c'),
    mid: hex('#dba33d'),
    lit: hex('#f5c864'),
  },
  {
    id: 'copper',
    label: 'Copper',
    swatch: '#bd4c2a',
    dark: hex('#7d2b16'),
    mid: hex('#bd4c2a'),
    lit: hex('#e06e46'),
  },
  {
    id: 'silver',
    label: 'Silver',
    swatch: '#bfc7d6',
    dark: hex('#828c9e'),
    mid: hex('#bfc7d6'),
    lit: hex('#e6ecf7'),
  },
];

export const OUTFIT_PRESETS: OutfitOption[] = [
  {
    id: 'villager',
    label: 'Villager',
    swatch: '#9cb094',
    maleTunicDark: hex('#6f8270'),
    maleTunicMid: hex('#9cb094'),
    maleTunicLit: hex('#c7d9a9'),
    femaleTunicDark: hex('#6e3631'),
    femaleTunicMid: hex('#944b42'),
    femaleTunicLit: hex('#b8655a'),
    pantsDark: hex('#246696'),
    pantsMid: hex('#338ec2'),
    belt: hex('#4a3328'),
    buckle: hex('#e3ba52'),
    bootDark: hex('#3c3b42'),
    bootMid: hex('#76757a'),
    trim: hex('#ebf2d3'),
  },
  {
    id: 'ranger',
    label: 'Forest Ranger',
    swatch: '#3e7343',
    maleTunicDark: hex('#274d2b'),
    maleTunicMid: hex('#3e7343'),
    maleTunicLit: hex('#5b995d'),
    femaleTunicDark: hex('#2c5738'),
    femaleTunicMid: hex('#448052'),
    femaleTunicLit: hex('#64a872'),
    pantsDark: hex('#382e25'),
    pantsMid: hex('#544638'),
    belt: hex('#4d301e'),
    buckle: hex('#d6a449'),
    bootDark: hex('#241d1c'),
    bootMid: hex('#45352d'),
    trim: hex('#c7b38d'),
  },
  {
    id: 'guard',
    label: 'Royal Guard',
    swatch: '#7b879e',
    maleTunicDark: hex('#4f596b'),
    maleTunicMid: hex('#7b879e'),
    maleTunicLit: hex('#a3b0c9'),
    femaleTunicDark: hex('#33477a'),
    femaleTunicMid: hex('#4b67ab'),
    femaleTunicLit: hex('#6f8ed4'),
    pantsDark: hex('#2b303d'),
    pantsMid: hex('#434b5e'),
    belt: hex('#6b2229'),
    buckle: hex('#edc855'),
    bootDark: hex('#1d2029'),
    bootMid: hex('#383e4f'),
    trim: hex('#ebd073'),
  },
  {
    id: 'nomad',
    label: 'Desert Nomad',
    swatch: '#cf8e42',
    maleTunicDark: hex('#996226'),
    maleTunicMid: hex('#cf8e42'),
    maleTunicLit: hex('#ebae65'),
    femaleTunicDark: hex('#286d80'),
    femaleTunicMid: hex('#3b94ab'),
    femaleTunicLit: hex('#62b9cf'),
    pantsDark: hex('#7d6c56'),
    pantsMid: hex('#a69074'),
    belt: hex('#663126'),
    buckle: hex('#edc964'),
    bootDark: hex('#291f1b'),
    bootMid: hex('#4f382b'),
    trim: hex('#efe3cd'),
  },
];

export const DEFAULT_HUMAN_APPEARANCE: HumanAppearance = {
  skinId: 'fair',
  hairId: 'chestnut',
  outfitId: 'villager',
};

export const OUTLINE_BLACK: RGBA = hex('#0f0c12');
export const EYE_DARK: RGBA = hex('#523f3b');
export const EYE_WHITE: RGBA = hex('#ffffff');
export const CANE_LIT: RGBA = hex('#9c6842');
export const CANE_DARK: RGBA = hex('#5c3820');
export const ELDER_SILVER_LIT: RGBA = hex('#edf2fa');
export const ELDER_SILVER_MID: RGBA = hex('#bfc8d6');
export const ELDER_SILVER_DARK: RGBA = hex('#808a9c');
export const DUST_LIT: RGBA = hex('#f2eadc');
export const DUST_MID: RGBA = hex('#cfc4ae');
export const DUST_DARK: RGBA = hex('#9c8e78');
export const HAMMER_WOOD: RGBA = hex('#8f5c38');
export const HAMMER_DARK: RGBA = hex('#4b5466');
export const HAMMER_HEAD: RGBA = hex('#8c98ad');
export const HAMMER_HI: RGBA = hex('#d2ddf0');
export const SPARK_HI: RGBA = hex('#fff6b3');
export const SPARK_MID: RGBA = hex('#ffbf47');
export const REST_MOTE: RGBA = hex('#bdd4f2');
export const GATHER_LEAF: RGBA = hex('#5cb848');
export const GATHER_DARK: RGBA = hex('#2d6b26');
export const GATHER_GOLD: RGBA = hex('#f2c849');
export const HEAL_LIT: RGBA = hex('#96f7a4');
export const HEAL_MID: RGBA = hex('#48c964');
export const AXE_WOOD: RGBA = hex('#8f5c38');
export const AXE_DARK: RGBA = hex('#4b5466');
export const AXE_BLADE: RGBA = hex('#9aa8bd');
export const AXE_HI: RGBA = hex('#dce6f7');
export const CHIP_LIT: RGBA = hex('#edd09d');
export const CHIP_MID: RGBA = hex('#b8834b');

function resolvePalette(appearance: HumanAppearance) {
  const skin = SKIN_TONES.find((s) => s.id === appearance.skinId) ?? SKIN_TONES[0];
  const hair = HAIR_COLORS.find((h) => h.id === appearance.hairId) ?? HAIR_COLORS[0];
  const outfit = OUTFIT_PRESETS.find((o) => o.id === appearance.outfitId) ?? OUTFIT_PRESETS[0];
  return { skin, hair, outfit };
}

/**
 * Draws a 24x24 Terraria-inspired pixel-art human animation frame (facing right).
 * Features Terraria's signature crisp dark outline, multi-clump hair, 2px white+iris eye,
 * 1px protruding nose, woven torso shading, 2px-wide swinging arms, and 2px boots.
 * Supports adult, child, and elder male & female archetypes.
 */
export function drawHumanFrame(
  archetype: HumanArchetype,
  motion: HumanMotion,
  frame: number,
  appearance: HumanAppearance = DEFAULT_HUMAN_APPEARANCE
): HTMLCanvasElement {
  const g = new PixelGrid(24, 24);
  const { skin, hair, outfit } = resolvePalette(appearance);

  const isFemale =
    archetype === 'female' ||
    archetype === 'child_female' ||
    archetype === 'elder_female';
  const isChild = archetype === 'child_male' || archetype === 'child_female';
  const isElder = archetype === 'elder_male' || archetype === 'elder_female';

  const tunicDark = isFemale ? outfit.femaleTunicDark : outfit.maleTunicDark;
  const tunicMid = isFemale ? outfit.femaleTunicMid : outfit.maleTunicMid;
  const tunicLit = isFemale ? outfit.femaleTunicLit : outfit.maleTunicLit;

  const hairLit = isElder ? ELDER_SILVER_LIT : hair.lit;
  const hairMid = isElder ? ELDER_SILVER_MID : hair.mid;
  const hairDark = isElder ? ELDER_SILVER_DARK : hair.dark;

  const isIdle = motion === 'idle';
  const isRun = motion === 'run';
  const isBuild = motion === 'build';
  const isChop = motion === 'chop';
  const isRest = motion === 'rest';
  const isGather = motion === 'gather';
  const isRecover = motion === 'recover';

  // Run, Build, & Gather complete 2 full action cycles across 16 frames;
  // Chop runs a 16-frame 3-hit + finish sequence synchronized with chopped trees.
  const theta =
    isRun || isBuild || isGather
      ? (frame / 8) * Math.PI * 2
      : (frame / 16) * Math.PI * 2;
  const buildBeat = frame % 8;
  const gatherBeat = frame % 8;
  const chopHit = isChop && (frame === 3 || frame === 7 || frame === 11);
  const chopWindup = isChop && (frame === 2 || frame === 6 || frame === 10);

  // Vertical bob: inhale on idle/rest/recover, knee-flex on build/chop impact, crouch on gather, bounce on walk/run
  const bob =
    isIdle || isRest || isRecover
      ? Math.sin(theta) > 0.35
        ? -1
        : 0
      : isBuild
      ? buildBeat === 4
        ? 1
        : 0
      : isChop
      ? chopHit
        ? 1
        : chopWindup
        ? -1
        : 0
      : isGather
      ? gatherBeat === 2 || gatherBeat === 3
        ? 2
        : gatherBeat === 1 || gatherBeat === 4
        ? 1
        : 0
      : isRun
      ? Math.abs(Math.sin(theta)) > 0.45
        ? -1
        : 0
      : Math.abs(Math.sin(theta)) > 0.72
      ? -1
      : 0;
  const airborne = isRun && bob < 0;
  const leanX =
    isRun ||
    (isBuild && (buildBeat === 3 || buildBeat === 4)) ||
    (isChop && (frame === 3 || frame === 4 || frame === 7 || frame === 8 || frame === 11 || frame === 12)) ||
    (isGather && gatherBeat >= 1 && gatherBeat <= 4)
      ? 1
      : 0;

  // Grounding: bottom boot pixels sit at y = 21, bottom outline wraps onto y = 22
  const footBaseY = 21;
  const bootH = 2;
  const legH = isChild ? 2 : isElder ? 3 : 4;
  const torsoH = isChild ? 4 : isElder ? 5 : 6;
  const faceH = 4;

  const hipY = isRest
    ? 19 + bob
    : isRecover
    ? 18 + bob
    : footBaseY - bootH - legH + 1 + bob; // y = 16 for standing adult
  const torsoY = hipY - torsoH; // y = 10 for standing adult
  const collarY = torsoY - 1; // y = 9 for standing adult
  const headY = collarY - faceH; // y = 5 for standing adult

  const cx =
    (isBuild || isGather || isChop ? 9 : isRest || isRecover ? 10 : 11) +
    leanX +
    (isElder ? 1 : 0);

  const legAmp =
    isIdle || isBuild || isChop || isRest || isGather || isRecover
      ? 0
      : isChild
      ? isRun
        ? 2.8
        : 1.5
      : isElder
      ? isRun
        ? 2.2
        : 1.2
      : isRun
      ? 3.6
      : 2.1;

  // 1. Far arm (behind torso)
  {
    const swing =
      isIdle || isBuild || isChop || isRest || isGather || isRecover
        ? 0
        : Math.sin(theta);
    const shX = cx + 2;
    const shY = torsoY + 1;
    const reach = isRecover
      ? 3
      : isGather
      ? gatherBeat >= 1 && gatherBeat <= 3
        ? 4
        : gatherBeat === 4 || gatherBeat === 5
        ? 2
        : 1
      : isRest
      ? 1
      : isBuild || isChop
      ? 2
      : isIdle
      ? 1
      : Math.round(swing * (isRun ? 2.8 : 1.7));
    const armLen = isChild ? 2 : 4;
    const elbowX = shX + Math.round(reach * 0.55);
    const handX = shX + reach + (isRun && swing > 0.1 ? 1 : 0);
    const handY = isRecover
      ? shY + 2 - (frame % 4 < 2 ? 1 : 0)
      : isGather
      ? gatherBeat >= 1 && gatherBeat <= 3
        ? footBaseY - 2
        : shY + 2
      : isRest
      ? hipY
      : shY + armLen - (isRun ? (swing > 0 ? 2 : 1) : isBuild || isChop ? 1 : 0);

    // Draw sleeve & darkened hand
    g.line(shX, shY, elbowX, Math.round((shY + handY) * 0.5), tunicDark);
    g.line(elbowX, Math.round((shY + handY) * 0.5), handX, handY - 1, tunicDark);
    g.set(handX, handY - 1, skin.dark);
    g.set(handX, handY, skin.dark);
  }

  // 2. Legs & Boots
  if (isRest) {
    // Seated posture: thighs forward, knees bent, boots flat on ground
    g.line(cx, hipY, cx + 3, hipY + 1, outfit.pantsDark);
    g.set(cx + 3, 20, outfit.bootDark);
    g.set(cx + 4, 20, outfit.bootDark);
    g.set(cx + 3, 21, outfit.bootDark);
    g.set(cx + 4, 21, outfit.bootDark);

    g.line(cx - 2, hipY, cx + 1, hipY, outfit.pantsMid);
    g.line(cx - 2, hipY + 1, cx + 1, hipY + 1, outfit.pantsDark);
    g.set(cx + 1, 20, outfit.bootDark);
    g.set(cx + 2, 20, outfit.bootDark);
    g.set(cx + 1, 21, outfit.bootMid);
    g.set(cx + 2, 21, outfit.bootMid);
    if (!isChild) {
      g.set(cx + 3, 21, outfit.bootMid);
    }
  } else if (isRecover) {
    // Camp recovery kneeling/perched stance
    g.line(cx + 1, hipY, cx + 2, 20, outfit.pantsDark);
    g.set(cx + 2, 20, outfit.bootDark);
    g.set(cx + 2, 21, outfit.bootDark);
    g.set(cx + 3, 21, outfit.bootDark);

    g.line(cx - 2, hipY, cx - 2, 20, outfit.pantsMid);
    g.line(cx - 1, hipY, cx - 1, 20, outfit.pantsDark);
    g.line(cx - 2, 20, cx - 4, 20, outfit.bootDark);
    g.line(cx - 2, 21, cx - 4, 21, outfit.bootMid);
  } else if (isIdle || isBuild || isChop || isGather) {
    // Far leg slightly forward, near leg planted back — wider stance when building, chopping, or gathering
    const drawPlantedLeg = (xPos: number, far: boolean) => {
      const legFront = far ? outfit.pantsDark : outfit.pantsMid;
      const legBack = outfit.pantsDark;
      const bootUpper = outfit.bootDark;
      const bootSole = far ? outfit.bootDark : outfit.bootMid;

      g.line(xPos, hipY, xPos, footBaseY - 2, legFront);
      g.line(xPos + 1, hipY, xPos + 1, footBaseY - 2, legBack);
      g.set(xPos, footBaseY - 1, bootUpper);
      g.set(xPos + 1, footBaseY - 1, bootUpper);
      g.set(xPos, footBaseY, bootSole);
      g.set(xPos + 1, footBaseY, bootSole);
      if (!isChild) {
        g.set(xPos + 2, footBaseY, bootSole);
        g.set(xPos + 2, footBaseY - 1, bootUpper);
      }
    };
    drawPlantedLeg(isBuild || isChop || isGather ? cx + 1 : cx, true);
    drawPlantedLeg(cx - 2, false);
    if (!isElder && !isFemale) {
      g.line(cx, hipY + 1, cx, footBaseY - 1, OUTLINE_BLACK);
    }
  } else {
    const drawLeg = (phaseOffset: number, far: boolean) => {
      const p = theta + phaseOffset;
      const swing = Math.sin(p);
      const swingVel = Math.cos(p);
      const lift = Math.round(
        Math.max(0, swingVel) * (isRun ? 1.8 : 0.75) + (airborne ? 1 : 0)
      );

      const thighX = cx + (far ? 1 : -1);
      const footX = Math.round(cx + swing * legAmp);
      const ankleY = footBaseY - 1 - lift;
      const soleY = footBaseY - lift;

      const legFront = far ? outfit.pantsDark : outfit.pantsMid;
      const legBack = outfit.pantsDark;
      const bootUpper = outfit.bootDark;
      const bootSole = far ? outfit.bootDark : outfit.bootMid;

      // 2px-wide leg column tapering smoothly to foot
      const kneeX = Math.round((thighX + footX) * 0.5);
      const kneeY = Math.round((hipY + ankleY) * 0.5);

      g.line(thighX, hipY, kneeX, kneeY, legFront);
      g.line(thighX + 1, hipY, kneeX + 1, kneeY, legBack);
      g.line(kneeX, kneeY, footX, ankleY - 1, legFront);
      g.line(kneeX + 1, kneeY, footX + 1, ankleY - 1, legBack);

      // 2px-tall Terraria boot (toe + heel)
      const dirToe = swing >= -0.15 ? 1 : 0;
      g.set(footX, ankleY, bootUpper);
      g.set(footX + 1, ankleY, bootUpper);
      g.set(footX, soleY, bootSole);
      g.set(footX + 1, soleY, bootSole);
      if (!isChild && dirToe > 0) {
        g.set(footX + 2, soleY, bootSole);
        g.set(footX + 2, ankleY, bootUpper);
      }
    };

    drawLeg(Math.PI, true);
    drawLeg(0, false);

    // Subtle dark inner leg divider when legs overlap near standing center
    if (Math.abs(Math.sin(theta)) < 0.35 && !isElder && !isFemale) {
      g.line(cx, hipY + 1, cx, footBaseY - 1, OUTLINE_BLACK);
    }
  }

  // 3. Torso (Terraria 5px-wide woven/plaid shirt, dress, or elder coat)
  if (isChild && isFemale) {
    // Girl: pinafore dress with bright trim collar & flared hem
    g.rect(cx - 2, torsoY, 5, 3, tunicMid);
    g.set(cx - 2, torsoY, tunicLit);
    g.set(cx + 2, torsoY, outfit.trim);
    g.set(cx + 1, torsoY + 1, tunicLit);
    g.line(cx - 2, torsoY + 2, cx + 2, torsoY + 2, outfit.belt);
    g.rect(cx - 3, torsoY + 3, 7, 2, tunicMid);
    g.line(cx - 3, torsoY + 4, cx + 3, torsoY + 4, tunicDark);
    g.set(cx - 1, torsoY + 3, tunicLit);
    g.set(cx + 1, torsoY + 3, tunicLit);
  } else if (isChild) {
    // Boy: compact woven Terraria shirt + trim collar
    g.rect(cx - 2, torsoY, 5, 4, tunicMid);
    g.set(cx - 2, torsoY, tunicLit);
    g.set(cx + 2, torsoY, outfit.trim);
    g.set(cx - 1, torsoY + 1, tunicLit);
    g.set(cx + 1, torsoY + 1, tunicDark);
    g.set(cx, torsoY + 2, tunicLit);
    g.line(cx - 2, torsoY + 3, cx + 2, torsoY + 3, tunicDark);
  } else if (isElder && isFemale) {
    // Elder Woman: warm shoulder shawl + long ankle-length pleated skirt
    g.line(cx - 2, torsoY, cx + 2, torsoY, outfit.trim);
    g.line(cx - 2, torsoY + 1, cx + 2, torsoY + 1, tunicLit);
    g.rect(cx - 2, torsoY + 2, 5, 3, tunicMid);
    g.set(cx, torsoY + 2, outfit.trim);
    // Long skirt covering thighs (shorter drape when seated)
    const skirtH = isRest ? 2 : 4;
    g.rect(cx - 3, hipY, 7, skirtH, tunicMid);
    g.line(cx - 1, hipY, cx - 1, hipY + skirtH - 1, tunicLit);
    g.line(cx + 1, hipY + 1, cx + 1, hipY + skirtH - 1, tunicDark);
    g.line(cx - 3, hipY + skirtH - 1, cx + 3, hipY + skirtH - 1, tunicDark);
  } else if (isElder) {
    // Elder Man: dignified long coat + belt & brass buckle
    g.rect(cx - 2, torsoY, 5, 5, tunicMid);
    g.set(cx + 2, torsoY, outfit.trim);
    g.set(cx - 1, torsoY + 1, tunicLit);
    g.set(cx + 1, torsoY + 2, tunicDark);
    g.line(cx - 2, torsoY + 3, cx + 2, torsoY + 3, outfit.belt);
    g.set(cx + 1, torsoY + 3, outfit.buckle);
    g.rect(cx - 2, hipY, 6, 2, tunicMid);
    g.line(cx - 2, hipY + 1, cx + 3, hipY + 1, tunicDark);
  } else if (isFemale) {
    // Adult Female: fitted Terraria bodice, cinched belt, & flared skirt hem
    g.rect(cx - 2, torsoY, 5, 4, tunicMid);
    g.set(cx + 2, torsoY, outfit.trim);
    g.set(cx - 1, torsoY + 1, tunicLit);
    g.set(cx + 1, torsoY + 1, tunicLit);
    g.set(cx, torsoY + 2, tunicDark);
    g.line(cx - 2, torsoY + 3, cx + 2, torsoY + 3, outfit.belt);
    g.set(cx + 1, torsoY + 3, outfit.buckle);
    // Flared skirt over hips
    g.rect(cx - 3, torsoY + 4, 7, 2, tunicMid);
    g.set(cx - 1, torsoY + 4, tunicLit);
    g.set(cx + 1, torsoY + 4, tunicLit);
    g.line(cx - 3, torsoY + 5, cx + 3, torsoY + 5, tunicDark);
  } else {
    // Adult Male: classic 5x6 woven/plaid Terraria shirt
    for (let ry = 0; ry < 6; ry++) {
      for (let rx = -2; rx <= 2; rx++) {
        const checker = (rx + ry) % 2 === 0;
        let col = checker ? tunicLit : tunicMid;
        if (rx === 0 && ry >= 1 && ry <= 4) col = tunicDark;
        if (ry === 5 && !checker) col = tunicDark;
        g.set(cx + rx, torsoY + ry, col);
      }
    }
    // Trim collar corner pixel + subtle belt accent for non-villager outfits
    g.set(cx + 2, torsoY, outfit.trim);
    if (outfit.id !== 'villager') {
      g.line(cx - 2, torsoY + 4, cx + 2, torsoY + 4, outfit.belt);
      g.set(cx + 1, torsoY + 4, outfit.buckle);
    }
  }

  // Signature Terraria 1px dark collar line separating head and torso
  g.line(cx - 2, collarY, cx + 2, collarY, OUTLINE_BLACK);

  // 4. Head, Terraria Eye (2px white+iris), Short 1px Nose, & Archetype Hairstyles
  const hx = cx;
  const hy = headY;

  // Base face block (5px wide: hx-2..hx+2, 4 rows tall: hy..hy+3)
  g.rect(hx - 2, hy, 5, 4, skin.mid);
  // Warm Terraria jaw/cheek shadow (back-bottom corner)
  g.set(hx - 2, hy + 2, skin.dark);
  g.set(hx - 2, hy + 3, skin.dark);
  g.set(hx - 1, hy + 3, skin.dark);
  // Short, cute 1px Terraria nose tip right ahead of cheek row
  g.set(hx + 3, hy + 2, skin.lit);

  // Iconic 2px-tall Terraria eye (blink on idle, peaceful closed eyes on rest)
  const isBlinking =
    (isIdle && (frame === 12 || frame === 13)) ||
    (isRest && frame >= 4 && frame <= 13);
  if (isBlinking) {
    g.set(hx + 1, hy + 1, EYE_DARK);
    g.set(hx + 2, hy + 1, EYE_DARK);
  } else {
    g.set(hx + 1, hy, EYE_WHITE);
    g.set(hx + 1, hy + 1, EYE_WHITE);
    g.set(hx + 2, hy, EYE_DARK);
    g.set(hx + 2, hy + 1, EYE_DARK);
  }

  // Hair & Archetype Head Silhouettes
  const hairSway =
    isIdle || isRest || isRecover
      ? Math.sin(theta) > 0.25
        ? 1
        : 0
      : Math.round(Math.sin(theta * 2 - 0.5) * 0.6);

  if (archetype === 'female') {
    // Adult Female: mature long flowing layered hair cascading past shoulders
    g.line(hx - 2, hy - 3, hx + 1, hy - 3, hairMid);
    g.set(hx - 1, hy - 3, hairLit);
    g.set(hx, hy - 3, hairLit);
    g.rect(hx - 3, hy - 2, 6, 2, hairMid);
    g.set(hx - 2, hy - 2, hairLit);
    g.set(hx + 1, hy - 2, hairLit);
    g.set(hx + 2, hy - 2, hairDark);
    g.set(hx - 3, hy - 1, hairDark);
    g.set(hx, hy - 1, hairLit);
    g.set(hx + 2, hy - 1, OUTLINE_BLACK); // upper eyelash / brow accent
    // Framing cheek lock & back nape
    g.line(hx - 3, hy, hx - 1, hy, hairDark);
    g.set(hx - 2, hy, hairMid);
    g.line(hx - 3, hy + 1, hx - 2, hy + 1, hairMid);
    g.line(hx - 3, hy + 2, hx - 2, hy + 2, hairDark);
    // Long flowing back locks draping past shoulder and upper back
    const flowShift = isRun ? -1 : hairSway > 0 ? -1 : 0;
    g.rect(hx - 4, hy - 1, 1, 5, hairMid);
    g.set(hx - 4, hy, hairLit);
    g.rect(hx - 5 + flowShift, hy + 1, 2, 5, hairMid);
    g.line(hx - 5 + flowShift, hy + 2, hx - 5 + flowShift, hy + 5, hairDark);
    g.set(hx - 4 + flowShift, hy + 2, hairLit);
    g.set(hx - 4 + flowShift, hy + 6, hairDark);
    g.set(hx - 5 + flowShift, hy + 6, hairDark);
  } else if (archetype === 'child_female') {
    // Girl: cute rounded Terraria bob + perky back ponytail with ribbon
    g.line(hx - 2, hy - 2, hx + 2, hy - 2, hairMid);
    g.set(hx, hy - 2, hairLit);
    g.rect(hx - 3, hy - 1, 6, 1, hairMid);
    g.set(hx - 1, hy - 1, hairLit);
    g.set(hx + 2, hy - 1, OUTLINE_BLACK);
    g.line(hx - 3, hy, hx - 1, hy, hairMid);
    g.set(hx - 3, hy, hairDark);
    g.set(hx - 3, hy + 1, hairDark);
    // Ribbon + bouncy tail
    const tailY = isRun ? Math.max(0, hairSway) : 0;
    g.set(hx - 4, hy, outfit.trim);
    g.rect(hx - 5, hy + 1 + tailY, 1, 2, hairMid);
    g.set(hx - 6, hy + 1 + tailY, hairDark);
  } else if (archetype === 'child_male') {
    // Boy: spiky tousled Terraria hair + lively top cowlick tuft
    g.set(hx, hy - 3, hairLit);
    g.set(hx + 1, hy - 3, hairMid);
    g.line(hx - 2, hy - 2, hx + 2, hy - 2, hairMid);
    g.set(hx - 1, hy - 2, hairLit);
    g.set(hx + 2, hy - 2, hairDark);
    g.rect(hx - 3, hy - 1, 6, 1, hairMid);
    g.set(hx + 1, hy - 1, OUTLINE_BLACK);
    g.set(hx + 2, hy - 1, hairDark);
    g.line(hx - 3, hy, hx - 1, hy, hairDark);
    g.set(hx - 2, hy, hairMid);
    g.set(hx - 3, hy + 1, hairDark);
  } else if (archetype === 'elder_female') {
    // Elder Woman: neat silver hair parted into a classic back bun
    g.line(hx - 2, hy - 2, hx + 1, hy - 2, hairMid);
    g.set(hx, hy - 2, hairLit);
    g.rect(hx - 3, hy - 1, 6, 1, hairMid);
    g.set(hx + 1, hy - 1, OUTLINE_BLACK);
    g.set(hx + 2, hy - 1, hairLit);
    g.line(hx - 3, hy, hx - 1, hy, hairMid);
    g.set(hx - 3, hy + 1, hairDark);
    g.set(hx - 3, hy + 2, hairDark);
    // Silver bun + trim hairpin
    g.rect(hx - 5, hy - 1, 2, 2, hairMid);
    g.set(hx - 5, hy - 1, hairLit);
    g.set(hx - 4, hy, hairDark);
    g.set(hx - 3, hy - 1, outfit.trim);
  } else if (archetype === 'elder_male') {
    // Elder Man: receding silver temples + fluffy side hair + full silver beard
    g.line(hx - 2, hy - 2, hx, hy - 2, hairMid);
    g.line(hx - 3, hy - 1, hx + 1, hy - 1, hairMid);
    g.set(hx - 1, hy - 1, hairLit);
    g.set(hx + 2, hy - 1, hairLit); // bushy silver brow
    g.set(hx - 3, hy, hairDark);
    g.set(hx - 2, hy, hairMid);
    g.set(hx - 3, hy + 1, hairDark);
    // Full flowing silver mustache & beard over jaw and chest
    g.line(hx, hy + 3, hx + 2, hy + 3, hairLit);
    g.line(hx, hy + 4, hx + 2, hy + 4, hairLit);
    g.line(hx + 1, hy + 5, hx + 2, hy + 5, hairMid);
    g.set(hx + 1, hy + 6, hairDark);
  } else {
    // Adult Male: tidy swept-back adventurer side-part hairstyle
    g.line(hx, hy - 3, hx + 2, hy - 3, hairMid);
    g.set(hx, hy - 3, hairLit);
    g.set(hx + 1, hy - 3, hairLit);
    g.rect(hx - 3, hy - 2, 6, 2, hairMid);
    g.set(hx - 3, hy - 2, hairDark);
    g.set(hx - 1, hy - 2, hairLit);
    g.set(hx + 1, hy - 2, hairLit);
    g.set(hx + 3, hy - 2, hairDark);
    g.set(hx - 3, hy - 1, hairDark);
    g.set(hx, hy - 1, hairLit);
    g.set(hx + 1, hy - 1, OUTLINE_BLACK); // neat brow / part accent
    g.set(hx + 2, hy - 1, hairDark);
    // Tidy nape & sideburn
    g.line(hx - 3, hy, hx - 2, hy, hairDark);
    g.set(hx - 3, hy + 1, hairDark);
    g.set(hx - 2, hy + 1, hairMid);
  }

  // 5. Near arm + tools/props
  if (isBuild) {
    const shX = cx - 2;
    const shY = torsoY + 1;
    // Keyframes across 8-frame hammer cycle: wind-up -> overhead -> strike -> recoil
    const poses = [
      { hx: cx + 1, hy: shY + 3, tx: cx + 4, ty: shY + 1, headDir: 'up' as const },
      { hx: cx - 1, hy: shY - 1, tx: cx - 3, ty: shY - 4, headDir: 'back' as const },
      { hx: cx + 1, hy: shY - 2, tx: cx + 3, ty: shY - 5, headDir: 'high' as const },
      { hx: cx + 4, hy: shY + 1, tx: cx + 7, ty: shY, headDir: 'swing' as const },
      { hx: cx + 4, hy: shY + 3, tx: cx + 8, ty: shY + 3, headDir: 'slam' as const },
      { hx: cx + 3, hy: shY + 2, tx: cx + 7, ty: shY + 1, headDir: 'swing' as const },
      { hx: cx + 2, hy: shY + 3, tx: cx + 6, ty: shY + 2, headDir: 'slam' as const },
      { hx: cx + 1, hy: shY + 3, tx: cx + 5, ty: shY + 2, headDir: 'up' as const },
    ];
    const pose = poses[buildBeat];
    const midX = Math.round((shX + pose.hx) * 0.5);
    const midY = Math.round((shY + pose.hy) * 0.5);

    // Sleeve + arm
    g.line(shX, shY, midX, midY, tunicLit);
    g.line(shX + 1, shY, midX + 1, midY, tunicMid);
    g.line(midX, midY, pose.hx, pose.hy, tunicLit);

    // Hand gripping wooden hammer shaft
    g.set(pose.hx, pose.hy, skin.mid);
    g.set(pose.hx + 1, pose.hy, skin.lit);

    // Wooden handle + heavy iron hammer head
    g.line(pose.hx + 1, pose.hy, pose.tx, pose.ty, HAMMER_WOOD);
    if (pose.headDir === 'slam') {
      g.rect(pose.tx, pose.ty - 1, 2, 3, HAMMER_HEAD);
      g.set(pose.tx, pose.ty - 1, HAMMER_HI);
      g.set(pose.tx + 1, pose.ty + 1, HAMMER_DARK);
    } else if (pose.headDir === 'high' || pose.headDir === 'back') {
      g.rect(pose.tx - 1, pose.ty - 1, 3, 2, HAMMER_HEAD);
      g.set(pose.tx - 1, pose.ty - 1, HAMMER_HI);
      g.set(pose.tx + 1, pose.ty, HAMMER_DARK);
    } else {
      g.rect(pose.tx, pose.ty - 1, 2, 2, HAMMER_HEAD);
      g.set(pose.tx, pose.ty - 1, HAMMER_HI);
      g.set(pose.tx + 1, pose.ty, HAMMER_DARK);
    }
  } else if (isChop) {
    const shX = cx - 2;
    const shY = torsoY + 1;
    // 16-frame synced woodcutting choreography:
    // Chop 1 (0..4, hit at 3), Chop 2 (5..8, hit at 7), Heavy Chop 3 (9..12, hit at 11), Watch Tree Fall (13..15)
    const cPoses = [
      { hx: cx + 1, hy: shY + 3, tx: cx + 3, ty: shY, dir: 'ready' as const },
      { hx: cx - 1, hy: shY, tx: cx - 3, ty: shY - 3, dir: 'back' as const },
      { hx: cx + 1, hy: shY - 2, tx: cx + 3, ty: shY - 5, dir: 'high' as const },
      { hx: cx + 4, hy: shY + 2, tx: cx + 8, ty: shY + 2, dir: 'cleave' as const },
      { hx: cx + 3, hy: shY + 3, tx: cx + 7, ty: shY + 3, dir: 'follow' as const },
      { hx: cx - 1, hy: shY, tx: cx - 3, ty: shY - 3, dir: 'back' as const },
      { hx: cx + 1, hy: shY - 2, tx: cx + 3, ty: shY - 5, dir: 'high' as const },
      { hx: cx + 4, hy: shY + 2, tx: cx + 8, ty: shY + 2, dir: 'cleave' as const },
      { hx: cx + 3, hy: shY + 3, tx: cx + 7, ty: shY + 3, dir: 'follow' as const },
      { hx: cx - 2, hy: shY - 1, tx: cx - 4, ty: shY - 4, dir: 'back' as const },
      { hx: cx, hy: shY - 3, tx: cx + 2, ty: shY - 6, dir: 'high' as const },
      { hx: cx + 4, hy: shY + 3, tx: cx + 9, ty: shY + 3, dir: 'cleave' as const },
      { hx: cx + 4, hy: shY + 4, tx: cx + 7, ty: shY + 5, dir: 'follow' as const },
      { hx: cx + 2, hy: shY + 4, tx: cx + 5, ty: shY + 6, dir: 'rest' as const },
      { hx: cx + 1, hy: shY + 4, tx: cx + 4, ty: shY + 7, dir: 'rest' as const },
      { hx: cx + 1, hy: shY + 3, tx: cx + 3, ty: shY + 1, dir: 'ready' as const },
    ];
    const cp = cPoses[frame];
    const midX = Math.round((shX + cp.hx) * 0.5);
    const midY = Math.round((shY + cp.hy) * 0.5);

    g.line(shX, shY, midX, midY, tunicLit);
    g.line(shX + 1, shY, midX + 1, midY, tunicMid);
    g.line(midX, midY, cp.hx, cp.hy, tunicLit);

    g.set(cp.hx, cp.hy, skin.mid);
    g.set(cp.hx + 1, cp.hy, skin.lit);

    // Long wooden axe handle + flared steel axe head
    g.line(cp.hx + 1, cp.hy, cp.tx, cp.ty, AXE_WOOD);
    if (cp.dir === 'cleave' || cp.dir === 'follow') {
      g.rect(cp.tx, cp.ty - 1, 2, 3, AXE_BLADE);
      g.set(cp.tx + 1, cp.ty - 1, AXE_HI);
      g.set(cp.tx + 1, cp.ty, AXE_HI);
      g.set(cp.tx, cp.ty + 1, AXE_DARK);
    } else if (cp.dir === 'back' || cp.dir === 'high') {
      g.rect(cp.tx - 1, cp.ty - 1, 3, 2, AXE_BLADE);
      g.set(cp.tx + 1, cp.ty - 1, AXE_HI);
      g.set(cp.tx - 1, cp.ty, AXE_DARK);
    } else {
      g.rect(cp.tx, cp.ty, 2, 3, AXE_BLADE);
      g.set(cp.tx + 1, cp.ty + 1, AXE_HI);
      g.set(cp.tx, cp.ty, AXE_DARK);
    }
  } else if (isGather) {
    // Ground herb/harvest patch in front of adult
    const tuftX = cx + 7;
    const tuftY = footBaseY - 1;
    g.rect(tuftX, tuftY, 3, 2, GATHER_DARK);
    g.set(tuftX, tuftY - 1, GATHER_LEAF);
    g.set(tuftX + 2, tuftY - 1, GATHER_LEAF);
    if (gatherBeat < 3 || gatherBeat > 5) {
      g.set(tuftX + 1, tuftY - 1, GATHER_GOLD);
    }

    const shX = cx - 2;
    const shY = torsoY + 1;
    const gPoses = [
      { hx: cx + 2, hy: shY + 4, holding: false },
      { hx: cx + 4, hy: footBaseY - 3, holding: false },
      { hx: cx + 6, hy: footBaseY - 2, holding: false },
      { hx: cx + 6, hy: footBaseY - 2, holding: true },
      { hx: cx + 4, hy: shY + 3, holding: true },
      { hx: cx + 2, hy: shY + 2, holding: true },
      { hx: cx + 1, hy: shY + 3, holding: false },
      { hx: cx + 1, hy: shY + 4, holding: false },
    ];
    const gp = gPoses[gatherBeat];
    const midX = Math.round((shX + gp.hx) * 0.5);
    const midY = Math.round((shY + gp.hy) * 0.5);

    g.line(shX, shY, midX, midY, tunicLit);
    g.line(shX + 1, shY, midX + 1, midY, tunicMid);
    g.line(midX, midY, gp.hx, gp.hy - 1, tunicLit);

    g.set(gp.hx, gp.hy - 1, skin.mid);
    g.set(gp.hx + 1, gp.hy - 1, skin.lit);
    g.set(gp.hx, gp.hy, skin.mid);
    g.set(gp.hx + 1, gp.hy, skin.lit);

    if (gp.holding) {
      g.set(gp.hx + 2, gp.hy - 1, GATHER_LEAF);
      g.set(gp.hx + 2, gp.hy - 2, GATHER_GOLD);
    }
  } else if (isRecover) {
    // Near arm extended forward warming hands toward camp firelight
    const shX = cx - 2;
    const shY = torsoY + 1;
    const warmBob = frame % 4 < 2 ? -1 : 0;
    const handX = cx + 4;
    const handY = shY + 3 + warmBob;
    const elbowX = cx + 1;
    const elbowY = shY + 3;

    g.line(shX, shY, elbowX, elbowY, tunicLit);
    g.line(shX + 1, shY, elbowX + 1, elbowY, tunicMid);
    g.line(elbowX, elbowY, handX, handY, tunicLit);

    g.set(handX, handY - 1, skin.mid);
    g.set(handX + 1, handY - 1, frame % 4 < 2 ? SPARK_HI : skin.lit);
    g.set(handX, handY, skin.mid);
    g.set(handX + 1, handY, frame % 4 < 2 ? SPARK_MID : skin.lit);
  } else if (isRest) {
    // Relaxed seated arm resting on lap
    const shX = cx - 3;
    const shY = torsoY + 1;
    const handX = cx;
    const handY = hipY;
    g.line(shX, shY, shX, shY + 2, tunicLit);
    g.line(shX + 1, shY, shX + 1, shY + 2, tunicMid);
    g.line(shX, shY + 2, handX, handY - 1, tunicLit);
    g.set(handX, handY - 1, skin.mid);
    g.set(handX + 1, handY - 1, skin.lit);
    g.set(handX, handY, skin.mid);
    g.set(handX + 1, handY, skin.lit);

    if (isElder) {
      // Wooden cane propped neatly behind seated shoulder
      g.line(cx - 5, torsoY + 1, cx - 4, footBaseY, CANE_DARK);
      g.set(cx - 5, torsoY + 1, CANE_LIT);
      g.set(cx - 6, torsoY + 1, CANE_LIT);
    }
  } else {
    const swing = isIdle ? 0 : -Math.sin(theta);
    const shX = cx - 3;
    const shY = torsoY + 1;
    const strideX = isIdle ? 0 : Math.round(swing * (isRun ? 2.8 : 1.5));
    const armLen = isChild ? 3 : 5;
    const elbowX = shX + Math.round(strideX * 0.45);
    const handX = shX + strideX + (isRun && swing > 0.2 ? 1 : 0);
    const handY = shY + armLen - (isRun ? (swing > 0.15 ? 2 : 1) : 0);

    // 2px-wide sleeve from shoulder down to wrist
    const wristY = handY - 2;
    g.line(shX, shY, elbowX, Math.round((shY + wristY) * 0.5), tunicLit);
    g.line(shX + 1, shY, elbowX + 1, Math.round((shY + wristY) * 0.5), tunicMid);
    g.line(elbowX, Math.round((shY + wristY) * 0.5), handX, wristY, tunicLit);
    g.line(elbowX + 1, Math.round((shY + wristY) * 0.5), handX + 1, wristY, tunicMid);

    // Inner dark seam separating arm from torso when arm overlaps chest
    if (strideX >= -1) {
      g.line(
        Math.min(cx + 1, shX + 2),
        shY + 1,
        Math.min(cx + 1, handX + 2),
        wristY,
        OUTLINE_BLACK
      );
    }

    // 2px-tall Terraria hand (warm shadow upper row + bright skin lower row)
    g.set(handX, handY - 1, skin.dark);
    g.set(handX + 1, handY - 1, skin.mid);
    g.set(handX, handY, skin.mid);
    g.set(handX + 1, handY, skin.lit);

    if (isElder) {
      const caneX = isIdle ? cx + 4 : Math.max(handX + 2, cx + 4);
      const caneBottom = airborne ? footBaseY - 1 : footBaseY;
      g.line(caneX, handY, caneX, caneBottom, CANE_DARK);
      g.set(caneX, handY, CANE_LIT);
      g.set(caneX - 1, handY, CANE_LIT);
    }
  }

  // Wrap entire Terraria silhouette in a crisp 1px dark outline
  g.outline(OUTLINE_BLACK);

  // 6. Running dust or building hammer impact sparks (un-outlined particle layer)
  if (isRun) {
    const dust = new PixelGrid(24, 24);
    const age = frame % 4;
    const prevAge = (frame + 2) % 4;

    if (age === 0) {
      dust.set(cx - 4, footBaseY, DUST_LIT);
      dust.set(cx - 5, footBaseY, DUST_MID);
      dust.set(cx - 4, footBaseY - 1, DUST_LIT);
      dust.set(cx - 3, footBaseY, DUST_MID);
    } else if (age === 1) {
      dust.set(cx - 6, footBaseY - 1, DUST_LIT);
      dust.set(cx - 5, footBaseY - 1, DUST_LIT);
      dust.set(cx - 6, footBaseY - 2, DUST_MID);
      dust.set(cx - 7, footBaseY - 1, DUST_MID);
      dust.set(cx - 5, footBaseY, DUST_DARK);
    } else if (age === 2) {
      dust.set(cx - 8, footBaseY - 2, DUST_MID);
      dust.set(cx - 7, footBaseY - 3, DUST_LIT);
      dust.set(cx - 9, footBaseY - 2, DUST_DARK);
      dust.set(cx - 7, footBaseY - 1, DUST_DARK);
    } else {
      dust.set(cx - 10, footBaseY - 3, DUST_DARK);
      dust.set(cx - 9, footBaseY - 4, DUST_MID);
      dust.set(cx - 11, footBaseY - 2, DUST_DARK);
    }

    if (!isElder) {
      if (prevAge === 1) {
        dust.set(cx - 5, footBaseY, DUST_MID);
      } else if (prevAge === 2) {
        dust.set(cx - 7, footBaseY - 2, DUST_MID);
        dust.set(cx - 8, footBaseY - 1, DUST_DARK);
      } else if (prevAge === 3) {
        dust.set(cx - 10, footBaseY - 4, DUST_DARK);
      }
    }

    const res = dust.toCanvas();
    res.getContext('2d')!.drawImage(g.toCanvas(), 0, 0);
    return res;
  }

  if (isBuild && (buildBeat === 4 || buildBeat === 5 || buildBeat === 6)) {
    const fx = new PixelGrid(24, 24);
    const sx = cx + 9;
    const sy = torsoY + 4;
    if (buildBeat === 4) {
      fx.set(sx, sy, SPARK_HI);
      fx.set(sx + 1, sy - 1, SPARK_HI);
      fx.set(sx + 1, sy + 1, SPARK_MID);
      fx.set(sx - 1, sy - 2, SPARK_MID);
      fx.set(sx + 2, sy, SPARK_MID);
    } else if (buildBeat === 5) {
      fx.set(sx + 2, sy - 2, SPARK_HI);
      fx.set(sx + 3, sy + 1, SPARK_MID);
      fx.set(sx, sy - 3, DUST_LIT);
      fx.set(sx + 2, sy + 2, DUST_MID);
    } else {
      fx.set(sx + 3, sy - 3, SPARK_MID);
      fx.set(sx + 4, sy + 2, DUST_DARK);
    }
    const res = g.toCanvas();
    res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
    return res;
  }

  if (isRest && frame >= 3 && frame <= 14) {
    const fx = new PixelGrid(24, 24);
    const lift = Math.floor((frame - 3) / 3);
    const zx = hx + 4 + (lift % 2);
    const zy = hy - 3 - lift;
    if (zy >= 1) {
      // Crisp floating mini 'z' breath mote
      fx.set(zx, zy, REST_MOTE);
      fx.set(zx + 1, zy, REST_MOTE);
      fx.set(zx + 1, zy + 1, REST_MOTE);
      fx.set(zx, zy + 2, REST_MOTE);
      fx.set(zx + 1, zy + 2, REST_MOTE);
    }
    const res = g.toCanvas();
    res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
    return res;
  }

  if (isGather && (gatherBeat === 3 || gatherBeat === 4 || gatherBeat === 5)) {
    const fx = new PixelGrid(24, 24);
    const sx = cx + 8;
    const sy = footBaseY - 4 - (gatherBeat - 3);
    fx.set(sx, sy, GATHER_GOLD);
    fx.set(sx - 1, sy - 1, GATHER_LEAF);
    if (gatherBeat === 4) {
      fx.set(sx + 1, sy - 2, GATHER_GOLD);
    }
    const res = g.toCanvas();
    res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
    return res;
  }

  if (isRecover) {
    const fx = new PixelGrid(24, 24);
    const crossCycle = frame % 8;
    const crossY = hy + 2 - Math.floor(crossCycle / 2);
    const crossX = hx + 5;
    if (crossY >= 2 && crossCycle < 6) {
      // Tiny emerald recovery '+' vitality emblem
      fx.set(crossX, crossY, HEAL_LIT);
      fx.set(crossX - 1, crossY, HEAL_MID);
      fx.set(crossX + 1, crossY, HEAL_MID);
      fx.set(crossX, crossY - 1, HEAL_MID);
      fx.set(crossX, crossY + 1, HEAL_MID);
    }
    const moteY = hy + 5 - Math.floor(((frame + 4) % 8) / 2);
    if (moteY >= 2 && (frame + 4) % 8 < 6) {
      fx.set(hx - 5, moteY, HEAL_LIT);
    }
    const res = g.toCanvas();
    res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
    return res;
  }

  if (
    isChop &&
    (frame === 3 ||
      frame === 4 ||
      frame === 7 ||
      frame === 8 ||
      frame === 11 ||
      frame === 12)
  ) {
    const fx = new PixelGrid(24, 24);
    const isImpact = frame === 3 || frame === 7 || frame === 11;
    const isFinal = frame === 11 || frame === 12;
    const sx = cx + (isFinal ? 10 : 9);
    const sy = torsoY + 3;
    if (isImpact) {
      fx.set(sx, sy, isFinal ? SPARK_HI : CHIP_LIT);
      fx.set(sx + 1, sy - 1, SPARK_HI);
      fx.set(sx - 1, sy - 2, CHIP_LIT);
      fx.set(sx + 1, sy + 1, CHIP_MID);
      if (isFinal) {
        fx.set(sx + 2, sy - 2, SPARK_MID);
        fx.set(sx, sy + 2, CHIP_LIT);
      }
    } else {
      fx.set(sx - 1, sy - 3, CHIP_LIT);
      fx.set(sx + 2, sy - 2, CHIP_MID);
      fx.set(sx + 1, sy + 2, CHIP_MID);
      if (isFinal) {
        fx.set(sx + 3, sy, CHIP_LIT);
      }
    }
    const res = g.toCanvas();
    res.getContext('2d')!.drawImage(fx.toCanvas(), 0, 0);
    return res;
  }

  return g.toCanvas();
}
