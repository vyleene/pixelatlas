import { CellDrawFn, PixelGrid, RGBA, hex } from './core';
import type { SpriteSectionDef } from './worldSuite';

export type AdultSex = 'male' | 'female';
export type AdultAction =
  | 'idle'
  | 'walk'
  | 'rest'
  | 'run'
  | 'gather'
  | 'eat'
  | 'drink'
  | 'chop'
  | 'give'
  | 'receive'
  | 'stockpile_use'
  | 'hunt_capture'
  | 'build_work'
  | 'carry_walk'
  | 'craft_axe'
  | 'gather_stone';

export type ChildType = 'boy' | 'girl';
export type ChildAction =
  | 'idle'
  | 'roam'
  | 'rest'
  | 'flee'
  | 'receive'
  | 'eat'
  | 'drink'
  | 'gather';

export type ElderAction =
  | 'idle'
  | 'roam'
  | 'rest'
  | 'flee'
  | 'receive'
  | 'eat'
  | 'drink'
  | 'gather';

interface CharacterPalette {
  outline: RGBA;
  skinLit: RGBA;
  skinMid: RGBA;
  skinDark: RGBA;
  eyeWhite: RGBA;
  eyeIris: RGBA;
  lipShade: RGBA;
  hairLit: RGBA;
  hairMid: RGBA;
  hairDark: RGBA;
  hairAccent: RGBA;
  collarLit: RGBA;
  collarMid: RGBA;
  tunicLit: RGBA;
  tunicMid: RGBA;
  tunicDark: RGBA;
  vestLit: RGBA;
  vestMid: RGBA;
  vestDark: RGBA;
  beltLit: RGBA;
  beltMid: RGBA;
  beltDark: RGBA;
  buckle: RGBA;
  pantsLit: RGBA;
  pantsMid: RGBA;
  pantsDark: RGBA;
  bootLit: RGBA;
  bootMid: RGBA;
  bootDark: RGBA;
  gatherHerbLit: RGBA;
  gatherHerbDark: RGBA;
  gatherBerry: RGBA;
  rationLit: RGBA;
  rationDark: RGBA;
}

const OUTLINE = hex('#171315');

const MALE_PAL: CharacterPalette = {
  outline: OUTLINE,
  skinLit: hex('#e8a87c'),
  skinMid: hex('#cf8a5e'),
  skinDark: hex('#a66341'),
  eyeWhite: hex('#f5f2eb'),
  eyeIris: hex('#1e1b24'),
  lipShade: hex('#995839'),
  hairLit: hex('#7a4d35'),
  hairMid: hex('#593725'),
  hairDark: hex('#3d2417'),
  hairAccent: hex('#3d2417'),
  collarLit: hex('#dfd5be'),
  collarMid: hex('#b8ab92'),
  tunicLit: hex('#6b945c'),
  tunicMid: hex('#4f7348'),
  tunicDark: hex('#345232'),
  vestLit: hex('#6b945c'),
  vestMid: hex('#4f7348'),
  vestDark: hex('#345232'),
  beltLit: hex('#965d38'),
  beltMid: hex('#75472a'),
  beltDark: hex('#4f2d18'),
  buckle: hex('#e0b44c'),
  pantsLit: hex('#5e6573'),
  pantsMid: hex('#484d59'),
  pantsDark: hex('#313540'),
  bootLit: hex('#785239'),
  bootMid: hex('#5c3c28'),
  bootDark: hex('#3b2416'),
  gatherHerbLit: hex('#79cc52'),
  gatherHerbDark: hex('#438732'),
  gatherBerry: hex('#e3564b'),
  rationLit: hex('#edb968'),
  rationDark: hex('#b87d35'),
};

const FEMALE_PAL: CharacterPalette = {
  outline: OUTLINE,
  skinLit: hex('#f2bfa0'),
  skinMid: hex('#db9c7a'),
  skinDark: hex('#b57455'),
  eyeWhite: hex('#f7f4ed'),
  eyeIris: hex('#233329'),
  lipShade: hex('#c4745c'),
  hairLit: hex('#c45c38'),
  hairMid: hex('#9c4228'),
  hairDark: hex('#6e2918'),
  hairAccent: hex('#6aa652'),
  collarLit: hex('#f0e6d2'),
  collarMid: hex('#cfc2aa'),
  tunicLit: hex('#d6814f'),
  tunicMid: hex('#b8653b'),
  tunicDark: hex('#854324'),
  vestLit: hex('#4e8577'),
  vestMid: hex('#3b695e'),
  vestDark: hex('#274a42'),
  beltLit: hex('#a16843'),
  beltMid: hex('#7a4c2f'),
  beltDark: hex('#54321d'),
  buckle: hex('#e0b44c'),
  pantsLit: hex('#576152'),
  pantsMid: hex('#424a3e'),
  pantsDark: hex('#2d332a'),
  bootLit: hex('#734f38'),
  bootMid: hex('#573a29'),
  bootDark: hex('#382317'),
  gatherHerbLit: hex('#79cc52'),
  gatherHerbDark: hex('#438732'),
  gatherBerry: hex('#e3564b'),
  rationLit: hex('#edb968'),
  rationDark: hex('#b87d35'),
};

interface LimbCoord {
  rootX: number;
  rootY: number;
  midX: number;
  midY: number;
  endX: number;
  endY: number;
}

type HandProp = 'none' | 'herb' | 'ration' | 'cupped';

type AxeBladeMode =
  | 'ready'
  | 'back'
  | 'overhead'
  | 'slash'
  | 'strike'
  | 'recoil';

interface AxeSpec {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  mode: AxeBladeMode;
  behindHead?: boolean;
}

interface AdultPose {
  torsoX: number;
  torsoY: number;
  leanX: number;
  headDx: number;
  headDy: number;
  headTiltUp?: boolean;
  headTiltDown?: boolean;
  blink?: boolean;
  chew?: boolean;
  chestBreath?: number; // 0 or 1
  shoulderLift?: number; // 0 or -1
  hairTrail?: number; // 0, -1, -2
  seated?: boolean;
  farLeg: LimbCoord;
  nearLeg: LimbCoord;
  farArm: LimbCoord;
  nearArm: LimbCoord;
  prop?: HandProp;
  propX?: number;
  propY?: number;
  axe?: AxeSpec;
  stoneHatchet?: { x: number; y: number };
}

function drawLeg(
  fg: PixelGrid,
  p: CharacterPalette,
  leg: LimbCoord,
  far: boolean,
  seated = false
): void {
  const thighCol = far ? p.pantsDark : p.pantsMid;
  const thighHi = far ? p.pantsMid : p.pantsLit;
  const shinCol = far ? p.pantsDark : p.pantsMid;

  const rx = Math.round(leg.rootX);
  const ry = Math.round(leg.rootY);
  const mx = Math.round(leg.midX);
  const my = Math.round(leg.midY);
  const ex = Math.round(leg.endX);
  const ey = Math.round(leg.endY);

  // Upper thigh (2px thick)
  fg.line(rx, ry, mx, my, thighCol);
  fg.line(rx + 1, ry, mx + 1, my, thighHi);
  if (seated) {
    fg.line(rx, ry + 1, mx, my + 1, thighCol);
  }

  // Lower shin down to ankle (ey - 1)
  const ankleY = ey - 1;
  fg.line(mx, my, ex, ankleY, shinCol);
  fg.line(mx + 1, my, ex + 1, ankleY, far ? p.pantsDark : p.pantsLit);

  // Readable field boot planted at ey (toe facing right)
  const bootMain = far ? p.bootDark : p.bootMid;
  const bootTop = far ? p.bootMid : p.bootLit;
  fg.set(ex, ankleY, bootTop);
  fg.set(ex + 1, ankleY, bootTop);
  fg.set(ex, ey, far ? p.bootDark : p.bootDark);
  fg.set(ex + 1, ey, bootMain);
  fg.set(ex + 2, ey, bootMain);
}

function drawArm(
  fg: PixelGrid,
  p: CharacterPalette,
  sex: AdultSex,
  arm: LimbCoord,
  far: boolean,
  cupped = false
): void {
  const rx = Math.round(arm.rootX);
  const ry = Math.round(arm.rootY);
  const mx = Math.round(arm.midX);
  const my = Math.round(arm.midY);
  const ex = Math.round(arm.endX);
  const ey = Math.round(arm.endY);

  const sleeveDark = p.tunicDark;
  const sleeveMid = far ? p.tunicDark : p.tunicMid;
  const sleeveLit = far ? p.tunicMid : p.tunicLit;
  const skinCol = far ? p.skinDark : p.skinMid;
  const skinHi = far ? p.skinMid : p.skinLit;

  // Upper sleeve (shoulder -> elbow)
  fg.line(rx, ry, mx, my, sleeveMid);
  fg.set(rx, ry, sleeveLit);
  if (!far) {
    fg.line(rx + 1, ry, mx + 1, my, sleeveLit);
  }

  // Forearm (elbow -> wrist/hand)
  if (sex === 'female') {
    // Female wears rolled sleeves showing forearm skin
    fg.set(mx, my, sleeveDark);
    fg.line(mx, my, ex, ey, skinCol);
    if (!far) fg.set(mx, my + 1, skinHi);
  } else {
    // Male wears full woodland sleeve with oatmeal cuff
    fg.line(mx, my, ex, ey, sleeveMid);
    const cuffX = Math.round((mx + ex) * 0.5);
    const cuffY = Math.round((my + ey) * 0.5);
    fg.set(cuffX, cuffY, far ? p.collarMid : p.collarLit);
  }

  // Hand (2px crisp silhouette, or cupped palm arc)
  fg.set(ex, ey, skinHi);
  fg.set(ex + 1, ey, skinCol);
  if (!far) {
    fg.set(ex, ey - 1, skinCol);
  }
  if (cupped) {
    fg.set(ex + 1, ey - 1, skinHi);
    fg.set(ex + 2, ey - 1, skinCol);
  }
}

function drawTorso(
  fg: PixelGrid,
  p: CharacterPalette,
  sex: AdultSex,
  pose: AdultPose
): void {
  const tx = Math.round(pose.torsoX + pose.leanX * 0.45);
  const ty = Math.round(pose.torsoY + (pose.shoulderLift ?? 0));
  const lean = Math.round(pose.leanX);
  const breath = pose.chestBreath ?? 0;

  if (pose.seated) {
    // Relaxed seated torso & shoulders
    const sx = tx;
    const sy = ty;

    // Back curve
    fg.rect(sx - 2, sy + 1, 5, 4, p.tunicMid);
    fg.line(sx - 2, sy + 1, sx - 2, sy + 4, p.tunicDark);
    if (sex === 'female') {
      // Teal herbalist vest
      fg.rect(sx - 1, sy + 1, 4, 3, p.vestMid);
      fg.set(sx, sy + 1, p.vestLit);
      fg.set(sx + 1, sy + 2, p.vestLit);
      fg.set(sx + 2, sy + 3, p.vestDark);
    } else {
      // Pine woodland quilted tunic + strap
      fg.set(sx, sy + 1, p.tunicLit);
      fg.set(sx + 1, sy + 1, p.tunicLit);
      fg.set(sx + 2 + breath, sy + 2, p.tunicLit);
      fg.set(sx + 1, sy + 2, p.beltDark);
      fg.set(sx, sy + 3, p.beltMid);
    }

    // Neckline / collar
    fg.set(sx, sy, p.collarMid);
    fg.set(sx + 1, sy, p.collarLit);

    // Belt + pouch on seated hip
    fg.line(sx - 2, sy + 4, sx + 2, sy + 4, p.beltMid);
    fg.set(sx - 1, sy + 4, p.beltLit);
    fg.set(sx - 1, sy + 5, p.beltDark);
    fg.set(sx + 1, sy + 4, p.buckle);

    // Seated rump / hem
    fg.rect(sx - 2, sy + 5, 4, 2, sex === 'female' ? p.tunicDark : p.pantsMid);
    if (sex === 'female') {
      fg.set(sx, sy + 5, p.tunicMid);
      fg.set(sx + 1, sy + 5, p.tunicLit);
    }
    return;
  }

  // Standing / walking / sprinting / crouching torso
  // Upper shoulder & chest block (shifted subtly by lean at shoulder top)
  const topX = tx + Math.round(lean * 0.5);
  const midX = tx + Math.round(lean * 0.25);

  // Main tunic/vest core (rows ty..ty+5)
  fg.rect(topX - 2, ty, 6, 2, sex === 'female' ? p.vestMid : p.tunicMid);
  fg.rect(midX - 2, ty + 2, 6, 2, sex === 'female' ? p.vestMid : p.tunicMid);

  if (sex === 'male') {
    // Oatmeal collar at top of chest
    fg.set(topX, ty, p.collarLit);
    fg.set(topX + 1, ty, p.collarLit);
    fg.set(topX + 2, ty, p.collarMid);

    // Quilted highlights + diagonal leather baldric strap
    fg.set(topX - 1, ty, p.tunicLit);
    fg.set(topX - 1, ty + 1, p.tunicLit);
    fg.set(midX + 2 + breath, ty + 1, p.tunicLit);
    fg.set(midX + 2 + breath, ty + 2, p.tunicLit);
    fg.set(midX - 2, ty + 1, p.tunicDark);
    fg.set(midX - 2, ty + 2, p.tunicDark);
    fg.set(topX, ty + 1, p.beltMid);
    fg.set(midX + 1, ty + 2, p.beltDark);
    fg.set(midX + 2, ty + 3, p.beltMid);
  } else {
    // Female: cream neckline + sculpted forest-teal vest + tunic flare
    fg.set(topX, ty, p.collarLit);
    fg.set(topX + 1, ty, p.collarMid);
    fg.set(topX - 1, ty, p.tunicMid); // shoulder cap
    fg.set(topX - 1, ty + 1, p.vestLit);
    fg.set(topX + 2 + breath, ty + 1, p.vestLit);
    fg.set(midX + 2 + breath, ty + 2, p.vestLit);
    fg.set(midX - 2, ty + 2, p.vestDark);
    fg.set(midX, ty + 3, p.vestDark);
  }

  // Waist belt + brass buckle + visible hip forage pouch (ty + 4)
  const beltY = ty + 4;
  fg.line(tx - 2, beltY, tx + 3, beltY, p.beltMid);
  fg.set(tx + 2, beltY, p.buckle);
  fg.set(tx + 3, beltY, p.beltDark);
  // Hip forage pouch on near hip
  fg.set(tx - 1, beltY, p.beltLit);
  fg.set(tx, beltY, p.beltLit);
  fg.set(tx - 1, beltY + 1, p.beltDark);
  fg.set(tx, beltY + 1, p.beltMid);

  // Tunic hem (ty + 5)
  const hemY = ty + 5;
  if (sex === 'female') {
    // Flared rust-terracotta tunic skirt hem
    fg.line(tx - 2, hemY, tx + 3, hemY, p.tunicMid);
    fg.set(tx + 1, hemY, p.tunicLit);
    fg.set(tx + 2, hemY, p.tunicLit);
    fg.set(tx - 2, hemY, p.tunicDark);
    fg.line(tx - 2, hemY + 1, tx + 3, hemY + 1, p.tunicDark);
    fg.set(tx + 1, hemY + 1, p.tunicMid);
    fg.set(tx + 2, hemY + 1, p.tunicMid);
  } else {
    // Crisp woodland tunic lower edge
    fg.line(tx - 2, hemY, tx + 3, hemY, p.tunicDark);
    fg.set(tx + 1, hemY, p.tunicMid);
    fg.set(tx + 2, hemY, p.tunicMid);
  }
}

function drawHead(
  fg: PixelGrid,
  p: CharacterPalette,
  sex: AdultSex,
  pose: AdultPose,
  aged = false
): void {
  const hx = Math.round(11 + pose.leanX + pose.headDx);
  const hy = Math.round(pose.torsoY - 8 + pose.headDy);
  const trail = pose.hairTrail ?? 0;

  // Chin separation shadow row at bottom of face (hy + 7)
  // Head interior spans y = hy .. hy + 6 (7px tall + 1px neck shadow)
  // Face core (hx-2 .. hx+3, hy+2 .. hy+6)
  fg.rect(hx - 2, hy + 2, 6, 4, p.skinMid);
  fg.rect(hx - 1, hy + 2, 4, 3, p.skinLit);

  // Back of head / ear / side hair base
  fg.set(hx - 2, hy + 3, p.skinMid); // ear
  fg.set(hx - 2, hy + 4, p.skinDark);

  // Nose tip on right profile (at lower eye row hy + 4)
  const noseY = pose.headTiltUp ? hy + 3 : pose.headTiltDown ? hy + 5 : hy + 4;
  fg.set(hx + 4, noseY, p.skinMid);
  fg.set(hx + 3, hy + 4, p.skinLit);

  // Eye block (Terraria-style crisp 2x2 high-contrast eye at hy+3..hy+4)
  const eyeTopY = pose.headTiltDown ? hy + 4 : hy + 3;
  const eyeBotY = eyeTopY + 1;
  if (pose.blink) {
    fg.set(hx + 2, eyeBotY, p.hairDark);
    fg.set(hx + 3, eyeBotY, p.skinDark);
  } else {
    fg.set(hx + 2, eyeTopY, p.eyeWhite);
    fg.set(hx + 3, eyeTopY, p.eyeIris);
    fg.set(hx + 2, eyeBotY, p.eyeWhite);
    fg.set(hx + 3, eyeBotY, p.eyeIris);
  }

  // Subtle elder facial age lines (crow's-foot / weathered cheek crease)
  if (aged) {
    fg.set(hx + 1, eyeBotY, p.skinDark);
    if (sex === 'female') {
      fg.set(hx, hy + 5, p.skinDark);
    }
  }

  // Mouth / jawline / adult distinction
  if (sex === 'male') {
    // Neat adult woodland beard & mustache framing lower jaw
    fg.set(hx + 2, hy + 5, p.lipShade);
    fg.set(hx + 3, hy + 5, p.skinMid);
    fg.set(hx - 2, hy + 5, p.hairDark);
    fg.set(hx - 1, hy + 5, p.hairMid);
    fg.set(hx, hy + 5, p.hairMid);
    fg.set(hx + 1, hy + 5, p.hairMid);
    const jawY = pose.chew ? hy + 7 : hy + 6;
    fg.line(hx - 1, hy + 6, hx + 3, hy + 6, p.hairMid);
    fg.set(hx - 1, hy + 6, p.hairDark);
    fg.set(hx + 2, jawY, p.hairDark);
    if (pose.chew) {
      fg.set(hx + 1, hy + 6, p.skinMid);
    }
    // Neck/chin shadow line
    fg.line(hx - 1, hy + 7, hx + 2, hy + 7, p.outline);
  } else {
    // Female clean jawline, soft blush/lip, subtle chin shadow
    fg.set(hx + 1, hy + 5, p.skinLit);
    fg.set(hx + 2, hy + 5, p.lipShade);
    fg.set(hx + 3, hy + 5, p.skinMid);
    const jawY = pose.chew ? hy + 7 : hy + 6;
    fg.line(hx - 1, hy + 6, hx + 2, hy + 6, p.skinDark);
    fg.set(hx + 1, hy + 6, p.skinMid);
    if (pose.chew) {
      fg.set(hx + 2, jawY, p.skinDark);
    }
    fg.line(hx - 1, hy + 7, hx + 2, hy + 7, p.outline);
  }

  // Distinct Hairstyles
  if (sex === 'male') {
    // Swept, layered chestnut hair with forelock and sideburn
    fg.line(hx - 2, hy, hx + 3, hy, p.hairMid);
    fg.line(hx - 1, hy, hx + 2, hy, p.hairLit);
    fg.line(hx - 3, hy + 1, hx + 4, hy + 1, p.hairMid);
    fg.line(hx - 1, hy + 1, hx + 2, hy + 1, p.hairLit);
    fg.set(hx + 4, hy + 1, p.hairLit); // swept forelock highlight
    fg.line(hx - 4, hy + 2, hx + 4, hy + 2, p.hairMid);
    fg.set(hx - 4, hy + 2, p.hairDark);
    fg.set(hx + 1, hy + 2, p.hairLit);
    fg.set(hx + 2, hy + 2, p.hairDark); // interior brow contrast
    fg.set(hx + 3, hy + 2, p.hairDark);
    // Nape & sideburn framing ear
    fg.line(hx - 4 + Math.min(0, trail), hy + 3, hx - 3, hy + 3, p.hairDark);
    fg.set(hx - 3, hy + 4, p.hairDark);
    fg.set(hx - 3, hy + 5, p.hairMid);
    if (trail < 0) {
      fg.set(hx - 4 + trail, hy + 2, p.hairDark);
    }
  } else {
    // Auburn parted hair with soft temple waves, green hair tie & back braid
    fg.line(hx - 2, hy, hx + 3, hy, p.hairMid);
    fg.line(hx - 1, hy, hx + 2, hy, p.hairLit);
    fg.line(hx - 3, hy + 1, hx + 4, hy + 1, p.hairMid);
    fg.line(hx - 2, hy + 1, hx + 1, hy + 1, p.hairLit);
    fg.set(hx + 3, hy + 1, p.hairLit);
    // Parted bangs over brow
    fg.line(hx - 4, hy + 2, hx + 3, hy + 2, p.hairMid);
    fg.set(hx - 4, hy + 2, p.hairDark);
    fg.set(hx - 1, hy + 2, p.hairLit);
    fg.set(hx + 2, hy + 2, p.hairDark); // lash/brow frame
    fg.set(hx + 3, hy + 2, p.hairDark);
    // Side sweep & hair ribbon
    fg.set(hx - 4, hy + 3, p.hairDark);
    fg.set(hx - 3, hy + 3, p.hairMid);
    fg.set(hx - 3, hy + 4, p.hairMid);
    fg.set(hx - 4, hy + 4, p.hairAccent); // green woodland hair ribbon
    // Braided tail trailing behind shoulder
    const bx = hx - 4 + trail;
    fg.set(bx, hy + 5, p.hairMid);
    fg.set(bx - 1, hy + 5, p.hairDark);
    fg.set(bx, hy + 6, p.hairLit);
    fg.set(bx - 1, hy + 6, p.hairDark);
    fg.set(bx, hy + 7, p.hairMid);
    fg.set(bx + Math.round(trail * 0.5), hy + 8, p.hairDark);
    fg.set(bx + Math.round(trail * 0.5), hy + 9, p.hairMid);
  }
}

function drawBackBraidUnderlay(
  fg: PixelGrid,
  p: CharacterPalette,
  sex: AdultSex,
  pose: AdultPose
): void {
  if (sex !== 'female') return;
  const hx = Math.round(11 + pose.leanX + pose.headDx);
  const hy = Math.round(pose.torsoY - 8 + pose.headDy);
  const trail = pose.hairTrail ?? 0;
  const bx = hx - 4 + trail;
  // Ensures braid reads cleanly behind shoulder even if arms swing
  fg.set(bx, hy + 6, p.hairMid);
  fg.set(bx - 1, hy + 7, p.hairDark);
  fg.set(bx, hy + 8, p.hairLit);
}

function drawHandProp(
  fg: PixelGrid,
  p: CharacterPalette,
  pose: AdultPose
): void {
  if (!pose.prop || pose.prop === 'none' || pose.prop === 'cupped') return;
  const px = Math.round(pose.propX ?? pose.nearArm.endX);
  const py = Math.round(pose.propY ?? pose.nearArm.endY);

  if (pose.prop === 'herb') {
    // Crisp 2x2 gathered herb sprig + tiny berry
    fg.set(px + 1, py, p.gatherHerbDark);
    fg.set(px + 1, py - 1, p.gatherHerbLit);
    fg.set(px + 2, py - 1, p.gatherBerry);
    fg.set(px, py - 1, p.gatherHerbLit);
  } else if (pose.prop === 'ration') {
    // Small forage ration / bread-berry bite
    fg.set(px + 1, py, p.rationDark);
    fg.set(px + 1, py - 1, p.rationLit);
    fg.set(px, py - 1, p.rationLit);
  }
}

const AXE_HAFT_DARK = hex('#59391f');
const AXE_HAFT_MID = hex('#875c36');
const AXE_HAFT_LIT = hex('#b58457');
const AXE_STEEL_DARK = hex('#495261');
const AXE_STEEL_MID = hex('#6d788a');
const AXE_STEEL_LIT = hex('#9ca8ba');
const AXE_STEEL_EDGE = hex('#d8e2eb');

const HATCHET_TWINE_LIT = hex('#d4b475');
const HATCHET_TWINE_DARK = hex('#9e744b');
const HATCHET_STONE_DARK = hex('#51596b');
const HATCHET_STONE_MID = hex('#737d91');
const HATCHET_STONE_LIT = hex('#99a4b8');
const HATCHET_STONE_HI = hex('#c7d0e0');

function drawStoneHatchetProp(
  fg: PixelGrid,
  gripX: number,
  gripY: number
): void {
  // Matches item_stone_hatchet exact silhouette & palette (base grip = (9, 14))
  const dx = Math.round(gripX) - 9;
  const dy = Math.round(gripY) - 14;

  // Short 2px-thick wooden handle
  fg.set(7 + dx, 16 + dy, AXE_HAFT_DARK);
  fg.set(8 + dx, 16 + dy, AXE_HAFT_MID);
  fg.set(8 + dx, 15 + dy, AXE_HAFT_MID);
  fg.set(9 + dx, 15 + dy, AXE_HAFT_DARK);
  fg.set(9 + dx, 14 + dy, AXE_HAFT_LIT);
  fg.set(10 + dx, 14 + dy, AXE_HAFT_DARK);
  fg.set(10 + dx, 13 + dy, AXE_HAFT_MID);
  fg.set(11 + dx, 13 + dy, AXE_HAFT_DARK);
  fg.set(11 + dx, 12 + dy, AXE_HAFT_LIT);
  fg.set(12 + dx, 12 + dy, AXE_HAFT_DARK);
  fg.set(12 + dx, 11 + dy, AXE_HAFT_MID);

  // Compact chipped stone wedge head
  fg.set(10 + dx, 9 + dy, HATCHET_STONE_DARK);
  fg.set(11 + dx, 9 + dy, HATCHET_STONE_MID);
  fg.set(11 + dx, 10 + dy, HATCHET_STONE_MID);
  fg.set(12 + dx, 8 + dy, HATCHET_STONE_MID);
  fg.set(12 + dx, 9 + dy, HATCHET_STONE_MID);
  fg.set(13 + dx, 8 + dy, HATCHET_STONE_LIT);
  fg.set(13 + dx, 9 + dy, HATCHET_STONE_LIT);
  fg.set(13 + dx, 10 + dy, HATCHET_STONE_MID);
  fg.set(14 + dx, 8 + dy, HATCHET_STONE_LIT);
  fg.set(14 + dx, 9 + dy, HATCHET_STONE_LIT);
  fg.set(14 + dx, 10 + dy, HATCHET_STONE_LIT);
  fg.set(14 + dx, 11 + dy, HATCHET_STONE_DARK);
  fg.set(15 + dx, 7 + dy, HATCHET_STONE_LIT);
  fg.set(15 + dx, 8 + dy, HATCHET_STONE_HI);
  fg.set(15 + dx, 9 + dy, HATCHET_STONE_HI);
  fg.set(15 + dx, 10 + dy, HATCHET_STONE_LIT);
  fg.set(15 + dx, 11 + dy, HATCHET_STONE_DARK);
  fg.set(16 + dx, 8 + dy, HATCHET_STONE_HI);
  fg.set(16 + dx, 9 + dy, HATCHET_STONE_HI);
  fg.set(16 + dx, 10 + dy, HATCHET_STONE_HI);
  fg.set(16 + dx, 11 + dy, HATCHET_STONE_MID);

  // Twine socket lashing
  fg.set(11 + dx, 11 + dy, HATCHET_TWINE_LIT);
  fg.set(12 + dx, 10 + dy, HATCHET_TWINE_LIT);
  fg.set(12 + dx, 11 + dy, HATCHET_TWINE_DARK);
  fg.set(13 + dx, 10 + dy, HATCHET_TWINE_DARK);
}

function drawAxe(fg: PixelGrid, axe?: AxeSpec): void {
  if (!axe) return;
  const x0 = Math.round(axe.x0);
  const y0 = Math.round(axe.y0);
  const x1 = Math.round(axe.x1);
  const y1 = Math.round(axe.y1);

  // Wooden ash haft
  fg.line(x0, y0, x1, y1, AXE_HAFT_MID);
  fg.set(x0, y0, AXE_HAFT_DARK);
  const midX = Math.round((x0 + x1) * 0.5);
  const midY = Math.round((y0 + y1) * 0.5);
  fg.set(midX, midY, AXE_HAFT_LIT);

  // Crisp steel axe head anchored at (x1, y1)
  switch (axe.mode) {
    case 'ready': {
      fg.set(x1, y1, AXE_STEEL_DARK);
      fg.set(x1, y1 - 1, AXE_STEEL_MID);
      fg.set(x1 + 1, y1 - 1, AXE_STEEL_LIT);
      fg.set(x1 + 1, y1, AXE_STEEL_LIT);
      fg.set(x1 + 2, y1 - 1, AXE_STEEL_EDGE);
      fg.set(x1 + 2, y1, AXE_STEEL_EDGE);
      fg.set(x1 + 1, y1 + 1, AXE_STEEL_MID);
      break;
    }
    case 'back': {
      fg.set(x1, y1, AXE_STEEL_DARK);
      fg.set(x1 - 1, y1, AXE_STEEL_MID);
      fg.set(x1 - 1, y1 - 1, AXE_STEEL_LIT);
      fg.set(x1 - 1, y1 + 1, AXE_STEEL_LIT);
      fg.set(x1 - 2, y1 - 1, AXE_STEEL_EDGE);
      fg.set(x1 - 2, y1, AXE_STEEL_EDGE);
      fg.set(x1 - 2, y1 + 1, AXE_STEEL_LIT);
      break;
    }
    case 'overhead': {
      fg.set(x1, y1, AXE_STEEL_DARK);
      fg.set(x1 + 1, y1, AXE_STEEL_MID);
      fg.set(x1 + 1, y1 - 1, AXE_STEEL_LIT);
      fg.set(x1 + 2, y1 - 1, AXE_STEEL_EDGE);
      fg.set(x1 + 2, y1, AXE_STEEL_EDGE);
      fg.set(x1 + 1, y1 + 1, AXE_STEEL_MID);
      break;
    }
    case 'slash': {
      fg.set(x1, y1, AXE_STEEL_DARK);
      fg.set(x1 + 1, y1, AXE_STEEL_MID);
      fg.set(x1 + 1, y1 - 1, AXE_STEEL_LIT);
      fg.set(x1 + 1, y1 + 1, AXE_STEEL_LIT);
      fg.set(x1 + 2, y1, AXE_STEEL_EDGE);
      fg.set(x1 + 2, y1 + 1, AXE_STEEL_EDGE);
      fg.set(x1 + 2, y1 + 2, AXE_STEEL_LIT);
      break;
    }
    case 'strike': {
      // Impact at waist height (y = 14..17), blade biting forward-right
      fg.set(x1, y1, AXE_STEEL_DARK);
      fg.set(x1, y1 - 1, AXE_STEEL_MID);
      fg.set(x1 + 1, y1 - 1, AXE_STEEL_LIT);
      fg.set(x1 + 1, y1, AXE_STEEL_LIT);
      fg.set(x1 + 1, y1 + 1, AXE_STEEL_MID);
      fg.set(x1 + 2, y1 - 1, AXE_STEEL_EDGE);
      fg.set(x1 + 2, y1, AXE_STEEL_EDGE);
      fg.set(x1 + 2, y1 + 1, AXE_STEEL_EDGE);
      break;
    }
    case 'recoil': {
      fg.set(x1, y1, AXE_STEEL_DARK);
      fg.set(x1 + 1, y1, AXE_STEEL_MID);
      fg.set(x1 + 1, y1 - 1, AXE_STEEL_LIT);
      fg.set(x1 + 1, y1 + 1, AXE_STEEL_LIT);
      fg.set(x1 + 2, y1, AXE_STEEL_EDGE);
      fg.set(x1 + 2, y1 + 1, AXE_STEEL_EDGE);
      break;
    }
  }
}

function renderAdultPose(
  sex: AdultSex,
  pose: AdultPose,
  paletteOverride?: CharacterPalette,
  aged = false
): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = paletteOverride ?? (sex === 'male' ? MALE_PAL : FEMALE_PAL);
  const isCupped = pose.prop === 'cupped';

  // 1. Far arm behind torso
  drawArm(fg, p, sex, pose.farArm, true, isCupped);

  // 2. Far leg behind near leg
  drawLeg(fg, p, pose.farLeg, true, pose.seated);

  // 3. Female braid underlay
  drawBackBraidUnderlay(fg, p, sex, pose);

  // 4. Torso, collar, belt & pouch
  drawTorso(fg, p, sex, pose);

  // 5. Near leg
  drawLeg(fg, p, pose.nearLeg, false, pose.seated);

  // Axe behind head during over-shoulder wind-up
  if (pose.axe?.behindHead) {
    drawAxe(fg, pose.axe);
  }

  // 6. Head, face & hairstyle
  drawHead(fg, p, sex, pose, aged);

  // Axe in front of torso/head during ready stance, swing, impact & recovery
  if (pose.axe && !pose.axe.behindHead) {
    drawAxe(fg, pose.axe);
  }

  // Finished stone hatchet lifted in hand (crafted pose)
  if (pose.stoneHatchet) {
    drawStoneHatchetProp(fg, pose.stoneHatchet.x, pose.stoneHatchet.y);
  }

  // 7. Near arm in foreground + collected/eaten prop
  drawArm(fg, p, sex, pose.nearArm, false, isCupped);
  drawHandProp(fg, p, pose);

  // 8. Crisp 1px dark silhouette outline
  fg.outline(p.outline);
  return fg.toCanvas();
}

function makeNeutralPose(frame = 0): AdultPose {
  const inhale = frame >= 5 && frame <= 10;
  const shoulderLift = frame >= 6 && frame <= 8 ? -1 : 0;
  const blink = frame === 12 || frame === 13;

  return {
    torsoX: 11,
    torsoY: 11,
    leanX: 0,
    headDx: 0,
    headDy: 0,
    blink,
    chestBreath: inhale ? 1 : 0,
    shoulderLift,
    hairTrail: 0,
    farLeg: {
      rootX: 12,
      rootY: 17,
      midX: 12,
      midY: 19,
      endX: 12,
      endY: 21,
    },
    nearLeg: {
      rootX: 9,
      rootY: 17,
      midX: 9,
      midY: 19,
      endX: 9,
      endY: 21,
    },
    farArm: {
      rootX: 14,
      rootY: 11 + shoulderLift,
      midX: 14,
      midY: 14 + shoulderLift,
      endX: 14,
      endY: 16,
    },
    nearArm: {
      rootX: 8,
      rootY: 11 + shoulderLift,
      midX: 8,
      midY: 14 + shoulderLift,
      endX: 8,
      endY: 16,
    },
  };
}

function buildRoamPose(frame: number): AdultPose {
  // Relaxed 16-frame 2-step walk cycle
  const t = (frame / 16) * Math.PI * 2;
  const bob = -Math.round(Math.abs(Math.cos(t)) * 0.8);

  const nearSwing = Math.sin(t);
  const farSwing = Math.sin(t + Math.PI);
  const nearLift = Math.max(0, Math.cos(t));
  const farLift = Math.max(0, Math.cos(t + Math.PI));

  const nearFootX = 10 + Math.round(nearSwing * 2.4);
  const farFootX = 11 + Math.round(farSwing * 2.4);
  const nearFootY = 21 - Math.round(nearLift * 1.3);
  const farFootY = 21 - Math.round(farLift * 1.3);

  const nearHandX = 9 + Math.round(farSwing * 2.3);
  const farHandX = 14 + Math.round(nearSwing * 2.3);
  const nearHandY = 16 + bob - Math.round(Math.abs(farSwing) * 0.7);
  const farHandY = 16 + bob - Math.round(Math.abs(nearSwing) * 0.7);

  return {
    torsoX: 11,
    torsoY: 11 + bob,
    leanX: 0,
    headDx: 0,
    headDy: 0,
    blink: frame === 10,
    hairTrail: Math.abs(nearSwing) > 0.6 ? -1 : 0,
    farLeg: {
      rootX: 12,
      rootY: 17 + bob,
      midX: Math.round((12 + farFootX) * 0.5 + 0.4),
      midY: 19 + bob,
      endX: farFootX,
      endY: farFootY,
    },
    nearLeg: {
      rootX: 9,
      rootY: 17 + bob,
      midX: Math.round((9 + nearFootX) * 0.5 + 0.4),
      midY: 19 + bob,
      endX: nearFootX,
      endY: nearFootY,
    },
    farArm: {
      rootX: 14,
      rootY: 11 + bob,
      midX: Math.round((14 + farHandX) * 0.5),
      midY: 14 + bob,
      endX: farHandX,
      endY: farHandY,
    },
    nearArm: {
      rootX: 8,
      rootY: 11 + bob,
      midX: Math.round((8 + nearHandX) * 0.5),
      midY: 14 + bob,
      endX: nearHandX,
      endY: nearHandY,
    },
  };
}

function buildRestPose(frame: number): AdultPose {
  // Seated recovery pose anchored to ground at y=21, slow deep breathing
  const inhale = frame >= 4 && frame <= 10;
  const shoulderLift = frame >= 5 && frame <= 9 ? -1 : 0;
  const restEyes = frame >= 6 && frame <= 11;

  return {
    torsoX: 10,
    torsoY: 15,
    leanX: 1,
    headDx: 0,
    headDy: 0,
    headTiltDown: true,
    blink: restEyes,
    chestBreath: inhale ? 1 : 0,
    shoulderLift,
    hairTrail: 0,
    seated: true,
    farLeg: {
      rootX: 11,
      rootY: 20,
      midX: 14,
      midY: 19,
      endX: 15,
      endY: 21,
    },
    nearLeg: {
      rootX: 9,
      rootY: 20,
      midX: 12,
      midY: 19,
      endX: 13,
      endY: 21,
    },
    farArm: {
      rootX: 13,
      rootY: 16 + shoulderLift,
      midX: 14,
      midY: 18,
      endX: 14,
      endY: 19,
    },
    nearArm: {
      rootX: 8,
      rootY: 16 + shoulderLift,
      midX: 9,
      midY: 18,
      endX: 12,
      endY: 18,
    },
  };
}

function buildFleePose(frame: number): AdultPose {
  // Panicked sprint: 2 rapid sprint cycles in 16 frames, forward lean, high knee drive, pumping arms
  const t = ((frame % 8) / 8) * Math.PI * 2;
  const bound = -Math.round(Math.abs(Math.sin(t)) * 1.4);
  const torsoY = 12 + bound;

  const nearSwing = Math.sin(t);
  const farSwing = Math.sin(t + Math.PI);
  const nearLift = Math.max(0, Math.cos(t));
  const farLift = Math.max(0, Math.cos(t + Math.PI));

  const nearFootX = 10 + Math.round(nearSwing * 3.6);
  const farFootX = 11 + Math.round(farSwing * 3.6);
  const nearFootY = 21 - Math.round(nearLift * 2.6);
  const farFootY = 21 - Math.round(farLift * 2.6);

  // Compact bent pumping elbows driving opposite the stride (always connected to shoulders)
  const nearArmDir = farSwing;
  const farArmDir = nearSwing;
  const nearElbowX = 9 + Math.round(nearArmDir * 1.6);
  const nearHandX =
    nearArmDir >= 0
      ? nearElbowX + 2 + Math.round(nearArmDir * 1.4)
      : nearElbowX - 1;
  const nearHandY = torsoY + (nearArmDir > 0.2 ? 1 : 3);

  const farElbowX = 15 + Math.round(farArmDir * 1.2);
  const farHandX =
    farArmDir >= 0 ? farElbowX + 2 : farElbowX;
  const farHandY = torsoY + (farArmDir > 0.2 ? 1 : 3);

  return {
    torsoX: 11,
    torsoY,
    leanX: 2,
    headDx: 0,
    headDy: 1,
    blink: false,
    hairTrail: -2,
    farLeg: {
      rootX: 12,
      rootY: 17 + bound,
      midX: Math.round((12 + farFootX) * 0.5 + (farLift > 0.3 ? 1.5 : 0)),
      midY: 19 + bound - Math.round(farLift * 1.2),
      endX: farFootX,
      endY: farFootY,
    },
    nearLeg: {
      rootX: 9,
      rootY: 17 + bound,
      midX: Math.round((9 + nearFootX) * 0.5 + (nearLift > 0.3 ? 1.5 : 0)),
      midY: 19 + bound - Math.round(nearLift * 1.2),
      endX: nearFootX,
      endY: nearFootY,
    },
    farArm: {
      rootX: 15,
      rootY: torsoY,
      midX: farElbowX,
      midY: torsoY + 2,
      endX: farHandX,
      endY: farHandY,
    },
    nearArm: {
      rootX: 9,
      rootY: torsoY,
      midX: nearElbowX,
      midY: torsoY + 2,
      endX: nearHandX,
      endY: nearHandY,
    },
  };
}

function buildGatherPose(frame: number): AdultPose {
  // One-shot: reach toward low vegetation, pluck/collect food, bring back to pouch/body, return to neutral
  if (frame === 0 || frame === 15) return makeNeutralPose(0);

  if (frame === 1) {
    return {
      ...makeNeutralPose(0),
      torsoY: 12,
      leanX: 1,
      headDy: 0,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 13, endY: 21 },
      nearArm: { rootX: 9, rootY: 12, midX: 11, midY: 15, endX: 12, endY: 16 },
      farArm: { rootX: 14, rootY: 12, midX: 15, midY: 15, endX: 16, endY: 16 },
    };
  }
  if (frame === 2) {
    return {
      ...makeNeutralPose(0),
      torsoY: 13,
      leanX: 2,
      headDy: 0,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 14, midY: 19, endX: 14, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 15, rootY: 13, midX: 17, midY: 16, endX: 18, endY: 18 },
      nearArm: { rootX: 10, rootY: 13, midX: 13, midY: 16, endX: 15, endY: 18 },
    };
  }
  if (frame === 3 || frame === 4) {
    // Low reach into vegetation
    const reach = frame === 4 ? 1 : 0;
    return {
      ...makeNeutralPose(0),
      torsoY: 14,
      leanX: 2,
      headDx: 1,
      headDy: 0,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 14, midY: 19, endX: 14, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 15, rootY: 14, midX: 17, midY: 17, endX: 18 + reach, endY: 20 },
      nearArm: { rootX: 10, rootY: 14, midX: 14, midY: 17, endX: 17 + reach, endY: 19 },
    };
  }
  if (frame === 5 || frame === 6) {
    // Pluck food from low vegetation
    const pull = frame === 6 ? -1 : 0;
    return {
      ...makeNeutralPose(0),
      torsoY: 14,
      leanX: 2,
      headDx: 1,
      headDy: 0,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 14, midY: 19, endX: 14, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 15, rootY: 14, midX: 16, midY: 17, endX: 17 + pull, endY: 19 + pull },
      nearArm: { rootX: 10, rootY: 14, midX: 14, midY: 17, endX: 17 + pull, endY: 19 + pull },
      prop: 'herb',
      propX: 17 + pull,
      propY: 19 + pull,
    };
  }
  if (frame === 7 || frame === 8) {
    // Straighten partway while bringing collected food back toward body
    const lift = frame === 8 ? 1 : 0;
    return {
      ...makeNeutralPose(0),
      torsoY: 13 - lift,
      leanX: 2 - lift,
      headDy: 0,
      farLeg: { rootX: 12, rootY: 18, midX: 14 - lift, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 13 - lift, midX: 15, midY: 16 - lift, endX: 15, endY: 17 - lift },
      nearArm: { rootX: 10 - lift, rootY: 13 - lift, midX: 12, midY: 16 - lift, endX: 14 - lift, endY: 17 - lift },
      prop: 'herb',
      propX: 14 - lift,
      propY: 17 - lift,
    };
  }
  if (frame === 9 || frame === 10) {
    // Stand upright holding gathered food near chest/pouch
    const tuck = frame === 10 ? 1 : 0;
    return {
      ...makeNeutralPose(0),
      torsoY: 11,
      leanX: 0,
      farLeg: { rootX: 12, rootY: 17, midX: 12, midY: 19, endX: 12, endY: 21 },
      nearArm: { rootX: 8, rootY: 11, midX: 10, midY: 14, endX: 12 - tuck, endY: 15 + tuck },
      prop: 'herb',
      propX: 12 - tuck,
      propY: 15 + tuck,
    };
  }
  if (frame === 11 || frame === 12) {
    // Stow food into hip forage pouch
    return {
      ...makeNeutralPose(0),
      blink: frame === 12,
      nearArm: { rootX: 8, rootY: 11, midX: 9, midY: 14, endX: 11, endY: 16 },
      prop: frame === 11 ? 'herb' : 'none',
      propX: 11,
      propY: 16,
    };
  }
  // 13..14 settle back to neutral
  return {
    ...makeNeutralPose(0),
    blink: frame === 14,
    nearArm: {
      rootX: 8,
      rootY: 11,
      midX: 8,
      midY: 14,
      endX: frame === 13 ? 10 : 9,
      endY: 16,
    },
  };
}

function buildEatPose(frame: number): AdultPose {
  // One-shot: feet planted, reach hip pouch, lift food to mouth, bite/chew, lower hand
  if (frame === 0 || frame === 15) return makeNeutralPose(0);

  if (frame === 1 || frame === 2) {
    // Reach back/down to hip pouch on belt
    return {
      ...makeNeutralPose(0),
      headTiltDown: frame === 2,
      nearArm: {
        rootX: 8,
        rootY: 11,
        midX: 8,
        midY: 14,
        endX: frame === 1 ? 9 : 11,
        endY: 16,
      },
    };
  }
  if (frame === 3) {
    // Draw ration from belt pouch
    return {
      ...makeNeutralPose(0),
      nearArm: { rootX: 8, rootY: 11, midX: 10, midY: 14, endX: 12, endY: 15 },
      prop: 'ration',
      propX: 12,
      propY: 15,
    };
  }
  if (frame === 4 || frame === 5) {
    // Lift ration upward toward mouth
    const step = frame === 5 ? 1 : 0;
    return {
      ...makeNeutralPose(0),
      nearArm: {
        rootX: 8,
        rootY: 11,
        midX: 11,
        midY: 14 - step,
        endX: 14 + step,
        endY: 13 - step * 2,
      },
      prop: 'ration',
      propX: 14 + step,
      propY: 13 - step * 2,
    };
  }
  if (frame === 6 || frame === 7) {
    // Bring food to mouth & bite
    return {
      ...makeNeutralPose(0),
      headTiltUp: frame === 6,
      blink: frame === 7,
      nearArm: { rootX: 8, rootY: 11, midX: 11, midY: 12, endX: 14, endY: 9 },
      prop: 'ration',
      propX: 14,
      propY: 9,
    };
  }
  if (frame >= 8 && frame <= 11) {
    // Chew visibly while lowering hand smoothly
    const drop = frame - 8; // 0..3
    return {
      ...makeNeutralPose(0),
      chew: frame === 8 || frame === 10,
      blink: frame === 10 || frame === 11,
      nearArm: {
        rootX: 8,
        rootY: 11,
        midX: 10 - Math.min(2, drop),
        midY: 13 + Math.min(1, drop),
        endX: 13 - drop,
        endY: 12 + drop,
      },
    };
  }
  // 12..14 lower hand back to neutral side
  const settle = frame - 12; // 0..2
  return {
    ...makeNeutralPose(0),
    nearArm: {
      rootX: 8,
      rootY: 11,
      midX: 8,
      midY: 14,
      endX: Math.max(8, 10 - settle),
      endY: 16,
    },
  };
}

function buildDrinkPose(frame: number): AdultPose {
  // One-shot: crouch at bank (feet planted, never step into water), scoop with cupped hands, sip, return (NO water drawn)
  if (frame === 0 || frame === 15) return makeNeutralPose(0);

  if (frame === 1 || frame === 2) {
    // Lower into shallow crouch while keeping feet planted on bank
    const depth = frame === 2 ? 1 : 0;
    return {
      ...makeNeutralPose(0),
      torsoY: 12 + depth,
      leanX: 1,
      headDy: 0,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 12 + depth, midX: 15, midY: 15 + depth, endX: 16, endY: 17 + depth },
      nearArm: { rootX: 9, rootY: 12 + depth, midX: 11, midY: 15 + depth, endX: 13 + depth, endY: 17 + depth },
    };
  }
  if (frame >= 3 && frame <= 5) {
    // Low crouch scoop arc with cupped hands (no water pixels)
    const scoopStep = frame - 3; // 0, 1, 2
    const handX = frame === 3 ? 16 : frame === 4 ? 17 : 16;
    const handY = frame === 3 ? 19 : frame === 4 ? 19 : 17;
    return {
      ...makeNeutralPose(0),
      torsoY: 14,
      leanX: 2,
      headDx: 1,
      headDy: 0,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 20, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 15, rootY: 14, midX: 16, midY: 17, endX: handX + 1, endY: handY },
      nearArm: { rootX: 10, rootY: 14, midX: 13 + Math.min(1, scoopStep), midY: 17, endX: handX, endY: handY },
      prop: 'cupped',
    };
  }
  if (frame === 6 || frame === 7) {
    // Rise smoothly while lifting cupped hands toward mouth
    const rise = frame === 7 ? 1 : 0;
    return {
      ...makeNeutralPose(0),
      torsoY: 13 - rise,
      leanX: 1,
      headDy: 0,
      farLeg: { rootX: 12, rootY: 18 - rise, midX: 13, midY: 19, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18 - rise, midX: 10, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 13 - rise, midX: 15, midY: 14 - rise, endX: 15, endY: 13 - rise * 2 },
      nearArm: { rootX: 9, rootY: 13 - rise, midX: 12, midY: 14 - rise, endX: 14, endY: 13 - rise * 2 },
      prop: 'cupped',
    };
  }
  if (frame >= 8 && frame <= 11) {
    // Sip from cupped hands at mouth, head tilts gently up
    const tilt = frame === 9 || frame === 10;
    return {
      ...makeNeutralPose(0),
      torsoY: 11,
      leanX: 0,
      headTiltUp: tilt,
      blink: tilt,
      farArm: { rootX: 14, rootY: 11, midX: 15, midY: 12, endX: 15, endY: 9 },
      nearArm: { rootX: 8, rootY: 11, midX: 12, midY: 12, endX: 14, endY: 9 },
      prop: 'cupped',
    };
  }
  // 12..14 lower cupped hands calmly back to neutral stance
  const step = frame - 12; // 0, 1, 2
  return {
    ...makeNeutralPose(0),
    nearArm: {
      rootX: 8,
      rootY: 11,
      midX: 10 - step,
      midY: 13 + Math.min(1, step),
      endX: Math.max(8, 13 - step * 2),
      endY: Math.min(16, 13 + step * 2),
    },
    farArm: {
      rootX: 14,
      rootY: 11,
      midX: 14,
      midY: 13 + Math.min(1, step),
      endX: 14,
      endY: Math.min(16, 13 + step * 2),
    },
  };
}

function buildChopPose(frame: number): AdultPose {
  // 16-frame coordinated two-handed axe swing facing right toward the oak:
  // Frames 1–4 (idx 0..3): Ready stance -> draw axe back over shoulder
  // Frames 5–8 (idx 4..7): Swing toward lower trunk with shoulder rotation & forward weight shift
  // Frame  9   (idx 8):    Axe impact at waist height
  // Frames 10–12 (idx 9..11): Follow-through & slight recoil
  // Frames 13–16 (idx 12..15): Return cleanly to ready stance
  type ChopKeyframe = {
    torsoX: number;
    torsoY: number;
    leanX: number;
    headDx: number;
    headDy: number;
    headTiltUp?: boolean;
    blink?: boolean;
    chestBreath?: number;
    shoulderLift?: number;
    hairTrail?: number;
    farArm: LimbCoord;
    nearArm: LimbCoord;
    axe: AxeSpec;
  };

  const keyframes: ChopKeyframe[] = [
    // Frame 1 (idx 0): Ready stance, two-handed grip at chest/waist
    {
      torsoX: 10,
      torsoY: 11,
      leanX: 0,
      headDx: 0,
      headDy: 0,
      chestBreath: 1,
      farArm: { rootX: 13, rootY: 11, midX: 14, midY: 13, endX: 13, endY: 14 },
      nearArm: { rootX: 7, rootY: 11, midX: 9, midY: 14, endX: 11, endY: 15 },
      axe: { x0: 10, y0: 16, x1: 16, y1: 10, mode: 'ready' },
    },
    // Frame 2 (idx 1): Begin lifting axe up & back
    {
      torsoX: 10,
      torsoY: 11,
      leanX: 0,
      headDx: 0,
      headDy: 0,
      farArm: { rootX: 13, rootY: 11, midX: 13, midY: 12, endX: 11, endY: 11 },
      nearArm: { rootX: 7, rootY: 11, midX: 8, midY: 13, endX: 10, endY: 13 },
      axe: { x0: 11, y0: 14, x1: 7, y1: 8, mode: 'back', behindHead: true },
    },
    // Frame 3 (idx 2): Draw axe back over shoulder, weight shifts onto rear foot
    {
      torsoX: 10,
      torsoY: 11,
      leanX: -1,
      headDx: 0,
      headDy: 0,
      shoulderLift: -1,
      farArm: { rootX: 12, rootY: 10, midX: 12, midY: 10, endX: 9, endY: 10 },
      nearArm: { rootX: 7, rootY: 10, midX: 6, midY: 11, endX: 8, endY: 11 },
      axe: { x0: 9, y0: 12, x1: 5, y1: 6, mode: 'back', behindHead: true },
    },
    // Frame 4 (idx 3): Coiled peak wind-up over shoulder
    {
      torsoX: 10,
      torsoY: 11,
      leanX: -1,
      headDx: 0,
      headDy: 0,
      headTiltUp: true,
      shoulderLift: -1,
      farArm: { rootX: 12, rootY: 10, midX: 11, midY: 9, endX: 8, endY: 9 },
      nearArm: { rootX: 7, rootY: 10, midX: 5, midY: 10, endX: 7, endY: 10 },
      axe: { x0: 8, y0: 11, x1: 4, y1: 5, mode: 'back', behindHead: true },
    },
    // Frame 5 (idx 4): Overhead whip, shoulders begin rotating forward
    {
      torsoX: 10,
      torsoY: 11,
      leanX: 0,
      headDx: 0,
      headDy: 0,
      shoulderLift: -1,
      hairTrail: -1,
      farArm: { rootX: 13, rootY: 10, midX: 14, midY: 9, endX: 12, endY: 8 },
      nearArm: { rootX: 8, rootY: 10, midX: 9, midY: 9, endX: 10, endY: 8 },
      axe: { x0: 9, y0: 10, x1: 14, y1: 4, mode: 'overhead' },
    },
    // Frame 6 (idx 5): Forward lunge, diagonal downward slash
    {
      torsoX: 10,
      torsoY: 11,
      leanX: 1,
      headDx: 0,
      headDy: 0,
      hairTrail: -1,
      farArm: { rootX: 14, rootY: 11, midX: 15, midY: 10, endX: 15, endY: 10 },
      nearArm: { rootX: 8, rootY: 11, midX: 10, midY: 11, endX: 13, endY: 11 },
      axe: { x0: 12, y0: 11, x1: 18, y1: 7, mode: 'slash' },
    },
    // Frame 7 (idx 6): Full shoulder rotation & forward weight transfer
    {
      torsoX: 10,
      torsoY: 12,
      leanX: 2,
      headDx: 0,
      headDy: 0,
      hairTrail: -2,
      farArm: { rootX: 14, rootY: 12, midX: 16, midY: 12, endX: 16, endY: 13 },
      nearArm: { rootX: 9, rootY: 12, midX: 12, midY: 13, endX: 14, endY: 13 },
      axe: { x0: 13, y0: 13, x1: 19, y1: 11, mode: 'slash' },
    },
    // Frame 8 (idx 7): Final acceleration driving toward waist height
    {
      torsoX: 10,
      torsoY: 12,
      leanX: 2,
      headDx: 0,
      headDy: 0,
      hairTrail: -2,
      farArm: { rootX: 14, rootY: 12, midX: 16, midY: 13, endX: 16, endY: 14 },
      nearArm: { rootX: 9, rootY: 12, midX: 12, midY: 14, endX: 14, endY: 14 },
      axe: { x0: 13, y0: 14, x1: 20, y1: 14, mode: 'slash' },
    },
    // Frame 9 (idx 8): IMPACT — axe bites into lower oak trunk at waist height (y = 14..17)
    {
      torsoX: 10,
      torsoY: 12,
      leanX: 2,
      headDx: 0,
      headDy: 0,
      hairTrail: -1,
      farArm: { rootX: 14, rootY: 12, midX: 16, midY: 14, endX: 16, endY: 15 },
      nearArm: { rootX: 9, rootY: 12, midX: 12, midY: 14, endX: 14, endY: 15 },
      axe: { x0: 13, y0: 15, x1: 20, y1: 15, mode: 'strike' },
    },
    // Frame 10 (idx 9): Impact follow-through recoil
    {
      torsoX: 10,
      torsoY: 12,
      leanX: 1,
      headDx: 0,
      headDy: 0,
      blink: true,
      farArm: { rootX: 14, rootY: 12, midX: 15, midY: 14, endX: 15, endY: 16 },
      nearArm: { rootX: 8, rootY: 12, midX: 11, midY: 15, endX: 13, endY: 16 },
      axe: { x0: 12, y0: 16, x1: 19, y1: 17, mode: 'recoil' },
    },
    // Frame 11 (idx 10): Follow-through settle, slight dip
    {
      torsoX: 10,
      torsoY: 11,
      leanX: 1,
      headDx: 0,
      headDy: 0,
      farArm: { rootX: 14, rootY: 11, midX: 15, midY: 14, endX: 14, endY: 16 },
      nearArm: { rootX: 8, rootY: 11, midX: 10, midY: 15, endX: 12, endY: 16 },
      axe: { x0: 11, y0: 16, x1: 18, y1: 18, mode: 'recoil' },
    },
    // Frame 12 (idx 11): Releasing recoil back toward upright center
    {
      torsoX: 10,
      torsoY: 11,
      leanX: 0,
      headDx: 0,
      headDy: 0,
      farArm: { rootX: 13, rootY: 11, midX: 14, midY: 14, endX: 14, endY: 16 },
      nearArm: { rootX: 7, rootY: 11, midX: 9, midY: 15, endX: 12, endY: 16 },
      axe: { x0: 11, y0: 16, x1: 17, y1: 16, mode: 'recoil' },
    },
    // Frame 13 (idx 12): Recover — lift axe back up
    {
      torsoX: 10,
      torsoY: 11,
      leanX: 0,
      headDx: 0,
      headDy: 0,
      farArm: { rootX: 13, rootY: 11, midX: 14, midY: 14, endX: 13, endY: 15 },
      nearArm: { rootX: 7, rootY: 11, midX: 9, midY: 14, endX: 11, endY: 15 },
      axe: { x0: 10, y0: 16, x1: 16, y1: 13, mode: 'ready' },
    },
    // Frame 14 (idx 13): Recover — bringing axe up into ready angle
    {
      torsoX: 10,
      torsoY: 11,
      leanX: 0,
      headDx: 0,
      headDy: 0,
      blink: true,
      chestBreath: 1,
      farArm: { rootX: 13, rootY: 11, midX: 14, midY: 13, endX: 13, endY: 15 },
      nearArm: { rootX: 7, rootY: 11, midX: 9, midY: 14, endX: 11, endY: 15 },
      axe: { x0: 10, y0: 16, x1: 16, y1: 11, mode: 'ready' },
    },
    // Frame 15 (idx 14): Recover — settled ready hold
    {
      torsoX: 10,
      torsoY: 11,
      leanX: 0,
      headDx: 0,
      headDy: 0,
      chestBreath: 1,
      farArm: { rootX: 13, rootY: 11, midX: 14, midY: 13, endX: 13, endY: 14 },
      nearArm: { rootX: 7, rootY: 11, midX: 9, midY: 14, endX: 11, endY: 15 },
      axe: { x0: 10, y0: 16, x1: 16, y1: 10, mode: 'ready' },
    },
    // Frame 16 (idx 15): Ready stance looping cleanly back to Frame 1
    {
      torsoX: 10,
      torsoY: 11,
      leanX: 0,
      headDx: 0,
      headDy: 0,
      chestBreath: 1,
      farArm: { rootX: 13, rootY: 11, midX: 14, midY: 13, endX: 13, endY: 14 },
      nearArm: { rootX: 7, rootY: 11, midX: 9, midY: 14, endX: 11, endY: 15 },
      axe: { x0: 10, y0: 16, x1: 16, y1: 10, mode: 'ready' },
    },
  ];

  const k = keyframes[frame % 16];
  const hipDy = k.torsoY - 11;
  const kneeBias = k.leanX > 0 ? 1 : 0;

  return {
    torsoX: k.torsoX,
    torsoY: k.torsoY,
    leanX: k.leanX,
    headDx: k.headDx,
    headDy: k.headDy,
    headTiltUp: k.headTiltUp,
    blink: k.blink,
    chestBreath: k.chestBreath,
    shoulderLift: k.shoulderLift,
    hairTrail: k.hairTrail ?? 0,
    // Both feet remain planted firmly at y = 21 (x = 8 rear, x = 13 front) across all 16 frames
    farLeg: {
      rootX: 11 + Math.round(k.leanX * 0.35),
      rootY: 17 + hipDy,
      midX: 13 + kneeBias,
      midY: 19,
      endX: 13,
      endY: 21,
    },
    nearLeg: {
      rootX: 8 + Math.round(k.leanX * 0.25),
      rootY: 17 + hipDy,
      midX: 8,
      midY: 19,
      endX: 8,
      endY: 21,
    },
    farArm: k.farArm,
    nearArm: k.nearArm,
    axe: k.axe,
  };
}

function buildGivePose(frame: number): AdultPose {
  // Frames 1–4 (0..3): prepare from idle
  // Frames 5–8 (4..7): reach hand forward toward recipient
  // Frame 9    (8):    handoff contact at (17..19, 13..14)
  // Frames 10–16 (9..15): brief pause then retract calmly to idle
  const f = frame % 16;
  if (f === 0 || f === 15) return makeNeutralPose(0);

  if (f === 1) {
    return {
      ...makeNeutralPose(0),
      nearArm: { rootX: 8, rootY: 11, midX: 9, midY: 14, endX: 11, endY: 15 },
    };
  }
  if (f === 2) {
    return {
      ...makeNeutralPose(0),
      nearArm: { rootX: 8, rootY: 11, midX: 10, midY: 14, endX: 13, endY: 14 },
    };
  }
  if (f === 3) {
    return {
      ...makeNeutralPose(0),
      nearArm: { rootX: 8, rootY: 11, midX: 11, midY: 14, endX: 14, endY: 14 },
    };
  }
  if (f === 4) {
    return {
      ...makeNeutralPose(0),
      leanX: 1,
      farArm: { rootX: 14, rootY: 11, midX: 14, midY: 14, endX: 13, endY: 16 },
      nearArm: { rootX: 9, rootY: 11, midX: 12, midY: 14, endX: 15, endY: 14 },
      prop: 'cupped',
    };
  }
  if (f === 5) {
    return {
      ...makeNeutralPose(0),
      leanX: 1,
      farArm: { rootX: 14, rootY: 11, midX: 14, midY: 14, endX: 13, endY: 16 },
      nearArm: { rootX: 9, rootY: 11, midX: 13, midY: 14, endX: 16, endY: 14 },
      prop: 'cupped',
    };
  }
  if (f === 6 || f === 7) {
    return {
      ...makeNeutralPose(0),
      leanX: 1,
      farArm: { rootX: 14, rootY: 11, midX: 14, midY: 14, endX: 13, endY: 16 },
      nearArm: { rootX: 9, rootY: 11, midX: 13, midY: 14, endX: 17, endY: 14 },
      prop: 'cupped',
    };
  }
  if (f === 8) {
    // Frame 9: handoff contact frame (offering palm spans x=17..19, y=13..14; outer pixel x=19)
    return {
      ...makeNeutralPose(0),
      leanX: 1,
      farArm: { rootX: 14, rootY: 11, midX: 14, midY: 14, endX: 13, endY: 16 },
      nearArm: { rootX: 9, rootY: 11, midX: 13, midY: 14, endX: 17, endY: 14 },
      prop: 'cupped',
    };
  }
  if (f === 9) {
    // Brief post-handoff pause
    return {
      ...makeNeutralPose(0),
      leanX: 1,
      farArm: { rootX: 14, rootY: 11, midX: 14, midY: 14, endX: 13, endY: 16 },
      nearArm: { rootX: 9, rootY: 11, midX: 13, midY: 14, endX: 16, endY: 14 },
    };
  }
  if (f === 10) {
    return {
      ...makeNeutralPose(0),
      leanX: 1,
      nearArm: { rootX: 9, rootY: 11, midX: 12, midY: 14, endX: 14, endY: 14 },
    };
  }
  if (f === 11) {
    return {
      ...makeNeutralPose(0),
      nearArm: { rootX: 8, rootY: 11, midX: 10, midY: 14, endX: 12, endY: 15 },
    };
  }
  if (f === 12) {
    return {
      ...makeNeutralPose(0),
      blink: true,
      nearArm: { rootX: 8, rootY: 11, midX: 9, midY: 14, endX: 10, endY: 16 },
    };
  }
  if (f === 13) {
    return {
      ...makeNeutralPose(0),
      blink: true,
      nearArm: { rootX: 8, rootY: 11, midX: 8, midY: 14, endX: 9, endY: 16 },
    };
  }
  return {
    ...makeNeutralPose(0),
    chestBreath: 1,
  };
}

function buildReceivePose(frame: number): AdultPose {
  // Frames 1–4 (0..3): prepare open hand from torso
  // Frames 5–8 (4..7): reach toward giver with open cupped hand
  // Frame 9    (8):    close hand at handoff contact (18..19, 13..14)
  // Frames 10–16 (9..15): draw closed hand back toward torso/belt (never near mouth), return to idle
  const f = frame % 16;
  if (f === 0 || f === 15) return makeNeutralPose(0);

  if (f === 1) {
    return {
      ...makeNeutralPose(0),
      nearArm: { rootX: 8, rootY: 11, midX: 9, midY: 14, endX: 10, endY: 15 },
    };
  }
  if (f === 2) {
    return {
      ...makeNeutralPose(0),
      nearArm: { rootX: 8, rootY: 11, midX: 10, midY: 14, endX: 12, endY: 14 },
      prop: 'cupped',
    };
  }
  if (f === 3) {
    return {
      ...makeNeutralPose(0),
      nearArm: { rootX: 8, rootY: 11, midX: 11, midY: 14, endX: 13, endY: 14 },
      prop: 'cupped',
    };
  }
  if (f === 4) {
    return {
      ...makeNeutralPose(0),
      leanX: 1,
      farArm: { rootX: 14, rootY: 11, midX: 14, midY: 14, endX: 13, endY: 16 },
      nearArm: { rootX: 9, rootY: 11, midX: 12, midY: 14, endX: 15, endY: 14 },
      prop: 'cupped',
    };
  }
  if (f === 5) {
    return {
      ...makeNeutralPose(0),
      leanX: 1,
      farArm: { rootX: 14, rootY: 11, midX: 14, midY: 14, endX: 13, endY: 16 },
      nearArm: { rootX: 9, rootY: 11, midX: 13, midY: 14, endX: 16, endY: 14 },
      prop: 'cupped',
    };
  }
  if (f === 6 || f === 7) {
    return {
      ...makeNeutralPose(0),
      leanX: 1,
      farArm: { rootX: 14, rootY: 11, midX: 14, midY: 14, endX: 13, endY: 16 },
      nearArm: { rootX: 9, rootY: 11, midX: 14, midY: 14, endX: 17, endY: 14 },
      prop: 'cupped',
    };
  }
  if (f === 8) {
    // Frame 9: close hand firmly on handoff (closed hand spans x=18..19, y=13..14; never cupped, never toward mouth)
    return {
      ...makeNeutralPose(0),
      leanX: 1,
      farArm: { rootX: 14, rootY: 11, midX: 14, midY: 14, endX: 13, endY: 16 },
      nearArm: { rootX: 9, rootY: 11, midX: 14, midY: 14, endX: 18, endY: 14 },
    };
  }
  if (f === 9) {
    // Draw closed hand back cleanly toward torso/waist level
    return {
      ...makeNeutralPose(0),
      leanX: 1,
      nearArm: { rootX: 9, rootY: 11, midX: 13, midY: 14, endX: 16, endY: 14 },
    };
  }
  if (f === 10) {
    return {
      ...makeNeutralPose(0),
      nearArm: { rootX: 8, rootY: 11, midX: 11, midY: 14, endX: 14, endY: 15 },
    };
  }
  if (f === 11) {
    // Bring received item safely to torso / hip pouch (y=15, well below mouth)
    return {
      ...makeNeutralPose(0),
      headTiltDown: true,
      nearArm: { rootX: 8, rootY: 11, midX: 10, midY: 14, endX: 12, endY: 15 },
    };
  }
  if (f === 12) {
    return {
      ...makeNeutralPose(0),
      blink: true,
      nearArm: { rootX: 8, rootY: 11, midX: 9, midY: 14, endX: 10, endY: 16 },
    };
  }
  if (f === 13) {
    return {
      ...makeNeutralPose(0),
      blink: true,
      nearArm: { rootX: 8, rootY: 11, midX: 8, midY: 14, endX: 9, endY: 16 },
    };
  }
  return {
    ...makeNeutralPose(0),
    chestBreath: 1,
  };
}

function buildStockpileUsePose(frame: number): AdultPose {
  // Frames 1–4 (0..3): prepare & begin forward lean
  // Frames 5–8 (4..7): lean toward low stockpile & reach down
  // Frame 9    (8):    neutral contact pause at stockpile top/deck height (y=18..19)
  // Frames 10–16 (9..15): brief pause then straighten smoothly back to idle
  const f = frame % 16;
  if (f === 0 || f === 15) return makeNeutralPose(0);

  if (f === 1) {
    return {
      ...makeNeutralPose(0),
      headTiltDown: true,
      nearArm: { rootX: 8, rootY: 11, midX: 9, midY: 14, endX: 10, endY: 16 },
    };
  }
  if (f === 2) {
    return {
      ...makeNeutralPose(0),
      torsoY: 12,
      leanX: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 12, midX: 15, midY: 15, endX: 15, endY: 17 },
      nearArm: { rootX: 9, rootY: 12, midX: 11, midY: 15, endX: 12, endY: 17 },
    };
  }
  if (f === 3) {
    return {
      ...makeNeutralPose(0),
      torsoY: 12,
      leanX: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 12, midX: 15, midY: 15, endX: 16, endY: 17 },
      nearArm: { rootX: 9, rootY: 12, midX: 11, midY: 15, endX: 13, endY: 17 },
    };
  }
  if (f === 4) {
    return {
      ...makeNeutralPose(0),
      torsoY: 13,
      leanX: 2,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 15, rootY: 13, midX: 16, midY: 16, endX: 17, endY: 18 },
      nearArm: { rootX: 10, rootY: 13, midX: 12, midY: 16, endX: 15, endY: 18 },
    };
  }
  if (f === 5) {
    return {
      ...makeNeutralPose(0),
      torsoY: 13,
      leanX: 2,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 15, rootY: 13, midX: 16, midY: 16, endX: 17, endY: 18 },
      nearArm: { rootX: 10, rootY: 13, midX: 13, midY: 16, endX: 16, endY: 18 },
    };
  }
  if (f === 6 || f === 7) {
    return {
      ...makeNeutralPose(0),
      torsoY: 14,
      leanX: 2,
      headDx: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 20, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 15, rootY: 14, midX: 17, midY: 17, endX: 18, endY: 19 },
      nearArm: { rootX: 10, rootY: 14, midX: 14, midY: 17, endX: 17, endY: 19 },
    };
  }
  if (f === 8 || f === 9) {
    // Frame 9 (idx 8): Contact pause at low stockpile height (y=18..19); idx 9 holds cleanly
    return {
      ...makeNeutralPose(0),
      torsoY: 14,
      leanX: 2,
      headDx: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 20, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 15, rootY: 14, midX: 17, midY: 17, endX: 18, endY: 19 },
      nearArm: { rootX: 10, rootY: 14, midX: 14, midY: 17, endX: 18, endY: 19 },
    };
  }
  if (f === 10) {
    return {
      ...makeNeutralPose(0),
      torsoY: 13,
      leanX: 2,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 15, rootY: 13, midX: 16, midY: 16, endX: 17, endY: 18 },
      nearArm: { rootX: 10, rootY: 13, midX: 13, midY: 16, endX: 15, endY: 18 },
    };
  }
  if (f === 11) {
    return {
      ...makeNeutralPose(0),
      torsoY: 12,
      leanX: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 12, midX: 15, midY: 15, endX: 15, endY: 17 },
      nearArm: { rootX: 9, rootY: 12, midX: 11, midY: 15, endX: 13, endY: 17 },
    };
  }
  if (f === 12) {
    return {
      ...makeNeutralPose(0),
      torsoY: 12,
      leanX: 1,
      nearArm: { rootX: 9, rootY: 12, midX: 10, midY: 15, endX: 11, endY: 16 },
    };
  }
  if (f === 13) {
    return {
      ...makeNeutralPose(0),
      blink: true,
      nearArm: { rootX: 8, rootY: 11, midX: 9, midY: 14, endX: 10, endY: 16 },
    };
  }
  return {
    ...makeNeutralPose(0),
    chestBreath: 1,
    nearArm: { rootX: 8, rootY: 11, midX: 8, midY: 14, endX: 9, endY: 16 },
  };
}

function buildHuntCapturePose(frame: number): AdultPose {
  // One-shot 16-frame capture attempt (works identically for success or miss; adult only):
  // Frames 1–4 (0..3):  Settle from movement into a low, ready stance
  // Frames 5–8 (4..7):  Short forward reach toward target
  // Frame  9   (8):     Clearest contact pose with both hands extended forward
  // Frames 10–12 (9..11): Pull hands back and regain balance
  // Frames 13–16 (12..15): Return cleanly to neutral stance (transitions to idle/run/gather)
  const f = frame % 16;

  // Frame 1 (idx 0): Enter from movement stride, begin settling knees & raising hands
  if (f === 0) {
    return {
      ...makeNeutralPose(0),
      torsoX: 11,
      torsoY: 11,
      leanX: 1,
      farLeg: { rootX: 12, rootY: 17, midX: 13, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 9, rootY: 17, midX: 9, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 11, midX: 15, midY: 14, endX: 15, endY: 15 },
      nearArm: { rootX: 8, rootY: 11, midX: 9, midY: 14, endX: 10, endY: 15 },
    };
  }

  // Frame 2 (idx 1): Drop center of mass, knees bend, arms draw in
  if (f === 1) {
    return {
      ...makeNeutralPose(0),
      torsoX: 10,
      torsoY: 12,
      leanX: 1,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 9, midY: 19, endX: 8, endY: 21 },
      farArm: { rootX: 14, rootY: 12, midX: 14, midY: 14, endX: 14, endY: 15 },
      nearArm: { rootX: 8, rootY: 12, midX: 8, midY: 14, endX: 10, endY: 15 },
    };
  }

  // Frame 3 (idx 2): Sink into low ready stance, hands coiled at waist/ribs
  if (f === 2) {
    return {
      ...makeNeutralPose(0),
      torsoX: 10,
      torsoY: 13,
      leanX: 1,
      headDx: -1,
      farLeg: { rootX: 11, rootY: 18, midX: 13, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 8, rootY: 18, midX: 8, midY: 20, endX: 8, endY: 21 },
      farArm: { rootX: 13, rootY: 13, midX: 14, midY: 15, endX: 15, endY: 15 },
      nearArm: { rootX: 8, rootY: 13, midX: 7, midY: 15, endX: 10, endY: 15 },
    };
  }

  // Frame 4 (idx 3): Coiled low ready stance, eyes locked forward
  if (f === 3) {
    return {
      ...makeNeutralPose(0),
      torsoX: 10,
      torsoY: 14,
      leanX: 1,
      headDx: -1,
      farLeg: { rootX: 11, rootY: 18, midX: 13, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 8, rootY: 18, midX: 8, midY: 20, endX: 8, endY: 21 },
      farArm: { rootX: 13, rootY: 14, midX: 14, midY: 15, endX: 15, endY: 15 },
      nearArm: { rootX: 8, rootY: 14, midX: 7, midY: 16, endX: 10, endY: 16 },
    };
  }

  // Frame 5 (idx 4): Initiate short forward reach from crouch
  if (f === 4) {
    return {
      ...makeNeutralPose(0),
      torsoX: 10,
      torsoY: 13,
      leanX: 2,
      headDx: -1,
      hairTrail: -1,
      farLeg: { rootX: 11, rootY: 18, midX: 13, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 8, rootY: 18, midX: 8, midY: 20, endX: 8, endY: 21 },
      farArm: { rootX: 13, rootY: 13, midX: 15, midY: 14, endX: 16, endY: 14 },
      nearArm: { rootX: 9, rootY: 13, midX: 11, midY: 15, endX: 14, endY: 15 },
    };
  }

  // Frame 6 (idx 5): Drive both arms forward
  if (f === 5) {
    return {
      ...makeNeutralPose(0),
      torsoX: 10,
      torsoY: 13,
      leanX: 2,
      headDx: -1,
      hairTrail: -1,
      farLeg: { rootX: 11, rootY: 18, midX: 13, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 8, rootY: 18, midX: 8, midY: 20, endX: 8, endY: 21 },
      farArm: { rootX: 13, rootY: 13, midX: 16, midY: 13, endX: 17, endY: 13 },
      nearArm: { rootX: 9, rootY: 13, midX: 13, midY: 15, endX: 16, endY: 15 },
    };
  }

  // Frame 7 (idx 6): Extend further forward, shoulders engaged
  if (f === 6) {
    return {
      ...makeNeutralPose(0),
      torsoX: 9,
      torsoY: 13,
      leanX: 2,
      headDx: -1,
      hairTrail: -1,
      farLeg: { rootX: 11, rootY: 18, midX: 13, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 8, rootY: 18, midX: 8, midY: 20, endX: 8, endY: 21 },
      farArm: { rootX: 13, rootY: 13, midX: 16, midY: 13, endX: 18, endY: 13 },
      nearArm: { rootX: 9, rootY: 13, midX: 14, midY: 15, endX: 17, endY: 15 },
    };
  }

  // Frame 8 (idx 7): Final approach right before full extension
  if (f === 7) {
    return {
      ...makeNeutralPose(0),
      torsoX: 9,
      torsoY: 13,
      leanX: 2,
      headDx: -1,
      hairTrail: -1,
      farLeg: { rootX: 11, rootY: 18, midX: 13, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 8, rootY: 18, midX: 8, midY: 20, endX: 8, endY: 21 },
      farArm: { rootX: 13, rootY: 13, midX: 17, midY: 13, endX: 19, endY: 13 },
      nearArm: { rootX: 9, rootY: 13, midX: 14, midY: 15, endX: 18, endY: 15 },
    };
  }

  // Frame 9 (idx 8): CONTACT POSE — clearest full-extension two-handed capture reach
  // Far hand spans x=20..21, y=13; near hand spans x=19..20, y=14..15 (1px padding at x=23)
  if (f === 8) {
    return {
      ...makeNeutralPose(0),
      torsoX: 9,
      torsoY: 13,
      leanX: 2,
      headDx: -1,
      hairTrail: -1,
      farLeg: { rootX: 11, rootY: 18, midX: 13, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 8, rootY: 18, midX: 8, midY: 20, endX: 8, endY: 21 },
      farArm: { rootX: 13, rootY: 13, midX: 17, midY: 13, endX: 20, endY: 13 },
      nearArm: { rootX: 9, rootY: 13, midX: 15, midY: 15, endX: 19, endY: 15 },
    };
  }

  // Frame 10 (idx 9): Pull hands back from reach, absorb momentum
  if (f === 9) {
    return {
      ...makeNeutralPose(0),
      torsoX: 10,
      torsoY: 13,
      leanX: 1,
      headDx: 0,
      farLeg: { rootX: 11, rootY: 18, midX: 13, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 8, rootY: 18, midX: 8, midY: 20, endX: 8, endY: 21 },
      farArm: { rootX: 14, rootY: 13, midX: 15, midY: 14, endX: 17, endY: 14 },
      nearArm: { rootX: 9, rootY: 13, midX: 12, midY: 15, endX: 15, endY: 15 },
    };
  }

  // Frame 11 (idx 10): Draw hands toward torso & shift weight back over feet
  if (f === 10) {
    return {
      ...makeNeutralPose(0),
      torsoX: 10,
      torsoY: 12,
      leanX: 1,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 9, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 12, midX: 15, midY: 14, endX: 15, endY: 15 },
      nearArm: { rootX: 9, rootY: 12, midX: 11, midY: 14, endX: 13, endY: 15 },
    };
  }

  // Frame 12 (idx 11): Regain upright balance
  if (f === 11) {
    return {
      ...makeNeutralPose(0),
      torsoX: 11,
      torsoY: 11,
      leanX: 0,
      farLeg: { rootX: 12, rootY: 17, midX: 12, midY: 19, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 17, midX: 9, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 11, midX: 14, midY: 14, endX: 14, endY: 16 },
      nearArm: { rootX: 8, rootY: 11, midX: 9, midY: 14, endX: 11, endY: 15 },
    };
  }

  // Frame 13 (idx 12): Settle arms smoothly down
  if (f === 12) {
    return {
      ...makeNeutralPose(0),
      farArm: { rootX: 14, rootY: 11, midX: 14, midY: 14, endX: 14, endY: 16 },
      nearArm: { rootX: 8, rootY: 11, midX: 9, midY: 14, endX: 10, endY: 16 },
    };
  }

  // Frame 14 (idx 13): Nearly neutral with natural blink
  if (f === 13) {
    return {
      ...makeNeutralPose(0),
      blink: true,
      nearArm: { rootX: 8, rootY: 11, midX: 8, midY: 14, endX: 9, endY: 16 },
    };
  }

  // Frame 15 (idx 14): Neutral breath hold
  if (f === 14) {
    return {
      ...makeNeutralPose(0),
      chestBreath: 1,
    };
  }

  // Frame 16 (idx 15): Clean neutral stance for seamless transition to idle/run/gather
  return makeNeutralPose(0);
}

export const BUILD_WORK_HAND_GRIP_POINTS: ReadonlyArray<{
  frame: number;
  x: number;
  y: number;
}> = [
  { frame: 1, x: 12, y: 15 },
  { frame: 2, x: 13, y: 14 },
  { frame: 3, x: 14, y: 13 },
  { frame: 4, x: 14, y: 12 },
  { frame: 5, x: 15, y: 11 },
  { frame: 6, x: 15, y: 10 },
  { frame: 7, x: 16, y: 12 },
  { frame: 8, x: 16, y: 13 },
  { frame: 9, x: 16, y: 14 },
  { frame: 10, x: 15, y: 13 },
  { frame: 11, x: 14, y: 14 },
  { frame: 12, x: 13, y: 14 },
  { frame: 13, x: 13, y: 15 },
  { frame: 14, x: 12, y: 15 },
  { frame: 15, x: 12, y: 15 },
  { frame: 16, x: 12, y: 15 },
];

function buildBuildWorkPose(frame: number): AdultPose {
  // Repeatable 16-frame construction loop (feet planted at x=8 and x=13, y=21):
  // - Frames 1–3: Brace wooden joint at waist height with far hand, ready working hand
  // - Frames 4–6: Raise working hand in front of shoulder/chest
  // - Frames 7–8: Swing working hand forward-down toward joint
  // - Frame  9:   Clearest waist-height contact tap pose
  // - Frames 10–12: Slight tap recoil & pull back
  // - Frames 13–16: Return smoothly to starting pose (joins Frame 1 cleanly)
  const f = frame % 16;
  const grip = BUILD_WORK_HAND_GRIP_POINTS[f];

  const baseLegs = {
    farLeg: { rootX: 11, rootY: 17, midX: 13, midY: 19, endX: 13, endY: 21 },
    nearLeg: { rootX: 8, rootY: 17, midX: 8, midY: 19, endX: 8, endY: 21 },
  };

  type WorkKey = {
    torsoY: number;
    leanX: number;
    shoulderLift?: number;
    headTiltUp?: boolean;
    blink?: boolean;
    chestBreath?: number;
    farArm: LimbCoord;
    nearElbow: { x: number; y: number };
  };

  const keys: WorkKey[] = [
    // F1 (idx 0): Brace joint ready
    {
      torsoY: 11,
      leanX: 1,
      farArm: { rootX: 13, rootY: 11, midX: 15, midY: 13, endX: 16, endY: 15 },
      nearElbow: { x: 9, y: 14 },
    },
    // F2 (idx 1): Lean slightly in, firm brace
    {
      torsoY: 12,
      leanX: 1,
      farArm: { rootX: 14, rootY: 12, midX: 15, midY: 14, endX: 17, endY: 16 },
      nearElbow: { x: 10, y: 14 },
    },
    // F3 (idx 2): Begin lifting working hand
    {
      torsoY: 12,
      leanX: 1,
      farArm: { rootX: 14, rootY: 12, midX: 16, midY: 14, endX: 17, endY: 16 },
      nearElbow: { x: 10, y: 13 },
    },
    // F4 (idx 3): Raise working hand to mid-chest
    {
      torsoY: 11,
      leanX: 0,
      farArm: { rootX: 13, rootY: 11, midX: 15, midY: 13, endX: 17, endY: 16 },
      nearElbow: { x: 10, y: 12 },
    },
    // F5 (idx 4): Raise higher in front of shoulder
    {
      torsoY: 11,
      leanX: 0,
      shoulderLift: -1,
      farArm: { rootX: 13, rootY: 11, midX: 15, midY: 13, endX: 17, endY: 16 },
      nearElbow: { x: 11, y: 12 },
    },
    // F6 (idx 5): Peak cocked raise
    {
      torsoY: 11,
      leanX: 0,
      shoulderLift: -1,
      headTiltUp: true,
      farArm: { rootX: 13, rootY: 11, midX: 15, midY: 13, endX: 17, endY: 16 },
      nearElbow: { x: 11, y: 11 },
    },
    // F7 (idx 6): Forward-down swing
    {
      torsoY: 11,
      leanX: 1,
      farArm: { rootX: 14, rootY: 11, midX: 16, midY: 13, endX: 17, endY: 16 },
      nearElbow: { x: 11, y: 12 },
    },
    // F8 (idx 7): Accelerating toward joint
    {
      torsoY: 12,
      leanX: 1,
      farArm: { rootX: 14, rootY: 12, midX: 16, midY: 14, endX: 17, endY: 16 },
      nearElbow: { x: 12, y: 13 },
    },
    // F9 (idx 8): CONTACT — clearest waist-height tap above braced joint
    {
      torsoY: 12,
      leanX: 2,
      farArm: { rootX: 14, rootY: 12, midX: 16, midY: 14, endX: 17, endY: 16 },
      nearElbow: { x: 12, y: 14 },
    },
    // F10 (idx 9): Slight bounce recoil off tap
    {
      torsoY: 12,
      leanX: 1,
      farArm: { rootX: 14, rootY: 12, midX: 16, midY: 14, endX: 17, endY: 16 },
      nearElbow: { x: 11, y: 14 },
    },
    // F11 (idx 10): Pull working hand back
    {
      torsoY: 12,
      leanX: 1,
      farArm: { rootX: 14, rootY: 12, midX: 16, midY: 14, endX: 17, endY: 16 },
      nearElbow: { x: 11, y: 14 },
    },
    // F12 (idx 11): Straighten back toward starting brace
    {
      torsoY: 11,
      leanX: 1,
      farArm: { rootX: 14, rootY: 11, midX: 15, midY: 13, endX: 17, endY: 16 },
      nearElbow: { x: 10, y: 14 },
    },
    // F13 (idx 12): Lower working arm toward starting height
    {
      torsoY: 11,
      leanX: 1,
      farArm: { rootX: 13, rootY: 11, midX: 15, midY: 13, endX: 16, endY: 15 },
      nearElbow: { x: 10, y: 14 },
    },
    // F14 (idx 13): Settle cleanly with natural blink
    {
      torsoY: 11,
      leanX: 1,
      blink: true,
      farArm: { rootX: 13, rootY: 11, midX: 15, midY: 13, endX: 16, endY: 15 },
      nearElbow: { x: 9, y: 14 },
    },
    // F15 (idx 14): Steady breath beat
    {
      torsoY: 11,
      leanX: 1,
      chestBreath: 1,
      farArm: { rootX: 13, rootY: 11, midX: 15, midY: 13, endX: 16, endY: 15 },
      nearElbow: { x: 9, y: 14 },
    },
    // F16 (idx 15): Joins F1 seamlessly
    {
      torsoY: 11,
      leanX: 1,
      farArm: { rootX: 13, rootY: 11, midX: 15, midY: 13, endX: 16, endY: 15 },
      nearElbow: { x: 9, y: 14 },
    },
  ];

  const k = keys[f];
  const hipDy = k.torsoY - 11;
  const nearRootX = 7 + (k.leanX > 0 ? 1 : 0);
  const nearRootY = k.torsoY + (k.shoulderLift ?? 0);

  return {
    torsoX: 10,
    torsoY: k.torsoY,
    leanX: k.leanX,
    headDx: 0,
    headDy: 0,
    headTiltUp: k.headTiltUp,
    blink: k.blink,
    chestBreath: k.chestBreath,
    shoulderLift: k.shoulderLift,
    hairTrail: 0,
    farLeg: {
      ...baseLegs.farLeg,
      rootY: 17 + hipDy,
    },
    nearLeg: {
      ...baseLegs.nearLeg,
      rootY: 17 + hipDy,
    },
    farArm: k.farArm,
    nearArm: {
      rootX: nearRootX,
      rootY: nearRootY,
      midX: k.nearElbow.x,
      midY: k.nearElbow.y,
      endX: grip.x,
      endY: grip.y,
    },
  };
}

export const CARRY_WALK_CARGO_ANCHORS: ReadonlyArray<{
  frame: number;
  x: number;
  y: number;
}> = Array.from({ length: 16 }, (_, idx) => {
  const t = (idx / 16) * Math.PI * 2;
  const bob = -Math.round(Math.abs(Math.cos(t)) * 0.8);
  return {
    frame: idx + 1,
    x: 16,
    y: 15 + bob,
  };
});

function buildCarryWalkPose(frame: number): AdultPose {
  // Identical stride, footfall timing, torso bob, and ground anchor (y=21) as buildRoamPose
  // so switching between normal walk and carry_walk has zero jump.
  // Both elbows stay bent with hands held together in front of the waist at (15..18, 14..15+bob).
  const f = frame % 16;
  const t = (f / 16) * Math.PI * 2;
  const bob = -Math.round(Math.abs(Math.cos(t)) * 0.8);

  const nearSwing = Math.sin(t);
  const farSwing = Math.sin(t + Math.PI);
  const nearLift = Math.max(0, Math.cos(t));
  const farLift = Math.max(0, Math.cos(t + Math.PI));

  const nearFootX = 10 + Math.round(nearSwing * 2.4);
  const farFootX = 11 + Math.round(farSwing * 2.4);
  const nearFootY = 21 - Math.round(nearLift * 1.3);
  const farFootY = 21 - Math.round(farLift * 1.3);

  const anchor = CARRY_WALK_CARGO_ANCHORS[f];

  return {
    torsoX: 11,
    torsoY: 11 + bob,
    leanX: 0,
    headDx: 0,
    headDy: 0,
    blink: f === 10,
    hairTrail: Math.abs(nearSwing) > 0.6 ? -1 : 0,
    farLeg: {
      rootX: 12,
      rootY: 17 + bob,
      midX: Math.round((12 + farFootX) * 0.5 + 0.4),
      midY: 19 + bob,
      endX: farFootX,
      endY: farFootY,
    },
    nearLeg: {
      rootX: 9,
      rootY: 17 + bob,
      midX: Math.round((9 + nearFootX) * 0.5 + 0.4),
      midY: 19 + bob,
      endX: nearFootX,
      endY: nearFootY,
    },
    farArm: {
      rootX: 14,
      rootY: 11 + bob,
      midX: 16,
      midY: 13 + bob,
      endX: 17,
      endY: anchor.y,
    },
    nearArm: {
      rootX: 8,
      rootY: 11 + bob,
      midX: 10,
      midY: 14 + bob,
      endX: 15,
      endY: anchor.y,
    },
  };
}

function buildCraftAxePose(frame: number): AdultPose {
  // Priority 1 — Adult Axe Crafting (16-frame one-shot at 16 FPS):
  // - Frames 1–4 (0..3):   Lower into working stance, bring both hands together at waist height
  // - Frames 5–10 (4..9):  Two small, readable waist-height adjustments (knapping + lashing)
  // - Frames 11–14 (10..13): Lift finished item_stone_hatchet briefly so its silhouette reads
  // - Frames 15–16 (14..15): Lower hands and return cleanly to idle
  const f = frame % 16;
  const base = makeNeutralPose(0);
  if (f === 0 || f === 15) return base;

  const workingLegs = {
    farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 13, endY: 21 },
    nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 20, endX: 9, endY: 21 },
  };

  if (f === 1) {
    return {
      ...base,
      torsoY: 12,
      leanX: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 12, midX: 15, midY: 14, endX: 15, endY: 15 },
      nearArm: { rootX: 9, rootY: 12, midX: 10, midY: 14, endX: 12, endY: 15 },
    };
  }
  if (f === 2 || f === 3) {
    return {
      ...base,
      torsoY: 13,
      leanX: 1,
      headTiltDown: true,
      ...workingLegs,
      farArm: { rootX: 14, rootY: 13, midX: 15, midY: 15, endX: 16, endY: 15 },
      nearArm: { rootX: 9, rootY: 13, midX: 11, midY: 15, endX: 14, endY: 15 },
    };
  }

  // Frames 5–7 (4..6): Adjustment 1 (knapping tap at waist height)
  if (f === 4) {
    return {
      ...base,
      torsoY: 13,
      leanX: 1,
      headTiltDown: true,
      ...workingLegs,
      farArm: { rootX: 14, rootY: 13, midX: 15, midY: 15, endX: 16, endY: 15 },
      nearArm: { rootX: 9, rootY: 13, midX: 11, midY: 14, endX: 13, endY: 13 },
    };
  }
  if (f === 5) {
    return {
      ...base,
      torsoY: 13,
      leanX: 1,
      headTiltDown: true,
      ...workingLegs,
      farArm: { rootX: 14, rootY: 13, midX: 15, midY: 15, endX: 16, endY: 15 },
      nearArm: { rootX: 9, rootY: 13, midX: 12, midY: 14, endX: 15, endY: 15 },
    };
  }
  if (f === 6) {
    return {
      ...base,
      torsoY: 13,
      leanX: 1,
      headTiltDown: true,
      ...workingLegs,
      farArm: { rootX: 14, rootY: 13, midX: 15, midY: 15, endX: 16, endY: 15 },
      nearArm: { rootX: 9, rootY: 13, midX: 11, midY: 15, endX: 14, endY: 15 },
    };
  }

  // Frames 8–10 (7..9): Adjustment 2 (twine wrap/cinch at waist height)
  if (f === 7) {
    return {
      ...base,
      torsoY: 13,
      leanX: 1,
      headTiltDown: true,
      ...workingLegs,
      farArm: { rootX: 14, rootY: 13, midX: 16, midY: 14, endX: 17, endY: 14 },
      nearArm: { rootX: 9, rootY: 13, midX: 11, midY: 14, endX: 13, endY: 14 },
    };
  }
  if (f === 8) {
    return {
      ...base,
      torsoY: 13,
      leanX: 1,
      headTiltDown: true,
      ...workingLegs,
      farArm: { rootX: 14, rootY: 13, midX: 16, midY: 15, endX: 17, endY: 15 },
      nearArm: { rootX: 9, rootY: 13, midX: 12, midY: 14, endX: 15, endY: 14 },
    };
  }
  if (f === 9) {
    return {
      ...base,
      torsoY: 13,
      leanX: 1,
      headTiltDown: true,
      ...workingLegs,
      farArm: { rootX: 14, rootY: 13, midX: 15, midY: 15, endX: 16, endY: 15 },
      nearArm: { rootX: 9, rootY: 13, midX: 12, midY: 15, endX: 15, endY: 15 },
    };
  }

  // Frames 11–14 (10..13): Lift finished hatchet briefly so its silhouette reads clearly
  if (f === 10) {
    return {
      ...base,
      torsoY: 12,
      leanX: 1,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 12, midX: 14, midY: 15, endX: 14, endY: 17 },
      nearArm: { rootX: 8, rootY: 12, midX: 11, midY: 14, endX: 14, endY: 15 },
      stoneHatchet: { x: 14, y: 15 },
    };
  }
  if (f === 11 || f === 12) {
    return {
      ...base,
      torsoY: 11,
      leanX: 0,
      headTiltUp: f === 11,
      farArm: { rootX: 14, rootY: 11, midX: 14, midY: 14, endX: 14, endY: 16 },
      nearArm: { rootX: 8, rootY: 11, midX: 11, midY: 13, endX: 15, endY: 14 },
      stoneHatchet: { x: 15, y: 14 },
    };
  }
  if (f === 13) {
    return {
      ...base,
      torsoY: 11,
      leanX: 0,
      farArm: { rootX: 14, rootY: 11, midX: 14, midY: 14, endX: 14, endY: 16 },
      nearArm: { rootX: 8, rootY: 11, midX: 10, midY: 14, endX: 13, endY: 15 },
      stoneHatchet: { x: 13, y: 15 },
    };
  }

  // Frame 15 (14): Lower hands smoothly back to idle
  return {
    ...base,
    blink: true,
    nearArm: { rootX: 8, rootY: 11, midX: 9, midY: 14, endX: 10, endY: 16 },
  };
}

function buildGatherStonePose(frame: number): AdultPose {
  // Optional — Adult Stone Pickup (16-frame one-shot at 10 FPS):
  // Deeper squat (torsoY=15) + two-handed ground pickup & heavy lift (no baked rock)
  const f = frame % 16;
  const base = makeNeutralPose(0);
  if (f === 0 || f === 15) return base;

  if (f === 1) {
    return {
      ...base,
      torsoY: 12,
      leanX: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 12, midX: 15, midY: 15, endX: 15, endY: 17 },
      nearArm: { rootX: 9, rootY: 12, midX: 10, midY: 15, endX: 12, endY: 17 },
    };
  }
  if (f === 2) {
    return {
      ...base,
      torsoY: 14,
      leanX: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 14, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 11, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 14, midX: 16, midY: 17, endX: 16, endY: 19 },
      nearArm: { rootX: 9, rootY: 14, midX: 12, midY: 17, endX: 14, endY: 19 },
    };
  }
  if (f === 3 || f === 4) {
    // Deep squat reaching down with both hands (no baked rock)
    const reach = f === 4 ? 1 : 0;
    return {
      ...base,
      torsoY: 15,
      leanX: 1,
      headDx: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 19, midX: 14, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 9, rootY: 19, midX: 11, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 15, midX: 16, midY: 18, endX: 17, endY: 20 },
      nearArm: { rootX: 9, rootY: 15, midX: 12, midY: 18, endX: 15 + reach, endY: 20 },
      prop: 'cupped',
    };
  }
  if (f === 5 || f === 6) {
    // Grasp heavy stone on ground with both hands and begin two-handed lift
    const lift = f === 6 ? 1 : 0;
    return {
      ...base,
      torsoY: 15 - lift,
      leanX: 1,
      headDx: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 19 - lift, midX: 14, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 9, rootY: 19 - lift, midX: 11, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 15 - lift, midX: 16, midY: 17, endX: 17, endY: 19 - lift },
      nearArm: { rootX: 9, rootY: 15 - lift, midX: 12, midY: 17, endX: 15, endY: 19 - lift },
    };
  }
  if (f === 7 || f === 8) {
    // Heavy two-handed lift rising out of squat to waist height
    const step = f === 8 ? 1 : 0;
    return {
      ...base,
      torsoY: 13 - step,
      leanX: 1,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 13 - step, midX: 16, midY: 15 - step, endX: 17, endY: 16 - step },
      nearArm: { rootX: 9, rootY: 13 - step, midX: 11, midY: 15 - step, endX: 15, endY: 16 - step },
    };
  }
  if (f === 9 || f === 10) {
    // Stand upright holding lifted load in both bent arms at waist height
    return {
      ...base,
      torsoY: 11,
      leanX: 0,
      chestBreath: 1,
      farArm: { rootX: 14, rootY: 11, midX: 16, midY: 13, endX: 17, endY: 15 },
      nearArm: { rootX: 8, rootY: 11, midX: 10, midY: 14, endX: 15, endY: 15 },
    };
  }
  if (f === 11 || f === 12) {
    // Settle load into carry/stow and lower arms
    const drop = f === 12 ? 1 : 0;
    return {
      ...base,
      blink: f === 12,
      farArm: { rootX: 14, rootY: 11, midX: 15 - drop, midY: 14, endX: 15 - drop, endY: 16 },
      nearArm: { rootX: 8, rootY: 11, midX: 9, midY: 14, endX: 12 - drop, endY: 15 + drop },
    };
  }
  // Frames 14–15 (13..14): Settle smoothly to idle
  return {
    ...base,
    chestBreath: f === 14 ? 1 : 0,
    nearArm: {
      rootX: 8,
      rootY: 11,
      midX: 8,
      midY: 14,
      endX: f === 13 ? 10 : 9,
      endY: 16,
    },
  };
}

export function drawAdultHumanFrame(
  sex: AdultSex,
  action: AdultAction,
  frame: number
): HTMLCanvasElement {
  let pose: AdultPose;
  switch (action) {
    case 'idle':
      pose = makeNeutralPose(frame);
      break;
    case 'walk':
      pose = buildRoamPose(frame);
      break;
    case 'rest':
      pose = buildRestPose(frame);
      break;
    case 'run':
      pose = buildFleePose(frame);
      break;
    case 'gather':
      pose = buildGatherPose(frame);
      break;
    case 'eat':
      pose = buildEatPose(frame);
      break;
    case 'drink':
      pose = buildDrinkPose(frame);
      break;
    case 'chop':
      pose = buildChopPose(frame);
      break;
    case 'give':
      pose = buildGivePose(frame);
      break;
    case 'receive':
      pose = buildReceivePose(frame);
      break;
    case 'stockpile_use':
      pose = buildStockpileUsePose(frame);
      break;
    case 'hunt_capture':
      pose = buildHuntCapturePose(frame);
      break;
    case 'build_work':
      pose = buildBuildWorkPose(frame);
      break;
    case 'carry_walk':
      pose = buildCarryWalkPose(frame);
      break;
    case 'craft_axe':
      pose = buildCraftAxePose(frame);
      break;
    case 'gather_stone':
      pose = buildGatherStonePose(frame);
      break;
  }
  return renderAdultPose(sex, pose);
}

function makeAdultCellFn(sex: AdultSex, action: AdultAction): CellDrawFn {
  return (index: number) => drawAdultHumanFrame(sex, action, index);
}

export const HUMAN_SECTION: SpriteSectionDef = {
  id: 'sec-humans',
  short: 'Humans',
  title: 'Humans — Adults, Children & Elders',
  description:
    '24×24 Kinfield woodland settlers: Adult Male & Female, Child Boy & Girl (idle, roam, rest, flee, receive, eat, drink), and silver-haired Elder Male & Female with literal SVG fills.',
  items: [
    // Adult Male (7 MVP sheets)
    {
      name: 'human_male_idle_4x4',
      label: 'Adult Male — Idle (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('male', 'idle'),
    },
    {
      name: 'human_male_walk_4x4',
      label: 'Adult Male — Roam / Walk (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('male', 'walk'),
    },
    {
      name: 'human_male_rest_4x4',
      label: 'Adult Male — Rest (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('male', 'rest'),
    },
    {
      name: 'human_male_run_4x4',
      label: 'Adult Male — Flee / Run (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('male', 'run'),
    },
    {
      name: 'human_male_gather_4x4',
      label: 'Adult Male — Gather (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('male', 'gather'),
    },
    {
      name: 'human_male_eat_4x4',
      label: 'Adult Male — Eat (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('male', 'eat'),
    },
    {
      name: 'human_male_drink_4x4',
      label: 'Adult Male — Drink (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('male', 'drink'),
    },
    {
      name: 'human_male_chop_4x4',
      label: 'Adult Male — Chop (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('male', 'chop'),
    },
    {
      name: 'human_male_give_4x4',
      label: 'Adult Male — Give (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('male', 'give'),
    },
    {
      name: 'human_male_receive_4x4',
      label: 'Adult Male — Receive (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('male', 'receive'),
    },
    {
      name: 'human_male_stockpile_use_4x4',
      label: 'Adult Male — Stockpile Use (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('male', 'stockpile_use'),
    },
    {
      name: 'human_male_hunt_capture_4x4',
      label: 'Adult Male — Hunt Capture (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('male', 'hunt_capture'),
    },
    {
      name: 'human_male_build_work_4x4',
      label: 'Adult Male — Build Work (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('male', 'build_work'),
    },
    {
      name: 'human_male_carry_walk_4x4',
      label: 'Adult Male — Carry Walk (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('male', 'carry_walk'),
    },
    {
      name: 'human_male_craft_axe_4x4',
      label: 'Adult Male — Craft Axe (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('male', 'craft_axe'),
    },
    {
      name: 'human_male_gather_stone_4x4',
      label: 'Adult Male — Gather Stone (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('male', 'gather_stone'),
    },

    // Adult Female (8 sheets)
    {
      name: 'human_female_idle_4x4',
      label: 'Adult Female — Idle (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('female', 'idle'),
    },
    {
      name: 'human_female_walk_4x4',
      label: 'Adult Female — Roam / Walk (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('female', 'walk'),
    },
    {
      name: 'human_female_rest_4x4',
      label: 'Adult Female — Rest (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('female', 'rest'),
    },
    {
      name: 'human_female_run_4x4',
      label: 'Adult Female — Flee / Run (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('female', 'run'),
    },
    {
      name: 'human_female_gather_4x4',
      label: 'Adult Female — Gather (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('female', 'gather'),
    },
    {
      name: 'human_female_eat_4x4',
      label: 'Adult Female — Eat (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('female', 'eat'),
    },
    {
      name: 'human_female_drink_4x4',
      label: 'Adult Female — Drink (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('female', 'drink'),
    },
    {
      name: 'human_female_chop_4x4',
      label: 'Adult Female — Chop (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('female', 'chop'),
    },
    {
      name: 'human_female_give_4x4',
      label: 'Adult Female — Give (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('female', 'give'),
    },
    {
      name: 'human_female_receive_4x4',
      label: 'Adult Female — Receive (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('female', 'receive'),
    },
    {
      name: 'human_female_stockpile_use_4x4',
      label: 'Adult Female — Stockpile Use (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('female', 'stockpile_use'),
    },
    {
      name: 'human_female_hunt_capture_4x4',
      label: 'Adult Female — Hunt Capture (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('female', 'hunt_capture'),
    },
    {
      name: 'human_female_build_work_4x4',
      label: 'Adult Female — Build Work (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('female', 'build_work'),
    },
    {
      name: 'human_female_carry_walk_4x4',
      label: 'Adult Female — Carry Walk (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('female', 'carry_walk'),
    },
    {
      name: 'human_female_craft_axe_4x4',
      label: 'Adult Female — Craft Axe (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('female', 'craft_axe'),
    },
    {
      name: 'human_female_gather_stone_4x4',
      label: 'Adult Female — Gather Stone (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeAdultCellFn('female', 'gather_stone'),
    },

    // Child Boy (4 MVP sheets)
    {
      name: 'human_boy_idle_4x4',
      label: 'Child Boy — Idle (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeChildCellFn('boy', 'idle'),
    },
    {
      name: 'human_boy_roam_4x4',
      label: 'Child Boy — Roam (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeChildCellFn('boy', 'roam'),
    },
    {
      name: 'human_boy_rest_4x4',
      label: 'Child Boy — Rest (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeChildCellFn('boy', 'rest'),
    },
    {
      name: 'human_boy_flee_4x4',
      label: 'Child Boy — Flee (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeChildCellFn('boy', 'flee'),
    },
    {
      name: 'human_boy_receive_4x4',
      label: 'Child Boy — Receive (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeChildCellFn('boy', 'receive'),
    },
    {
      name: 'human_boy_eat_4x4',
      label: 'Child Boy — Eat (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeChildCellFn('boy', 'eat'),
    },
    {
      name: 'human_boy_drink_4x4',
      label: 'Child Boy — Drink (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeChildCellFn('boy', 'drink'),
    },
    {
      name: 'human_boy_gather_4x4',
      label: 'Child Boy — Gather (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeChildCellFn('boy', 'gather'),
    },

    // Child Girl (7 sheets)
    {
      name: 'human_girl_idle_4x4',
      label: 'Child Girl — Idle (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeChildCellFn('girl', 'idle'),
    },
    {
      name: 'human_girl_roam_4x4',
      label: 'Child Girl — Roam (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeChildCellFn('girl', 'roam'),
    },
    {
      name: 'human_girl_rest_4x4',
      label: 'Child Girl — Rest (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeChildCellFn('girl', 'rest'),
    },
    {
      name: 'human_girl_flee_4x4',
      label: 'Child Girl — Flee (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeChildCellFn('girl', 'flee'),
    },
    {
      name: 'human_girl_receive_4x4',
      label: 'Child Girl — Receive (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeChildCellFn('girl', 'receive'),
    },
    {
      name: 'human_girl_eat_4x4',
      label: 'Child Girl — Eat (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeChildCellFn('girl', 'eat'),
    },
    {
      name: 'human_girl_drink_4x4',
      label: 'Child Girl — Drink (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeChildCellFn('girl', 'drink'),
    },
    {
      name: 'human_girl_gather_4x4',
      label: 'Child Girl — Gather (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeChildCellFn('girl', 'gather'),
    },

    // Elder Male (7 lifecycle sheets)
    {
      name: 'human_elder_male_idle_4x4',
      label: 'Elder Male — Idle (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeElderCellFn('male', 'idle'),
    },
    {
      name: 'human_elder_male_roam_4x4',
      label: 'Elder Male — Roam (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeElderCellFn('male', 'roam'),
    },
    {
      name: 'human_elder_male_rest_4x4',
      label: 'Elder Male — Rest (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeElderCellFn('male', 'rest'),
    },
    {
      name: 'human_elder_male_flee_4x4',
      label: 'Elder Male — Flee (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeElderCellFn('male', 'flee'),
    },
    {
      name: 'human_elder_male_receive_4x4',
      label: 'Elder Male — Receive (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeElderCellFn('male', 'receive'),
    },
    {
      name: 'human_elder_male_eat_4x4',
      label: 'Elder Male — Eat (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeElderCellFn('male', 'eat'),
    },
    {
      name: 'human_elder_male_drink_4x4',
      label: 'Elder Male — Drink (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeElderCellFn('male', 'drink'),
    },
    {
      name: 'human_elder_male_gather_4x4',
      label: 'Elder Male — Gather (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeElderCellFn('male', 'gather'),
    },

    // Elder Female (7 lifecycle sheets)
    {
      name: 'human_elder_female_idle_4x4',
      label: 'Elder Female — Idle (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeElderCellFn('female', 'idle'),
    },
    {
      name: 'human_elder_female_roam_4x4',
      label: 'Elder Female — Roam (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeElderCellFn('female', 'roam'),
    },
    {
      name: 'human_elder_female_rest_4x4',
      label: 'Elder Female — Rest (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeElderCellFn('female', 'rest'),
    },
    {
      name: 'human_elder_female_flee_4x4',
      label: 'Elder Female — Flee (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeElderCellFn('female', 'flee'),
    },
    {
      name: 'human_elder_female_receive_4x4',
      label: 'Elder Female — Receive (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeElderCellFn('female', 'receive'),
    },
    {
      name: 'human_elder_female_eat_4x4',
      label: 'Elder Female — Eat (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeElderCellFn('female', 'eat'),
    },
    {
      name: 'human_elder_female_drink_4x4',
      label: 'Elder Female — Drink (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeElderCellFn('female', 'drink'),
    },
    {
      name: 'human_elder_female_gather_4x4',
      label: 'Elder Female — Gather (4×4)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeElderCellFn('female', 'gather'),
    },
  ],
};

// ============================================================================
// CHILD CHARACTER DESIGNS (BOY & GIRL) — PROPORTIONALLY DISTINCT KINFIELD KIDS
// ============================================================================

const BOY_PAL: CharacterPalette = {
  outline: OUTLINE,
  skinLit: hex('#edb891'),
  skinMid: hex('#d4966e'),
  skinDark: hex('#a86b47'),
  eyeWhite: hex('#f7f4ed'),
  eyeIris: hex('#263324'),
  lipShade: hex('#b06c4b'),
  hairLit: hex('#b5733b'),
  hairMid: hex('#8a5027'),
  hairDark: hex('#5c3217'),
  hairAccent: hex('#5c3217'),
  collarLit: hex('#ebe1cc'),
  collarMid: hex('#c7bba3'),
  tunicLit: hex('#cf9653'),
  tunicMid: hex('#ad763b'),
  tunicDark: hex('#7a5024'),
  vestLit: hex('#627d4d'),
  vestMid: hex('#496138'),
  vestDark: hex('#314225'),
  beltLit: hex('#8f5c38'),
  beltMid: hex('#6b4226'),
  beltDark: hex('#472a16'),
  buckle: hex('#deb352'),
  pantsLit: hex('#667063'),
  pantsMid: hex('#4e574b'),
  pantsDark: hex('#363d34'),
  bootLit: hex('#6e4b34'),
  bootMid: hex('#523624'),
  bootDark: hex('#362115'),
  gatherHerbLit: hex('#79cc52'),
  gatherHerbDark: hex('#438732'),
  gatherBerry: hex('#e3564b'),
  rationLit: hex('#edb968'),
  rationDark: hex('#b87d35'),
};

const GIRL_PAL: CharacterPalette = {
  outline: OUTLINE,
  skinLit: hex('#f4c6a8'),
  skinMid: hex('#dea17f'),
  skinDark: hex('#b57758'),
  eyeWhite: hex('#f7f4ed'),
  eyeIris: hex('#243642'),
  lipShade: hex('#c97761'),
  hairLit: hex('#7d5233'),
  hairMid: hex('#5c3a22'),
  hairDark: hex('#3d2415'),
  hairAccent: hex('#b84d57'),
  collarLit: hex('#f2ead8'),
  collarMid: hex('#d4cab4'),
  tunicLit: hex('#d9cfb8'),
  tunicMid: hex('#bfb399'),
  tunicDark: hex('#8f846e'),
  vestLit: hex('#5c8a72'),
  vestMid: hex('#446b57'),
  vestDark: hex('#2e4a3c'),
  beltLit: hex('#96613e'),
  beltMid: hex('#704529'),
  beltDark: hex('#4a2c19'),
  buckle: hex('#deb352'),
  pantsLit: hex('#5d5663'),
  pantsMid: hex('#46404a'),
  pantsDark: hex('#2f2a33'),
  bootLit: hex('#754c38'),
  bootMid: hex('#573626'),
  bootDark: hex('#382116'),
  gatherHerbLit: hex('#79cc52'),
  gatherHerbDark: hex('#438732'),
  gatherBerry: hex('#e3564b'),
  rationLit: hex('#edb968'),
  rationDark: hex('#b87d35'),
};

function drawChildLeg(
  fg: PixelGrid,
  p: CharacterPalette,
  leg: LimbCoord,
  far: boolean,
  seated = false
): void {
  const thighCol = far ? p.pantsDark : p.pantsMid;
  const shinCol = far ? p.pantsDark : p.pantsMid;

  const rx = Math.round(leg.rootX);
  const ry = Math.round(leg.rootY);
  const mx = Math.round(leg.midX);
  const my = Math.round(leg.midY);
  const ex = Math.round(leg.endX);
  const ey = Math.round(leg.endY);

  // Shorter compact child legs (1px-2px slender profile)
  fg.line(rx, ry, mx, my, thighCol);
  if (!far || seated) {
    fg.set(rx + 1, ry, far ? p.pantsMid : p.pantsLit);
  }
  const ankleY = ey - 1;
  fg.line(mx, my, ex, ankleY, shinCol);
  if (!far) {
    fg.set(mx + 1, my, p.pantsLit);
  }

  // Smaller 2px child ankle boot planted at ey (toe facing right)
  const bootMain = far ? p.bootDark : p.bootMid;
  const bootTop = far ? p.bootMid : p.bootLit;
  fg.set(ex, ankleY, bootTop);
  fg.set(ex, ey, p.bootDark);
  fg.set(ex + 1, ey, bootMain);
}

function drawChildArm(
  fg: PixelGrid,
  p: CharacterPalette,
  child: ChildType,
  arm: LimbCoord,
  far: boolean,
  cupped = false
): void {
  const rx = Math.round(arm.rootX);
  const ry = Math.round(arm.rootY);
  const mx = Math.round(arm.midX);
  const my = Math.round(arm.midY);
  const ex = Math.round(arm.endX);
  const ey = Math.round(arm.endY);

  const sleeveMid = far ? p.tunicDark : p.tunicMid;
  const sleeveLit = far ? p.tunicMid : p.tunicLit;
  const skinCol = far ? p.skinDark : p.skinMid;
  const skinHi = far ? p.skinMid : p.skinLit;

  // Short child upper sleeve
  fg.line(rx, ry, mx, my, sleeveMid);
  fg.set(rx, ry, sleeveLit);

  // Forearm: girl wears short puffed blouse sleeve + bare forearm; boy wears rolled ochre smock cuff
  if (child === 'girl') {
    fg.line(mx, my, ex, ey, skinCol);
  } else {
    fg.line(mx, my, ex, ey, sleeveMid);
    fg.set(mx, my, sleeveLit);
  }

  // Smaller 2px child hand (or cupped palm arc for drink/receive approach)
  fg.set(ex, ey, skinHi);
  fg.set(ex + 1, ey, skinCol);
  if (cupped) {
    fg.set(ex + 1, ey - 1, skinHi);
    fg.set(ex + 2, ey - 1, skinCol);
  }
}

function drawChildTorso(
  fg: PixelGrid,
  p: CharacterPalette,
  child: ChildType,
  pose: AdultPose
): void {
  const tx = Math.round(pose.torsoX + pose.leanX * 0.45);
  const ty = Math.round(pose.torsoY + (pose.shoulderLift ?? 0));
  const lean = Math.round(pose.leanX);
  const breath = pose.chestBreath ?? 0;

  if (pose.seated) {
    // Low, compact seated child torso (3-4px tall + tucked seat)
    const sx = tx;
    const sy = ty;

    fg.rect(sx - 2, sy + 1, 5, 3, child === 'girl' ? p.vestMid : p.tunicMid);
    fg.line(sx - 2, sy + 1, sx - 2, sy + 3, child === 'girl' ? p.vestDark : p.tunicDark);
    fg.set(sx, sy, p.collarMid);
    fg.set(sx + 1, sy, p.collarLit);

    if (child === 'boy') {
      // Olive suspender straps over ochre smock
      fg.set(sx - 1, sy + 1, p.vestMid);
      fg.set(sx + 1, sy + 1, p.vestLit);
      fg.set(sx + 2 + breath, sy + 1, p.tunicLit);
      fg.set(sx - 1, sy + 2, p.beltMid);
      fg.set(sx, sy + 2, p.beltLit);
      fg.set(sx + 1, sy + 2, p.buckle);
    } else {
      // Sage pinafore apron + berry trim over cream blouse
      fg.set(sx - 1, sy + 1, p.vestLit);
      fg.set(sx + 2 + breath, sy + 1, p.vestLit);
      fg.set(sx, sy + 2, p.hairAccent);
      fg.set(sx + 1, sy + 2, p.beltMid);
    }

    // Seated hem / shorts & ground-anchored seated base (y = 20..21)
    fg.line(sx - 2, sy + 3, sx + 2, sy + 3, child === 'girl' ? p.vestDark : p.pantsMid);
    fg.set(sx + 1, sy + 3, child === 'girl' ? p.vestMid : p.pantsLit);
    fg.line(sx - 2, sy + 4, sx + 1, sy + 4, child === 'girl' ? p.vestDark : p.pantsDark);
    fg.set(sx, sy + 4, child === 'girl' ? p.vestMid : p.pantsMid);
    return;
  }

  // Upright / walking / sprinting compact child torso (4px tall, 5px narrow shoulders: tx-2..tx+2)
  const topX = tx + Math.round(lean * 0.5);
  const midX = tx + Math.round(lean * 0.25);

  fg.rect(topX - 2, ty, 5, 2, child === 'girl' ? p.vestMid : p.tunicMid);
  fg.rect(midX - 2, ty + 2, 5, 1, child === 'girl' ? p.vestMid : p.tunicMid);

  if (child === 'boy') {
    // Cream smock collar + olive suspender straps + breathing highlight
    fg.set(topX, ty, p.collarLit);
    fg.set(topX + 1, ty, p.collarMid);
    fg.set(topX - 1, ty, p.vestLit); // left suspender strap
    fg.set(topX + 2, ty, p.vestLit); // right suspender strap
    fg.set(topX - 1, ty + 1, p.vestMid);
    fg.set(topX + 1, ty + 1, p.vestLit);
    fg.set(topX + 2 + breath, ty + 1, p.tunicLit);
    fg.set(midX - 2, ty + 1, p.tunicDark);
    // Belt row (ty + 2)
    fg.line(midX - 2, ty + 2, midX + 2, ty + 2, p.beltMid);
    fg.set(midX + 1, ty + 2, p.buckle);
    fg.set(midX - 1, ty + 2, p.beltLit);
    // Smock hem + knee breeches top (ty + 3)
    fg.line(tx - 2, ty + 3, tx + 2, ty + 3, p.tunicDark);
    fg.set(tx + 1, ty + 3, p.tunicMid);
    fg.set(tx, ty + 3, p.tunicMid);
  } else {
    // Cream puffed collar + sage pinafore bib & pocket + flared apron hem
    fg.set(topX - 1, ty, p.tunicLit);
    fg.set(topX, ty, p.collarLit);
    fg.set(topX + 1, ty, p.collarMid);
    fg.set(topX + 2, ty, p.vestLit);
    fg.set(topX - 1, ty + 1, p.vestLit);
    fg.set(topX + 2 + breath, ty + 1, p.vestLit);
    fg.set(midX - 2, ty + 1, p.vestDark);
    // Waist sash + small stitched pocket (ty + 2)
    fg.line(midX - 2, ty + 2, midX + 2, ty + 2, p.beltMid);
    fg.set(midX, ty + 2, p.hairAccent);
    fg.set(midX + 1, ty + 2, p.beltLit);
    // A-line flared pinafore skirt hem (ty + 3)
    fg.line(tx - 2, ty + 3, tx + 3, ty + 3, p.vestDark);
    fg.set(tx, ty + 3, p.vestMid);
    fg.set(tx + 1, ty + 3, p.vestLit);
    fg.set(tx + 2, ty + 3, p.vestMid);
  }
}

function drawChildHead(
  fg: PixelGrid,
  p: CharacterPalette,
  child: ChildType,
  pose: AdultPose
): void {
  const hx = Math.round(11 + pose.leanX + pose.headDx);
  const hy = Math.round(pose.torsoY - 8 + pose.headDy);
  const trail = pose.hairTrail ?? 0;

  // Proportionally larger rounded child head (hy..hy+6 face/hair, hy+7 chin outline separator)
  fg.rect(hx - 2, hy + 2, 6, 4, p.skinMid);
  fg.rect(hx - 1, hy + 2, 4, 3, p.skinLit);

  // Soft ear + rounded child cheek
  fg.set(hx - 2, hy + 3, p.skinMid);
  fg.set(hx - 2, hy + 4, p.skinDark);

  // Small subtle button nose at right profile
  const noseY = pose.headTiltUp ? hy + 3 : pose.headTiltDown ? hy + 5 : hy + 4;
  fg.set(hx + 4, noseY, p.skinMid);
  fg.set(hx + 3, hy + 4, p.skinLit);

  // Crisp 2x2 Terraria-readability eye (bright, expressive child eye)
  const eyeTopY = pose.headTiltDown ? hy + 4 : hy + 3;
  const eyeBotY = eyeTopY + 1;
  if (pose.blink) {
    fg.set(hx + 2, eyeBotY, p.hairDark);
    fg.set(hx + 3, eyeBotY, p.skinDark);
  } else {
    fg.set(hx + 2, eyeTopY, p.eyeWhite);
    fg.set(hx + 3, eyeTopY, p.eyeIris);
    fg.set(hx + 2, eyeBotY, p.eyeWhite);
    fg.set(hx + 3, eyeBotY, p.eyeIris);
  }

  // Soft youthful cheek blush / rounded beardless jaw (hy+5..hy+6)
  fg.set(hx + 1, hy + 5, p.skinLit);
  fg.set(hx + 2, hy + 5, p.lipShade);
  fg.set(hx + 3, hy + 5, p.skinMid);
  const jawY = pose.chew ? hy + 7 : hy + 6;
  fg.line(hx - 1, hy + 6, hx + 2, hy + 6, p.skinDark);
  fg.set(hx, hy + 6, p.skinMid);
  fg.set(hx + 1, hy + 6, p.skinMid);
  if (pose.chew) {
    fg.set(hx + 2, jawY, p.skinDark);
  }
  fg.line(hx - 1, hy + 7, hx + 2, hy + 7, p.outline);

  if (child === 'boy') {
    // Tousled chestnut-amber hair with playful top cowlick & messy bangs
    fg.set(hx - 1, hy - 1, p.hairLit); // playful top cowlick tuft
    fg.set(hx + 1, hy - 1, p.hairMid);
    fg.line(hx - 2, hy, hx + 3, hy, p.hairMid);
    fg.line(hx - 1, hy, hx + 2, hy, p.hairLit);
    fg.line(hx - 3, hy + 1, hx + 4, hy + 1, p.hairMid);
    fg.line(hx - 1, hy + 1, hx + 2, hy + 1, p.hairLit);
    fg.set(hx + 4, hy + 1, p.hairLit); // tousled forelock
    fg.line(hx - 4, hy + 2, hx + 4, hy + 2, p.hairMid);
    fg.set(hx - 4, hy + 2, p.hairDark);
    fg.set(hx, hy + 2, p.hairLit);
    fg.set(hx + 2, hy + 2, p.hairDark);
    fg.set(hx + 3, hy + 2, p.hairDark);
    // Shaggy boy nape + wind-tousled hair trail on sprint (always connected)
    fg.line(hx - 4 + Math.min(0, trail), hy + 3, hx - 3, hy + 3, p.hairDark);
    fg.set(hx - 3, hy + 4, p.hairDark);
    fg.set(hx - 3, hy + 5, p.hairMid);
    if (trail < 0) {
      fg.line(hx - 4 + trail, hy + 1, hx - 3, hy + 1, p.hairMid);
      fg.line(hx - 4 + trail, hy + 2, hx - 3, hy + 2, p.hairDark);
    }
  } else {
    // Smooth rounded walnut-brown bob with soft bangs, berry ribbon & bouncy high ponytail
    fg.line(hx - 2, hy, hx + 3, hy, p.hairMid);
    fg.line(hx - 1, hy, hx + 2, hy, p.hairLit);
    fg.line(hx - 3, hy + 1, hx + 3, hy + 1, p.hairMid);
    fg.line(hx - 2, hy + 1, hx + 1, hy + 1, p.hairLit);
    fg.set(hx + 3, hy + 1, p.hairLit);
    // Neat side bangs over brow
    fg.line(hx - 4, hy + 2, hx + 3, hy + 2, p.hairMid);
    fg.set(hx - 4, hy + 2, p.hairDark);
    fg.set(hx - 1, hy + 2, p.hairLit);
    fg.set(hx + 2, hy + 2, p.hairDark);
    fg.set(hx + 3, hy + 2, p.hairDark);
    // Temple framing lock + wild-berry hair ribbon
    fg.set(hx - 4, hy + 3, p.hairAccent);
    fg.set(hx - 3, hy + 3, p.hairMid);
    fg.set(hx - 3, hy + 4, p.hairMid);
    fg.set(hx - 4, hy + 4, p.hairAccent);
    // Bouncy ponytail curl connected cleanly to ribbon
    const px = hx - 5 + trail;
    fg.line(px, hy + 3, hx - 5, hy + 3, p.hairMid);
    fg.line(px, hy + 4, hx - 5, hy + 4, p.hairLit);
    fg.set(px + 1, hy + 5, p.hairMid);
    fg.set(hx - 4, hy + 5, p.hairDark);
  }
}

function renderChildPose(child: ChildType, pose: AdultPose): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = child === 'boy' ? BOY_PAL : GIRL_PAL;
  const isCupped = pose.prop === 'cupped';

  // 1. Far arm behind torso
  drawChildArm(fg, p, child, pose.farArm, true, isCupped);

  // 2. Far leg behind near leg
  drawChildLeg(fg, p, pose.farLeg, true, pose.seated);

  // 3. Compact child torso
  drawChildTorso(fg, p, child, pose);

  // 4. Near leg
  drawChildLeg(fg, p, pose.nearLeg, false, pose.seated);

  // 5. Proportionally larger child head & distinct hairstyle
  drawChildHead(fg, p, child, pose);

  // 6. Near arm in foreground + food prop (eat)
  drawChildArm(fg, p, child, pose.nearArm, false, isCupped);
  drawHandProp(fg, p, pose);

  // 7. Crisp 1px dark silhouette outline matching adults
  fg.outline(p.outline);
  return fg.toCanvas();
}

function buildChildIdlePose(frame: number): AdultPose {
  // Grounded at y = 21 with subtle breathing, weight/hand shift, and occasional blink
  const inhale = frame >= 5 && frame <= 10;
  const shoulderLift = frame >= 6 && frame <= 8 ? -1 : 0;
  const weightShift = frame >= 3 && frame <= 6 ? 1 : 0;
  const blink = frame === 12 || frame === 13;

  return {
    torsoX: 11,
    torsoY: 14,
    leanX: 0,
    headDx: 0,
    headDy: 0,
    blink,
    chestBreath: inhale ? 1 : 0,
    shoulderLift,
    hairTrail: 0,
    farLeg: {
      rootX: 12,
      rootY: 18,
      midX: 12,
      midY: 19,
      endX: 12,
      endY: 21,
    },
    nearLeg: {
      rootX: 9,
      rootY: 18,
      midX: 9,
      midY: 19,
      endX: 9,
      endY: 21,
    },
    farArm: {
      rootX: 13,
      rootY: 14 + shoulderLift,
      midX: 13,
      midY: 16 + shoulderLift,
      endX: 13 + weightShift,
      endY: 17,
    },
    nearArm: {
      rootX: 8,
      rootY: 14 + shoulderLift,
      midX: 8,
      midY: 16 + shoulderLift,
      endX: 8 + weightShift,
      endY: 17,
    },
  };
}

function buildChildRoamPose(frame: number): AdultPose {
  // Light, short child steps over 16 frames with clear foot contact at y = 21 and relaxed arm swings
  const t = (frame / 16) * Math.PI * 2;
  const bob = -Math.round(Math.abs(Math.cos(t)) * 0.7);

  const nearSwing = Math.sin(t);
  const farSwing = Math.sin(t + Math.PI);
  const nearLift = Math.max(0, Math.cos(t));
  const farLift = Math.max(0, Math.cos(t + Math.PI));

  const nearFootX = 10 + Math.round(nearSwing * 1.8);
  const farFootX = 11 + Math.round(farSwing * 1.8);
  const nearFootY = 21 - Math.round(nearLift * 1.1);
  const farFootY = 21 - Math.round(farLift * 1.1);

  const nearHandX = 8 + Math.round(farSwing * 1.6);
  const farHandX = 13 + Math.round(nearSwing * 1.6);
  const nearHandY = 17 + bob - Math.round(Math.abs(farSwing) * 0.6);
  const farHandY = 17 + bob - Math.round(Math.abs(nearSwing) * 0.6);

  return {
    torsoX: 11,
    torsoY: 14 + bob,
    leanX: 0,
    headDx: 0,
    headDy: 0,
    blink: frame === 11,
    hairTrail: Math.abs(nearSwing) > 0.65 ? -1 : 0,
    farLeg: {
      rootX: 12,
      rootY: 18 + bob,
      midX: Math.round((12 + farFootX) * 0.5 + 0.3),
      midY: 19 + bob,
      endX: farFootX,
      endY: farFootY,
    },
    nearLeg: {
      rootX: 9,
      rootY: 18 + bob,
      midX: Math.round((9 + nearFootX) * 0.5 + 0.3),
      midY: 19 + bob,
      endX: nearFootX,
      endY: nearFootY,
    },
    farArm: {
      rootX: 13,
      rootY: 14 + bob,
      midX: Math.round((13 + farHandX) * 0.5),
      midY: 16 + bob,
      endX: farHandX,
      endY: farHandY,
    },
    nearArm: {
      rootX: 8,
      rootY: 14 + bob,
      midX: Math.round((8 + nearHandX) * 0.5),
      midY: 16 + bob,
      endX: nearHandX,
      endY: nearHandY,
    },
  };
}

function buildChildRestPose(frame: number): AdultPose {
  // Comfortable seated rest pose grounded at y = 21 with noticeably lower silhouette and slow breathing
  const inhale = frame >= 4 && frame <= 10;
  const shoulderLift = frame >= 5 && frame <= 9 ? -1 : 0;
  const restEyes = frame >= 6 && frame <= 11;

  return {
    torsoX: 10,
    torsoY: 17,
    leanX: 1,
    headDx: 0,
    headDy: 0,
    headTiltDown: true,
    blink: restEyes,
    chestBreath: inhale ? 1 : 0,
    shoulderLift,
    hairTrail: 0,
    seated: true,
    farLeg: {
      rootX: 11,
      rootY: 20,
      midX: 13,
      midY: 19,
      endX: 14,
      endY: 21,
    },
    nearLeg: {
      rootX: 9,
      rootY: 20,
      midX: 11,
      midY: 19,
      endX: 12,
      endY: 21,
    },
    farArm: {
      rootX: 12,
      rootY: 18 + shoulderLift,
      midX: 13,
      midY: 19,
      endX: 13,
      endY: 20,
    },
    nearArm: {
      rootX: 8,
      rootY: 18 + shoulderLift,
      midX: 9,
      midY: 19,
      endX: 11,
      endY: 19,
    },
  };
}

function buildChildFleePose(frame: number): AdultPose {
  // Urgent child sprint: 2 rapid cycles over 16 frames, clear forward lean, pumping elbows, quick strides
  const t = ((frame % 8) / 8) * Math.PI * 2;
  const bound = -Math.round(Math.abs(Math.sin(t)) * 1.2);
  const torsoY = 15 + bound;

  const nearSwing = Math.sin(t);
  const farSwing = Math.sin(t + Math.PI);
  const nearLift = Math.max(0, Math.cos(t));
  const farLift = Math.max(0, Math.cos(t + Math.PI));

  const nearFootX = 10 + Math.round(nearSwing * 2.8);
  const farFootX = 11 + Math.round(farSwing * 2.8);
  const nearFootY = 21 - Math.round(nearLift * 2.1);
  const farFootY = 21 - Math.round(farLift * 2.1);

  const nearArmDir = farSwing;
  const farArmDir = nearSwing;
  const nearElbowX = 9 + Math.round(nearArmDir * 1.3);
  const nearHandX =
    nearArmDir >= 0
      ? nearElbowX + 2 + Math.round(nearArmDir * 0.8)
      : nearElbowX - 1;
  const nearHandY = torsoY + (nearArmDir > 0.15 ? 0 : 2);

  const farElbowX = 14 + Math.round(farArmDir * 1.1);
  const farHandX = farArmDir >= 0 ? farElbowX + 1 : farElbowX;
  const farHandY = torsoY + (farArmDir > 0.15 ? 0 : 2);

  return {
    torsoX: 11,
    torsoY,
    leanX: 2,
    headDx: 0,
    headDy: 0,
    blink: false,
    hairTrail: -2,
    farLeg: {
      rootX: 12,
      rootY: 18 + bound,
      midX: Math.round((12 + farFootX) * 0.5 + (farLift > 0.25 ? 1.2 : 0)),
      midY: 19 + bound - Math.round(farLift * 1.0),
      endX: farFootX,
      endY: farFootY,
    },
    nearLeg: {
      rootX: 9,
      rootY: 18 + bound,
      midX: Math.round((9 + nearFootX) * 0.5 + (nearLift > 0.25 ? 1.2 : 0)),
      midY: 19 + bound - Math.round(nearLift * 1.0),
      endX: nearFootX,
      endY: nearFootY,
    },
    farArm: {
      rootX: 14,
      rootY: torsoY,
      midX: farElbowX,
      midY: torsoY + 1,
      endX: farHandX,
      endY: farHandY,
    },
    nearArm: {
      rootX: 9,
      rootY: torsoY,
      midX: nearElbowX,
      midY: torsoY + 1,
      endX: nearHandX,
      endY: nearHandY,
    },
  };
}

function buildChildReceivePose(frame: number): AdultPose {
  // One-shot: reach toward adult, meet their hand on frame 9 (idx 8) at (18..19, 14),
  // draw empty hand back toward chest (never mouth), return to idle
  const f = frame % 16;
  if (f === 0 || f === 15) return buildChildIdlePose(0);

  if (f === 1) {
    return {
      ...buildChildIdlePose(0),
      nearArm: { rootX: 8, rootY: 14, midX: 9, midY: 15, endX: 10, endY: 16 },
    };
  }
  if (f === 2) {
    return {
      ...buildChildIdlePose(0),
      nearArm: { rootX: 8, rootY: 14, midX: 10, midY: 15, endX: 12, endY: 15 },
      prop: 'cupped',
    };
  }
  if (f === 3) {
    return {
      ...buildChildIdlePose(0),
      nearArm: { rootX: 8, rootY: 14, midX: 11, midY: 15, endX: 14, endY: 15 },
      prop: 'cupped',
    };
  }
  if (f === 4) {
    return {
      ...buildChildIdlePose(0),
      leanX: 1,
      farArm: { rootX: 14, rootY: 14, midX: 14, midY: 16, endX: 13, endY: 17 },
      nearArm: { rootX: 9, rootY: 14, midX: 12, midY: 14, endX: 15, endY: 14 },
      prop: 'cupped',
    };
  }
  if (f === 5) {
    return {
      ...buildChildIdlePose(0),
      leanX: 1,
      farArm: { rootX: 14, rootY: 14, midX: 14, midY: 16, endX: 13, endY: 17 },
      nearArm: { rootX: 9, rootY: 14, midX: 13, midY: 14, endX: 16, endY: 14 },
      prop: 'cupped',
    };
  }
  if (f === 6 || f === 7) {
    return {
      ...buildChildIdlePose(0),
      leanX: 1,
      farArm: { rootX: 14, rootY: 14, midX: 14, midY: 16, endX: 13, endY: 17 },
      nearArm: { rootX: 9, rootY: 14, midX: 14, midY: 14, endX: 17, endY: 14 },
      prop: 'cupped',
    };
  }
  if (f === 8) {
    // Frame 9 (idx 8): Synchronized handoff contact at (18..19, 14) with empty hand
    return {
      ...buildChildIdlePose(0),
      leanX: 1,
      farArm: { rootX: 14, rootY: 14, midX: 14, midY: 16, endX: 13, endY: 17 },
      nearArm: { rootX: 9, rootY: 14, midX: 14, midY: 14, endX: 18, endY: 14 },
    };
  }
  if (f === 9) {
    // Draw empty closed hand back toward chest
    return {
      ...buildChildIdlePose(0),
      leanX: 1,
      nearArm: { rootX: 9, rootY: 14, midX: 13, midY: 14, endX: 15, endY: 14 },
    };
  }
  if (f === 10) {
    return {
      ...buildChildIdlePose(0),
      nearArm: { rootX: 8, rootY: 14, midX: 11, midY: 15, endX: 13, endY: 15 },
    };
  }
  if (f === 11) {
    // Hold briefly at chest/waist (never raised to mouth)
    return {
      ...buildChildIdlePose(0),
      headTiltDown: true,
      nearArm: { rootX: 8, rootY: 14, midX: 10, midY: 15, endX: 11, endY: 15 },
    };
  }
  if (f === 12) {
    return {
      ...buildChildIdlePose(0),
      blink: true,
      nearArm: { rootX: 8, rootY: 14, midX: 9, midY: 16, endX: 10, endY: 16 },
    };
  }
  if (f === 13) {
    return {
      ...buildChildIdlePose(0),
      blink: true,
      nearArm: { rootX: 8, rootY: 14, midX: 8, midY: 16, endX: 9, endY: 17 },
    };
  }
  return {
    ...buildChildIdlePose(0),
    chestBreath: 1,
  };
}

function buildChildEatPose(frame: number): AdultPose {
  // One-shot matching adult eat: feet planted at y=21, reach belt, lift ration to mouth (y=11), bite/chew, lower hand
  const f = frame % 16;
  if (f === 0 || f === 15) return buildChildIdlePose(0);

  if (f === 1 || f === 2) {
    return {
      ...buildChildIdlePose(0),
      headTiltDown: f === 2,
      nearArm: {
        rootX: 8,
        rootY: 14,
        midX: 8,
        midY: 15,
        endX: f === 1 ? 9 : 11,
        endY: 16,
      },
    };
  }
  if (f === 3) {
    return {
      ...buildChildIdlePose(0),
      nearArm: { rootX: 8, rootY: 14, midX: 10, midY: 15, endX: 12, endY: 15 },
      prop: 'ration',
      propX: 12,
      propY: 15,
    };
  }
  if (f === 4 || f === 5) {
    const step = f === 5 ? 1 : 0;
    return {
      ...buildChildIdlePose(0),
      nearArm: {
        rootX: 8,
        rootY: 14,
        midX: 11,
        midY: 14 - step,
        endX: 13 + step,
        endY: 14 - step * 2,
      },
      prop: 'ration',
      propX: 13 + step,
      propY: 14 - step * 2,
    };
  }
  if (f === 6 || f === 7) {
    return {
      ...buildChildIdlePose(0),
      headTiltUp: f === 6,
      blink: f === 7,
      nearArm: { rootX: 8, rootY: 14, midX: 11, midY: 13, endX: 14, endY: 11 },
      prop: 'ration',
      propX: 14,
      propY: 11,
    };
  }
  if (f >= 8 && f <= 11) {
    const drop = f - 8;
    return {
      ...buildChildIdlePose(0),
      chew: f === 8 || f === 10,
      blink: f === 10 || f === 11,
      nearArm: {
        rootX: 8,
        rootY: 14,
        midX: 10 - Math.min(2, drop),
        midY: 14 + Math.min(2, drop),
        endX: 13 - drop,
        endY: 13 + drop,
      },
    };
  }
  const settle = f - 12;
  return {
    ...buildChildIdlePose(0),
    nearArm: {
      rootX: 8,
      rootY: 14,
      midX: 8,
      midY: 16,
      endX: Math.max(8, 10 - settle),
      endY: 17,
    },
  };
}

function buildChildDrinkPose(frame: number): AdultPose {
  // One-shot matching adult drink: crouch at bank (feet planted y=21), cupped hands scoop (no container/water), sip at mouth, return
  const f = frame % 16;
  if (f === 0 || f === 15) return buildChildIdlePose(0);

  if (f === 1 || f === 2) {
    const depth = f === 2 ? 1 : 0;
    return {
      ...buildChildIdlePose(0),
      torsoY: 15 + depth,
      leanX: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 19, midX: 13, midY: 20, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 19, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 13, rootY: 15 + depth, midX: 14, midY: 17 + depth, endX: 15, endY: 18 + depth },
      nearArm: { rootX: 8, rootY: 15 + depth, midX: 11, midY: 17 + depth, endX: 12 + depth, endY: 18 + depth },
    };
  }
  if (f >= 3 && f <= 5) {
    const scoopStep = f - 3;
    const handX = f === 3 ? 15 : f === 4 ? 16 : 15;
    const handY = f === 3 ? 20 : f === 4 ? 20 : 18;
    return {
      ...buildChildIdlePose(0),
      torsoY: 16,
      leanX: 2,
      headDx: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 19, midX: 13, midY: 20, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 19, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 16, midX: 15, midY: 18, endX: handX + 1, endY: handY },
      nearArm: { rootX: 9, rootY: 16, midX: 12 + Math.min(1, scoopStep), midY: 18, endX: handX, endY: handY },
      prop: 'cupped',
    };
  }
  if (f === 6 || f === 7) {
    const rise = f === 7 ? 1 : 0;
    return {
      ...buildChildIdlePose(0),
      torsoY: 15 - rise,
      leanX: 1,
      farLeg: { rootX: 12, rootY: 19 - rise, midX: 13, midY: 20, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 19 - rise, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 13, rootY: 15 - rise, midX: 14, midY: 15 - rise, endX: 14, endY: 14 - rise * 2 },
      nearArm: { rootX: 8, rootY: 15 - rise, midX: 11, midY: 15 - rise, endX: 13, endY: 14 - rise * 2 },
      prop: 'cupped',
    };
  }
  if (f >= 8 && f <= 11) {
    const tilt = f === 9 || f === 10;
    return {
      ...buildChildIdlePose(0),
      torsoY: 14,
      leanX: 0,
      headTiltUp: tilt,
      blink: tilt,
      farArm: { rootX: 13, rootY: 14, midX: 14, midY: 13, endX: 14, endY: 11 },
      nearArm: { rootX: 8, rootY: 14, midX: 11, midY: 13, endX: 13, endY: 11 },
      prop: 'cupped',
    };
  }
  const step = f - 12;
  return {
    ...buildChildIdlePose(0),
    nearArm: {
      rootX: 8,
      rootY: 14,
      midX: 10 - step,
      midY: 15 + Math.min(1, step),
      endX: Math.max(8, 12 - step * 2),
      endY: Math.min(17, 14 + step * 2),
    },
    farArm: {
      rootX: 13,
      rootY: 14,
      midX: 13,
      midY: 15 + Math.min(1, step),
      endX: 13,
      endY: Math.min(17, 14 + step * 2),
    },
  };
}

function buildChildGatherPose(frame: number): AdultPose {
  // Optional — Child Foraging (16-frame one-shot at 10 FPS):
  // Small crouch, look down, generic ground pickup below waist (no baked food), straighten cleanly to child idle
  const f = frame % 16;
  const base = buildChildIdlePose(0);
  if (f === 0 || f === 15) return base;

  if (f === 1) {
    return {
      ...base,
      torsoY: 15,
      leanX: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 19, midX: 13, midY: 20, endX: 12, endY: 21 },
      nearArm: { rootX: 8, rootY: 15, midX: 10, midY: 17, endX: 11, endY: 18 },
      farArm: { rootX: 13, rootY: 15, midX: 14, midY: 17, endX: 15, endY: 18 },
    };
  }
  if (f === 2) {
    return {
      ...base,
      torsoY: 16,
      leanX: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 19, midX: 13, midY: 20, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 19, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 13, rootY: 16, midX: 15, midY: 18, endX: 16, endY: 19 },
      nearArm: { rootX: 9, rootY: 16, midX: 12, midY: 18, endX: 14, endY: 19 },
    };
  }
  if (f === 3 || f === 4) {
    const reach = f === 4 ? 1 : 0;
    return {
      ...base,
      torsoY: 16,
      leanX: 2,
      headDx: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 19, midX: 13, midY: 20, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 19, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 16, midX: 15, midY: 18, endX: 16 + reach, endY: 20 },
      nearArm: { rootX: 9, rootY: 16, midX: 13, midY: 18, endX: 15 + reach, endY: 20 },
    };
  }
  if (f === 5 || f === 6) {
    const pull = f === 6 ? -1 : 0;
    return {
      ...base,
      torsoY: 16,
      leanX: 2,
      headDx: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 19, midX: 13, midY: 20, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 19, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 16, midX: 15, midY: 18, endX: 16 + pull, endY: 19 },
      nearArm: { rootX: 9, rootY: 16, midX: 12, midY: 18, endX: 15 + pull, endY: 19 },
    };
  }
  if (f === 7 || f === 8) {
    const lift = f === 8 ? 1 : 0;
    return {
      ...base,
      torsoY: 15 - lift,
      leanX: 1 - lift,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 13, rootY: 15 - lift, midX: 14, midY: 17 - lift, endX: 14, endY: 18 - lift },
      nearArm: { rootX: 8, rootY: 15 - lift, midX: 11, midY: 17 - lift, endX: 13 - lift, endY: 18 - lift },
    };
  }
  if (f >= 9 && f <= 11) {
    const tuck = f - 9;
    return {
      ...base,
      blink: f === 11,
      nearArm: {
        rootX: 8,
        rootY: 14,
        midX: 10 - Math.min(1, tuck),
        midY: 16,
        endX: 12 - tuck,
        endY: 17,
      },
    };
  }
  return {
    ...base,
    chestBreath: f === 14 ? 1 : 0,
    nearArm: {
      rootX: 8,
      rootY: 14,
      midX: 8,
      midY: 16,
      endX: f === 12 ? 10 : 9,
      endY: 17,
    },
  };
}

export function drawChildHumanFrame(
  child: ChildType,
  action: ChildAction,
  frame: number
): HTMLCanvasElement {
  let pose: AdultPose;
  switch (action) {
    case 'idle':
      pose = buildChildIdlePose(frame);
      break;
    case 'roam':
      pose = buildChildRoamPose(frame);
      break;
    case 'rest':
      pose = buildChildRestPose(frame);
      break;
    case 'flee':
      pose = buildChildFleePose(frame);
      break;
    case 'receive':
      pose = buildChildReceivePose(frame);
      break;
    case 'eat':
      pose = buildChildEatPose(frame);
      break;
    case 'drink':
      pose = buildChildDrinkPose(frame);
      break;
    case 'gather':
      pose = buildChildGatherPose(frame);
      break;
  }
  return renderChildPose(child, pose);
}

function makeChildCellFn(child: ChildType, action: ChildAction): CellDrawFn {
  return (index: number) => drawChildHumanFrame(child, action, index);
}

// ============================================================================
// ELDER CHARACTER DESIGNS (MALE & FEMALE) — AGED ADULT VARIANTS
// Preserve adult silhouettes & woodland palettes; silver-gray hair & gentle stoop
// ============================================================================

const ELDER_MALE_PAL: CharacterPalette = {
  ...MALE_PAL,
  skinLit: hex('#deb08e'),
  skinMid: hex('#c48c68'),
  skinDark: hex('#996345'),
  hairLit: hex('#c4bfb8'),
  hairMid: hex('#918b85'),
  hairDark: hex('#615a56'),
  hairAccent: hex('#615a56'),
};

const ELDER_FEMALE_PAL: CharacterPalette = {
  ...FEMALE_PAL,
  skinLit: hex('#e8bca1'),
  skinMid: hex('#cf977a'),
  skinDark: hex('#a66e54'),
  hairLit: hex('#ccc2ba'),
  hairMid: hex('#9c847a'),
  hairDark: hex('#6e554d'),
  hairAccent: hex('#6aa652'),
};

function makeElderNeutralPose(frame = 0): AdultPose {
  // Gentle elder posture (torsoY=12, headDx=1) with subtle breathing & occasional head nod
  const inhale = frame >= 4 && frame <= 10;
  const shoulderLift = frame >= 6 && frame <= 8 ? -1 : 0;
  const headNod = frame >= 8 && frame <= 11;
  const blink = frame === 9 || frame === 10;

  return {
    torsoX: 11,
    torsoY: 12,
    leanX: 0,
    headDx: 1,
    headDy: 0,
    headTiltDown: headNod,
    blink,
    chestBreath: inhale ? 1 : 0,
    shoulderLift,
    hairTrail: 0,
    farLeg: {
      rootX: 12,
      rootY: 18,
      midX: 12,
      midY: 19,
      endX: 12,
      endY: 21,
    },
    nearLeg: {
      rootX: 9,
      rootY: 18,
      midX: 9,
      midY: 19,
      endX: 9,
      endY: 21,
    },
    farArm: {
      rootX: 14,
      rootY: 12 + shoulderLift,
      midX: 14,
      midY: 15 + shoulderLift,
      endX: 14,
      endY: 17,
    },
    nearArm: {
      rootX: 8,
      rootY: 12 + shoulderLift,
      midX: 8,
      midY: 15 + shoulderLift,
      endX: 8,
      endY: 17,
    },
  };
}

function buildElderRoamPose(frame: number): AdultPose {
  // Steady 16-frame elder walk with readable footfalls and slightly shorter strides
  const t = (frame / 16) * Math.PI * 2;
  const bob = -Math.round(Math.abs(Math.cos(t)) * 0.65);

  const nearSwing = Math.sin(t);
  const farSwing = Math.sin(t + Math.PI);
  const nearLift = Math.max(0, Math.cos(t));
  const farLift = Math.max(0, Math.cos(t + Math.PI));

  const nearFootX = 10 + Math.round(nearSwing * 1.8);
  const farFootX = 11 + Math.round(farSwing * 1.8);
  const nearFootY = 21 - Math.round(nearLift * 1.0);
  const farFootY = 21 - Math.round(farLift * 1.0);

  const nearHandX = 9 + Math.round(farSwing * 1.7);
  const farHandX = 14 + Math.round(nearSwing * 1.7);
  const nearHandY = 17 + bob - Math.round(Math.abs(farSwing) * 0.5);
  const farHandY = 17 + bob - Math.round(Math.abs(nearSwing) * 0.5);

  return {
    torsoX: 11,
    torsoY: 12 + bob,
    leanX: 1,
    headDx: 0,
    headDy: 0,
    blink: frame === 11,
    hairTrail: Math.abs(nearSwing) > 0.7 ? -1 : 0,
    farLeg: {
      rootX: 12,
      rootY: 18 + bob,
      midX: Math.round((12 + farFootX) * 0.5 + 0.3),
      midY: 19 + bob,
      endX: farFootX,
      endY: farFootY,
    },
    nearLeg: {
      rootX: 9,
      rootY: 18 + bob,
      midX: Math.round((9 + nearFootX) * 0.5 + 0.3),
      midY: 19 + bob,
      endX: nearFootX,
      endY: nearFootY,
    },
    farArm: {
      rootX: 14,
      rootY: 12 + bob,
      midX: Math.round((14 + farHandX) * 0.5),
      midY: 15 + bob,
      endX: farHandX,
      endY: farHandY,
    },
    nearArm: {
      rootX: 8,
      rootY: 12 + bob,
      midX: Math.round((8 + nearHandX) * 0.5),
      midY: 15 + bob,
      endX: nearHandX,
      endY: nearHandY,
    },
  };
}

function buildElderRestPose(frame: number): AdultPose {
  // Low seated pose grounded at y=21 settling into a calm quiet breathing loop
  const inhale = frame >= 4 && frame <= 10;
  const shoulderLift = frame >= 5 && frame <= 9 ? -1 : 0;
  const restEyes = frame >= 5 && frame <= 12;

  return {
    torsoX: 10,
    torsoY: 15,
    leanX: 1,
    headDx: 0,
    headDy: 0,
    headTiltDown: true,
    blink: restEyes,
    chestBreath: inhale ? 1 : 0,
    shoulderLift,
    hairTrail: 0,
    seated: true,
    farLeg: {
      rootX: 11,
      rootY: 20,
      midX: 14,
      midY: 19,
      endX: 15,
      endY: 21,
    },
    nearLeg: {
      rootX: 9,
      rootY: 20,
      midX: 12,
      midY: 19,
      endX: 13,
      endY: 21,
    },
    farArm: {
      rootX: 13,
      rootY: 16 + shoulderLift,
      midX: 14,
      midY: 18,
      endX: 14,
      endY: 19,
    },
    nearArm: {
      rootX: 8,
      rootY: 16 + shoulderLift,
      midX: 9,
      midY: 18,
      endX: 12,
      endY: 18,
    },
  };
}

function buildElderFleePose(frame: number): AdultPose {
  // Hurried, purposeful movement with a clear forward lean; visibly faster than roam without stumbling
  const t = ((frame % 8) / 8) * Math.PI * 2;
  const bound = -Math.round(Math.abs(Math.sin(t)) * 1.0);
  const torsoY = 12 + bound;

  const nearSwing = Math.sin(t);
  const farSwing = Math.sin(t + Math.PI);
  const nearLift = Math.max(0, Math.cos(t));
  const farLift = Math.max(0, Math.cos(t + Math.PI));

  const nearFootX = 10 + Math.round(nearSwing * 2.8);
  const farFootX = 11 + Math.round(farSwing * 2.8);
  const nearFootY = 21 - Math.round(nearLift * 1.9);
  const farFootY = 21 - Math.round(farLift * 1.9);

  const nearArmDir = farSwing;
  const farArmDir = nearSwing;
  const nearElbowX = 9 + Math.round(nearArmDir * 1.4);
  const nearHandX =
    nearArmDir >= 0
      ? nearElbowX + 2 + Math.round(nearArmDir * 1.0)
      : nearElbowX - 1;
  const nearHandY = torsoY + (nearArmDir > 0.2 ? 1 : 3);

  const farElbowX = 15 + Math.round(farArmDir * 1.1);
  const farHandX = farArmDir >= 0 ? farElbowX + 2 : farElbowX;
  const farHandY = torsoY + (farArmDir > 0.2 ? 1 : 3);

  return {
    torsoX: 11,
    torsoY,
    leanX: 2,
    headDx: 1,
    headDy: 0,
    blink: false,
    hairTrail: -1,
    farLeg: {
      rootX: 12,
      rootY: 18 + bound,
      midX: Math.round((12 + farFootX) * 0.5 + (farLift > 0.3 ? 1.2 : 0)),
      midY: 19 + bound - Math.round(farLift * 0.9),
      endX: farFootX,
      endY: farFootY,
    },
    nearLeg: {
      rootX: 9,
      rootY: 18 + bound,
      midX: Math.round((9 + nearFootX) * 0.5 + (nearLift > 0.3 ? 1.2 : 0)),
      midY: 19 + bound - Math.round(nearLift * 0.9),
      endX: nearFootX,
      endY: nearFootY,
    },
    farArm: {
      rootX: 15,
      rootY: torsoY,
      midX: farElbowX,
      midY: torsoY + 2,
      endX: farHandX,
      endY: farHandY,
    },
    nearArm: {
      rootX: 9,
      rootY: torsoY,
      midX: nearElbowX,
      midY: torsoY + 2,
      endX: nearHandX,
      endY: nearHandY,
    },
  };
}

function buildElderReceivePose(frame: number): AdultPose {
  // Synchronized frame 9 (idx 8) contact at (18..19, 14), empty hand drawn back toward chest, returns cleanly to elder idle
  const f = frame % 16;
  const base = makeElderNeutralPose(0);
  if (f === 0 || f === 15) return base;

  if (f === 1) {
    return {
      ...base,
      nearArm: { rootX: 8, rootY: 12, midX: 9, midY: 15, endX: 10, endY: 16 },
    };
  }
  if (f === 2) {
    return {
      ...base,
      nearArm: { rootX: 8, rootY: 12, midX: 10, midY: 15, endX: 12, endY: 15 },
      prop: 'cupped',
    };
  }
  if (f === 3) {
    return {
      ...base,
      nearArm: { rootX: 8, rootY: 12, midX: 11, midY: 15, endX: 14, endY: 14 },
      prop: 'cupped',
    };
  }
  if (f === 4) {
    return {
      ...base,
      leanX: 1,
      headDx: 0,
      farArm: { rootX: 14, rootY: 12, midX: 14, midY: 15, endX: 13, endY: 17 },
      nearArm: { rootX: 9, rootY: 12, midX: 12, midY: 14, endX: 15, endY: 14 },
      prop: 'cupped',
    };
  }
  if (f === 5) {
    return {
      ...base,
      leanX: 1,
      headDx: 0,
      farArm: { rootX: 14, rootY: 12, midX: 14, midY: 15, endX: 13, endY: 17 },
      nearArm: { rootX: 9, rootY: 12, midX: 13, midY: 14, endX: 16, endY: 14 },
      prop: 'cupped',
    };
  }
  if (f === 6 || f === 7) {
    return {
      ...base,
      leanX: 1,
      headDx: 0,
      farArm: { rootX: 14, rootY: 12, midX: 14, midY: 15, endX: 13, endY: 17 },
      nearArm: { rootX: 9, rootY: 12, midX: 14, midY: 14, endX: 17, endY: 14 },
      prop: 'cupped',
    };
  }
  if (f === 8) {
    // Frame 9: synchronized handoff contact at (18..19, 14) with empty hand
    return {
      ...base,
      leanX: 1,
      headDx: 0,
      farArm: { rootX: 14, rootY: 12, midX: 14, midY: 15, endX: 13, endY: 17 },
      nearArm: { rootX: 9, rootY: 12, midX: 14, midY: 14, endX: 18, endY: 14 },
    };
  }
  if (f === 9) {
    return {
      ...base,
      leanX: 1,
      headDx: 0,
      nearArm: { rootX: 9, rootY: 12, midX: 13, midY: 14, endX: 16, endY: 14 },
    };
  }
  if (f === 10) {
    return {
      ...base,
      nearArm: { rootX: 8, rootY: 12, midX: 11, midY: 15, endX: 14, endY: 15 },
    };
  }
  if (f === 11) {
    return {
      ...base,
      headTiltDown: true,
      nearArm: { rootX: 8, rootY: 12, midX: 10, midY: 15, endX: 12, endY: 15 },
    };
  }
  if (f === 12) {
    return {
      ...base,
      blink: true,
      nearArm: { rootX: 8, rootY: 12, midX: 9, midY: 15, endX: 10, endY: 16 },
    };
  }
  if (f === 13) {
    return {
      ...base,
      blink: true,
      nearArm: { rootX: 8, rootY: 12, midX: 8, midY: 15, endX: 9, endY: 17 },
    };
  }
  return {
    ...base,
    chestBreath: 1,
  };
}

function buildElderEatPose(frame: number): AdultPose {
  // Elder one-shot eat: reach pouch, lift ration to mouth (y=10), bite/chew, lower hand
  const f = frame % 16;
  const base = makeElderNeutralPose(0);
  if (f === 0 || f === 15) return base;

  if (f === 1 || f === 2) {
    return {
      ...base,
      headTiltDown: f === 2,
      nearArm: {
        rootX: 8,
        rootY: 12,
        midX: 8,
        midY: 15,
        endX: f === 1 ? 9 : 11,
        endY: 17,
      },
    };
  }
  if (f === 3) {
    return {
      ...base,
      nearArm: { rootX: 8, rootY: 12, midX: 10, midY: 15, endX: 12, endY: 16 },
      prop: 'ration',
      propX: 12,
      propY: 16,
    };
  }
  if (f === 4 || f === 5) {
    const step = f === 5 ? 1 : 0;
    return {
      ...base,
      nearArm: {
        rootX: 8,
        rootY: 12,
        midX: 11,
        midY: 15 - step,
        endX: 14 + step,
        endY: 14 - step * 2,
      },
      prop: 'ration',
      propX: 14 + step,
      propY: 14 - step * 2,
    };
  }
  if (f === 6 || f === 7) {
    return {
      ...base,
      headTiltUp: f === 6,
      blink: f === 7,
      nearArm: { rootX: 8, rootY: 12, midX: 12, midY: 13, endX: 15, endY: 10 },
      prop: 'ration',
      propX: 15,
      propY: 10,
    };
  }
  if (f >= 8 && f <= 11) {
    const drop = f - 8;
    return {
      ...base,
      chew: f === 8 || f === 10,
      blink: f === 10 || f === 11,
      nearArm: {
        rootX: 8,
        rootY: 12,
        midX: 11 - Math.min(2, drop),
        midY: 14 + Math.min(1, drop),
        endX: 14 - drop,
        endY: 13 + drop,
      },
    };
  }
  const settle = f - 12;
  return {
    ...base,
    nearArm: {
      rootX: 8,
      rootY: 12,
      midX: 8,
      midY: 15,
      endX: Math.max(8, 10 - settle),
      endY: 17,
    },
  };
}

function buildElderDrinkPose(frame: number): AdultPose {
  // Elder one-shot drink: shallow crouch at bank, cupped hands scoop, sip at mouth (y=10), return
  const f = frame % 16;
  const base = makeElderNeutralPose(0);
  if (f === 0 || f === 15) return base;

  if (f === 1 || f === 2) {
    const depth = f === 2 ? 1 : 0;
    return {
      ...base,
      torsoY: 13 + depth,
      leanX: 1,
      headDx: 0,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 13 + depth, midX: 15, midY: 16 + depth, endX: 16, endY: 18 + depth },
      nearArm: { rootX: 9, rootY: 13 + depth, midX: 11, midY: 16 + depth, endX: 13 + depth, endY: 18 + depth },
    };
  }
  if (f >= 3 && f <= 5) {
    const scoopStep = f - 3;
    const handX = f === 3 ? 16 : f === 4 ? 17 : 16;
    const handY = f === 3 ? 19 : f === 4 ? 19 : 17;
    return {
      ...base,
      torsoY: 15,
      leanX: 2,
      headDx: 0,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 20, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 15, rootY: 15, midX: 16, midY: 17, endX: handX + 1, endY: handY },
      nearArm: { rootX: 10, rootY: 15, midX: 13 + Math.min(1, scoopStep), midY: 17, endX: handX, endY: handY },
      prop: 'cupped',
    };
  }
  if (f === 6 || f === 7) {
    const rise = f === 7 ? 1 : 0;
    return {
      ...base,
      torsoY: 14 - rise,
      leanX: 1,
      headDx: 0,
      farLeg: { rootX: 12, rootY: 18 - rise, midX: 13, midY: 19, endX: 12, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18 - rise, midX: 10, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 14 - rise, midX: 15, midY: 15 - rise, endX: 15, endY: 14 - rise * 2 },
      nearArm: { rootX: 9, rootY: 14 - rise, midX: 12, midY: 15 - rise, endX: 14, endY: 14 - rise * 2 },
      prop: 'cupped',
    };
  }
  if (f >= 8 && f <= 11) {
    const tilt = f === 9 || f === 10;
    return {
      ...base,
      torsoY: 12,
      leanX: 0,
      headDx: 1,
      headTiltUp: tilt,
      blink: tilt,
      farArm: { rootX: 14, rootY: 12, midX: 15, midY: 13, endX: 16, endY: 10 },
      nearArm: { rootX: 8, rootY: 12, midX: 12, midY: 13, endX: 15, endY: 10 },
      prop: 'cupped',
    };
  }
  const step = f - 12;
  return {
    ...base,
    nearArm: {
      rootX: 8,
      rootY: 12,
      midX: 10 - step,
      midY: 14 + Math.min(1, step),
      endX: Math.max(8, 13 - step * 2),
      endY: Math.min(17, 13 + step * 2),
    },
    farArm: {
      rootX: 14,
      rootY: 12,
      midX: 14,
      midY: 14 + Math.min(1, step),
      endX: 14,
      endY: Math.min(17, 13 + step * 2),
    },
  };
}

function buildElderGatherPose(frame: number): AdultPose {
  // Priority 2 — Elder Foraging (16-frame one-shot at 10 FPS):
  // Look down, bend toward ground, generic pickup clearly below waist (y=19..20), straighten cleanly.
  // No berries, roots, or seeds baked into the sheet.
  const f = frame % 16;
  const base = makeElderNeutralPose(0);
  if (f === 0 || f === 15) return base;

  if (f === 1) {
    return {
      ...base,
      torsoY: 13,
      leanX: 1,
      headDx: 0,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 13, endY: 21 },
      nearArm: { rootX: 9, rootY: 13, midX: 11, midY: 16, endX: 12, endY: 17 },
      farArm: { rootX: 14, rootY: 13, midX: 15, midY: 16, endX: 16, endY: 17 },
    };
  }
  if (f === 2) {
    return {
      ...base,
      torsoY: 14,
      leanX: 2,
      headDx: 0,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 14, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 15, rootY: 14, midX: 17, midY: 17, endX: 17, endY: 19 },
      nearArm: { rootX: 10, rootY: 14, midX: 13, midY: 17, endX: 15, endY: 19 },
    };
  }
  if (f === 3 || f === 4) {
    // Reach clearly below waist toward ground (y=19..20)
    const reach = f === 4 ? 1 : 0;
    return {
      ...base,
      torsoY: 15,
      leanX: 2,
      headDx: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 14, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 15, rootY: 15, midX: 17, midY: 18, endX: 17 + reach, endY: 20 },
      nearArm: { rootX: 10, rootY: 15, midX: 14, midY: 18, endX: 16 + reach, endY: 20 },
    };
  }
  if (f === 5 || f === 6) {
    // Generic low pickup grasp & lift from ground (empty hand, below waist)
    const pull = f === 6 ? -1 : 0;
    return {
      ...base,
      torsoY: 15,
      leanX: 2,
      headDx: 1,
      headTiltDown: true,
      farLeg: { rootX: 12, rootY: 18, midX: 14, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 20, endX: 9, endY: 21 },
      farArm: { rootX: 15, rootY: 15, midX: 16, midY: 18, endX: 17 + pull, endY: 19 },
      nearArm: { rootX: 10, rootY: 15, midX: 14, midY: 18, endX: 16 + pull, endY: 19 },
    };
  }
  if (f === 7 || f === 8) {
    // Straighten partway while bringing hand up toward hip pouch
    const lift = f === 8 ? 1 : 0;
    return {
      ...base,
      torsoY: 14 - lift,
      leanX: 2 - lift,
      headDx: 1,
      farLeg: { rootX: 12, rootY: 18, midX: 13, midY: 19, endX: 13, endY: 21 },
      nearLeg: { rootX: 9, rootY: 18, midX: 10, midY: 19, endX: 9, endY: 21 },
      farArm: { rootX: 14, rootY: 14 - lift, midX: 15, midY: 16 - lift, endX: 15, endY: 18 - lift },
      nearArm: { rootX: 10 - lift, rootY: 14 - lift, midX: 12, midY: 16 - lift, endX: 14 - lift, endY: 18 - lift },
    };
  }
  if (f >= 9 && f <= 11) {
    const tuck = f - 9;
    return {
      ...base,
      blink: f === 11,
      nearArm: {
        rootX: 8,
        rootY: 12,
        midX: 10 - Math.min(1, tuck),
        midY: 15,
        endX: 12 - tuck,
        endY: 16 + (tuck > 0 ? 1 : 0),
      },
    };
  }
  return {
    ...base,
    chestBreath: f === 14 ? 1 : 0,
    nearArm: {
      rootX: 8,
      rootY: 12,
      midX: 8,
      midY: 15,
      endX: f === 12 ? 10 : 9,
      endY: 17,
    },
  };
}

export function drawElderHumanFrame(
  sex: AdultSex,
  action: ElderAction,
  frame: number
): HTMLCanvasElement {
  let pose: AdultPose;
  switch (action) {
    case 'idle':
      pose = makeElderNeutralPose(frame);
      break;
    case 'roam':
      pose = buildElderRoamPose(frame);
      break;
    case 'rest':
      pose = buildElderRestPose(frame);
      break;
    case 'flee':
      pose = buildElderFleePose(frame);
      break;
    case 'receive':
      pose = buildElderReceivePose(frame);
      break;
    case 'eat':
      pose = buildElderEatPose(frame);
      break;
    case 'drink':
      pose = buildElderDrinkPose(frame);
      break;
    case 'gather':
      pose = buildElderGatherPose(frame);
      break;
  }
  const pal = sex === 'male' ? ELDER_MALE_PAL : ELDER_FEMALE_PAL;
  return renderAdultPose(sex, pose, pal, true);
}

function makeElderCellFn(sex: AdultSex, action: ElderAction): CellDrawFn {
  return (index: number) => drawElderHumanFrame(sex, action, index);
}
