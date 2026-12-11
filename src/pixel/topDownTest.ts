import { CellDrawFn, PixelGrid, RGBA, hex } from './core';
import type { SpriteSectionDef } from './worldSuite';

/**
 * Testing-only 60° elevated top-down adult human male idle and walk sprites.
 * Uses the same Kinfield woodland adult male palette without modifying any
 * existing assets in humans.ts, worldSuite.ts, juveniles.ts, or icons.ts.
 */

interface TopDownMalePalette {
  outline: RGBA;
  shadow: RGBA;
  skinLit: RGBA;
  skinMid: RGBA;
  skinDark: RGBA;
  eyeWhite: RGBA;
  eyeIris: RGBA;
  lipShade: RGBA;
  hairLit: RGBA;
  hairMid: RGBA;
  hairDark: RGBA;
  collarLit: RGBA;
  collarMid: RGBA;
  tunicLit: RGBA;
  tunicMid: RGBA;
  tunicDark: RGBA;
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
}

const TD_MALE_PAL: TopDownMalePalette = {
  outline: hex('#171315'),
  shadow: [12, 16, 22, 82], // #0c1016 @ ~0.32 alpha (maps to --shadow in svgExport)
  skinLit: hex('#e8a87c'),
  skinMid: hex('#cf8a5e'),
  skinDark: hex('#a66341'),
  eyeWhite: hex('#f5f2eb'),
  eyeIris: hex('#1e1b24'),
  lipShade: hex('#995839'),
  hairLit: hex('#7a4d35'),
  hairMid: hex('#593725'),
  hairDark: hex('#3d2417'),
  collarLit: hex('#dfd5be'),
  collarMid: hex('#b8ab92'),
  tunicLit: hex('#6b945c'),
  tunicMid: hex('#4f7348'),
  tunicDark: hex('#345232'),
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
};

interface TopDownPose {
  bob: number;
  headDx: number;
  headDy: number;
  shoulderLift: number;
  chestBreath: number;
  blink: boolean;
  nearShoulderDx: number;
  nearShoulderDy: number;
  farShoulderDx: number;
  farShoulderDy: number;
  torsoTwistX: number;
  farLeg: { hipX: number; hipY: number; footX: number; footY: number; lifted: boolean };
  nearLeg: { hipX: number; hipY: number; footX: number; footY: number; lifted: boolean };
  farArm: { shX: number; shY: number; elbowX: number; elbowY: number; handX: number; handY: number };
  nearArm: { shX: number; shY: number; elbowX: number; elbowY: number; handX: number; handY: number };
  shadowRx: number;
  shadowCx: number;
}

function makeTopDownIdlePose(frame: number): TopDownPose {
  const f = ((frame % 16) + 16) % 16;
  const inhale = f >= 5 && f <= 10;
  const shoulderLift = f >= 6 && f <= 8 ? -1 : 0;
  const headDy = f >= 6 && f <= 9 ? -1 : 0;
  const blink = f === 12 || f === 13;
  const armSway = f >= 6 && f <= 9 ? -1 : 0;

  return {
    bob: 0,
    headDx: 0,
    headDy,
    shoulderLift,
    chestBreath: inhale ? 1 : 0,
    blink,
    nearShoulderDx: 0,
    nearShoulderDy: 0,
    farShoulderDx: 0,
    farShoulderDy: 0,
    torsoTwistX: 0,
    farLeg: { hipX: 12, hipY: 16, footX: 12, footY: 19, lifted: false },
    nearLeg: { hipX: 9, hipY: 16, footX: 9, footY: 20, lifted: false },
    farArm: {
      shX: 15,
      shY: 12 + shoulderLift,
      elbowX: 15,
      elbowY: 14 + shoulderLift,
      handX: 15,
      handY: 15 + armSway,
    },
    nearArm: {
      shX: 7,
      shY: 12 + shoulderLift,
      elbowX: 7,
      elbowY: 14 + shoulderLift,
      handX: 8,
      handY: 16 + armSway,
    },
    shadowRx: inhale ? 5.6 : 5.4,
    shadowCx: 11.5,
  };
}

function makeTopDownWalkPose(frame: number): TopDownPose {
  const f = ((frame % 16) + 16) % 16;
  const t = (f / 16) * Math.PI * 2;

  // Double-frequency vertical bounce: grounded at contact (0, 8), lifted at passing (4, 12)
  const bob = -Math.round(Math.max(0, -Math.cos(t * 2)) * 0.9);
  const headLagBob = -Math.round(Math.max(0, -Math.cos((t - 0.35) * 2)) * 0.8);

  const nearSwing = Math.sin(t);
  const farSwing = Math.sin(t + Math.PI);
  const nearLift = Math.max(0, -Math.cos(t));
  const farLift = Math.max(0, -Math.cos(t + Math.PI));

  // Symmetrical 60° ground-plane stride around center (x≈10.8) with Y depth track separation
  const nearFootX = Math.round(10.8 + nearSwing * 2.1);
  const farFootX = Math.round(10.8 + farSwing * 2.1);
  const nearFootY = 20 - Math.round(nearLift * 1.1);
  const farFootY = 19 - Math.round(farLift * 1.1);

  // Counter-rotating shoulders viewed from 60° above
  const nearShoulderDx = Math.round(-nearSwing * 0.7);
  const farShoulderDx = Math.round(nearSwing * 0.7);
  const nearShoulderDy = Math.round(-nearSwing * 0.45);
  const farShoulderDy = Math.round(nearSwing * 0.45);
  const torsoTwistX = Math.round(nearSwing * 0.5);

  // Natural close-body arm swing (counter to legs)
  const nearHandX = Math.round(8.2 + farSwing * 2.1);
  const farHandX = Math.round(14.6 + nearSwing * 1.6);
  const nearHandY = 16 + bob + Math.round(farSwing * 0.6);
  const farHandY = 15 + bob + Math.round(-nearSwing * 0.6);

  return {
    bob,
    headDx: 0,
    headDy: headLagBob,
    shoulderLift: 0,
    chestBreath: 0,
    blink: f === 10,
    nearShoulderDx,
    nearShoulderDy,
    farShoulderDx,
    farShoulderDy,
    torsoTwistX,
    farLeg: {
      hipX: 12 + torsoTwistX,
      hipY: 16 + bob,
      footX: farFootX,
      footY: farFootY,
      lifted: farLift > 0.45,
    },
    nearLeg: {
      hipX: 9 + torsoTwistX,
      hipY: 16 + bob,
      footX: nearFootX,
      footY: nearFootY,
      lifted: nearLift > 0.45,
    },
    farArm: {
      shX: 15 + farShoulderDx,
      shY: 12 + bob + farShoulderDy,
      elbowX: Math.round((15 + farShoulderDx + farHandX) * 0.5),
      elbowY: 14 + bob,
      handX: farHandX,
      handY: farHandY,
    },
    nearArm: {
      shX: 7 + nearShoulderDx,
      shY: 12 + bob + nearShoulderDy,
      elbowX: Math.round((7 + nearShoulderDx + nearHandX) * 0.5),
      elbowY: 14 + bob,
      handX: nearHandX,
      handY: nearHandY,
    },
    shadowRx: 5.2 + Math.round(Math.abs(nearSwing) * 0.4 * 10) / 10,
    shadowCx: 11.5 + Math.round(nearSwing * 0.3 * 10) / 10,
  };
}

function drawTopDownLeg(
  fg: PixelGrid,
  p: TopDownMalePalette,
  leg: TopDownPose['farLeg'],
  far: boolean
): void {
  const hx = Math.round(leg.hipX);
  const hy = Math.round(leg.hipY);
  const fx = Math.round(leg.footX);
  const fy = Math.round(leg.footY);

  const legCol = far ? p.pantsDark : p.pantsMid;
  const legHi = far ? p.pantsMid : p.pantsLit;
  const bootMain = far ? p.bootDark : p.bootMid;
  const bootTop = far ? p.bootMid : p.bootLit;

  // Foreshortened trouser thigh/shin connecting hip to boot top
  fg.line(hx, hy, fx, fy - 1, legCol);
  fg.line(hx + 1, hy, fx + 1, fy - 1, legHi);

  // Foreshortened boot seen from 60° above (vamp + toe pointing right-down)
  fg.set(fx, fy - 1, bootTop);
  fg.set(fx + 1, fy - 1, bootTop);
  fg.set(fx, fy, p.bootDark);
  fg.set(fx + 1, fy, bootMain);
  fg.set(fx + 2, fy, leg.lifted ? bootTop : bootMain);
}

function drawTopDownArm(
  fg: PixelGrid,
  p: TopDownMalePalette,
  arm: TopDownPose['farArm'],
  far: boolean
): void {
  const sx = Math.round(arm.shX);
  const sy = Math.round(arm.shY);
  const ex = Math.round(arm.elbowX);
  const ey = Math.round(arm.elbowY);
  const hx = Math.round(arm.handX);
  const hy = Math.round(arm.handY);

  const sleeveDark = far ? p.tunicDark : p.tunicMid;
  const sleeveLit = far ? p.tunicMid : p.tunicLit;
  const cuff = far ? p.collarMid : p.collarLit;
  const handMain = far ? p.skinDark : p.skinMid;
  const handHi = far ? p.skinMid : p.skinLit;

  // Rounded top shoulder cap & sleeve
  fg.set(sx, sy, sleeveLit);
  fg.line(sx, sy, ex, ey, sleeveDark);
  if (!far) {
    fg.line(sx + 1, sy, ex + 1, ey, sleeveLit);
  }

  // Lower forearm & oatmeal cuff
  fg.line(ex, ey, hx, hy, sleeveDark);
  const cuffX = Math.round((ex + hx) * 0.5);
  const cuffY = Math.round((ey + hy) * 0.5);
  fg.set(cuffX, cuffY, cuff);

  // Hand
  fg.set(hx, hy, handHi);
  fg.set(hx + 1, hy, handMain);
  if (!far) {
    fg.set(hx, hy - 1, handMain);
  }
}

function drawTopDownTorso(
  fg: PixelGrid,
  p: TopDownMalePalette,
  pose: TopDownPose
): void {
  const by = pose.bob + pose.shoulderLift;
  const nx = pose.nearShoulderDx;
  const ny = pose.nearShoulderDy;
  const fx = pose.farShoulderDx;
  const fy = pose.farShoulderDy;
  const tw = pose.torsoTwistX;
  const br = pose.chestBreath;

  // 1. Solid torso core across shoulders & chest (y = 11..15) so no interior outline leaks
  const leftEdge = Math.min(8, 8 + nx, 8 + tw);
  const rightEdge = Math.max(15, 15 + fx, 15 + tw);
  fg.rect(leftEdge, 11 + by, rightEdge - leftEdge + 1, 5, p.tunicMid);

  // 2. Broad sunlit 60° top-of-shoulder planes
  fg.line(8 + nx, 11 + by + ny, 11, 11 + by, p.tunicLit);
  fg.line(12, 11 + by, 15 + fx, 11 + by + fy, p.tunicLit);
  fg.set(7 + nx, 12 + by + ny, p.tunicLit);
  fg.set(8 + nx, 12 + by + ny, p.tunicLit);
  fg.set(15 + fx, 12 + by + fy, p.tunicMid);
  fg.set(8 + tw, 13 + by, p.tunicDark);
  fg.set(8 + tw, 14 + by, p.tunicDark);

  // 3. U-shaped oatmeal collar sitting cleanly below beard/chin (y = 11..12)
  fg.set(10 + tw, 11 + by, p.collarMid);
  fg.set(14 + tw, 11 + by, p.collarMid);
  fg.line(10 + tw, 12 + by, 13 + tw, 12 + by, p.collarLit);

  // 4. Quilted chest highlight & diagonal leather baldric strap
  fg.set(9 + tw, 13 + by, p.tunicLit);
  fg.set(14 + tw + br, 13 + by, p.tunicLit);
  fg.set(14 + tw + br, 14 + by, p.tunicLit);
  fg.set(9 + nx, 12 + by, p.beltLit);
  fg.set(10 + tw, 13 + by, p.beltMid);
  fg.set(11 + tw, 13 + by, p.beltDark);
  fg.set(12 + tw, 14 + by, p.beltMid);

  // 5. Curved waist belt + brass buckle + near-hip pouch (y = 15..16)
  const beltY = 15 + pose.bob;
  fg.line(8 + tw, beltY, 15 + tw, beltY, p.beltMid);
  fg.set(8 + tw, beltY, p.beltDark);
  fg.set(15 + tw, beltY, p.beltDark);
  fg.set(10 + tw, beltY, p.beltDark);
  // Subtle lower front belly belt curve + brass buckle
  fg.line(10 + tw, beltY + 1, 14 + tw, beltY + 1, p.beltMid);
  fg.set(13 + tw, beltY + 1, p.buckle);
  fg.set(14 + tw, beltY + 1, p.beltDark);

  // Near-hip forage pouch
  fg.set(8 + tw, beltY + 1, p.beltLit);
  fg.set(9 + tw, beltY + 1, p.beltMid);

  // 6. Lower tunic hem curving underneath belt (y = 16..17)
  fg.line(9 + tw, beltY + 2, 14 + tw, beltY + 2, p.tunicDark);
  fg.set(11 + tw, beltY + 2, p.tunicMid);
  fg.set(12 + tw, beltY + 2, p.tunicMid);
}

function drawTopDownHead(
  fg: PixelGrid,
  p: TopDownMalePalette,
  pose: TopDownPose
): void {
  const hx = 11 + pose.headDx;
  const hy = 3 + pose.headDy;

  // 1. Dominant top-of-skull swept chestnut hair dome (y = hy..hy+4) seen from 60° overhead
  fg.line(hx - 2, hy, hx + 2, hy, p.hairMid);
  fg.line(hx - 1, hy, hx + 1, hy, p.hairLit);

  fg.line(hx - 3, hy + 1, hx + 3, hy + 1, p.hairMid);
  fg.line(hx - 2, hy + 1, hx + 2, hy + 1, p.hairLit);

  fg.line(hx - 3, hy + 2, hx + 4, hy + 2, p.hairMid);
  fg.line(hx - 2, hy + 2, hx + 2, hy + 2, p.hairLit);
  fg.set(hx - 3, hy + 2, p.hairDark);

  fg.line(hx - 3, hy + 3, hx + 4, hy + 3, p.hairMid);
  fg.set(hx - 3, hy + 3, p.hairDark);
  fg.set(hx - 1, hy + 3, p.hairLit);
  fg.set(hx + 1, hy + 3, p.hairLit);
  fg.set(hx + 2, hy + 3, p.hairLit);
  fg.set(hx + 4, hy + 3, p.hairLit); // swept forelock tip

  // Brow ridge & left temple/nape (y = hy + 4)
  fg.line(hx - 3, hy + 4, hx + 4, hy + 4, p.hairDark);
  fg.set(hx - 2, hy + 4, p.hairMid);
  fg.set(hx, hy + 4, p.hairMid);

  // 2. Foreshortened 3/4-right lower face under brow (y = hy + 5..6)
  // Left ear peeking on near/left rim
  fg.set(hx - 3, hy + 5, p.skinMid);
  fg.set(hx - 3, hy + 6, p.skinDark);
  fg.set(hx - 2, hy + 5, p.hairDark);

  // Sunlit cheek, nose bridge & foreshortened nose tip projecting right-downward
  fg.line(hx - 1, hy + 5, hx + 4, hy + 5, p.skinLit);
  fg.line(hx - 1, hy + 6, hx + 3, hy + 6, p.skinMid);
  fg.set(hx - 1, hy + 6, p.skinLit);
  fg.set(hx + 2, hy + 6, p.skinLit); // nose bridge
  fg.set(hx + 3, hy + 6, p.skinLit); // nose tip

  // Foreshortened 3/4-right eyes at y = hy + 5
  if (pose.blink) {
    fg.set(hx + 1, hy + 5, p.hairDark);
    fg.set(hx + 3, hy + 5, p.hairDark);
  } else {
    fg.set(hx, hy + 5, p.eyeWhite);
    fg.set(hx + 1, hy + 5, p.eyeIris);
    fg.set(hx + 2, hy + 5, p.skinLit); // nose bridge separating eyes
    fg.set(hx + 3, hy + 5, p.eyeIris); // foreshortened far eye
  }

  // 3. Compact woodland beard & jaw sitting just above oatmeal collar (y = hy + 7..8)
  fg.set(hx - 2, hy + 6, p.hairDark);
  fg.set(hx - 2, hy + 7, p.hairDark);
  fg.set(hx - 1, hy + 7, p.hairMid);
  fg.set(hx, hy + 7, p.hairMid);
  fg.set(hx + 1, hy + 7, p.hairMid);
  fg.set(hx + 2, hy + 7, p.lipShade); // mustache break
  fg.set(hx + 3, hy + 7, p.hairMid);

  fg.set(hx, hy + 8, p.hairDark);
  fg.set(hx + 1, hy + 8, p.hairDark);
  fg.set(hx + 2, hy + 8, p.hairDark);
}

export function drawMaleTopDown60Frame(
  action: 'idle' | 'walk',
  frame: number
): HTMLCanvasElement {
  const pose =
    action === 'idle'
      ? makeTopDownIdlePose(frame)
      : makeTopDownWalkPose(frame);

  const out = new PixelGrid(24, 24);
  const fg = new PixelGrid(24, 24);
  const p = TD_MALE_PAL;

  // Ground-contact 60° cast shadow ellipse
  out.ellipse(pose.shadowCx, 19.6, pose.shadowRx, 2.3, p.shadow, true);

  // Depth-sorted character parts (back to front on 60° ground plane)
  drawTopDownLeg(fg, p, pose.farLeg, true);
  drawTopDownArm(fg, p, pose.farArm, true);
  drawTopDownLeg(fg, p, pose.nearLeg, false);
  drawTopDownTorso(fg, p, pose);
  drawTopDownArm(fg, p, pose.nearArm, false);
  drawTopDownHead(fg, p, pose);

  // Crisp 1px dark silhouette outline
  fg.outline(p.outline);

  const canvas = out.toCanvas();
  canvas.getContext('2d')!.drawImage(fg.toCanvas(), 0, 0);
  return canvas;
}

function makeTopDownCellFn(action: 'idle' | 'walk'): CellDrawFn {
  return (index: number) => drawMaleTopDown60Frame(action, index);
}

export const TOPDOWN_TEST_SECTION: SpriteSectionDef = {
  id: 'sec-topdown-test',
  short: '60° Test',
  title: '60° Top-Down Perspective Test (Testing Only)',
  description:
    'Experimental 24×24 4×4 adult human male idle and walk sheets in a 60° elevated top-down perspective for visual testing. All existing character and world assets remain unchanged.',
  items: [
    {
      name: 'test_human_male_topdown60_idle_4x4',
      label: 'Adult Male — 60° Top-Down Idle (Test)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeTopDownCellFn('idle'),
    },
    {
      name: 'test_human_male_topdown60_walk_4x4',
      label: 'Adult Male — 60° Top-Down Walk (Test)',
      cellW: 24,
      cellH: 24,
      animated: true,
      fn: makeTopDownCellFn('walk'),
    },
  ],
};
