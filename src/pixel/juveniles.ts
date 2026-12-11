import { CellDrawFn, PixelGrid, RGBA, hex } from './core';
import type { SpriteAssetDef } from './worldSuite';

// Palettes matching existing adult Cow, Deer Doe, and Snow/Meadow/Sand Bunnies in worldSuite.ts
const COW_PAL = {
  outline: hex('#211c1c'),
  whiteDark: hex('#b8b2a8'),
  whiteMid: hex('#ede8df'),
  whiteLit: hex('#ffffff'),
  spotDark: hex('#362c29'),
  spotMid: hex('#4f403b'),
  muzzle: hex('#f0b6b6'),
  hoof: hex('#262020'),
  eye: hex('#171313'),
};

const FAWN_PAL = {
  outline: hex('#291b14'),
  dark: hex('#824b22'),
  mid: hex('#ad6b37'),
  lit: hex('#cf8d53'),
  cream: hex('#f2dfc4'),
  spot: hex('#f5e8d3'),
  hoof: hex('#332722'),
  eye: hex('#1a120e'),
};

interface BunnyPalette {
  outline: RGBA;
  dark: RGBA;
  mid: RGBA;
  lit: RGBA;
  cream: RGBA;
  earTip?: RGBA;
  pink: RGBA;
  eye: RGBA;
}

const BUNNY_KIT_PALS: Record<'snow' | 'meadow' | 'sand', BunnyPalette> = {
  snow: {
    outline: hex('#2a2530'),
    dark: hex('#b8b0c4'),
    mid: hex('#ded8e6'),
    lit: hex('#f7f5fa'),
    cream: hex('#f7f5fa'),
    pink: hex('#f299ad'),
    eye: hex('#1e1924'),
  },
  meadow: {
    outline: hex('#261812'),
    dark: hex('#6e4226'),
    mid: hex('#9c633b'),
    lit: hex('#bf8454'),
    cream: hex('#f2e4c9'),
    pink: hex('#e8968e'),
    eye: hex('#1a110d'),
  },
  sand: {
    outline: hex('#2b2116'),
    dark: hex('#a88459'),
    mid: hex('#cfb082'),
    lit: hex('#ebd4ad'),
    cream: hex('#f7ead2'),
    earTip: hex('#452c1e'),
    pink: hex('#dfa08c'),
    eye: hex('#1c140e'),
  },
};

const PIG_PAL = {
  outline: hex('#2b191c'),
  dark: hex('#b86872'),
  mid: hex('#e3919b'),
  lit: hex('#fab7bf'),
  snout: hex('#f2798b'),
  hoof: hex('#452b2e'),
  eye: hex('#1c1214'),
};

// Warm muted golden-cream chick down with adult chicken outline, beak, and eye
const CHICK_PAL = {
  outline: hex('#261f1c'),
  dark: hex('#bf9f4c'),
  mid: hex('#e8ce72'),
  lit: hex('#faea9d'),
  beak: hex('#f2a93b'),
  eye: hex('#1a1514'),
};

const SHEEP_PAL = {
  outline: hex('#292529'),
  woolDark: hex('#aba398'),
  woolMid: hex('#d6d0c5'),
  woolLit: hex('#ede9e1'),
  woolHi: hex('#ffffff'),
  skinDark: hex('#242022'),
  skinMid: hex('#3d3639'),
  skinLit: hex('#595054'),
  eye: hex('#f2ede4'),
};

const WOLF_PAL = {
  outline: hex('#1c1e26'),
  dark: hex('#484e5c'),
  mid: hex('#697182'),
  lit: hex('#919aad'),
  belly: hex('#cfd6e3'),
  eye: hex('#f0c243'),
  nose: hex('#242026'),
};

const BEAR_BROWN_PAL = {
  outline: hex('#241610'),
  dark: hex('#543220'),
  mid: hex('#784930'),
  lit: hex('#9c6344'),
  muzzle: hex('#c78f6b'),
  darkFeature: hex('#1f1512'),
};

const BEAR_POLAR_PAL = {
  outline: hex('#42526a'),
  dark: hex('#8899b2'),
  mid: hex('#e8e3d5'),
  lit: hex('#faf6ec'),
  muzzle: hex('#f4efe2'),
  darkFeature: hex('#1e2430'),
};

const BEAR_BLACK_PAL = {
  outline: hex('#16161d'),
  dark: hex('#2c2f3b'),
  mid: hex('#434756'),
  lit: hex('#646a7d'),
  pawEdge: hex('#7d8396'),
  muzzle: hex('#b88254'),
  muzzleLit: hex('#cfa072'),
  darkFeature: hex('#141216'),
};

const LION_PAL = {
  outline: hex('#24140c'),
  dark: hex('#a66e28'),
  mid: hex('#d99c43'),
  lit: hex('#f0ba5e'),
  maneDark: hex('#522611'),
  cream: hex('#f5e1ba'),
  eye: hex('#1a110b'),
};

// =============================================================================
// 1. CALF (24x24, ground anchor hooves at y = 20, outline at y = 21)
//    Rounder head, softer pink muzzle, no horns, slightly oversized hooves,
//    recognisable Holstein coat markings from adult cow.
// =============================================================================

function drawCalfHead(
  fg: PixelGrid,
  hx: number,
  hy: number,
  opts?: {
    earDy?: number;
    earFlop?: number;
    blink?: boolean;
    sipDy?: number;
    tiltDown?: boolean;
  }
) {
  const p = COW_PAL;
  const earDy = opts?.earDy ?? 0;
  const earFlop = opts?.earFlop ?? 0;
  const blink = opts?.blink ?? false;
  const sipDy = opts?.sipDy ?? 0;
  const tiltDown = opts?.tiltDown ?? false;

  const rx = Math.round(hx);
  const ry = Math.round(hy);

  // Rounder baby calf skull (no horns)
  fg.ellipse(rx, ry, 2.2, 2.0, p.whiteLit);
  fg.set(rx - 1, ry - 1, p.spotDark);
  fg.set(rx - 1, ry - 2, p.spotDark);
  fg.set(rx, ry - 2, p.whiteLit);

  // Floppy dark-spotted calf ear (no horns above head)
  fg.set(rx - 2, ry - 1 + earDy + earFlop, p.spotMid);
  fg.set(rx - 3, ry + earDy + earFlop, p.spotDark);

  // Softer, compact calf muzzle (smaller & rounder than adult cow's blocky jaw)
  const mzY = ry + (tiltDown ? 1 : 1) + sipDy;
  fg.set(rx + 2, ry + sipDy, p.whiteMid);
  fg.set(rx + 2, mzY, p.muzzle);
  fg.set(rx + 1, mzY, p.muzzle);

  if (!blink) {
    fg.set(rx + 1, ry - 1, p.eye);
  }
}

function drawCalfBody(
  fg: PixelGrid,
  bx: number,
  by: number,
  opts?: {
    stretch?: number;
    breath?: number;
    tailDx?: number;
    tailUp?: number;
  }
) {
  const p = COW_PAL;
  const stretch = opts?.stretch ?? 0;
  const breath = opts?.breath ?? 0;
  const tailDx = opts?.tailDx ?? 0;
  const tailUp = opts?.tailUp ?? 0;

  // Short baby calf tail with dark tip
  fg.line(
    Math.round(bx - 3 - stretch),
    Math.round(by - 1 + tailUp),
    Math.round(bx - 4 - stretch + tailDx),
    Math.round(by + 1 + tailUp),
    p.whiteDark
  );
  fg.set(Math.round(bx - 4 - stretch + tailDx), Math.round(by + 2 + tailUp), p.spotDark);

  // Compact, shorter calf torso (no udder)
  fg.ellipse(bx, by, 3.4 + stretch, 2.2 + breath, p.whiteMid);
  fg.ellipse(bx - 0.2, by - 0.9 - breath * 0.4, 2.5 + stretch * 0.6, 1.0, p.whiteLit);
  fg.ellipse(bx, by + 1.5, 2.5 + stretch * 0.6, 0.7, p.whiteDark);

  // Recognisable Holstein patches matching adult cow
  fg.ellipse(bx - 1.5, by - 0.3, 1.2, 1.0, p.spotMid);
  fg.ellipse(bx + 1.4, by + 0.2, 1.1, 1.0, p.spotDark);
}

function drawCalfLeg(
  fg: PixelGrid,
  hipX: number,
  hipY: number,
  footX: number,
  footY: number,
  far: boolean
) {
  const p = COW_PAL;
  const x0 = Math.round(hipX);
  const y0 = Math.round(hipY);
  const fx = Math.round(footX);
  const fy = Math.round(footY);
  fg.line(x0, y0, fx, fy - 1, far ? p.whiteDark : p.whiteMid);
  // Slightly oversized 2px baby hoof
  fg.set(fx, fy, p.hoof);
  fg.set(fx + 1, fy, p.hoof);
}

function drawAnimalCowCalfIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const breath = frame >= 4 && frame <= 9 ? 0.25 : 0;
  const by = 15.2 - (breath > 0 ? 0.2 : 0);
  const earDy = frame === 3 || frame === 4 || frame === 12 ? -1 : 0;
  const blink = frame === 8;
  const tailDx = frame === 5 || frame === 6 ? -1 : 0;

  drawCalfLeg(fg, 9, by + 1, 9, 20, true);
  drawCalfLeg(fg, 13, by + 1, 13, 20, true);

  drawCalfBody(fg, 10.5, by, { breath, tailDx });

  drawCalfLeg(fg, 8, by + 1, 8, 20, false);
  drawCalfLeg(fg, 12, by + 1, 12, 20, false);

  drawCalfHead(fg, 14.5, by - 2.6, { earDy, blink });

  fg.outline(COW_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalCowCalfWalk(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  // Small, cautious calf steps across 16 frames
  const stride = (frame / 16) * Math.PI * 2;
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.6);
  const by = 15.2 - bob;

  const legStep = (hx: number, phase: number) => ({
    x: hx + Math.sin(stride + phase) * 1.4,
    y: 20 - Math.max(0, Math.cos(stride + phase)) * 1.1,
  });

  const farBack = legStep(9, Math.PI);
  const farFront = legStep(13, Math.PI * 1.6);
  const nearBack = legStep(8, 0);
  const nearFront = legStep(12, Math.PI * 0.6);

  drawCalfLeg(fg, 9, by + 1, farBack.x, farBack.y, true);
  drawCalfLeg(fg, 13, by + 1, farFront.x, farFront.y, true);

  const tailDx = frame >= 6 && frame <= 9 ? -1 : 0;
  drawCalfBody(fg, 10.5, by, { tailDx });

  drawCalfLeg(fg, 8, by + 1, nearBack.x, nearBack.y, false);
  drawCalfLeg(fg, 12, by + 1, nearFront.x, nearFront.y, false);

  drawCalfHead(fg, 14.5, by - 2.6, {
    earDy: frame === 4 || frame === 12 ? -1 : 0,
    blink: frame === 10,
  });

  fg.outline(COW_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalCowCalfGraze(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = COW_PAL;
  const by = 15.2;

  // Feet planted at y=20 across all 16 frames
  drawCalfLeg(fg, 9, by + 1, 9, 20, true);
  drawCalfLeg(fg, 13, by + 1, 13, 20, true);
  drawCalfBody(fg, 10.5, by, { tailDx: frame === 3 || frame === 9 ? -1 : 0 });
  drawCalfLeg(fg, 8, by + 1, 8, 20, false);
  drawCalfLeg(fg, 12, by + 1, 12, 20, false);

  let hx = 14.5;
  let hy = 12.6;
  let tiltDown = false;
  let blink = false;

  if (frame === 0) {
    hx = 14.5;
    hy = 12.6;
  } else if (frame === 1) {
    hx = 15.0;
    hy = 14.2;
  } else if (frame === 2) {
    hx = 15.6;
    hy = 16.5;
    tiltDown = true;
  } else if (frame >= 3 && frame <= 8) {
    // Lowered nibbling & munching at pasture level
    const nibble = frame === 4 || frame === 6 || frame === 8 ? 1 : 0;
    hx = 16.0;
    hy = 18.0 + nibble * 0.6;
    tiltDown = true;
  } else if (frame === 9 || frame === 10) {
    // Lift slightly to chew
    hx = 15.5;
    hy = 15.8 + (frame === 10 ? 0.5 : 0);
    tiltDown = true;
  } else if (frame === 11 || frame === 12) {
    hx = 15.0;
    hy = frame === 11 ? 14.0 : 13.0;
  } else {
    hx = 14.5;
    hy = 12.6;
    blink = frame === 14;
  }

  if (hy > 14.5) {
    fg.line(13, by - 1, Math.round(hx - 1), Math.round(hy), p.whiteMid);
  }
  drawCalfHead(fg, hx, hy, { tiltDown, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCowCalfRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = COW_PAL;

  const inhale = frame >= 3 && frame <= 10 ? 1 : 0;
  const peak = frame >= 5 && frame <= 8 ? 1 : 0;
  const blink = frame === 6 || frame === 7;
  const earDy = frame === 13 || frame === 14 ? -1 : 0;
  const tailDx = frame === 1 || frame === 2 || frame === 15 ? -1 : 0;

  const by = 17.8 - peak * 0.3;

  // Far tucked oversized hooves
  fg.set(10, 20, p.hoof);
  fg.set(13, 20, p.hoof);

  drawCalfBody(fg, 10.5, by, { breath: inhale * 0.2, tailDx });

  // Near hind tucked leg & oversized hoof
  fg.line(8, 19, 9, 20, p.whiteMid);
  fg.set(9, 20, p.hoof);
  fg.set(10, 20, p.hoof);

  // Near fore tucked leg & oversized hoof
  fg.line(12, 19, 13, 20, p.whiteMid);
  fg.set(12, 20, p.hoof);
  fg.set(13, 20, p.hoof);

  drawCalfHead(fg, 14.5, 15.4, { earDy, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCowCalfFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  // Two rapid bounding gallop cycles across 16 frames (8 frames per bound)
  const sub = frame % 8;
  const earFlop = sub >= 1 && sub <= 4 ? -1 : 0;
  const tailUp = sub >= 1 && sub <= 5 ? -1 : 0;

  let by = 15.0;
  let stretch = 0;
  let headDx = 0;
  let headDy = 0;
  let hb = { x: 8, y: 20 };
  let hf = { x: 9, y: 20 };
  let fb = { x: 12, y: 20 };
  let ff = { x: 13, y: 20 };

  if (sub === 0) {
    // Coil to launch
    by = 15.6;
    hb = { x: 9, y: 20 };
    hf = { x: 10, y: 20 };
    fb = { x: 12, y: 20 };
    ff = { x: 13, y: 20 };
  } else if (sub === 1) {
    // Hind push-off, forelegs reaching forward
    by = 13.8;
    stretch = 0.6;
    headDx = 1;
    hb = { x: 7, y: 20 };
    hf = { x: 8, y: 19 };
    fb = { x: 15, y: 18 };
    ff = { x: 16, y: 18 };
  } else if (sub === 2 || sub === 3) {
    // Full airborne bound
    by = 12.6;
    stretch = 0.8;
    headDx = 1;
    headDy = -0.5;
    hb = { x: 6, y: 17 };
    hf = { x: 7, y: 18 };
    fb = { x: 15, y: 17 };
    ff = { x: 16, y: 17 };
  } else if (sub === 4) {
    // Forefeet landing
    by = 14.0;
    stretch = 0.3;
    headDx = 1;
    hb = { x: 7, y: 18 };
    hf = { x: 8, y: 19 };
    fb = { x: 14, y: 20 };
    ff = { x: 15, y: 20 };
  } else if (sub === 5) {
    // Gathered recovery
    by = 15.2;
    hb = { x: 8, y: 19 };
    hf = { x: 9, y: 20 };
    fb = { x: 12, y: 20 };
    ff = { x: 13, y: 20 };
  } else {
    // Quick stride transition
    by = 14.8;
    hb = { x: 8, y: 20 };
    hf = { x: 9, y: 19 };
    fb = { x: 13, y: 20 };
    ff = { x: 14, y: 19 };
  }

  drawCalfLeg(fg, 9, by + 1, hf.x, hf.y, true);
  drawCalfLeg(fg, 13, by + 1, ff.x, ff.y, true);

  drawCalfBody(fg, 10.5, by, { stretch, tailUp });

  drawCalfLeg(fg, 8, by + 1, hb.x, hb.y, false);
  drawCalfLeg(fg, 12, by + 1, fb.x, fb.y, false);

  drawCalfHead(fg, 14.5 + headDx, by - 2.4 + headDy, { earFlop });

  fg.outline(COW_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalCowCalfDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = COW_PAL;
  const by = 15.2;

  // All 4 hooves planted strictly on dry ground (x = 8..13, y = 20) — zero water pixels painted
  drawCalfLeg(fg, 9, by + 1, 9, 20, true);
  drawCalfLeg(fg, 13, by + 1, 13, 20, true);
  drawCalfBody(fg, 10.5, by);
  drawCalfLeg(fg, 8, by + 1, 8, 20, false);
  drawCalfLeg(fg, 12, by + 1, 12, 20, false);

  let hx = 14.5;
  let hy = 12.6;
  let sipDy = 0;
  let tiltDown = false;
  let blink = false;

  if (frame === 0 || frame === 15) {
    hx = 14.5;
    hy = 12.6;
  } else if (frame === 1) {
    hx = 15.0;
    hy = 14.0;
  } else if (frame === 2) {
    hx = 15.5;
    hy = 16.4;
    tiltDown = true;
  } else if (frame >= 3 && frame <= 8) {
    // Muzzle lowered toward water surface, small sipping dips
    hx = 16.0;
    hy = frame === 5 || frame === 7 ? 17.6 : 18.2;
    sipDy = frame === 4 || frame === 6 || frame === 8 ? 1 : 0;
    tiltDown = true;
    blink = frame === 5 || frame === 7;
  } else if (frame === 9 || frame === 10) {
    hx = 15.4;
    hy = frame === 9 ? 16.0 : 14.2;
    tiltDown = frame === 9;
  } else {
    hx = 14.5;
    hy = 12.6;
    blink = frame === 12 || frame === 13;
  }

  if (hy > 14.2) {
    fg.line(13, by - 1, Math.round(hx - 1), Math.round(hy), p.whiteMid);
  }
  drawCalfHead(fg, hx, hy, { sipDy, tiltDown, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

// =============================================================================
// 2. FAWN (24x24, ground anchor hooves at y = 20, outline at y = 21)
//    Slim torso, lanky long legs, large upright ears, prominent pale back spots,
//    no antlers. Exact deerDoe palette.
// =============================================================================

function drawFawnSpots(fg: PixelGrid, by: number) {
  const p = FAWN_PAL;
  fg.set(9, Math.round(by - 1), p.spot);
  fg.set(11, Math.round(by - 1), p.spot);
  fg.set(10, Math.round(by), p.spot);
  fg.set(12, Math.round(by), p.spot);
}

function drawFawnHead(
  fg: PixelGrid,
  hx: number,
  hy: number,
  opts?: {
    earDy?: number;
    tiltedEar?: boolean;
    blink?: boolean;
    muzzleDy?: number;
  }
) {
  const p = FAWN_PAL;
  const earDy = opts?.earDy ?? 0;
  const tiltedEar = opts?.tiltedEar ?? false;
  const blink = opts?.blink ?? false;
  const muzzleDy = opts?.muzzleDy ?? 0;

  const rx = Math.round(hx);
  const ry = Math.round(hy);

  // Small, soft antlerless fawn head
  fg.ellipse(rx, ry, 1.7, 1.3, p.lit);
  fg.set(rx + 2, ry + muzzleDy, p.mid);
  fg.set(rx + 2, ry + 1 + muzzleDy, p.dark);
  if (!blink) {
    fg.set(rx + 1, ry, p.eye);
  }

  // Proportionally large baby fawn ears (no antlers)
  if (tiltedEar) {
    fg.line(rx - 1, ry - 1, rx - 1, ry - 4 + earDy, p.mid);
    fg.line(rx, ry - 1, rx, ry - 3 + earDy, p.mid);
    fg.set(rx - 1, ry - 2 + earDy, p.cream);
  } else {
    fg.line(rx - 1, ry - 1, rx - 2, ry - 4 + earDy, p.mid);
    fg.line(rx - 2, ry - 1, rx - 3, ry - 3 + earDy, p.dark);
    fg.set(rx - 1, ry - 2 + earDy, p.cream);
  }
}

function drawFawnLeg(
  fg: PixelGrid,
  hipX: number,
  hipY: number,
  footX: number,
  footY: number,
  far: boolean
) {
  const p = FAWN_PAL;
  const x0 = Math.round(hipX);
  const y0 = Math.round(hipY);
  const fx = Math.round(footX);
  const fy = Math.round(footY);
  fg.line(x0, y0, fx, fy - 1, far ? p.dark : p.mid);
  fg.set(fx, fy, p.hoof);
}

function drawFawnTorso(
  fg: PixelGrid,
  bx: number,
  by: number,
  opts?: {
    stretch?: number;
    breath?: number;
    tailUp?: number;
  }
) {
  const p = FAWN_PAL;
  const stretch = opts?.stretch ?? 0;
  const breath = opts?.breath ?? 0;
  const tailUp = opts?.tailUp ?? 0;

  // Tiny fawn tail with cream underside
  fg.set(Math.round(bx - 4 - stretch), Math.round(by - 1 + tailUp), p.cream);
  fg.set(Math.round(bx - 4 - stretch), Math.round(by + tailUp), p.dark);

  // Slim juvenile torso
  fg.ellipse(bx, by, 3.2 + stretch, 1.7 + breath, p.mid);
  fg.ellipse(bx, by - 0.6 - breath * 0.4, 2.5 + stretch * 0.7, 0.9, p.lit);
  fg.line(Math.round(bx - 2), Math.round(by + 1), Math.round(bx + 2), Math.round(by + 1), p.cream);
  drawFawnSpots(fg, by);
}

function drawAnimalDeerFawnIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = FAWN_PAL;
  const breath = frame >= 4 && frame <= 9 ? 0.2 : 0;
  const by = 14.5;

  drawFawnLeg(fg, 9, by + 1, 9, 20, true);
  drawFawnLeg(fg, 13, by + 1, 13, 20, true);

  drawFawnTorso(fg, 10.8, by, {
    breath,
    tailUp: frame === 10 ? -1 : 0,
  });

  drawFawnLeg(fg, 8, by + 1, 8, 20, false);
  drawFawnLeg(fg, 12, by + 1, 12, 20, false);

  const hx = 14.8;
  const hy = 10.6;
  fg.line(13, by, 14, hy + 1, p.mid);
  fg.line(12, by, 13, hy + 2, p.lit);
  fg.set(13, by + 1, p.cream);

  drawFawnHead(fg, hx, hy, {
    earDy: frame === 3 || frame === 4 || frame === 12 ? -1 : 0,
    blink: frame === 8,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDeerFawnRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = FAWN_PAL;

  // Cautious 4-beat juvenile walk across 16 frames
  const stride = (frame / 16) * Math.PI * 2;
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.7);
  const by = 14.5 - bob;

  const legStep = (hx: number, phase: number) => ({
    x: hx + Math.sin(stride + phase) * 1.5,
    y: 20 - Math.max(0, Math.cos(stride + phase)) * 1.4,
  });

  const farBack = legStep(9, Math.PI);
  const farFront = legStep(13, Math.PI * 1.65);
  const nearBack = legStep(8, 0);
  const nearFront = legStep(12, Math.PI * 0.65);

  drawFawnLeg(fg, 9, by + 1, farBack.x, farBack.y, true);
  drawFawnLeg(fg, 13, by + 1, farFront.x, farFront.y, true);

  drawFawnTorso(fg, 10.8, by);

  drawFawnLeg(fg, 8, by + 1, nearBack.x, nearBack.y, false);
  drawFawnLeg(fg, 12, by + 1, nearFront.x, nearFront.y, false);

  const hx = 14.8;
  const hy = Math.round(by - 3.9 + Math.max(0, Math.sin(stride + 0.4)) * 0.6);
  fg.line(13, by, 14, hy + 1, p.mid);
  fg.line(12, by, 13, hy + 2, p.lit);
  fg.set(13, by + 1, p.cream);

  drawFawnHead(fg, hx, hy, {
    earDy: frame === 4 || frame === 12 ? -1 : 0,
    blink: frame === 10,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDeerFawnGraze(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = FAWN_PAL;
  const by = 14.5;

  drawFawnLeg(fg, 9, by + 1, 9, 20, true);
  drawFawnLeg(fg, 13, by + 1, 13, 20, true);
  drawFawnTorso(fg, 10.8, by, { tailUp: frame === 2 || frame === 9 ? -1 : 0 });
  drawFawnLeg(fg, 8, by + 1, 8, 20, false);
  drawFawnLeg(fg, 12, by + 1, 12, 20, false);

  let hx = 14.8;
  let hy = 10.6;
  let tiltedEar = false;
  let muzzleDy = 0;
  let blink = false;

  if (frame === 0) {
    hx = 14.8;
    hy = 10.6;
  } else if (frame === 1) {
    hx = 15.2;
    hy = 12.6;
  } else if (frame === 2) {
    hx = 15.8;
    hy = 15.2;
    tiltedEar = true;
    muzzleDy = 1;
  } else if (frame >= 3 && frame <= 8) {
    const nibble = frame === 4 || frame === 6 || frame === 8 ? 1 : 0;
    hx = 16.5;
    hy = 17.4 + nibble * 0.8;
    tiltedEar = true;
    muzzleDy = 1;
  } else if (frame === 9 || frame === 10) {
    hx = 15.6;
    hy = 14.8 - (frame === 10 ? 1.2 : 0);
    tiltedEar = true;
  } else if (frame === 11 || frame === 12) {
    hx = 15.0;
    hy = frame === 11 ? 12.4 : 11.2;
  } else {
    hx = 14.8;
    hy = 10.6;
    blink = frame === 14;
  }

  fg.line(13, by, Math.round(hx - 1), Math.round(hy + 1), p.mid);
  fg.line(12, by, Math.round(hx - 2), Math.round(hy + 1), p.lit);
  fg.set(13, by + 1, p.cream);

  drawFawnHead(fg, hx, hy, { tiltedEar, muzzleDy, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDeerFawnRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = FAWN_PAL;

  const inhale = frame >= 3 && frame <= 10 ? 0.25 : 0;
  const blink = frame === 6 || frame === 7;
  const earDy = frame === 13 || frame === 14 ? -1 : 0;
  const by = 18.2;

  drawFawnTorso(fg, 10.8, by, { breath: inhale });

  // Long slim legs folded neatly beneath tucked belly at y=20
  fg.line(8, 19, 10, 20, p.dark);
  fg.set(10, 20, p.hoof);
  fg.line(13, 19, 12, 20, p.mid);
  fg.line(12, 20, 14, 20, p.dark);
  fg.set(14, 20, p.hoof);

  const hx = 14.6;
  const hy = 14.3;
  fg.line(13, 18, 14, hy + 1, p.mid);
  fg.line(12, 18, 13, hy + 2, p.lit);
  fg.set(13, 19, p.cream);

  drawFawnHead(fg, hx, hy, { earDy, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDeerFawnFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = FAWN_PAL;

  // Two springy juvenile pronk/gallop bounds across 16 frames
  const sub = frame % 8;
  const tailUp = sub >= 1 && sub <= 5 ? -2 : -1;

  let by = 14.5;
  let stretch = 0;
  let hy = 10.4;
  let hb = { x: 8, y: 20 };
  let hf = { x: 9, y: 20 };
  let fb = { x: 12, y: 20 };
  let ff = { x: 13, y: 20 };
  let earDy = 0;

  if (sub === 0) {
    by = 15.4;
    hy = 11.4;
    hb = { x: 9, y: 20 };
    hf = { x: 10, y: 20 };
    fb = { x: 13, y: 19 };
    ff = { x: 14, y: 19 };
  } else if (sub === 1) {
    by = 13.0;
    stretch = 0.6;
    hy = 9.0;
    hb = { x: 6, y: 20 };
    hf = { x: 7, y: 19 };
    fb = { x: 15, y: 17 };
    ff = { x: 16, y: 16 };
    earDy = 1;
  } else if (sub === 2 || sub === 3) {
    // High springy leap
    by = 11.5;
    stretch = 0.9;
    hy = 8.0;
    hb = { x: 5, y: 16 };
    hf = { x: 6, y: 17 };
    fb = { x: 16, y: 16 };
    ff = { x: 17, y: 15 };
    earDy = 1;
  } else if (sub === 4) {
    by = 13.2;
    stretch = 0.4;
    hy = 9.4;
    hb = { x: 7, y: 17 };
    hf = { x: 8, y: 18 };
    fb = { x: 14, y: 20 };
    ff = { x: 15, y: 20 };
  } else if (sub === 5) {
    by = 14.8;
    hy = 10.8;
    hb = { x: 8, y: 19 };
    hf = { x: 9, y: 20 };
    fb = { x: 12, y: 20 };
    ff = { x: 13, y: 20 };
  } else {
    by = 14.2;
    hy = 10.2;
    hb = { x: 8, y: 20 };
    hf = { x: 9, y: 19 };
    fb = { x: 13, y: 20 };
    ff = { x: 14, y: 19 };
  }

  drawFawnLeg(fg, 9, by + 1, hf.x, hf.y, true);
  drawFawnLeg(fg, 13, by + 1, ff.x, ff.y, true);

  drawFawnTorso(fg, 10.8, by, { stretch, tailUp });

  drawFawnLeg(fg, 8, by + 1, hb.x, hb.y, false);
  drawFawnLeg(fg, 12, by + 1, fb.x, fb.y, false);

  const hx = 15.4;
  fg.line(13, by, Math.round(hx - 1), Math.round(hy + 1), p.mid);
  fg.line(12, by, Math.round(hx - 2), Math.round(hy + 2), p.lit);
  fg.set(13, by + 1, p.cream);
  drawFawnHead(fg, hx, hy, { earDy });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDeerFawnDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = FAWN_PAL;
  const by = 14.5;

  // Hooves strictly planted on dry bank at y=20 (never stepping into water)
  drawFawnLeg(fg, 9, by + 1, 9, 20, true);
  drawFawnLeg(fg, 13, by + 1, 13, 20, true);
  drawFawnTorso(fg, 10.8, by);
  drawFawnLeg(fg, 8, by + 1, 8, 20, false);
  drawFawnLeg(fg, 12, by + 1, 12, 20, false);

  let hx = 14.8;
  let hy = 10.6;
  let tiltedEar = false;
  let muzzleDy = 0;
  let blink = false;

  if (frame === 0 || frame === 15) {
    hx = 14.8;
    hy = 10.6;
  } else if (frame === 1) {
    hx = 15.2;
    hy = 12.8;
  } else if (frame === 2) {
    hx = 15.8;
    hy = 15.6;
    tiltedEar = true;
    muzzleDy = 1;
  } else if (frame >= 3 && frame <= 8) {
    // Muzzle dips smoothly to water surface and sips (no water pixels painted)
    const sip = frame === 4 || frame === 6 || frame === 8 ? 1 : 0;
    hx = 16.5;
    hy = 17.8 + sip * 0.6;
    tiltedEar = true;
    muzzleDy = 1;
    blink = frame === 5 || frame === 7;
  } else if (frame === 9 || frame === 10) {
    hx = 15.6;
    hy = frame === 9 ? 15.2 : 12.8;
    tiltedEar = frame === 9;
  } else {
    hx = 14.8;
    hy = 10.6;
    blink = frame === 12 || frame === 13;
  }

  fg.line(13, by, Math.round(hx - 1), Math.round(hy + 1), p.mid);
  fg.line(12, by, Math.round(hx - 2), Math.round(hy + 1), p.lit);
  fg.set(13, by + 1, p.cream);

  drawFawnHead(fg, hx, hy, { tiltedEar, muzzleDy, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

// =============================================================================
// 3. BUNNY KITS (16x16, Snow / Meadow / Sand variants, feet anchor at y = 12)
//    Rounder puffball bodies, shorter stubby ears, tiny hops vs adult bounds.
// =============================================================================

function drawKitEars(
  fg: PixelGrid,
  pal: BunnyPalette,
  hx: number,
  hy: number,
  backDx: number,
  backDy: number,
  frontDx: number,
  frontDy: number
) {
  const bx = Math.round(hx - 1 + backDx);
  const by = Math.max(2, Math.round(hy + backDy));
  fg.line(Math.round(hx - 1), Math.round(hy - 1), bx, by, pal.mid);
  if (pal.earTip) {
    fg.set(bx, by, pal.earTip);
  }

  const fx = Math.round(hx + frontDx);
  const fy = Math.max(2, Math.round(hy + frontDy));
  fg.line(Math.round(hx), Math.round(hy - 1), fx, fy, pal.lit);
  if (pal.earTip) {
    fg.set(fx, fy, pal.earTip);
  }
}

function drawAnimalBunnyKitIdle(
  pal: BunnyPalette,
  frame: number
): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const breath = frame >= 5 && frame <= 10 ? 0.18 : 0;
  const earFlick = frame === 3 || frame === 4 || frame === 13 ? -1 : 0;
  const noseTwitch = frame === 1 || frame === 6 || frame === 12 ? -0.6 : 0;
  const blink = frame === 8;

  const by = 10.7;
  // Tiny round tail puff
  fg.set(5, Math.round(by + 0.5), pal.cream);
  fg.set(4, Math.round(by + 0.5), pal.lit);

  // Rounder compact baby bunny body (distinctly smaller than adult)
  fg.ellipse(7.5, by, 2.2, 1.8 + breath, pal.mid);
  fg.ellipse(7.3, by - 0.5, 1.6, 1.2, pal.lit);
  fg.set(6, Math.round(by + 1), pal.dark);
  fg.set(8, Math.round(by + 1.2), pal.cream);

  // Planted tiny feet at y=12
  fg.set(6, 12, pal.dark);
  fg.set(7, 12, pal.mid);
  fg.set(9, 12, pal.lit);

  // Proportionally rounder kit head with short ears
  const hx = 9.5;
  const hy = by - 2.1 + (noseTwitch < 0 ? -0.2 : 0);
  fg.ellipse(hx, hy, 1.8, 1.6, pal.lit);
  fg.set(hx - 1, hy + 1, pal.mid);

  drawKitEars(fg, pal, hx, hy, earFlick, -2.6, 0, -2.6);

  if (!blink) fg.set(hx + 1, Math.round(hy - 0.3), pal.eye);
  fg.set(hx + 2, Math.round(hy + 0.5 + noseTwitch), pal.pink);

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnyKitRoam(
  pal: BunnyPalette,
  frame: number
): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  // Two tiny, gentle kit hops across 16 frames (8 frames per tiny hop)
  const sub = frame % 8;
  let jumpY = 0;
  let rx = 2.2;
  let ry = 1.8;
  let headDx = 0;
  let headDy = 0;
  let earDx = 0;
  let earDy = -2.6;
  let airborne = false;

  if (sub === 1) {
    // Tiny crouch prep
    jumpY = 0.4;
    rx = 2.4;
    ry = 1.5;
    headDy = 0.4;
    earDx = -0.4;
    earDy = -2.2;
  } else if (sub === 2) {
    // Soft push-off
    jumpY = -0.6;
    rx = 2.3;
    ry = 1.7;
    headDx = 0.4;
    earDx = -0.8;
    earDy = -2.2;
    airborne = true;
  } else if (sub === 3) {
    // Low tiny hop apex (-1.2px vs adult's -2.0px)
    jumpY = -1.2;
    rx = 2.3;
    ry = 1.6;
    headDx = 0.5;
    earDx = -0.8;
    earDy = -2.2;
    airborne = true;
  } else if (sub === 4) {
    jumpY = -0.6;
    rx = 2.2;
    ry = 1.7;
    headDx = 0.3;
    earDx = -0.4;
    earDy = -2.4;
    airborne = true;
  } else if (sub === 5) {
    // Soft landing settle
    jumpY = 0.3;
    rx = 2.4;
    ry = 1.6;
    headDy = 0.3;
    earDx = 0.3;
    earDy = -2.3;
  }

  const by = 10.7 + jumpY;
  fg.set(airborne ? 4 : 5, Math.round(by + 0.5), pal.cream);

  fg.ellipse(7.5, by, rx, ry, pal.mid);
  fg.ellipse(7.3, by - 0.5, rx * 0.72, ry * 0.65, pal.lit);
  fg.set(6, Math.round(by + 1), pal.dark);

  if (airborne) {
    fg.set(6, Math.round(by + 1.5), pal.dark);
    fg.set(9, Math.round(by + 1.5), pal.lit);
  } else {
    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(9, 12, pal.lit);
  }

  const hx = 9.5 + headDx;
  const hy = by - 2.1 + headDy;
  fg.ellipse(hx, hy, 1.8, 1.6, pal.lit);
  fg.set(hx - 1, hy + 1, pal.mid);

  drawKitEars(fg, pal, hx, hy, earDx, earDy, earDx, earDy);

  fg.set(hx + 1, Math.round(hy - 0.3), pal.eye);
  fg.set(hx + 2, Math.round(hy + 0.4), pal.pink);

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnyKitGraze(
  pal: BunnyPalette,
  frame: number
): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const by = 10.7;

  // Feet stay planted at y=12 across all 16 frames
  let hx = 9.5;
  let hy = 8.6;
  let earDx = 0;
  let earDy = -2.6;
  let blink = false;
  let nibbleDy = 0;

  if (frame === 1) {
    hx = 9.8;
    hy = 9.4;
    earDx = 0.3;
  } else if (frame >= 2 && frame <= 7) {
    nibbleDy = frame === 3 || frame === 5 || frame === 7 ? 0.6 : 0;
    hx = 10.2;
    hy = 10.1 + nibbleDy;
    earDx = 0.8;
    earDy = -2.2;
  } else if (frame >= 8 && frame <= 11) {
    // Lift slightly to chew
    hx = 9.9;
    hy = 9.2 + (frame === 9 || frame === 11 ? 0.3 : 0);
    earDx = 0.4;
  } else if (frame === 12) {
    hx = 9.6;
    hy = 8.9;
  } else if (frame === 14) {
    blink = true;
  }

  fg.set(5, Math.round(by + 0.5), pal.cream);
  fg.ellipse(7.5, by, 2.2, 1.8, pal.mid);
  fg.ellipse(7.3, by - 0.5, 1.6, 1.2, pal.lit);
  fg.set(6, Math.round(by + 1), pal.dark);

  fg.set(6, 12, pal.dark);
  fg.set(7, 12, pal.mid);
  fg.set(9, 12, pal.lit);

  fg.ellipse(hx, hy, 1.8, 1.6, pal.lit);
  fg.set(hx - 1, hy + 1, pal.mid);
  drawKitEars(fg, pal, hx, hy, earDx, earDy, earDx, earDy);

  if (!blink) fg.set(hx + 1, Math.round(hy - 0.3), pal.eye);
  fg.set(hx + 2, Math.round(hy + 0.5), pal.pink);

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnyKitRest(
  pal: BunnyPalette,
  frame: number
): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const breath = frame >= 3 && frame <= 10 ? 0.2 : 0;
  const blink = frame >= 5 && frame <= 9;
  const earTwitch = frame === 13 || frame === 14 ? 0.4 : 0;

  const by = 11.1;
  fg.set(5, 11, pal.cream);
  fg.ellipse(7.6, by, 2.4, 1.6 + breath, pal.mid);
  fg.ellipse(7.4, by - 0.4, 1.8, 1.0, pal.lit);
  fg.set(6, 12, pal.dark);
  fg.set(7, 12, pal.mid);
  fg.set(9, 12, pal.cream);

  // Head nestled into cozy puffball loaf, short ears swept neatly back
  const hx = 9.5;
  const hy = 9.4;
  fg.ellipse(hx, hy, 1.7, 1.5, pal.lit);
  drawKitEars(fg, pal, hx, hy, -1.8 + earTwitch, -1.6, -1.2 + earTwitch, -1.6);

  if (!blink) fg.set(hx + 1, Math.round(hy - 0.2), pal.eye);
  fg.set(hx + 2, Math.round(hy + 0.4), pal.pink);

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnyKitFlee(
  pal: BunnyPalette,
  frame: number
): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  // Startled kit escape bounds (2 quick bounds per 16 frames, visibly faster/higher than tiny roam)
  const sub = frame % 8;
  let jumpY = 0;
  let rx = 2.2;
  let ry = 1.8;
  let headDx = 0;
  let headDy = 0;
  let earDx = -1.4;
  let earDy = -2.0;
  let stretched = false;

  if (sub === 0) {
    jumpY = 0.6;
    rx = 2.5;
    ry = 1.4;
    headDy = 0.5;
    earDx = -1.6;
    earDy = -1.7;
  } else if (sub === 1) {
    jumpY = -1.2;
    rx = 2.6;
    ry = 1.4;
    headDx = 0.8;
    earDx = -2.0;
    earDy = -1.6;
    stretched = true;
  } else if (sub === 2 || sub === 3) {
    jumpY = -2.2;
    rx = 2.7;
    ry = 1.4;
    headDx = 1.0;
    earDx = -2.2;
    earDy = -1.5;
    stretched = true;
  } else if (sub === 4) {
    jumpY = -1.1;
    rx = 2.5;
    ry = 1.5;
    headDx = 0.6;
    earDx = -1.8;
    earDy = -1.8;
    stretched = true;
  } else if (sub === 5) {
    jumpY = 0.5;
    rx = 2.4;
    ry = 1.5;
    headDy = 0.4;
    earDx = -1.2;
    earDy = -2.0;
  } else {
    jumpY = 0;
    rx = 2.2;
    ry = 1.8;
    earDx = -1.0;
    earDy = -2.2;
  }

  const by = 10.6 + jumpY;
  fg.set(stretched ? 4 : 5, Math.round(by + 0.5), pal.cream);
  fg.ellipse(7.5, by, rx, ry, pal.mid);
  fg.ellipse(7.3, by - 0.4, rx * 0.72, ry * 0.65, pal.lit);

  if (stretched) {
    fg.set(5, Math.round(by + 1.5), pal.dark);
    fg.set(10, Math.round(by + 1.2), pal.lit);
  } else {
    fg.set(6, 12, pal.dark);
    fg.set(7, 12, pal.mid);
    fg.set(9, 12, pal.lit);
  }

  const hx = 9.5 + headDx;
  const hy = by - 2.0 + headDy;
  fg.ellipse(hx, hy, 1.8, 1.5, pal.lit);
  drawKitEars(fg, pal, hx, hy, earDx, earDy, earDx + 0.4, earDy);

  fg.set(hx + 1, Math.round(hy - 0.3), pal.eye);
  fg.set(hx + 2, Math.round(hy + 0.4), pal.pink);

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function drawAnimalBunnyKitDrink(
  pal: BunnyPalette,
  frame: number
): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const by = 10.7;

  // One-shot drink: feet strictly planted on dry ground at y=12 (no water painted)
  let hx = 9.5;
  let hy = 8.6;
  let earDx = 0;
  let earDy = -2.6;
  let blink = false;

  if (frame === 0 || frame === 15) {
    hx = 9.5;
    hy = 8.6;
  } else if (frame === 1) {
    hx = 10.0;
    hy = 9.4;
    earDx = 0.3;
  } else if (frame === 2) {
    hx = 10.5;
    hy = 10.2;
    earDx = 0.6;
    earDy = -2.2;
  } else if (frame >= 3 && frame <= 8) {
    // Small sipping dips toward water edge
    const sip = frame === 4 || frame === 6 || frame === 8 ? 0.5 : 0;
    hx = 10.8;
    hy = 10.4 + sip;
    earDx = 0.7;
    earDy = -2.1;
    blink = frame === 5 || frame === 7;
  } else if (frame === 9 || frame === 10) {
    hx = 10.0;
    hy = frame === 9 ? 9.6 : 9.0;
    earDx = 0.3;
  } else {
    hx = 9.5;
    hy = 8.6;
    blink = frame === 12 || frame === 13;
  }

  fg.set(5, Math.round(by + 0.5), pal.cream);
  fg.ellipse(7.5, by, 2.2, 1.8, pal.mid);
  fg.ellipse(7.3, by - 0.5, 1.6, 1.2, pal.lit);
  fg.set(6, Math.round(by + 1), pal.dark);

  fg.set(6, 12, pal.dark);
  fg.set(7, 12, pal.mid);
  fg.set(9, 12, pal.lit);

  fg.ellipse(hx, hy, 1.8, 1.6, pal.lit);
  fg.set(hx - 1, hy + 1, pal.mid);
  drawKitEars(fg, pal, hx, hy, earDx, earDy, earDx, earDy);

  if (!blink) fg.set(hx + 1, Math.round(hy - 0.3), pal.eye);
  fg.set(hx + 2, Math.round(hy + 0.5), pal.pink);

  fg.outline(pal.outline);
  return fg.toCanvas();
}

function makeKitFn(
  variant: 'snow' | 'meadow' | 'sand',
  action: 'idle' | 'roam' | 'graze' | 'rest' | 'flee' | 'drink'
): CellDrawFn {
  const pal = BUNNY_KIT_PALS[variant];
  return (frame: number) => {
    switch (action) {
      case 'idle':
        return drawAnimalBunnyKitIdle(pal, frame);
      case 'roam':
        return drawAnimalBunnyKitRoam(pal, frame);
      case 'graze':
        return drawAnimalBunnyKitGraze(pal, frame);
      case 'rest':
        return drawAnimalBunnyKitRest(pal, frame);
      case 'flee':
        return drawAnimalBunnyKitFlee(pal, frame);
      case 'drink':
        return drawAnimalBunnyKitDrink(pal, frame);
    }
  };
}

function makeKitItems(
  variant: 'snow' | 'meadow' | 'sand',
  titlePrefix: string
): SpriteAssetDef[] {
  return [
    {
      name: `animal_bunny_${variant}_kit_idle_4x4`,
      label: `${titlePrefix} — Idle (4×4)`,
      cellW: 16,
      cellH: 16,
      animated: true,
      fn: makeKitFn(variant, 'idle'),
    },
    {
      name: `animal_bunny_${variant}_kit_roam_4x4`,
      label: `${titlePrefix} — Roam Tiny Hop (4×4)`,
      cellW: 16,
      cellH: 16,
      animated: true,
      fn: makeKitFn(variant, 'roam'),
    },
    {
      name: `animal_bunny_${variant}_kit_graze_4x4`,
      label: `${titlePrefix} — Graze Nibble (4×4)`,
      cellW: 16,
      cellH: 16,
      animated: true,
      fn: makeKitFn(variant, 'graze'),
    },
    {
      name: `animal_bunny_${variant}_kit_rest_4x4`,
      label: `${titlePrefix} — Rest Loaf (4×4)`,
      cellW: 16,
      cellH: 16,
      animated: true,
      fn: makeKitFn(variant, 'rest'),
    },
    {
      name: `animal_bunny_${variant}_kit_flee_4x4`,
      label: `${titlePrefix} — Flee Bound (4×4)`,
      cellW: 16,
      cellH: 16,
      animated: true,
      fn: makeKitFn(variant, 'flee'),
    },
    {
      name: `animal_bunny_${variant}_kit_drink_4x4`,
      label: `${titlePrefix} — Drink Sip (4×4)`,
      cellW: 16,
      cellH: 16,
      animated: true,
      fn: makeKitFn(variant, 'drink'),
    },
  ];
}

export const CALF_ITEMS: SpriteAssetDef[] = [
  {
    name: 'animal_cow_calf_idle_4x4',
    label: 'Calf — Idle (4×4)',
    cellW: 24,
    cellH: 24,
    animated: true,
    fn: drawAnimalCowCalfIdle,
  },
  {
    name: 'animal_cow_calf_walk_4x4',
    label: 'Calf — Walk (4×4)',
    cellW: 24,
    cellH: 24,
    animated: true,
    fn: drawAnimalCowCalfWalk,
  },
  {
    name: 'animal_cow_calf_graze_4x4',
    label: 'Calf — Graze (4×4)',
    cellW: 24,
    cellH: 24,
    animated: true,
    fn: drawAnimalCowCalfGraze,
  },
  {
    name: 'animal_cow_calf_rest_4x4',
    label: 'Calf — Rest (4×4)',
    cellW: 24,
    cellH: 24,
    animated: true,
    fn: drawAnimalCowCalfRest,
  },
  {
    name: 'animal_cow_calf_flee_4x4',
    label: 'Calf — Flee (4×4)',
    cellW: 24,
    cellH: 24,
    animated: true,
    fn: drawAnimalCowCalfFlee,
  },
  {
    name: 'animal_cow_calf_drink_4x4',
    label: 'Calf — Drink (4×4)',
    cellW: 24,
    cellH: 24,
    animated: true,
    fn: drawAnimalCowCalfDrink,
  },
];

export const FAWN_ITEMS: SpriteAssetDef[] = [
  {
    name: 'animal_deer_fawn_idle_4x4',
    label: 'Fawn — Idle (4×4)',
    cellW: 24,
    cellH: 24,
    animated: true,
    fn: drawAnimalDeerFawnIdle,
  },
  {
    name: 'animal_deer_fawn_roam_4x4',
    label: 'Fawn — Roam (4×4)',
    cellW: 24,
    cellH: 24,
    animated: true,
    fn: drawAnimalDeerFawnRoam,
  },
  {
    name: 'animal_deer_fawn_graze_4x4',
    label: 'Fawn — Graze (4×4)',
    cellW: 24,
    cellH: 24,
    animated: true,
    fn: drawAnimalDeerFawnGraze,
  },
  {
    name: 'animal_deer_fawn_rest_4x4',
    label: 'Fawn — Rest (4×4)',
    cellW: 24,
    cellH: 24,
    animated: true,
    fn: drawAnimalDeerFawnRest,
  },
  {
    name: 'animal_deer_fawn_flee_4x4',
    label: 'Fawn — Flee (4×4)',
    cellW: 24,
    cellH: 24,
    animated: true,
    fn: drawAnimalDeerFawnFlee,
  },
  {
    name: 'animal_deer_fawn_drink_4x4',
    label: 'Fawn — Drink (4×4)',
    cellW: 24,
    cellH: 24,
    animated: true,
    fn: drawAnimalDeerFawnDrink,
  },
];

export const BUNNY_SNOW_KIT_ITEMS: SpriteAssetDef[] = makeKitItems(
  'snow',
  'Snow Bunny Kit'
);

export const BUNNY_MEADOW_KIT_ITEMS: SpriteAssetDef[] = makeKitItems(
  'meadow',
  'Meadow Bunny Kit'
);

export const BUNNY_SAND_KIT_ITEMS: SpriteAssetDef[] = makeKitItems(
  'sand',
  'Sand Bunny Kit'
);

// =============================================================================
// 4. PIGLET (16x16, ground anchor hooves at y = 13, outline at y = 14)
//    Compact plump body, proportionally rounder head, perky ears, tiny button
//    snout, stubby legs, and exact adult pig palette.
// =============================================================================

function drawPigletHead(
  fg: PixelGrid,
  hx: number,
  hy: number,
  opts?: {
    earDy?: number;
    earBack?: boolean;
    blink?: boolean;
    sniffDy?: number;
    biteOpen?: boolean;
    chewJaw?: boolean;
    squeal?: boolean;
  }
) {
  const p = PIG_PAL;
  const rx = Math.round(hx);
  const ry = Math.round(hy);
  const earDy = opts?.earDy ?? 0;
  const earBack = opts?.earBack ?? false;
  const blink = opts?.blink ?? false;
  const sniffDy = opts?.sniffDy ?? 0;
  const biteOpen = opts?.biteOpen ?? false;
  const chewJaw = opts?.chewJaw ?? false;
  const squeal = opts?.squeal ?? false;

  // Proportionally large, rounded piglet head
  fg.ellipse(hx, hy, 1.8, 1.7, p.mid);
  fg.set(rx, ry - 1, p.lit);
  fg.set(rx + 1, ry + 1, p.lit);

  // Perky piglet ears (pinned back slightly when running)
  if (earBack) {
    fg.set(rx - 2, ry - 2, p.dark);
    fg.set(rx - 1, ry - 2, p.lit);
  } else {
    fg.set(rx - 1, ry - 2 + earDy, p.dark);
    fg.set(rx, ry - 2 + earDy, p.lit);
  }

  if (!blink) {
    fg.set(rx + 1, Math.round(hy - 0.4), p.eye);
  }

  // Tiny button snout
  if (biteOpen) {
    fg.set(rx + 2, ry, p.snout);
    fg.set(rx + 1, ry + 1, p.dark);
    fg.set(rx + 2, ry + 1, p.snout);
  } else if (chewJaw) {
    fg.set(rx + 2, ry, p.snout);
    fg.set(rx + 2, ry + 1, p.dark);
  } else if (squeal) {
    fg.set(rx + 2, ry, p.snout);
    fg.set(rx + 2, ry + 1, p.dark);
  } else {
    fg.set(rx + 2, ry + sniffDy, p.snout);
  }
}

function drawPigletBody(
  fg: PixelGrid,
  bx: number,
  by: number,
  opts?: {
    stretch?: number;
    breath?: number;
    tailWag?: number;
    tailPop?: number;
  }
) {
  const p = PIG_PAL;
  const stretch = opts?.stretch ?? 0;
  const breath = opts?.breath ?? 0;
  const tailWag = opts?.tailWag ?? 0;
  const tailPop = opts?.tailPop ?? 0;

  // Tiny curled piglet tail
  const tx = Math.round(bx - 3 - stretch * 0.5);
  const ty = Math.round(by - 0.5 + tailWag + tailPop);
  fg.set(tx, ty, p.dark);
  fg.set(tx, ty - 1, p.mid);

  // Compact plump piglet torso
  fg.ellipse(bx, by, 2.5 + stretch, 1.7 + breath, p.mid);
  fg.ellipse(bx - 0.2, by - 0.6 - breath * 0.4, 1.8 + stretch * 0.5, 0.9, p.lit);
  fg.set(Math.round(bx - 1), Math.round(by + 1.2), p.dark);
}

function drawAnimalPigPigletIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = PIG_PAL;

  const breath = frame >= 4 && frame <= 7 ? 0.2 : 0;
  const earDy = frame === 9 || frame === 10 ? -1 : 0;
  const sniffDy = frame === 8 || frame === 11 ? 1 : 0;
  const blink = frame === 6 || frame === 15;
  const tailWag = frame === 2 || frame === 3 || frame === 13 || frame === 14 ? -1 : 0;

  const by = 10.7;

  // Far stubby legs planted at y = 13
  fg.set(5, 12, p.dark);
  fg.set(5, 13, p.hoof);
  fg.set(9, 12, p.dark);
  fg.set(9, 13, p.hoof);

  drawPigletBody(fg, 7.2, by, { breath, tailWag });

  // Near stubby legs planted at y = 13
  fg.set(6, 12, p.mid);
  fg.set(6, 13, p.hoof);
  fg.set(8, 12, p.mid);
  fg.set(8, 13, p.hoof);

  drawPigletHead(fg, 9.8, by - 1.5, { earDy, blink, sniffDy });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalPigPigletRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = PIG_PAL;

  const step = frame % 8;
  const swayUp = step === 1 || step === 2 || step === 5 || step === 6;
  const by = swayUp ? 10.2 : 10.7;
  const blink = frame === 13;

  let farHindX = 5;
  let farHindY = 13;
  let farForeX = 9;
  let farForeY = 13;
  let nearHindX = 6;
  let nearHindY = 13;
  let nearForeX = 8;
  let nearForeY = 13;

  if (step === 1) {
    farHindX = 6; farHindY = 12; nearForeX = 9; nearForeY = 12;
  } else if (step === 2) {
    farHindX = 6; nearHindX = 5; nearForeX = 9; nearForeY = 12;
  } else if (step === 3) {
    farHindX = 6; nearHindX = 5; farForeX = 8; farForeY = 12; nearForeX = 9;
  } else if (step === 4) {
    farHindX = 6; nearHindX = 5; farForeX = 8; nearForeX = 9;
  } else if (step === 5) {
    nearHindX = 6; nearHindY = 12; farForeX = 9; farForeY = 12;
  } else if (step === 6) {
    nearHindX = 6; nearHindY = 12;
  } else if (step === 7) {
    farHindX = 5; farHindY = 12;
  }

  // Far legs
  fg.set(farHindX, 12, p.dark);
  fg.set(farHindX, farHindY, p.hoof);
  fg.set(farForeX, 12, p.dark);
  fg.set(farForeX, farForeY, p.hoof);

  const tailWag = frame % 4 < 2 ? -1 : 0;
  drawPigletBody(fg, 7.2, by, { tailWag });

  // Near legs
  fg.set(nearHindX, 12, p.mid);
  fg.set(nearHindX, nearHindY, p.hoof);
  fg.set(nearForeX, 12, p.mid);
  fg.set(nearForeX, nearForeY, p.hoof);

  const hx = step === 2 || step === 3 ? 10.1 : 9.8;
  drawPigletHead(fg, hx, by - 1.5, { blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalPigPigletGraze(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = PIG_PAL;

  let by = 10.7;
  let hx = 9.8;
  let hy = 9.2;
  let tailWag = 0;
  let biteOpen = false;
  let chewJaw = false;
  let earDy = 0;
  const blink = frame === 10 || frame === 15;

  if (frame === 0) {
    hx = 9.8; hy = 9.6;
  } else if (frame === 1) {
    hx = 10.1; hy = 10.5;
  } else if (frame === 2) {
    by = 11.0; hx = 10.3; hy = 11.6;
  } else if (frame === 3 || frame === 5) {
    by = 11.0; hx = 10.8; hy = 12.0; tailWag = -1;
  } else if (frame === 4) {
    by = 11.0; hx = 10.8; hy = 11.3; tailWag = -1;
  } else if (frame === 6) {
    by = 11.0; hx = 10.4; hy = 12.0; biteOpen = true;
  } else if (frame === 7) {
    by = 10.8; hx = 10.1; hy = 10.5;
  } else if (frame === 8) {
    hx = 9.8; hy = 9.6;
  } else if (frame === 9 || frame === 11 || frame === 13) {
    chewJaw = true;
    tailWag = frame === 11 ? -1 : 0;
  } else if (frame === 12) {
    tailWag = -1;
  } else if (frame === 14) {
    earDy = -1;
  }

  // Far hooves planted at y = 13
  [5, 9].forEach((x) => {
    fg.set(x, 12, p.dark);
    fg.set(x, 13, p.hoof);
  });

  drawPigletBody(fg, 7.2, by, { tailWag });

  // Near hooves planted at y = 13
  [6, 8].forEach((x) => {
    fg.set(x, 12, p.mid);
    fg.set(x, 13, p.hoof);
  });

  drawPigletHead(fg, hx, hy, { earDy, blink, biteOpen, chewJaw });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalPigPigletRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = PIG_PAL;

  const inhale = frame >= 3 && frame <= 10;
  const peakBreath = frame >= 5 && frame <= 8;
  const earDy = frame === 12 || frame === 13 ? -1 : 0;
  const blink = frame === 6 || frame === 7 || frame === 15;

  const by = 11.8 - (peakBreath ? 0.25 : 0);

  // Curled resting piglet loaf on y = 13
  drawPigletBody(fg, 7.2, by, { stretch: 0.2, breath: inhale ? 0.15 : 0 });

  // Tucked hooves neatly anchored at y = 13
  fg.set(5, 13, p.hoof);
  fg.set(6, 12, p.dark);
  fg.set(8, 13, p.hoof);
  fg.set(9, 12, p.dark);

  drawPigletHead(fg, 9.8, 10.9, { earDy, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalPigPigletFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = PIG_PAL;

  const step = frame % 4;
  const squeal = frame % 8 === 2 || frame % 8 === 3 || frame % 8 === 6;
  const tailPop = frame % 2 === 1 ? -1 : 0;

  let by = 10.5;
  let pitch = 0;
  let hFarX = 5; let hFarY = 13;
  let hNearX = 6; let hNearY = 13;
  let fFarX = 9; let fFarY = 13;
  let fNearX = 8; let fNearY = 13;

  if (step === 0) {
    by = 10.5; pitch = 0.4;
    hFarX = 4; hFarY = 13; hNearX = 5; hNearY = 12;
    fFarX = 10; fFarY = 12; fNearX = 9; fNearY = 13;
  } else if (step === 1) {
    by = 9.2; pitch = 0;
    hFarX = 5; hFarY = 13; hNearX = 4; hNearY = 11;
    fFarX = 9; fFarY = 11; fNearX = 10; fNearY = 12;
  } else if (step === 2) {
    by = 9.0; pitch = 0;
    hFarX = 6; hFarY = 12; hNearX = 5; hNearY = 12;
    fFarX = 9; fFarY = 12; fNearX = 8; fNearY = 13;
  } else {
    by = 10.8; pitch = 0.4;
    hFarX = 5; hFarY = 12; hNearX = 6; hNearY = 12;
    fFarX = 10; fFarY = 13; fNearX = 9; fNearY = 13;
  }

  fg.line(5, Math.round(by + 1), hFarX, hFarY - 1, p.dark);
  fg.set(hFarX, hFarY, p.hoof);
  fg.line(9, Math.round(by + 1), fFarX, fFarY - 1, p.dark);
  fg.set(fFarX, fFarY, p.hoof);

  drawPigletBody(fg, 7.2 + pitch * 0.4, by, { stretch: 0.25, tailPop });

  fg.line(6, Math.round(by + 1), hNearX, hNearY - 1, p.mid);
  fg.set(hNearX, hNearY, p.hoof);
  fg.line(8, Math.round(by + 1), fNearX, fNearY - 1, p.mid);
  fg.set(fNearX, fNearY, p.hoof);

  drawPigletHead(fg, 10.3 + pitch * 0.5, by - 1.2, { earBack: true, squeal });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalPigPigletDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = PIG_PAL;
  const by = 10.7;

  // All 4 hooves planted strictly on dry ground (y = 13) — zero water pixels
  [5, 9].forEach((x) => {
    fg.set(x, 12, p.dark);
    fg.set(x, 13, p.hoof);
  });
  drawPigletBody(fg, 7.2, by);
  [6, 8].forEach((x) => {
    fg.set(x, 12, p.mid);
    fg.set(x, 13, p.hoof);
  });

  let hx = 9.8;
  let hy = 9.2;
  let sniffDy = 0;
  let blink = false;

  if (frame === 0 || frame === 15) {
    hx = 9.8; hy = 9.2;
  } else if (frame === 1) {
    hx = 10.2; hy = 10.2;
  } else if (frame === 2) {
    hx = 10.6; hy = 11.4;
  } else if (frame >= 3 && frame <= 8) {
    hx = 10.8;
    hy = frame === 5 || frame === 7 ? 11.6 : 12.0;
    sniffDy = frame === 4 || frame === 6 || frame === 8 ? 1 : 0;
    blink = frame === 5 || frame === 7;
  } else if (frame === 9 || frame === 10) {
    hx = 10.2;
    hy = frame === 9 ? 11.0 : 10.0;
  } else {
    hx = 9.8; hy = 9.2;
    blink = frame === 12 || frame === 13;
  }

  drawPigletHead(fg, hx, hy, { sniffDy, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

export const PIGLET_ITEMS: SpriteAssetDef[] = [
  {
    name: 'animal_pig_piglet_idle_4x4',
    label: 'Piglet — Idle (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalPigPigletIdle,
  },
  {
    name: 'animal_pig_piglet_roam_4x4',
    label: 'Piglet — Roam Trot (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalPigPigletRoam,
  },
  {
    name: 'animal_pig_piglet_graze_4x4',
    label: 'Piglet — Graze Root (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalPigPigletGraze,
  },
  {
    name: 'animal_pig_piglet_rest_4x4',
    label: 'Piglet — Rest Loop (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalPigPigletRest,
  },
  {
    name: 'animal_pig_piglet_flee_4x4',
    label: 'Piglet — Flee Scamper (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalPigPigletFlee,
  },
  {
    name: 'animal_pig_piglet_drink_4x4',
    label: 'Piglet — Drink Sip (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalPigPigletDrink,
  },
];

// =============================================================================
// 5. CHICK (16x16, ground anchor feet at y = 13, outline at y = 14)
//    Fluffy golden-cream down puffball, proportionally round head, no red comb
//    or long tail fan, stubby wing bud, tiny orange beak and feet.
// =============================================================================

function drawChickBodyAndHead(
  fg: PixelGrid,
  bx: number,
  by: number,
  hx: number,
  hy: number,
  opts?: {
    wingOffY?: number;
    wingFlap?: 'none' | 'lift' | 'peak';
    blink?: boolean;
    beakMode?: 'normal' | 'down' | 'peckGround' | 'cheep' | 'tiltUp';
    stretch?: number;
  }
) {
  const p = CHICK_PAL;
  const wingOffY = opts?.wingOffY ?? 0;
  const wingFlap = opts?.wingFlap ?? 'none';
  const blink = opts?.blink ?? false;
  const beakMode = opts?.beakMode ?? 'normal';
  const stretch = opts?.stretch ?? 0;

  // Tiny fluffy rump tuft (no adult tail fan)
  fg.set(Math.round(bx - 2.3), Math.round(by), p.mid);
  fg.set(Math.round(bx - 2.3), Math.round(by - 0.5), p.lit);

  // Fluffy puffball body
  fg.ellipse(bx, by, 2.0 + stretch, 1.6, p.mid);
  fg.ellipse(bx - 0.2, by - 0.5, 1.4 + stretch * 0.5, 1.0, p.lit);
  fg.set(Math.round(bx - 0.5), Math.round(by + 1.1), p.dark);

  // Tiny stubby chick wing bud
  if (wingFlap === 'peak') {
    fg.set(Math.round(bx - 1), Math.round(by - 1.5), p.lit);
    fg.set(Math.round(bx), Math.round(by - 1.5), p.dark);
  } else if (wingFlap === 'lift') {
    fg.set(Math.round(bx - 0.5), Math.round(by - 0.8), p.lit);
    fg.set(Math.round(bx + 0.5), Math.round(by - 0.8), p.dark);
  } else {
    fg.set(Math.round(bx), Math.round(by + 0.5 + wingOffY), p.dark);
  }

  // Proportionally big round chick head (no comb or wattle)
  const rx = Math.round(hx);
  const ry = Math.round(hy);
  fg.ellipse(hx, hy, 1.6, 1.5, p.lit);
  fg.set(rx - 1, ry + 1, p.mid);

  if (!blink) {
    fg.set(rx + 1, Math.round(hy - 0.3), p.eye);
  }

  if (beakMode === 'peckGround') {
    fg.set(rx + 1, 13, p.beak);
    fg.set(rx + 2, 13, p.beak);
  } else if (beakMode === 'down') {
    fg.set(rx + 2, ry + 1, p.beak);
  } else if (beakMode === 'cheep') {
    fg.set(rx + 2, ry, p.beak);
    fg.set(rx + 2, ry + 1, p.dark);
  } else if (beakMode === 'tiltUp') {
    fg.set(rx + 2, ry - 1, p.beak);
  } else {
    fg.set(rx + 2, ry, p.beak);
  }
}

function drawAnimalChickenChickIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = CHICK_PAL;

  const wingOffY = frame === 3 ? -1 : 0;
  const headTilt = frame >= 6 && frame <= 8 ? -0.8 : 0;
  const blink = frame === 12 || frame === 15;

  fg.set(6, 13, p.beak);
  fg.set(8, 13, p.beak);

  drawChickBodyAndHead(fg, 7.2, 10.8, 8.9, 8.6 + headTilt, {
    wingOffY,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalChickenChickRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = CHICK_PAL;

  const step = frame % 8;
  const bob = step === 1 || step === 2 || step === 5 || step === 6 ? -0.8 : 0;
  const headThrust = step < 3 || step === 7 ? 0.6 : 0;
  const blink = frame === 13;

  let f1x = 6; let f1y = 13;
  let f2x = 8; let f2y = 13;
  if (step === 1) {
    f1x = 7; f1y = 12; f2x = 8; f2y = 13;
  } else if (step === 2) {
    f1x = 8; f1y = 12; f2x = 7; f2y = 13;
  } else if (step === 3) {
    f1x = 9; f1y = 12; f2x = 6; f2y = 13;
  } else if (step === 4) {
    f1x = 8; f1y = 13; f2x = 6; f2y = 13;
  } else if (step === 5) {
    f1x = 8; f1y = 13; f2x = 7; f2y = 12;
  } else if (step === 6) {
    f1x = 7; f1y = 13; f2x = 8; f2y = 12;
  } else if (step === 7) {
    f1x = 6; f1y = 13; f2x = 9; f2y = 12;
  }

  fg.set(f1x, f1y, p.beak);
  fg.set(f2x, f2y, p.beak);

  const by = 10.8 + bob;
  drawChickBodyAndHead(fg, 7.2, by, 8.9 + headThrust, by - 2.2, { blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalChickenChickGraze(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = CHICK_PAL;

  fg.set(6, 13, p.beak);
  fg.set(8, 13, p.beak);

  const isPeckDown = frame === 2 || frame === 4 || frame === 6;
  const isPeckHover = frame === 3 || frame === 5;
  const isDipPrep = frame === 1 || frame === 7;
  const isTallRise = frame === 9 || frame === 10;
  const wingOffY = frame === 6 || frame === 12 ? -1 : 0;
  const blink = frame === 10 || frame === 15;

  const by = isPeckDown ? 11.2 : 10.8;
  let hx = 8.9;
  let hy = 8.6;
  let beakMode: 'normal' | 'down' | 'peckGround' | 'tiltUp' = 'normal';

  if (isPeckDown) {
    hx = frame === 4 ? 10.6 : 10.0;
    hy = 11.2;
    beakMode = 'peckGround';
  } else if (isPeckHover) {
    hx = 9.9;
    hy = 10.2;
    beakMode = 'down';
  } else if (isDipPrep) {
    hx = 9.6;
    hy = frame === 1 ? 9.6 : 9.3;
    beakMode = 'down';
  } else if (isTallRise) {
    hx = 8.9;
    hy = 7.9;
    beakMode = frame === 9 ? 'tiltUp' : 'normal';
  } else if (frame === 0) {
    beakMode = 'down';
  }

  drawChickBodyAndHead(fg, 7.2, by, hx, hy, { wingOffY, blink, beakMode });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalChickenChickRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = CHICK_PAL;

  const inhale = frame >= 3 && frame <= 10;
  const peakBreath = frame >= 5 && frame <= 8;
  const blink = frame === 7 || frame === 15;

  // Fluffy nestled down-ball anchored cleanly on y = 13
  fg.ellipse(7.3, 11.8, 2.3, 1.4, p.mid);
  fg.ellipse(7.1, 11.2 - (peakBreath ? 0.25 : 0), 1.6, 0.8, p.lit);
  if (inhale) {
    fg.set(7, 10, p.lit);
  }
  fg.line(6, 13, 8, 13, p.dark);
  fg.set(7, 12, p.dark);

  const hx = 9.0;
  const hy = 10.2;
  fg.ellipse(hx, hy, 1.5, 1.4, p.lit);
  fg.set(Math.round(hx - 1), Math.round(hy + 1), p.mid);
  if (!blink) fg.set(Math.round(hx + 1), Math.round(hy), p.eye);
  fg.set(Math.round(hx + 2), Math.round(hy), p.beak);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalChickenChickFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = CHICK_PAL;

  const step = frame % 4;
  const bodyDip = step === 0 || step === 2 ? 0 : -0.5;
  const by = 11.0 + bodyDip;
  const wingFlap =
    frame === 2 || frame === 6 || frame === 10 || frame === 14
      ? 'peak'
      : frame === 3 || frame === 7 || frame === 11 || frame === 15
      ? 'lift'
      : 'none';
  const cheep = frame % 4 === 1 || frame % 4 === 2;

  if (step === 0) {
    fg.set(5, 12, p.beak);
    fg.set(9, 13, p.beak);
  } else if (step === 1) {
    fg.set(7, 13, p.beak);
    fg.set(9, 12, p.beak);
  } else if (step === 2) {
    fg.set(6, 12, p.beak);
    fg.set(9, 13, p.beak);
  } else {
    fg.set(6, 13, p.beak);
    fg.set(9, 12, p.beak);
  }

  const hx = step === 0 ? 10.2 : 9.6;
  drawChickBodyAndHead(fg, 7.2, by, hx, by - 1.5, {
    wingFlap,
    beakMode: cheep ? 'cheep' : 'normal',
    stretch: 0.25,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalChickenChickDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = CHICK_PAL;

  // Feet strictly planted on dry ground at y = 13 (no water pixels)
  fg.set(6, 13, p.beak);
  fg.set(8, 13, p.beak);

  let by = 10.8;
  let hx = 8.9;
  let hy = 8.6;
  let blink = false;
  let beakMode: 'normal' | 'down' | 'peckGround' | 'tiltUp' = 'normal';

  if (frame === 0 || frame === 15) {
    hx = 8.9; hy = 8.6;
  } else if (frame === 1) {
    hx = 9.5; hy = 9.6; beakMode = 'down';
  } else if (frame === 2) {
    by = 11.1; hx = 10.1; hy = 10.8; beakMode = 'down';
  } else if (frame >= 3 && frame <= 7) {
    by = 11.2;
    hx = 10.4;
    hy = frame === 4 || frame === 6 ? 11.3 : 10.8;
    beakMode = frame === 4 || frame === 6 ? 'peckGround' : 'down';
    blink = frame === 5;
  } else if (frame === 8 || frame === 9 || frame === 10) {
    // Classic bird swallow tilt-up after sipping
    hx = 9.0;
    hy = frame === 9 ? 7.8 : 8.2;
    beakMode = 'tiltUp';
  } else {
    hx = 8.9; hy = 8.6;
    blink = frame === 12 || frame === 13;
  }

  drawChickBodyAndHead(fg, 7.2, by, hx, hy, { blink, beakMode });

  fg.outline(p.outline);
  return fg.toCanvas();
}

export const CHICK_ITEMS: SpriteAssetDef[] = [
  {
    name: 'animal_chicken_chick_idle_4x4',
    label: 'Chick — Idle (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalChickenChickIdle,
  },
  {
    name: 'animal_chicken_chick_roam_4x4',
    label: 'Chick — Roam Scurry (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalChickenChickRoam,
  },
  {
    name: 'animal_chicken_chick_graze_4x4',
    label: 'Chick — Graze Peck (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalChickenChickGraze,
  },
  {
    name: 'animal_chicken_chick_rest_4x4',
    label: 'Chick — Rest Loaf (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalChickenChickRest,
  },
  {
    name: 'animal_chicken_chick_flee_4x4',
    label: 'Chick — Flee Scamper (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalChickenChickFlee,
  },
  {
    name: 'animal_chicken_chick_drink_4x4',
    label: 'Chick — Drink Sip (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalChickenChickDrink,
  },
];

// =============================================================================
// 6. LAMB (16x16, ground anchor hooves at y = 13, outline at y = 14)
//    Lanky slender legs beneath a compact puffy fleece coat, prominent floppy
//    lamb ears, fluffy forehead crown, wagging wool tail, exact adult palette.
// =============================================================================

function drawLambHead(
  fg: PixelGrid,
  hx: number,
  hy: number,
  opts?: {
    earFlick?: number;
    earBack?: boolean;
    blink?: boolean;
    chew?: boolean;
    grazeGround?: boolean;
    sipDy?: number;
  }
) {
  const p = SHEEP_PAL;
  const rx = Math.round(hx);
  const ry = Math.round(hy);
  const earFlick = opts?.earFlick ?? 0;
  const earBack = opts?.earBack ?? false;
  const blink = opts?.blink ?? false;
  const chew = opts?.chew ?? false;
  const grazeGround = opts?.grazeGround ?? false;
  const sipDy = opts?.sipDy ?? 0;

  fg.ellipse(hx, hy, 1.6, 1.5, p.skinMid);
  fg.set(rx, ry - 1, p.skinLit);

  if (chew) {
    fg.set(rx + 1, Math.round(hy + 1.4), p.skinDark);
  } else if (grazeGround) {
    fg.set(rx + 1, 13, p.skinDark);
  } else {
    fg.set(rx + 1, ry + 1 + sipDy, p.skinDark);
  }

  if (!blink) {
    fg.set(rx + 1, Math.round(hy - 0.5), p.eye);
  }

  // Prominent floppy lamb ear
  if (earBack) {
    fg.set(rx - 2, ry - 1 + earFlick, p.skinDark);
    fg.set(rx - 2, ry + earFlick, p.skinDark);
  } else {
    fg.set(rx - 1, ry - 1 + earFlick, p.skinDark);
    fg.set(rx - 2, ry + earFlick, p.skinDark);
  }

  // Fluffy lamb forehead wool tuft
  fg.set(Math.round(hx - 0.4), Math.round(hy - 1.6), p.woolHi);
}

function drawLambWool(
  fg: PixelGrid,
  bx: number,
  by: number,
  opts?: {
    stretch?: number;
    breath?: number;
    woolShift?: number;
    tailWag?: number;
  }
) {
  const p = SHEEP_PAL;
  const stretch = opts?.stretch ?? 0;
  const breath = opts?.breath ?? 0;
  const woolShift = opts?.woolShift ?? 0;
  const tailWag = opts?.tailWag ?? 0;

  // Cute fluffy lamb tail
  fg.set(Math.round(bx - 3 - stretch * 0.4), Math.round(by + tailWag), p.woolMid);
  fg.set(Math.round(bx - 3 - stretch * 0.4), Math.round(by - 1 + tailWag), p.woolLit);

  // Compact wool fleece coat leaving slender legs visible
  fg.ellipse(bx, by + 0.2, 2.6 + stretch, 1.9 + breath, p.woolMid);
  fg.ellipse(bx - 0.9 - woolShift, by - 0.4 - breath * 0.4, 1.6, 1.3, p.woolLit);
  fg.ellipse(bx + 0.9 + woolShift, by - 0.6 - breath * 0.4, 1.6, 1.3, p.woolHi);
  fg.ellipse(bx - 0.6, by + 0.9, 1.4, 0.9, p.woolDark);
}

function drawAnimalSheepLambIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = SHEEP_PAL;

  const breath = frame >= 4 && frame <= 8 ? 0.18 : 0;
  const earFlick = frame === 2 || frame === 3 || frame === 11 ? -1 : 0;
  const tailWag = frame === 4 || frame === 5 || frame === 12 || frame === 13 ? -1 : 0;
  const headAlert = frame >= 6 && frame <= 9;
  const blink = frame === 5 || frame === 15;

  // Slender lamb legs planted cleanly at y = 13
  fg.line(5, 11, 5, 13, p.skinDark);
  fg.line(9, 11, 9, 13, p.skinDark);
  fg.line(6, 11, 6, 13, p.skinMid);
  fg.line(8, 11, 8, 13, p.skinMid);

  drawLambWool(fg, 7.2, 9.3, { breath, tailWag });
  drawLambHead(fg, headAlert ? 10.0 : 10.3, headAlert ? 8.0 : 8.4, {
    earFlick,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSheepLambRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = SHEEP_PAL;

  const step = frame % 8;
  const bounce = step === 1 || step === 2 || step === 5 || step === 6 ? -0.8 : 0;
  const blink = frame === 13;
  const wy = 9.3 + bounce;

  let farHindX = 5; let farHindY = 13;
  let farForeX = 9; let farForeY = 13;
  let nearHindX = 6; let nearHindY = 13;
  let nearForeX = 8; let nearForeY = 13;

  if (step === 1) {
    farHindX = 6; farHindY = 12; nearForeX = 9; nearForeY = 12;
  } else if (step === 2) {
    farHindX = 6; nearHindX = 5; nearForeX = 9; nearForeY = 12;
  } else if (step === 3) {
    farHindX = 6; nearHindX = 5; farForeX = 8; farForeY = 12; nearForeX = 9;
  } else if (step === 4) {
    farHindX = 6; nearHindX = 5; farForeX = 8; nearForeX = 9;
  } else if (step === 5) {
    nearHindX = 6; nearHindY = 12; farForeX = 9; farForeY = 12;
  } else if (step === 6) {
    nearHindX = 6; nearHindY = 12;
  } else if (step === 7) {
    farHindX = 5; farHindY = 12;
  }

  fg.line(farHindX, 10, farHindX, farHindY, p.skinDark);
  fg.line(farForeX, 10, farForeX, farForeY, p.skinDark);
  fg.line(nearHindX, 10, nearHindX, nearHindY, p.skinMid);
  fg.line(nearForeX, 10, nearForeX, nearForeY, p.skinMid);

  const woolShift = step === 2 || step === 6 ? 0.2 : 0;
  const tailWag = frame % 4 < 2 ? -1 : 0;
  drawLambWool(fg, 7.2, wy, { woolShift, tailWag });

  const hy = 8.4 + bounce + (step === 2 || step === 3 || step === 6 || step === 7 ? 0.3 : 0);
  drawLambHead(fg, 10.3, hy, { blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSheepLambGraze(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = SHEEP_PAL;

  let hx = 10.3;
  let hy = 8.4;
  let chew = false;
  let earFlick = 0;
  let woolPitch = 0;
  const blink = frame === 11 || frame === 15;

  if (frame === 0) {
    hx = 10.3; hy = 8.8;
  } else if (frame === 1) {
    hx = 10.6; hy = 9.8;
  } else if (frame === 2) {
    hx = 11.0; hy = 10.9; woolPitch = 0.25;
  } else if (frame === 3 || frame === 5 || frame === 7) {
    hx = 11.2; hy = 11.7; woolPitch = 0.4;
  } else if (frame === 4 || frame === 6) {
    hx = 11.0; hy = 10.8; woolPitch = 0.25;
    if (frame === 6) earFlick = -1;
  } else if (frame === 8) {
    hx = 10.6; hy = 9.8;
  } else if (frame === 9 || frame === 11 || frame === 13) {
    hx = 10.3; hy = 8.5; chew = true;
  } else if (frame === 12) {
    hx = 10.3; hy = 8.4; earFlick = -1;
  }

  fg.line(5, 11, 5, 13, p.skinDark);
  fg.line(9, 11, 9, 13, p.skinDark);
  fg.line(6, 11, 6, 13, p.skinMid);
  fg.line(8, 11, 8, 13, p.skinMid);

  drawLambWool(fg, 7.2, 9.3 + woolPitch * 0.4);
  drawLambHead(fg, hx, hy, {
    earFlick,
    blink,
    chew,
    grazeGround: hy >= 11.5,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSheepLambRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = SHEEP_PAL;

  const inhale = frame >= 3 && frame <= 10;
  const peakBreath = frame >= 5 && frame <= 8;
  const earFlick = frame === 11 || frame === 12 ? -1 : 0;
  const chew = frame === 4 || frame === 6 || frame === 8;
  const blink = frame === 7 || frame === 15;

  const wy = 11.0 - (peakBreath ? 0.2 : 0);

  drawLambWool(fg, 7.2, wy, { stretch: 0.2, breath: inhale ? 0.15 : 0 });

  // Slender legs tucked neatly along ground line y = 13
  fg.set(6, 13, p.skinDark);
  fg.set(8, 13, p.skinDark);

  drawLambHead(fg, 10.2, 10.4, { earFlick, blink, chew });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSheepLambFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = SHEEP_PAL;

  // Springy lamb pronk / bounding sprint across 4-frame cycle
  const step = frame % 4;
  const earFlick = frame % 2 === 1 ? -1 : 0;
  const tailWag = frame % 2 === 1 ? -1 : 0;

  let wy = 9.2;
  let fHx = 4; let fHy = 13;
  let nHx = 5; let nHy = 12;
  let fFx = 10; let fFy = 12;
  let nFx = 9; let nFy = 13;
  let leanX = 0.4;

  if (step === 0) {
    wy = 9.2; leanX = 0.5;
    fHx = 4; fHy = 13; nHx = 5; nHy = 12;
    fFx = 10; fFy = 12; nFx = 9; nFy = 13;
  } else if (step === 1) {
    // High joyful/startled upward spring
    wy = 7.4; leanX = 0.3;
    fHx = 5; fHy = 12; nHx = 6; nHy = 11;
    fFx = 9; fFy = 11; nFx = 8; nFy = 12;
  } else if (step === 2) {
    wy = 7.0; leanX = 0.2;
    fHx = 6; fHy = 11; nHx = 7; nHy = 11;
    fFx = 9; fFy = 11; nFx = 8; nFy = 12;
  } else {
    wy = 9.5; leanX = 0.6;
    fHx = 5; fHy = 12; nHx = 6; nHy = 11;
    fFx = 10; fFy = 13; nFx = 9; nFy = 13;
  }

  fg.line(5, Math.round(wy + 1.5), fHx, fHy, p.skinDark);
  fg.line(9, Math.round(wy + 1.5), fFx, fFy, p.skinDark);
  fg.line(6, Math.round(wy + 1.5), nHx, nHy, p.skinMid);
  fg.line(8, Math.round(wy + 1.5), nFx, nFy, p.skinMid);

  drawLambWool(fg, 7.2 + leanX * 0.3, wy, { stretch: 0.2, tailWag });
  drawLambHead(fg, 10.4 + leanX, wy - 0.8, { earFlick, earBack: true });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSheepLambDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = SHEEP_PAL;

  // All 4 slender hooves planted strictly on dry ground at y = 13 — zero water pixels
  fg.line(5, 11, 5, 13, p.skinDark);
  fg.line(9, 11, 9, 13, p.skinDark);
  fg.line(6, 11, 6, 13, p.skinMid);
  fg.line(8, 11, 8, 13, p.skinMid);

  drawLambWool(fg, 7.2, 9.3);

  let hx = 10.3;
  let hy = 8.4;
  let sipDy = 0;
  let blink = false;

  if (frame === 0 || frame === 15) {
    hx = 10.3; hy = 8.4;
  } else if (frame === 1) {
    hx = 10.6; hy = 9.6;
  } else if (frame === 2) {
    hx = 11.0; hy = 10.9;
  } else if (frame >= 3 && frame <= 8) {
    hx = 11.2;
    hy = frame === 5 || frame === 7 ? 11.4 : 11.8;
    sipDy = frame === 4 || frame === 6 || frame === 8 ? 1 : 0;
    blink = frame === 5 || frame === 7;
  } else if (frame === 9 || frame === 10) {
    hx = 10.6;
    hy = frame === 9 ? 10.5 : 9.4;
  } else {
    hx = 10.3; hy = 8.4;
    blink = frame === 12 || frame === 13;
  }

  drawLambHead(fg, hx, hy, { sipDy, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

export const LAMB_ITEMS: SpriteAssetDef[] = [
  {
    name: 'animal_sheep_lamb_idle_4x4',
    label: 'Lamb — Idle (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalSheepLambIdle,
  },
  {
    name: 'animal_sheep_lamb_roam_4x4',
    label: 'Lamb — Roam Trot (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalSheepLambRoam,
  },
  {
    name: 'animal_sheep_lamb_graze_4x4',
    label: 'Lamb — Graze Nibble (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalSheepLambGraze,
  },
  {
    name: 'animal_sheep_lamb_rest_4x4',
    label: 'Lamb — Rest Loop (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalSheepLambRest,
  },
  {
    name: 'animal_sheep_lamb_flee_4x4',
    label: 'Lamb — Flee Pronk (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalSheepLambFlee,
  },
  {
    name: 'animal_sheep_lamb_drink_4x4',
    label: 'Lamb — Drink Sip (4×4)',
    cellW: 16,
    cellH: 16,
    animated: true,
    fn: drawAnimalSheepLambDrink,
  },
];

// =============================================================================
// 7. GRAY WOLF PUP (24x24, ground anchor paws at y = 20, outline at y = 21)
//    Shorter chubby body, soft chest tuft (no heavy adult ruff), bigger round
//    puppy head, shorter muzzle, rounded puppy ears, and short fluffy tail.
// =============================================================================

type PupEarPose = 'alert' | 'flick' | 'forward' | 'relaxed' | 'pinned';
type PupTailPose = 'low' | 'wag' | 'steady' | 'rest' | 'tucked';

function drawWolfPupLeg(
  fg: PixelGrid,
  hipX: number,
  hipY: number,
  footX: number,
  footY: number,
  far: boolean
) {
  const p = WOLF_PAL;
  const col = far ? p.dark : p.mid;
  const x0 = Math.round(hipX);
  const y0 = Math.round(hipY);
  const fx = Math.round(footX);
  const fy = Math.round(footY);
  fg.line(x0, y0, fx, fy - 1, col);
  if (!far) fg.set(x0, y0 + 1, p.lit);
  // Slightly oversized 2px puppy paw
  fg.set(fx, fy, col);
  fg.set(fx + 1, fy, far ? p.dark : p.lit);
}

function drawWolfPupTail(
  fg: PixelGrid,
  rumpX: number,
  rumpY: number,
  pose: PupTailPose,
  dy = 0
) {
  const p = WOLF_PAL;
  const rx = Math.round(rumpX);
  const ry = Math.round(rumpY);
  if (pose === 'tucked') {
    fg.line(rx, ry + 1, rx - 1, ry + 3, p.dark);
    fg.set(rx, ry + 4, p.dark);
    return;
  }
  if (pose === 'rest') {
    fg.line(rx, ry + 1, rx - 2, ry + 2, p.dark);
    fg.set(rx - 2, ry + 2, p.mid);
    fg.set(rx - 3, ry + 2, p.dark);
    return;
  }
  if (pose === 'steady') {
    fg.line(rx, ry, rx - 3, ry + dy, p.dark);
    fg.set(rx - 2, ry + dy, p.mid);
    fg.set(rx - 1, ry + dy, p.lit);
    return;
  }
  // Short fluffy puppy tail
  fg.line(rx, ry, rx - 2, ry + 2 + dy, p.dark);
  fg.set(rx - 1, ry + 1 + dy, p.mid);
  fg.set(rx - 2, ry + 1 + dy, p.lit);
}

function drawWolfPupBody(
  fg: PixelGrid,
  bx: number,
  by: number,
  opts?: {
    breath?: number;
    crouch?: number;
    stretch?: number;
  }
) {
  const p = WOLF_PAL;
  const breath = opts?.breath ?? 0;
  const crouch = opts?.crouch ?? 0;
  const stretch = opts?.stretch ?? 0;

  // Compact puppy barrel (shorter & rounder than adult wolf)
  fg.ellipse(bx - 1.2 - stretch * 0.4, by + 0.1, 2.0 + stretch * 0.3, 1.7 - crouch * 0.2, p.mid);
  fg.ellipse(bx + 1.2 + stretch * 0.3, by, 2.1 + stretch * 0.2, 1.9 + breath - crouch * 0.2, p.mid);
  // Soft puppy dorsal saddle & pale chest tuft
  fg.ellipse(bx - 0.3, by - 1.0, 2.4 + stretch * 0.4, 0.7, p.dark);
  fg.line(Math.round(bx - 1), Math.round(by + 1.6), Math.round(bx + 2), Math.round(by + 1.6 + breath), p.belly);
  fg.set(Math.round(bx + 2.6 + stretch * 0.3), Math.round(by), p.lit);
  fg.set(Math.round(bx + 2.8 + stretch * 0.3), Math.round(by + 1), p.belly);
}

function drawWolfPupHead(
  fg: PixelGrid,
  hx: number,
  hy: number,
  opts?: {
    ear?: PupEarPose;
    blink?: boolean;
    biteOpen?: number;
    howlTilt?: number;
  }
) {
  const p = WOLF_PAL;
  const ear = opts?.ear ?? 'alert';
  const blink = opts?.blink ?? false;
  const biteOpen = opts?.biteOpen ?? 0;
  const howlTilt = opts?.howlTilt ?? 0;

  const rx = Math.round(hx);
  const ry = Math.round(hy);

  if (howlTilt >= 0.7) {
    fg.ellipse(rx - 0.4, ry, 2.0, 1.8, p.mid);
    fg.set(rx - 1, ry - 1, p.lit);
    fg.set(rx - 1, ry + 1, p.belly);
    fg.line(rx + 1, ry - 1, rx + 2, ry - 2, p.mid);
    fg.set(rx + 2, ry - 3, p.nose);
    fg.set(rx + 1, ry - 1, p.belly);
    if (biteOpen > 0) fg.set(rx + 1, ry - 2, p.outline);
    if (!blink) fg.set(rx, ry - 1, p.eye);
    fg.set(rx - 2, ry - 1, p.dark);
    fg.set(rx - 2, ry - 2, p.mid);
    return;
  }

  // Rounder puppy head + shorter stubby muzzle
  fg.ellipse(rx - 0.4, ry, 2.1, 1.9, p.mid);
  fg.set(rx - 1, ry - 1, p.lit);
  fg.set(rx - 1, ry + 1, p.belly);
  fg.set(rx, ry + 1, p.belly);

  fg.set(rx + 2, ry, p.nose);
  if (biteOpen > 0) {
    fg.set(rx + 1, ry + 1, p.outline);
    fg.set(rx + 2, ry + 1, p.belly);
  } else {
    fg.set(rx + 2, ry + 1, p.belly);
  }

  if (!blink) fg.set(rx + 1, ry - 1, p.eye);

  // Cute rounded-tip puppy ears
  if (ear === 'pinned') {
    fg.line(rx - 1, ry - 2, rx - 3, ry - 2, p.dark);
    fg.set(rx - 2, ry - 2, p.mid);
  } else if (ear === 'relaxed') {
    fg.set(rx - 2, ry - 2, p.dark);
    fg.set(rx - 1, ry - 2, p.mid);
  } else if (ear === 'forward') {
    fg.set(rx - 1, ry - 2, p.mid);
    fg.set(rx - 1, ry - 3, p.mid);
    fg.set(rx, ry - 2, p.dark);
  } else if (ear === 'flick') {
    fg.set(rx - 2, ry - 2, p.dark);
    fg.set(rx - 2, ry - 3, p.mid);
    fg.set(rx - 1, ry - 2, p.mid);
  } else {
    fg.set(rx - 2, ry - 2, p.dark);
    fg.set(rx - 1, ry - 2, p.mid);
    fg.set(rx - 2, ry - 3, p.mid);
    fg.set(rx - 1, ry - 3, p.lit);
  }
}

function drawAnimalWolfGrayPupIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const breath = frame >= 3 && frame <= 8 ? 0.2 : 0;
  const ear: PupEarPose = frame === 2 || frame === 3 || frame === 11 || frame === 15 ? 'flick' : 'alert';
  const blink = frame === 6 || frame === 14;
  const tailDy = frame === 4 || frame === 5 || frame === 12 || frame === 13 ? -1 : 0;
  const by = 15.2;

  drawWolfPupLeg(fg, 9, by + 1, 9, 20, true);
  drawWolfPupLeg(fg, 13, by + 1, 13, 20, true);
  drawWolfPupTail(fg, 8, by, 'low', tailDy);
  drawWolfPupBody(fg, 10.6, by, { breath });
  drawWolfPupLeg(fg, 8, by + 1, 8, 20, false);
  drawWolfPupLeg(fg, 12, by + 1, 12, 20, false);
  drawWolfPupHead(fg, 14.3, 12.2, { ear, blink });

  fg.outline(WOLF_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayPupRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const stride = ((frame % 8) / 8) * Math.PI * 2;
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.7);
  const by = 15.2 - bob;

  const legPos = (hipX: number, phase: number) => ({
    x: hipX + Math.sin(stride + phase) * 1.5,
    y: 20 - Math.max(0, Math.cos(stride + phase)) * 1.3,
  });

  const farRear = legPos(9, Math.PI);
  const farFront = legPos(13, Math.PI * 1.65);
  const nearRear = legPos(8, 0);
  const nearFront = legPos(12, Math.PI * 0.65);

  drawWolfPupLeg(fg, 9, by + 1, farRear.x, farRear.y, true);
  drawWolfPupLeg(fg, 13, by + 1, farFront.x, farFront.y, true);
  drawWolfPupTail(fg, 8, by, 'wag', frame % 4 < 2 ? -1 : 0);
  drawWolfPupBody(fg, 10.6, by);
  drawWolfPupLeg(fg, 8, by + 1, nearRear.x, nearRear.y, false);
  drawWolfPupLeg(fg, 12, by + 1, nearFront.x, nearFront.y, false);
  drawWolfPupHead(fg, 14.3, by - 3.0, { ear: 'alert', blink: frame === 11 });

  fg.outline(WOLF_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayPupStalk(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const stride = (frame / 16) * Math.PI * 2;
  const by = 16.5;

  const creepPos = (hipX: number, phase: number) => ({
    x: hipX + Math.sin(stride + phase) * 1.4,
    y: 20 - Math.max(0, Math.cos(stride + phase)) * 0.8,
  });

  const farRear = creepPos(9, Math.PI);
  const farFront = creepPos(13, Math.PI * 1.5);
  const nearRear = creepPos(8, 0);
  const nearFront = creepPos(12, Math.PI * 0.5);

  drawWolfPupLeg(fg, 9, by + 1, farRear.x, farRear.y, true);
  drawWolfPupLeg(fg, 13, by + 1, farFront.x, farFront.y, true);
  drawWolfPupTail(fg, 8, by, 'steady', 1);
  drawWolfPupBody(fg, 10.6, by, { crouch: 0.9 });
  drawWolfPupLeg(fg, 8, by + 1, nearRear.x, nearRear.y, false);
  drawWolfPupLeg(fg, 12, by + 1, nearFront.x, nearFront.y, false);
  drawWolfPupHead(fg, 14.8, 14.5, { ear: 'forward' });

  fg.outline(WOLF_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayPupChase(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const sub = frame % 8;

  let by = 15.0;
  let stretch = 0;
  let frX = 8; let frY = 20;
  let ffX = 13; let ffY = 20;
  let nrX = 7; let nrY = 20;
  let nfX = 12; let nfY = 20;

  if (sub === 0) {
    by = 15.8; frX = 9; nrX = 8; ffX = 13; nfX = 12;
  } else if (sub === 1) {
    by = 14.2; stretch = 0.5; frX = 6; nrX = 7; ffX = 15; ffY = 18; nfX = 14; nfY = 19;
  } else if (sub === 2 || sub === 3) {
    by = 13.0; stretch = 0.7; frX = 5; frY = 18; nrX = 6; nrY = 18; ffX = 16; ffY = 17; nfX = 15; nfY = 18;
  } else if (sub === 4) {
    by = 14.4; stretch = 0.3; frX = 7; frY = 18; nrX = 8; nrY = 19; ffX = 15; ffY = 20; nfX = 14; nfY = 20;
  } else if (sub === 5) {
    by = 15.4; frX = 9; frY = 19; nrX = 8; nrY = 20; ffX = 13; ffY = 20; nfX = 12; nfY = 20;
  } else {
    by = 14.8; frX = 8; nrX = 7; ffX = 14; ffY = 19; nfX = 13; nfY = 19;
  }

  drawWolfPupLeg(fg, 9, by + 1, frX, frY, true);
  drawWolfPupLeg(fg, 13, by + 1, ffX, ffY, true);
  drawWolfPupTail(fg, 8 - stretch * 0.4, by, 'steady');
  drawWolfPupBody(fg, 10.6, by, { stretch });
  drawWolfPupLeg(fg, 8, by + 1, nrX, nrY, false);
  drawWolfPupLeg(fg, 12, by + 1, nfX, nfY, false);
  drawWolfPupHead(fg, 14.8 + stretch * 0.6, by - 2.6, { ear: 'forward' });

  fg.outline(WOLF_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayPupAttack(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  let bx = 10.6;
  let by = 15.2;
  let stretch = 0;
  let crouch = 0;
  let biteOpen = 0;
  let ear: PupEarPose = 'forward';
  let frX = 9; let frY = 20;
  let ffX = 13; let ffY = 20;
  let nrX = 8; let nrY = 20;
  let nfX = 12; let nfY = 20;

  if (frame <= 3) {
    // Playful crouch coil
    by = 16.2; crouch = 0.8;
    frX = 9; nrX = 8; ffX = 12; nfX = 11;
  } else if (frame <= 6) {
    // Forward pounce lunge
    bx = 11.4; by = 13.8; stretch = 0.6;
    frX = 6; frY = 19; nrX = 7; nrY = 19; ffX = 16; ffY = 18; nfX = 15; nfY = 18;
  } else if (frame <= 9) {
    // Contact nip apex
    bx = 12.0; by = 14.6; stretch = 0.5; biteOpen = 1;
    frX = 7; frY = 20; nrX = 8; nrY = 20; ffX = 16; ffY = 20; nfX = 15; nfY = 19;
  } else {
    // Settle back
    bx = 10.6 + (frame <= 12 ? 0.5 : 0);
    by = 15.2; ear = frame >= 14 ? 'alert' : 'forward';
  }

  drawWolfPupLeg(fg, bx - 1.5, by + 1, frX, frY, true);
  drawWolfPupLeg(fg, bx + 2.5, by + 1, ffX, ffY, true);
  drawWolfPupTail(fg, bx - 2.6, by, stretch > 0.3 ? 'steady' : 'low', -1);
  drawWolfPupBody(fg, bx, by, { stretch, crouch });
  drawWolfPupLeg(fg, bx - 2.5, by + 1, nrX, nrY, false);
  drawWolfPupLeg(fg, bx + 1.5, by + 1, nfX, nfY, false);
  drawWolfPupHead(fg, bx + 3.8 + stretch * 0.4, by - 2.6, { ear, biteOpen });

  fg.outline(WOLF_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayPupFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WOLF_PAL;
  const by = 15.2;

  drawWolfPupLeg(fg, 9, by + 1, 9, 20, true);
  drawWolfPupLeg(fg, 13, by + 1, 13, 20, true);
  drawWolfPupTail(fg, 8, by, 'low', frame === 6 || frame === 12 ? -1 : 0);
  drawWolfPupBody(fg, 10.6, by, { breath: frame >= 8 && frame <= 10 ? 0.15 : 0 });
  drawWolfPupLeg(fg, 8, by + 1, 8, 20, false);
  drawWolfPupLeg(fg, 12, by + 1, 12, 20, false);

  let hx = 14.3;
  let hy = 12.2;
  let biteOpen = 0;
  let blink = false;

  if (frame === 1) {
    hx = 14.6; hy = 13.8;
  } else if (frame === 2) {
    hx = 15.0; hy = 15.4;
  } else if (frame === 3) {
    hx = 15.4; hy = 17.0;
  } else if (frame === 4 || frame === 5) {
    hx = 15.6; hy = frame === 4 ? 17.6 : 17.9;
    biteOpen = frame === 4 ? 1 : 0;
  } else if (frame === 6) {
    hx = 15.2; hy = 16.4;
  } else if (frame === 7 || frame === 9) {
    hx = 14.9; hy = 15.0; biteOpen = 1;
  } else if (frame === 8 || frame === 10) {
    hx = 14.9; hy = 14.6; blink = frame === 8;
  } else if (frame === 11 || frame === 12) {
    hx = 15.3; hy = frame === 11 ? 17.2 : 17.6;
    biteOpen = frame === 11 ? 1 : 0;
  } else if (frame === 13 || frame === 14) {
    hx = 14.6; hy = frame === 13 ? 15.4 : 13.6;
  } else if (frame === 15) {
    hx = 14.4; hy = 12.6; blink = true;
  }

  if (hy > 14.0) {
    fg.line(12, Math.round(by), Math.round(hx - 1), Math.round(hy), p.lit);
  }
  drawWolfPupHead(fg, hx, hy, {
    ear: hy > 15 ? 'relaxed' : 'alert',
    biteOpen,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayPupRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WOLF_PAL;
  const breath = frame >= 3 && frame <= 10 ? 0.25 : 0;
  const blink = frame === 5 || frame === 6 || frame === 14 || frame === 15;
  const headRelax = frame >= 4 && frame <= 7 ? 0.4 : 0;
  const by = 18.2;

  drawWolfPupTail(fg, 8, 18, 'rest');
  fg.ellipse(10.6, by, 3.0, 1.8 + breath * 0.4, p.mid);
  fg.ellipse(10.3, by - 0.9 - breath * 0.3, 2.2, 0.7, p.dark);
  fg.line(9, 19, 13, 19, p.belly);

  // Folded puppy paws tucked neatly at y = 20
  fg.line(8, 19, 10, 20, p.dark);
  fg.set(10, 20, p.mid);
  fg.line(13, 19, 15, 20, p.mid);
  fg.set(15, 20, p.lit);

  drawWolfPupHead(fg, 14.3, 16.0 + headRelax, { ear: 'relaxed', blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayPupFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const sub = frame % 8;
  const by = sub === 2 || sub === 3 ? 14.8 : sub === 1 || sub === 4 ? 15.4 : 16.0;
  const crouch = sub === 0 || sub === 6 || sub === 7 ? 0.7 : 0.3;
  const stretch = sub === 2 || sub === 3 ? 0.6 : 0;

  let frX = 8; let frY = 20;
  let ffX = 14; let ffY = 20;
  let nrX = 7; let nrY = 20;
  let nfX = 13; let nfY = 20;

  if (sub === 1 || sub === 2 || sub === 3) {
    frX = 5; frY = 18; nrX = 6; nrY = 19; ffX = 16; ffY = 18; nfX = 15; nfY = 19;
  } else if (sub === 4 || sub === 5) {
    frX = 7; frY = 19; nrX = 8; nrY = 19; ffX = 15; ffY = 20; nfX = 14; nfY = 20;
  }

  drawWolfPupLeg(fg, 9, by + 1, frX, frY, true);
  drawWolfPupLeg(fg, 13, by + 1, ffX, ffY, true);
  drawWolfPupTail(fg, 8, by, 'tucked');
  drawWolfPupBody(fg, 10.6, by, { crouch, stretch });
  drawWolfPupLeg(fg, 8, by + 1, nrX, nrY, false);
  drawWolfPupLeg(fg, 12, by + 1, nfX, nfY, false);
  drawWolfPupHead(fg, 14.8, by - 2.0, {
    ear: 'pinned',
    blink: frame >= 8 && sub === 3,
  });

  fg.outline(WOLF_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayPupHowl(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WOLF_PAL;
  const by = 15.2;

  let tilt = 0;
  if (frame === 1) tilt = 0.2;
  else if (frame === 2) tilt = 0.5;
  else if (frame >= 3 && frame <= 10) tilt = 1.0;
  else if (frame === 11) tilt = 0.6;
  else if (frame === 12 || frame === 13) tilt = 0.25;

  drawWolfPupLeg(fg, 9, by + 1, 9, 20, true);
  drawWolfPupLeg(fg, 13, by + 1, 13, 20, true);
  drawWolfPupTail(fg, 8, by, 'low', tilt > 0.5 ? -1 : 0);
  drawWolfPupBody(fg, 10.6, by, { breath: tilt >= 0.7 ? 0.3 : 0 });
  drawWolfPupLeg(fg, 8, by + 1, 8, 20, false);
  drawWolfPupLeg(fg, 12, by + 1, 12, 20, false);

  const hx = 14.3 - tilt * 0.8;
  const hy = 12.2 - tilt * 1.8;
  if (tilt >= 0.7) {
    drawWolfPupHead(fg, hx, hy, {
      howlTilt: 1,
      biteOpen: frame >= 5 && frame <= 9 && frame % 2 === 1 ? 1 : 0,
      blink: frame >= 5 && frame <= 9,
    });
  } else {
    drawWolfPupHead(fg, hx, hy, { ear: 'alert' });
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalWolfGrayPupDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = WOLF_PAL;
  const by = 15.2;

  // All 4 paws strictly planted on dry ground at y = 20 (zero water pixels)
  drawWolfPupLeg(fg, 9, by + 1, 9, 20, true);
  drawWolfPupLeg(fg, 13, by + 1, 13, 20, true);
  drawWolfPupTail(fg, 8, by, 'low');
  drawWolfPupBody(fg, 10.6, by);
  drawWolfPupLeg(fg, 8, by + 1, 8, 20, false);
  drawWolfPupLeg(fg, 12, by + 1, 12, 20, false);

  let hx = 14.3;
  let hy = 12.2;
  let biteOpen = 0;
  let blink = false;

  if (frame === 1) {
    hx = 14.6; hy = 14.0;
  } else if (frame === 2) {
    hx = 15.2; hy = 16.2;
  } else if (frame >= 3 && frame <= 8) {
    hx = 15.5;
    hy = frame === 5 || frame === 7 ? 17.2 : 17.8;
    biteOpen = frame === 4 || frame === 6 || frame === 8 ? 1 : 0;
    blink = frame === 5 || frame === 7;
  } else if (frame === 9 || frame === 10) {
    hx = 14.8; hy = frame === 9 ? 15.6 : 13.8;
  } else if (frame >= 11) {
    blink = frame === 12 || frame === 13;
  }

  if (hy > 14.0) {
    fg.line(12, Math.round(by), Math.round(hx - 1), Math.round(hy), p.lit);
  }
  drawWolfPupHead(fg, hx, hy, {
    ear: hy > 15 ? 'relaxed' : 'alert',
    biteOpen,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

export const WOLF_PUP_ITEMS: SpriteAssetDef[] = [
  { name: 'animal_wolf_gray_pup_idle_4x4', label: 'Gray Wolf Pup — Idle (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalWolfGrayPupIdle },
  { name: 'animal_wolf_gray_pup_roam_4x4', label: 'Gray Wolf Pup — Roam Trot (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalWolfGrayPupRoam },
  { name: 'animal_wolf_gray_pup_stalk_4x4', label: 'Gray Wolf Pup — Stalk Crouch (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalWolfGrayPupStalk },
  { name: 'animal_wolf_gray_pup_chase_4x4', label: 'Gray Wolf Pup — Chase Bound (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalWolfGrayPupChase },
  { name: 'animal_wolf_gray_pup_attack_4x4', label: 'Gray Wolf Pup — Play Pounce (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalWolfGrayPupAttack },
  { name: 'animal_wolf_gray_pup_feed_4x4', label: 'Gray Wolf Pup — Feed Chew (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalWolfGrayPupFeed },
  { name: 'animal_wolf_gray_pup_rest_4x4', label: 'Gray Wolf Pup — Rest Curled (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalWolfGrayPupRest },
  { name: 'animal_wolf_gray_pup_flee_4x4', label: 'Gray Wolf Pup — Flee Retreat (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalWolfGrayPupFlee },
  { name: 'animal_wolf_gray_pup_howl_4x4', label: 'Gray Wolf Pup — Yip Howl (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalWolfGrayPupHowl },
  { name: 'animal_wolf_gray_pup_drink_4x4', label: 'Gray Wolf Pup — Drink Sip (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalWolfGrayPupDrink },
];

// =============================================================================
// 8. BEAR CUBS (Brown, Polar, Black — 24x24, ground anchor paws at y = 20)
//    Chubby compact barrels (no tall adult grizzly hump or long polar neck),
//    rounder teddy heads, shorter snouts, prominent rounded cub ears, wide paws.
// =============================================================================

type BearCubVariant = 'brown' | 'polar' | 'black';
type BearCubEarPose = 'normal' | 'flick' | 'back' | 'forward';

function getBearCubPal(variant: BearCubVariant) {
  if (variant === 'polar') {
    return {
      outline: BEAR_POLAR_PAL.outline,
      dark: BEAR_POLAR_PAL.dark,
      mid: BEAR_POLAR_PAL.mid,
      lit: BEAR_POLAR_PAL.lit,
      muzzle: BEAR_POLAR_PAL.muzzle,
      muzzleLit: BEAR_POLAR_PAL.muzzle,
      pawEdge: BEAR_POLAR_PAL.lit,
      darkFeature: BEAR_POLAR_PAL.darkFeature,
    };
  }
  if (variant === 'black') {
    return BEAR_BLACK_PAL;
  }
  return {
    outline: BEAR_BROWN_PAL.outline,
    dark: BEAR_BROWN_PAL.dark,
    mid: BEAR_BROWN_PAL.mid,
    lit: BEAR_BROWN_PAL.lit,
    muzzle: BEAR_BROWN_PAL.muzzle,
    muzzleLit: BEAR_BROWN_PAL.muzzle,
    pawEdge: BEAR_BROWN_PAL.lit,
    darkFeature: BEAR_BROWN_PAL.darkFeature,
  };
}

function drawBearCubLeg(
  fg: PixelGrid,
  variant: BearCubVariant,
  hipX: number,
  hipY: number,
  footX: number,
  footY: number,
  far: boolean
) {
  const p = getBearCubPal(variant);
  const col = far ? p.dark : p.mid;
  const x0 = Math.round(hipX);
  const y0 = Math.round(hipY);
  const fx = Math.round(footX);
  const fy = Math.round(footY);

  fg.line(x0, y0, fx, fy, col);
  fg.line(x0 + 1, y0, fx + 1, fy, col);
  if (!far) fg.set(x0, y0 + 1, p.lit);

  // Cute chubby cub paws
  if (variant === 'black') {
    fg.set(fx, fy, far ? p.mid : p.lit);
    fg.set(fx + 1, fy, p.pawEdge);
    if (!far) fg.set(fx + 2, fy, p.pawEdge);
  } else {
    fg.set(fx, fy, col);
    fg.set(fx + 1, fy, col);
    if (!far) fg.set(fx + 2, fy, p.pawEdge);
  }
}

function drawBearCubBody(
  fg: PixelGrid,
  variant: BearCubVariant,
  bx: number,
  by: number,
  opts?: {
    breath?: number;
    stretch?: number;
    low?: number;
    rollDy?: number;
  }
) {
  const p = getBearCubPal(variant);
  const breath = opts?.breath ?? 0;
  const stretch = opts?.stretch ?? 0;
  const low = opts?.low ?? 0;
  const rollDy = opts?.rollDy ?? 0;

  // Tiny round cub tail
  fg.set(Math.round(bx - 4.2 - stretch * 0.3), Math.round(by - 0.5 + low * 0.3), p.dark);
  fg.set(Math.round(bx - 4.2 - stretch * 0.3), Math.round(by + 0.5 + low * 0.3), p.mid);

  // Compact chubby cub barrel (no heavy adult shoulder hump)
  fg.ellipse(bx, by, 3.8 + stretch * 0.4, 2.4 + breath * 0.3 - low * 0.25, p.mid);
  fg.ellipse(bx + 0.3, by - 1.1 + rollDy - breath * 0.3, 2.6 + stretch * 0.2, 1.0, p.lit);
  fg.ellipse(bx, by + 1.6 - low * 0.2, 2.9 + stretch * 0.2, 0.7, p.dark);
}

function drawBearCubHead(
  fg: PixelGrid,
  variant: BearCubVariant,
  hx: number,
  hy: number,
  opts?: {
    ear?: BearCubEarPose;
    blink?: boolean;
    biteOpen?: number;
  }
) {
  const p = getBearCubPal(variant);
  const ear = opts?.ear ?? 'normal';
  const blink = opts?.blink ?? false;
  const biteOpen = opts?.biteOpen ?? 0;

  const rx = Math.round(hx);
  const ry = Math.round(hy);

  // Proportionally big, rounded teddy-bear cub head
  fg.ellipse(rx, ry, 2.2, 2.0, p.mid);
  fg.set(rx - 1, ry - 1, p.lit);
  fg.set(rx, ry - 1, p.lit);

  // Short soft cub muzzle + dark button nose
  fg.set(rx + 2, ry, p.muzzleLit);
  fg.set(rx + 2, ry + 1, p.muzzle);
  fg.set(rx + 3, ry, p.darkFeature);
  if (biteOpen > 0) {
    fg.set(rx + 2, ry + 2, p.outline);
  }

  if (!blink) fg.set(rx + 1, ry - 1, p.darkFeature);

  // Prominent rounded cub ears (black bear cub ears slightly taller)
  const tallEar = variant === 'black' ? -1 : 0;
  if (ear === 'back') {
    fg.set(rx - 2, ry - 2, p.dark);
    fg.set(rx - 1, ry - 2, p.mid);
    fg.set(rx - 1, ry - 3, p.lit);
  } else if (ear === 'forward') {
    fg.set(rx - 1, ry - 3 + tallEar, p.dark);
    fg.set(rx, ry - 3 + tallEar, p.lit);
  } else if (ear === 'flick') {
    fg.set(rx - 2, ry - 3 + tallEar, p.dark);
    fg.set(rx - 1, ry - 3 + tallEar, p.lit);
    fg.set(rx + 1, ry - 2, p.lit);
  } else {
    fg.set(rx - 2, ry - 2 + tallEar, p.dark);
    fg.set(rx - 1, ry - 3 + tallEar, p.mid);
    fg.set(rx + 1, ry - 2 + tallEar, p.lit);
  }
}

function drawBearCubIdle(variant: BearCubVariant, frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = getBearCubPal(variant);
  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.3;
  else if (frame >= 5 && frame <= 8) breath = 0.6;
  else if (frame >= 9 && frame <= 11) breath = 0.3;

  const ear: BearCubEarPose = frame === 2 || frame === 3 || frame === 12 ? 'flick' : 'normal';
  const blink = frame === 7 || frame === 15;
  const by = 15.4 - (breath >= 0.5 ? 0.2 : 0);

  drawBearCubLeg(fg, variant, 8.5, by + 1, 9, 20, true);
  drawBearCubLeg(fg, variant, 12.5, by + 1, 13, 20, true);
  drawBearCubBody(fg, variant, 10.3, by, { breath });
  drawBearCubLeg(fg, variant, 7.5, by + 1, 8, 20, false);
  drawBearCubLeg(fg, variant, 11.5, by + 1, 12, 20, false);
  drawBearCubHead(fg, variant, 14.5, by - 2.2, { ear, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawBearCubRoam(variant: BearCubVariant, frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = getBearCubPal(variant);
  const stride = (frame / 16) * Math.PI * 2;
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.6);
  const rollDy = Math.sin(stride * 2) * 0.4;
  const by = 15.4 - bob * 0.4;

  const stepPos = (hipX: number, phase: number) => ({
    x: hipX + Math.sin(stride + phase) * 1.4,
    y: 20 - Math.max(0, Math.cos(stride + phase)) * 1.1,
  });

  const fr = stepPos(9, Math.PI);
  const ff = stepPos(13, Math.PI * 1.6);
  const nr = stepPos(8, 0);
  const nf = stepPos(12, Math.PI * 0.6);

  drawBearCubLeg(fg, variant, 8.5, by + 1, fr.x, fr.y, true);
  drawBearCubLeg(fg, variant, 12.5, by + 1, ff.x, ff.y, true);
  drawBearCubBody(fg, variant, 10.3, by, { rollDy });
  drawBearCubLeg(fg, variant, 7.5, by + 1, nr.x, nr.y, false);
  drawBearCubLeg(fg, variant, 11.5, by + 1, nf.x, nf.y, false);
  drawBearCubHead(fg, variant, 14.5, by - 2.2 + rollDy * 0.5, { blink: frame === 10 });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawBearCubFeed(variant: BearCubVariant, frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = getBearCubPal(variant);

  let by = 15.4;
  let hx = 14.5;
  let hy = 13.2;
  let nearFrontX = 12;
  let nearFrontY = 20;
  let biteOpen = 0;
  let blink = false;

  if (frame === 1) {
    by = 15.6; hx = 14.8; hy = 14.8;
  } else if (frame === 2) {
    by = 15.9; hx = 15.1; hy = 16.4;
  } else if (frame === 3 || frame === 4 || frame === 5) {
    by = 15.9; hx = 15.1; hy = 16.6;
    nearFrontX = frame === 3 ? 13 : frame === 4 ? 14 : 12;
    nearFrontY = frame === 3 ? 18 : frame === 4 ? 20 : 19;
  } else if (frame === 6 || frame === 7) {
    by = 16.0; hx = 15.3; hy = 17.4;
    biteOpen = frame === 6 ? 1 : 0;
  } else if (frame === 8) {
    by = 15.7; hx = 14.9; hy = 15.4;
  } else if (frame === 9 || frame === 11) {
    by = 15.5; hx = 14.7; hy = 14.4; biteOpen = 1;
  } else if (frame === 10 || frame === 12) {
    by = 15.5; hx = 14.7; hy = 14.0; blink = frame === 10;
  } else if (frame === 13 || frame === 14) {
    by = 15.4; hx = 14.6; hy = frame === 13 ? 13.8 : 13.4;
  } else if (frame === 15) {
    blink = true;
  }

  drawBearCubLeg(fg, variant, 8.5, by + 1, 9, 20, true);
  drawBearCubLeg(fg, variant, 12.5, by + 1, 13, 20, true);
  drawBearCubBody(fg, variant, 10.3, by);
  drawBearCubLeg(fg, variant, 7.5, by + 1, 8, 20, false);
  drawBearCubLeg(fg, variant, 11.5, by + 1, nearFrontX, nearFrontY, false);

  if (hy > 14.4) {
    fg.line(12, Math.round(by), Math.round(hx - 1), Math.round(hy), p.lit);
  }
  drawBearCubHead(fg, variant, hx, hy, { biteOpen, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawBearCubRest(variant: BearCubVariant, frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = getBearCubPal(variant);
  const breath = frame >= 3 && frame <= 10 ? 0.25 : 0;
  const blink = frame === 5 || frame === 6 || frame === 14 || frame === 15;
  const headRelax = frame >= 4 && frame <= 7 ? 0.45 : 0;
  const by = 18.0;

  drawBearCubBody(fg, variant, 10.2, by, { breath, stretch: 0.2 });

  // Tucked cub paws anchored at y = 20
  fg.line(8, 19, 10, 20, p.dark);
  fg.set(10, 20, p.mid);
  fg.line(12, 19, 14, 20, p.mid);
  fg.set(14, 20, p.pawEdge);

  drawBearCubHead(fg, variant, 14.2, 16.0 + headRelax, { blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawBearCubFlee(variant: BearCubVariant, frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = getBearCubPal(variant);
  const sub = frame % 8;

  let by = 15.2;
  let stretch = 0;
  let frX = 8; let frY = 20;
  let ffX = 13; let ffY = 20;
  let nrX = 7; let nrY = 20;
  let nfX = 12; let nfY = 20;

  if (sub === 1) {
    by = 14.2; stretch = 0.4;
    frX = 6; nrX = 7; ffX = 15; ffY = 18; nfX = 14; nfY = 19;
  } else if (sub === 2 || sub === 3) {
    by = 13.4; stretch = 0.6;
    frX = 5; frY = 18; nrX = 6; nrY = 18; ffX = 15; ffY = 17; nfX = 14; nfY = 18;
  } else if (sub === 4) {
    by = 14.6; stretch = 0.3;
    frX = 7; frY = 18; nrX = 8; nrY = 19; ffX = 14; ffY = 20; nfX = 13; nfY = 20;
  } else if (sub === 5) {
    by = 15.6;
  }

  drawBearCubLeg(fg, variant, 8.5, by + 1, frX, frY, true);
  drawBearCubLeg(fg, variant, 12.5, by + 1, ffX, ffY, true);
  drawBearCubBody(fg, variant, 10.3, by, { stretch });
  drawBearCubLeg(fg, variant, 7.5, by + 1, nrX, nrY, false);
  drawBearCubLeg(fg, variant, 11.5, by + 1, nfX, nfY, false);
  drawBearCubHead(fg, variant, 14.6 + stretch * 0.4, by - 1.8, { ear: 'back' });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawBearCubCharge(variant: BearCubVariant, frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = getBearCubPal(variant);
  const sub = frame % 8;

  let by = 15.6;
  let stretch = 0.2;
  let frX = 8; let frY = 20;
  let ffX = 13; let ffY = 20;
  let nrX = 7; let nrY = 20;
  let nfX = 12; let nfY = 20;

  if (sub === 1 || sub === 2) {
    by = 14.6; stretch = 0.5;
    frX = 6; frY = 19; nrX = 7; nrY = 19; ffX = 15; ffY = 18; nfX = 14; nfY = 19;
  } else if (sub === 3 || sub === 4) {
    by = 15.0; stretch = 0.4;
    frX = 7; frY = 19; nrX = 8; nrY = 20; ffX = 15; ffY = 20; nfX = 14; nfY = 20;
  }

  drawBearCubLeg(fg, variant, 8.5, by + 1, frX, frY, true);
  drawBearCubLeg(fg, variant, 12.5, by + 1, ffX, ffY, true);
  drawBearCubBody(fg, variant, 10.5, by, { stretch, low: 0.4 });
  drawBearCubLeg(fg, variant, 7.5, by + 1, nrX, nrY, false);
  drawBearCubLeg(fg, variant, 11.5, by + 1, nfX, nfY, false);
  drawBearCubHead(fg, variant, 15.0, by - 1.6, { ear: 'forward', biteOpen: sub === 2 ? 1 : 0 });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawBearCubAttack(variant: BearCubVariant, frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = getBearCubPal(variant);

  let bx = 10.3;
  let by = 15.4;
  let nfX = 12;
  let nfY = 20;
  let biteOpen = 0;

  if (frame >= 2 && frame <= 4) {
    // Raise cub paw to bat
    bx = 10.0; by = 14.8;
    nfX = 14; nfY = 16;
  } else if (frame >= 5 && frame <= 8) {
    // Forward cub paw swipe
    bx = 11.0; by = 15.2;
    nfX = 16; nfY = 18;
    biteOpen = 1;
  } else if (frame >= 9 && frame <= 11) {
    bx = 10.6; by = 15.4;
    nfX = 13; nfY = 19;
  }

  drawBearCubLeg(fg, variant, bx - 1.5, by + 1, 9, 20, true);
  drawBearCubLeg(fg, variant, bx + 2.5, by + 1, 13, 20, true);
  drawBearCubBody(fg, variant, bx, by);
  drawBearCubLeg(fg, variant, bx - 2.5, by + 1, 8, 20, false);
  drawBearCubLeg(fg, variant, bx + 1.5, by + 1, nfX, nfY, false);
  drawBearCubHead(fg, variant, bx + 4.2, by - 2.2, { ear: 'forward', biteOpen });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawBearCubDrink(variant: BearCubVariant, frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = getBearCubPal(variant);
  const by = 15.4;

  // All 4 paws strictly planted on dry ground at y = 20 (zero water pixels)
  drawBearCubLeg(fg, variant, 8.5, by + 1, 9, 20, true);
  drawBearCubLeg(fg, variant, 12.5, by + 1, 13, 20, true);
  drawBearCubBody(fg, variant, 10.3, by);
  drawBearCubLeg(fg, variant, 7.5, by + 1, 8, 20, false);
  drawBearCubLeg(fg, variant, 11.5, by + 1, 12, 20, false);

  let hx = 14.5;
  let hy = 13.2;
  let biteOpen = 0;
  let blink = false;

  if (frame === 1) {
    hx = 14.8; hy = 14.8;
  } else if (frame === 2) {
    hx = 15.2; hy = 16.4;
  } else if (frame >= 3 && frame <= 8) {
    hx = 15.5;
    hy = frame === 5 || frame === 7 ? 17.2 : 17.7;
    biteOpen = frame === 4 || frame === 6 || frame === 8 ? 1 : 0;
    blink = frame === 5 || frame === 7;
  } else if (frame === 9 || frame === 10) {
    hx = 14.8; hy = frame === 9 ? 15.6 : 14.0;
  } else if (frame >= 11) {
    blink = frame === 12 || frame === 13;
  }

  if (hy > 14.4) {
    fg.line(12, Math.round(by), Math.round(hx - 1), Math.round(hy), p.lit);
  }
  drawBearCubHead(fg, variant, hx, hy, { biteOpen, blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function makeBearCubItems(
  variant: BearCubVariant,
  titlePrefix: string
): SpriteAssetDef[] {
  return [
    { name: `animal_bear_${variant}_cub_idle_4x4`, label: `${titlePrefix} — Idle (4×4)`, cellW: 24, cellH: 24, animated: true, fn: (i) => drawBearCubIdle(variant, i) },
    { name: `animal_bear_${variant}_cub_roam_4x4`, label: `${titlePrefix} — Roam Waddle (4×4)`, cellW: 24, cellH: 24, animated: true, fn: (i) => drawBearCubRoam(variant, i) },
    { name: `animal_bear_${variant}_cub_feed_4x4`, label: `${titlePrefix} — Forage Feed (4×4)`, cellW: 24, cellH: 24, animated: true, fn: (i) => drawBearCubFeed(variant, i) },
    { name: `animal_bear_${variant}_cub_rest_4x4`, label: `${titlePrefix} — Rest Curled (4×4)`, cellW: 24, cellH: 24, animated: true, fn: (i) => drawBearCubRest(variant, i) },
    { name: `animal_bear_${variant}_cub_flee_4x4`, label: `${titlePrefix} — Flee Bound (4×4)`, cellW: 24, cellH: 24, animated: true, fn: (i) => drawBearCubFlee(variant, i) },
    { name: `animal_bear_${variant}_cub_charge_4x4`, label: `${titlePrefix} — Charge Dash (4×4)`, cellW: 24, cellH: 24, animated: true, fn: (i) => drawBearCubCharge(variant, i) },
    { name: `animal_bear_${variant}_cub_attack_4x4`, label: `${titlePrefix} — Paw Swipe (4×4)`, cellW: 24, cellH: 24, animated: true, fn: (i) => drawBearCubAttack(variant, i) },
    { name: `animal_bear_${variant}_cub_drink_4x4`, label: `${titlePrefix} — Drink Sip (4×4)`, cellW: 24, cellH: 24, animated: true, fn: (i) => drawBearCubDrink(variant, i) },
  ];
}

export const BEAR_BROWN_CUB_ITEMS: SpriteAssetDef[] = makeBearCubItems(
  'brown',
  'Brown Bear Cub'
);

export const BEAR_POLAR_CUB_ITEMS: SpriteAssetDef[] = makeBearCubItems(
  'polar',
  'Polar Bear Cub'
);

export const BEAR_BLACK_CUB_ITEMS: SpriteAssetDef[] = makeBearCubItems(
  'black',
  'Black Bear Cub'
);

// =============================================================================
// 9. SAVANNAH LION CUB (24x24, ground anchor paws at y = 20, outline at y = 21)
//    Maneless rounded tawny cub head, prominent round cub ears, faint tawny
//    juvenile coat spots, oversized cub paws, and short tufted tail.
// =============================================================================

function drawLionCubLeg(
  fg: PixelGrid,
  hipX: number,
  hipY: number,
  footX: number,
  footY: number,
  far: boolean
) {
  const p = LION_PAL;
  const col = far ? p.dark : p.mid;
  const x0 = Math.round(hipX);
  const y0 = Math.round(hipY);
  const fx = Math.round(footX);
  const fy = Math.round(footY);
  fg.line(x0, y0, fx, fy - 1, col);
  if (!far) fg.set(x0, y0 + 1, p.lit);
  // Chubby 2px cub paw
  fg.set(fx, fy, col);
  fg.set(fx + 1, fy, far ? p.dark : p.cream);
}

function drawLionCubTail(
  fg: PixelGrid,
  rumpX: number,
  rumpY: number,
  pose: 'idle' | 'loose' | 'still' | 'balance' | 'rest' | 'tucked',
  dy = 0
) {
  const p = LION_PAL;
  const rx = Math.round(rumpX);
  const ry = Math.round(rumpY);
  if (pose === 'tucked') {
    fg.line(rx, ry, rx - 1, ry + 3, p.dark);
    fg.set(rx, ry + 4, p.maneDark);
    return;
  }
  if (pose === 'rest') {
    fg.line(rx, ry, rx - 2, ry + 2, p.mid);
    fg.set(rx - 3, ry + 2, p.maneDark);
    return;
  }
  if (pose === 'balance') {
    fg.line(rx, ry, rx - 3, ry - 1 + dy, p.mid);
    fg.set(rx - 4, ry - 1 + dy, p.maneDark);
    return;
  }
  if (pose === 'still') {
    fg.line(rx, ry, rx - 3, ry + 1, p.mid);
    fg.set(rx - 3, ry + 1, p.maneDark);
    return;
  }
  fg.line(rx, ry - 1, rx - 2, ry + dy, p.mid);
  fg.set(rx - 3, ry + 1 + dy, p.maneDark);
}

function drawLionCubTorso(
  fg: PixelGrid,
  bx: number,
  by: number,
  opts?: {
    breath?: number;
    crouch?: number;
    stretch?: number;
  }
) {
  const p = LION_PAL;
  const breath = opts?.breath ?? 0;
  const crouch = opts?.crouch ?? 0;
  const stretch = opts?.stretch ?? 0;

  // Compact lion cub body (no mane)
  fg.ellipse(bx, by, 3.4 + stretch * 0.4, 2.0 + breath * 0.3 - crouch * 0.25, p.mid);
  fg.ellipse(bx, by - 0.8, 2.5 + stretch * 0.3, 0.9, p.lit);
  fg.line(Math.round(bx - 2), Math.round(by + 1.7), Math.round(bx + 2), Math.round(by + 1.7 + breath * 0.2), p.cream);

  // Subtle juvenile cub spots along back/flank
  fg.set(Math.round(bx - 1), Math.round(by - 0.5), p.dark);
  fg.set(Math.round(bx + 1), Math.round(by), p.dark);
  fg.set(Math.round(bx - 2), Math.round(by + 0.5), p.dark);
}

type LionCubEarPose = 'alert' | 'forward' | 'pinned' | 'relaxed';

function drawLionCubHead(
  fg: PixelGrid,
  hx: number,
  hy: number,
  opts?: {
    ear?: LionCubEarPose;
    blink?: boolean;
    biteOpen?: number;
    roarTilt?: number;
  }
) {
  const p = LION_PAL;
  const ear = opts?.ear ?? 'alert';
  const blink = opts?.blink ?? false;
  const biteOpen = opts?.biteOpen ?? 0;
  const roarTilt = opts?.roarTilt ?? 0;

  const rx = Math.round(hx);
  const ry = Math.round(hy);

  // Clean maneless rounded cub skull
  fg.ellipse(rx, ry, 2.0, 1.8, p.lit);
  fg.set(rx - 1, ry + 1, p.mid);

  if (roarTilt >= 0.7) {
    fg.set(rx + 2, ry - 1, p.maneDark);
    fg.set(rx + 2, ry, p.outline);
    fg.set(rx + 2, ry + 1, p.cream);
    if (!blink) fg.set(rx + 1, ry - 1, p.eye);
    fg.set(rx - 1, ry - 2, p.dark);
    fg.set(rx, ry - 2, p.lit);
    return;
  }

  fg.set(rx + 2, ry, p.maneDark);
  if (biteOpen > 0) {
    fg.set(rx + 2, ry + 1, p.outline);
    fg.set(rx + 2, ry + 2, p.cream);
  } else {
    fg.set(rx + 2, ry + 1, p.cream);
  }

  if (!blink) fg.set(rx + 1, ry - 1, p.eye);

  // Prominent round cub ears
  if (ear === 'pinned') {
    fg.set(rx - 2, ry - 2, p.dark);
    fg.set(rx - 1, ry - 2, p.mid);
  } else if (ear === 'forward') {
    fg.set(rx, ry - 2, p.dark);
    fg.set(rx + 1, ry - 2, p.lit);
  } else {
    fg.set(rx - 1, ry - 2, p.dark);
    fg.set(rx, ry - 2, p.lit);
    fg.set(rx + 1, ry - 2, p.mid);
  }
}

function drawAnimalLionSavannahCubIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = LION_PAL;
  const breath = frame >= 3 && frame <= 8 ? 0.25 : 0;
  const tailFlick = frame === 3 || frame === 4 || frame === 12 || frame === 13 ? -1 : 0;
  const blink = frame === 6 || frame === 15;
  const by = 15.3 - (breath > 0 ? 0.2 : 0);

  drawLionCubLeg(fg, 9, by + 1, 9, 20, true);
  drawLionCubLeg(fg, 13, by + 1, 13, 20, true);
  drawLionCubTail(fg, 7, by, 'idle', tailFlick);
  drawLionCubTorso(fg, 10.4, by, { breath });
  drawLionCubLeg(fg, 8, by + 1, 8, 20, false);
  drawLionCubLeg(fg, 12, by + 1, 12, 20, false);
  drawLionCubHead(fg, 14.5, by - 2.6, { ear: 'alert', blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahCubRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = LION_PAL;
  const stride = (frame / 16) * Math.PI * 2;
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.6);
  const by = 15.3 - bob * 0.4;

  const stepPos = (hipX: number, phase: number) => ({
    x: hipX + Math.sin(stride + phase) * 1.5,
    y: 20 - Math.max(0, Math.cos(stride + phase) - 0.15) * 1.2,
  });

  const fr = stepPos(9, 0);
  const ff = stepPos(13, Math.PI * 0.5);
  const nr = stepPos(8, Math.PI);
  const nf = stepPos(12, Math.PI * 1.5);

  drawLionCubLeg(fg, 9, by + 1, fr.x, fr.y, true);
  drawLionCubLeg(fg, 13, by + 1, ff.x, ff.y, true);
  drawLionCubTail(fg, 7, by, 'loose', Math.round(Math.sin(stride)));
  drawLionCubTorso(fg, 10.4, by);
  drawLionCubLeg(fg, 8, by + 1, nr.x, nr.y, false);
  drawLionCubLeg(fg, 12, by + 1, nf.x, nf.y, false);
  drawLionCubHead(fg, 14.5, 12.7, { ear: 'alert', blink: frame === 11 });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahCubStalk(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = LION_PAL;
  const stride = (frame / 16) * Math.PI * 2;
  const by = 16.6;

  const creepPos = (hipX: number, phase: number) => ({
    x: hipX + Math.sin(stride + phase) * 1.4,
    y: 20 - Math.max(0, Math.cos(stride + phase) - 0.25) * 0.9,
  });

  const fr = creepPos(9, 0);
  const ff = creepPos(13, Math.PI * 0.5);
  const nr = creepPos(8, Math.PI);
  const nf = creepPos(12, Math.PI * 1.5);

  drawLionCubLeg(fg, 9, by + 1, fr.x, fr.y, true);
  drawLionCubLeg(fg, 13, by + 1, ff.x, ff.y, true);
  drawLionCubTail(fg, 7, by, 'still');
  drawLionCubTorso(fg, 10.4, by, { crouch: 0.8 });
  drawLionCubLeg(fg, 8, by + 1, nr.x, nr.y, false);
  drawLionCubLeg(fg, 12, by + 1, nf.x, nf.y, false);
  drawLionCubHead(fg, 14.8, 14.6, { ear: 'forward' });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahCubChase(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = LION_PAL;
  const sub = frame % 8;

  let by = 15.2;
  let stretch = 0;
  let frX = 8; let frY = 20;
  let ffX = 13; let ffY = 20;
  let nrX = 7; let nrY = 20;
  let nfX = 12; let nfY = 20;

  if (sub === 1) {
    by = 14.2; stretch = 0.5;
    frX = 6; nrX = 7; ffX = 15; ffY = 18; nfX = 14; nfY = 19;
  } else if (sub === 2 || sub === 3) {
    by = 13.0; stretch = 0.7;
    frX = 5; frY = 18; nrX = 6; nrY = 18; ffX = 16; ffY = 17; nfX = 15; nfY = 18;
  } else if (sub === 4) {
    by = 14.4; stretch = 0.3;
    frX = 7; frY = 18; nrX = 8; nrY = 19; ffX = 15; ffY = 20; nfX = 14; nfY = 20;
  } else if (sub === 5) {
    by = 15.6;
  }

  drawLionCubLeg(fg, 9, by + 1, frX, frY, true);
  drawLionCubLeg(fg, 13, by + 1, ffX, ffY, true);
  drawLionCubTail(fg, 7 - stretch * 0.4, by, 'balance');
  drawLionCubTorso(fg, 10.4, by, { stretch });
  drawLionCubLeg(fg, 8, by + 1, nrX, nrY, false);
  drawLionCubLeg(fg, 12, by + 1, nfX, nfY, false);
  drawLionCubHead(fg, 14.8 + stretch * 0.5, by - 2.4, { ear: 'forward' });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahCubAttack(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = LION_PAL;

  let bx = 10.4;
  let by = 15.3;
  let stretch = 0;
  let crouch = 0;
  let biteOpen = 0;
  let frX = 9; let frY = 20;
  let ffX = 13; let ffY = 20;
  let nrX = 8; let nrY = 20;
  let nfX = 12; let nfY = 20;

  if (frame <= 3) {
    by = 16.4; crouch = 0.8;
    frX = 9; nrX = 8; ffX = 12; nfX = 11;
  } else if (frame <= 6) {
    bx = 11.4; by = 13.8; stretch = 0.6;
    frX = 6; frY = 19; nrX = 7; nrY = 19; ffX = 16; ffY = 18; nfX = 15; nfY = 18;
  } else if (frame <= 9) {
    bx = 12.0; by = 14.6; stretch = 0.4; biteOpen = 1;
    frX = 7; frY = 20; nrX = 8; nrY = 20; ffX = 16; ffY = 20; nfX = 15; nfY = 19;
  } else {
    bx = 10.6; by = 15.3;
  }

  drawLionCubLeg(fg, bx - 1.4, by + 1, frX, frY, true);
  drawLionCubLeg(fg, bx + 2.6, by + 1, ffX, ffY, true);
  drawLionCubTail(fg, bx - 3.4, by, stretch > 0.3 ? 'balance' : 'idle');
  drawLionCubTorso(fg, bx, by, { stretch, crouch });
  drawLionCubLeg(fg, bx - 2.4, by + 1, nrX, nrY, false);
  drawLionCubLeg(fg, bx + 1.6, by + 1, nfX, nfY, false);
  drawLionCubHead(fg, bx + 4.1 + stretch * 0.4, by - 2.4, { ear: 'forward', biteOpen });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahCubFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = LION_PAL;
  const by = 15.3;

  drawLionCubLeg(fg, 9, by + 1, 9, 20, true);
  drawLionCubLeg(fg, 13, by + 1, 13, 20, true);
  drawLionCubTail(fg, 7, by, 'idle', frame === 5 || frame === 11 ? -1 : 0);
  drawLionCubTorso(fg, 10.4, by, { breath: frame >= 8 && frame <= 10 ? 0.2 : 0 });
  drawLionCubLeg(fg, 8, by + 1, 8, 20, false);
  drawLionCubLeg(fg, 12, by + 1, 12, 20, false);

  let hx = 14.5;
  let hy = 12.7;
  let biteOpen = 0;
  let blink = false;

  if (frame === 1) {
    hx = 14.8; hy = 14.2;
  } else if (frame === 2) {
    hx = 15.1; hy = 15.6;
  } else if (frame === 3 || frame === 4 || frame === 5) {
    hx = 15.4; hy = frame === 3 ? 16.8 : frame === 4 ? 17.2 : 17.5;
    biteOpen = frame === 4 ? 1 : 0;
  } else if (frame === 6) {
    hx = 15.1; hy = 16.0;
  } else if (frame === 7 || frame === 9 || frame === 11) {
    hx = 14.8; hy = 14.8; biteOpen = 1;
  } else if (frame === 8 || frame === 10 || frame === 12) {
    hx = 14.8; hy = 14.4; blink = frame === 10;
  } else if (frame === 13 || frame === 14) {
    hx = 14.6; hy = frame === 13 ? 13.8 : 13.2;
  } else if (frame === 15) {
    blink = true;
  }

  if (hy > 14.2) {
    fg.line(12, Math.round(by), Math.round(hx - 1), Math.round(hy), p.lit);
  }
  drawLionCubHead(fg, hx, hy, {
    ear: hy > 15 ? 'relaxed' : 'alert',
    biteOpen,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahCubRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = LION_PAL;
  const breath = frame >= 3 && frame <= 10 ? 0.25 : 0;
  const blink = frame === 5 || frame === 6 || frame === 14 || frame === 15;
  const headRelax = frame >= 4 && frame <= 7 ? 0.45 : 0;
  const by = 18.2;

  fg.line(8, by + 1, 10, 20, p.dark);
  fg.line(12, by + 1, 16, 20, p.dark);
  drawLionCubTail(fg, 7, by, 'rest');
  drawLionCubTorso(fg, 10.4, by, { breath, stretch: 0.3 });

  fg.line(7, by + 1, 9, 20, p.mid);
  fg.set(9, 20, p.cream);
  fg.line(11, by + 1, 15, 20, p.mid);
  fg.set(15, 20, p.cream);

  drawLionCubHead(fg, 14.4, 15.8 + headRelax, { ear: 'relaxed', blink });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahCubFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = LION_PAL;
  const sub = frame % 8;
  const by = sub === 2 || sub === 3 ? 14.8 : sub === 1 || sub === 4 ? 15.4 : 16.0;
  const crouch = sub === 0 || sub === 6 || sub === 7 ? 0.7 : 0.3;
  const stretch = sub === 2 || sub === 3 ? 0.6 : 0;

  let frX = 8; let frY = 20;
  let ffX = 14; let ffY = 20;
  let nrX = 7; let nrY = 20;
  let nfX = 13; let nfY = 20;

  if (sub === 1 || sub === 2 || sub === 3) {
    frX = 5; frY = 18; nrX = 6; nrY = 19; ffX = 16; ffY = 18; nfX = 15; nfY = 19;
  } else if (sub === 4 || sub === 5) {
    frX = 7; frY = 19; nrX = 8; nrY = 19; ffX = 15; ffY = 20; nfX = 14; nfY = 20;
  }

  drawLionCubLeg(fg, 9, by + 1, frX, frY, true);
  drawLionCubLeg(fg, 13, by + 1, ffX, ffY, true);
  drawLionCubTail(fg, 7, by, 'tucked');
  drawLionCubTorso(fg, 10.4, by, { crouch, stretch });
  drawLionCubLeg(fg, 8, by + 1, nrX, nrY, false);
  drawLionCubLeg(fg, 12, by + 1, nfX, nfY, false);
  drawLionCubHead(fg, 14.8, by - 2.0, { ear: 'pinned' });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahCubRoar(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = LION_PAL;
  const by = 15.3;

  let tilt = 0;
  if (frame === 1 || frame === 2) tilt = 0.4;
  else if (frame >= 3 && frame <= 10) tilt = 1.0;
  else if (frame === 11 || frame === 12) tilt = 0.4;

  drawLionCubLeg(fg, 9, by + 1, 9, 20, true);
  drawLionCubLeg(fg, 13, by + 1, 13, 20, true);
  drawLionCubTail(fg, 7, by, 'idle', tilt >= 0.7 ? -1 : 0);
  drawLionCubTorso(fg, 10.4, by, { breath: tilt >= 0.7 ? 0.35 : 0 });
  drawLionCubLeg(fg, 8, by + 1, 8, 20, false);
  drawLionCubLeg(fg, 12, by + 1, 12, 20, false);

  drawLionCubHead(fg, 14.5 - tilt * 0.4, by - 2.6 - tilt * 0.8, {
    roarTilt: tilt >= 0.7 ? 1 : 0,
    biteOpen: tilt > 0 ? 1 : 0,
    blink: frame >= 5 && frame <= 8,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalLionSavannahCubDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = LION_PAL;
  const by = 15.3;

  // All 4 paws strictly planted on dry ground at y = 20 (zero water pixels)
  drawLionCubLeg(fg, 9, by + 1, 9, 20, true);
  drawLionCubLeg(fg, 13, by + 1, 13, 20, true);
  drawLionCubTail(fg, 7, by, 'idle');
  drawLionCubTorso(fg, 10.4, by);
  drawLionCubLeg(fg, 8, by + 1, 8, 20, false);
  drawLionCubLeg(fg, 12, by + 1, 12, 20, false);

  let hx = 14.5;
  let hy = 12.7;
  let biteOpen = 0;
  let blink = false;

  if (frame === 1) {
    hx = 14.8; hy = 14.2;
  } else if (frame === 2) {
    hx = 15.2; hy = 16.0;
  } else if (frame >= 3 && frame <= 8) {
    hx = 15.5;
    hy = frame === 5 || frame === 7 ? 17.0 : 17.6;
    biteOpen = frame === 4 || frame === 6 || frame === 8 ? 1 : 0;
    blink = frame === 5 || frame === 7;
  } else if (frame === 9 || frame === 10) {
    hx = 14.8; hy = frame === 9 ? 15.4 : 13.8;
  } else if (frame >= 11) {
    blink = frame === 12 || frame === 13;
  }

  if (hy > 14.2) {
    fg.line(12, Math.round(by), Math.round(hx - 1), Math.round(hy), p.lit);
  }
  drawLionCubHead(fg, hx, hy, {
    ear: hy > 15 ? 'relaxed' : 'alert',
    biteOpen,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

export const LION_CUB_ITEMS: SpriteAssetDef[] = [
  { name: 'animal_lion_savannah_cub_idle_4x4', label: 'Lion Cub — Idle (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalLionSavannahCubIdle },
  { name: 'animal_lion_savannah_cub_roam_4x4', label: 'Lion Cub — Roam Walk (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalLionSavannahCubRoam },
  { name: 'animal_lion_savannah_cub_stalk_4x4', label: 'Lion Cub — Stalk Crouch (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalLionSavannahCubStalk },
  { name: 'animal_lion_savannah_cub_chase_4x4', label: 'Lion Cub — Chase Sprint (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalLionSavannahCubChase },
  { name: 'animal_lion_savannah_cub_attack_4x4', label: 'Lion Cub — Play Pounce (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalLionSavannahCubAttack },
  { name: 'animal_lion_savannah_cub_feed_4x4', label: 'Lion Cub — Feed Chew (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalLionSavannahCubFeed },
  { name: 'animal_lion_savannah_cub_rest_4x4', label: 'Lion Cub — Rest Settled (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalLionSavannahCubRest },
  { name: 'animal_lion_savannah_cub_flee_4x4', label: 'Lion Cub — Flee Retreat (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalLionSavannahCubFlee },
  { name: 'animal_lion_savannah_cub_roar_4x4', label: 'Lion Cub — Mini Roar (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalLionSavannahCubRoar },
  { name: 'animal_lion_savannah_cub_drink_4x4', label: 'Lion Cub — Drink Sip (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalLionSavannahCubDrink },
];

// ============================================================================
// BIRD FLEDGLINGS (Songbird & Robin, 16×16) + DUCKLINGS (Mallard & White, 16×16)
// ============================================================================

function clipGridToWaterline(fg: PixelGrid, maxContentY = 10): void {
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

// ----------------------------------------------------------------------------
// 1) SONGBIRD FLEDGLING (16×16, matches WPAL.bluebird)
// ----------------------------------------------------------------------------

const SONGBIRD_PAL = {
  outline: hex('#1b2230'),
  dark: hex('#345d9e'),
  mid: hex('#4f84cf'),
  lit: hex('#7eb4f5'),
  belly: hex('#f2efe6'),
  beak: hex('#f2a538'),
  eye: hex('#141721'),
};

function drawSongbirdFledglingPerched(
  fg: PixelGrid,
  opts: {
    bx?: number;
    by?: number;
    hx?: number;
    hy?: number;
    tailY?: number;
    wing?: 'folded' | 'loosen' | 'ruffle' | 'tuck';
    squashY?: number;
    blink?: boolean;
    peckBeak?: boolean;
    beakDy?: number;
  } = {}
): void {
  const p = SONGBIRD_PAL;
  const bx = opts.bx ?? 7.8;
  const by = opts.by ?? 9.7;
  const hx = opts.hx ?? 9.4;
  const hy = opts.hy ?? 7.8;
  const tailY = opts.tailY ?? 9.5;
  const wing = opts.wing ?? 'folded';
  const squashY = opts.squashY ?? 0;

  // Feet anchored cleanly at y = 12 across all perched poses
  fg.set(Math.round(bx - 1), 12, p.beak);
  fg.set(Math.round(bx + 1), 12, p.beak);

  // Stubby 1px fledgling tail tuft (shorter than adult tail)
  fg.set(Math.round(bx - 3), Math.round(tailY), p.dark);

  // Round puffball fledgling body with pale spotted juvenile belly
  fg.ellipse(bx, by, 2.0, 1.65 + squashY * 0.2, p.mid);
  fg.set(Math.round(bx - 1), Math.round(by - 1), p.lit);
  fg.set(Math.round(bx), Math.round(by - 1), p.lit);
  fg.set(Math.round(bx - 1), Math.round(by + 1), p.belly);
  fg.set(Math.round(bx), Math.round(by + 1), p.belly);
  fg.set(Math.round(bx + 1), Math.round(by + 1), p.belly);
  fg.set(Math.round(bx + 1), Math.round(by), p.belly);

  // Stubby fledgling wing bud
  if (wing === 'folded') {
    fg.set(Math.round(bx - 1), Math.round(by), p.dark);
  } else if (wing === 'ruffle') {
    fg.set(Math.round(bx - 1), Math.round(by - 1), p.dark);
    fg.set(Math.round(bx - 2), Math.round(by), p.lit);
  } else if (wing === 'loosen') {
    fg.set(Math.round(bx - 1), Math.round(by - 1), p.lit);
    fg.set(Math.round(bx - 1), Math.round(by), p.dark);
  } else {
    fg.set(Math.round(bx - 1), Math.round(by), p.dark);
    fg.set(Math.round(bx - 1), Math.round(by - 1), p.lit);
  }

  // Proportionally larger round head nestled low on shoulders
  fg.ellipse(hx, hy, 1.65, 1.55, p.mid);
  fg.set(Math.round(hx), Math.round(hy - 1), p.lit);
  if (!opts.blink) fg.set(Math.round(hx + 1), Math.round(hy), p.eye);
  if (opts.peckBeak) {
    fg.set(Math.round(hx + 1), 12, p.beak);
    fg.set(Math.round(hx + 2), 12, p.beak);
  } else {
    fg.set(Math.round(hx + 2), Math.round(hy + (opts.beakDy ?? 0)), p.beak);
  }
}

function drawSongbirdFledglingAir(
  fg: PixelGrid,
  bx: number,
  by: number,
  wingPose: 'up' | 'mid' | 'down' | 'recovery' | 'flare',
  legsMode: 'tucked' | 'reach' | 'planted' = 'tucked',
  tailDy = 0,
  headDy = 0
): void {
  const p = SONGBIRD_PAL;
  if (legsMode === 'planted') {
    fg.set(bx - 1, 12, p.beak);
    fg.set(bx + 1, 12, p.beak);
  } else if (legsMode === 'reach') {
    fg.set(bx - 1, Math.min(12, Math.round(by + 2.5)), p.beak);
    fg.set(bx + 1, Math.min(12, Math.round(by + 2.5)), p.beak);
  }

  // Compact fledgling far wing
  if (wingPose === 'up') {
    fg.line(bx - 1, by - 1, bx - 2, by - 3, p.dark);
    fg.set(bx, by - 2, p.mid);
  } else if (wingPose === 'flare') {
    fg.line(bx - 1, by - 1, bx - 3, by - 3, p.dark);
    fg.set(bx, by - 2, p.mid);
  } else if (wingPose === 'mid') {
    fg.line(bx - 1, by - 1, bx - 3, by - 1, p.dark);
  } else if (wingPose === 'recovery') {
    fg.line(bx - 1, by - 1, bx - 2, by - 2, p.dark);
  }

  // Short fledgling tail
  fg.set(bx - 3, Math.round(by + tailDy), p.dark);

  // Rounder compact airborne body
  fg.ellipse(bx, by, 2.0, 1.5, p.mid);
  fg.set(bx - 1, Math.round(by - 1), p.lit);
  fg.set(bx, Math.round(by - 1), p.lit);
  fg.set(bx - 1, Math.round(by + 1), p.belly);
  fg.set(bx, Math.round(by + 1), p.belly);
  fg.set(bx + 1, Math.round(by + 1), p.belly);

  // Large rounded head & short beak
  const hx = bx + 1.6;
  const hy = by - 1.4 + headDy;
  fg.ellipse(hx, hy, 1.6, 1.45, p.mid);
  fg.set(Math.round(hx), Math.round(hy - 1), p.lit);
  fg.set(Math.round(hx + 1), Math.round(hy - 0.3), p.eye);
  fg.set(Math.round(hx + 2), Math.round(hy + 0.3), p.beak);

  // Near wing (compact fledgling beat)
  if (wingPose === 'up') {
    fg.line(bx - 1, by, bx + 1, by - 3, p.lit);
    fg.set(bx, by - 2, p.mid);
  } else if (wingPose === 'flare') {
    fg.line(bx - 1, by, bx - 2, by - 3, p.lit);
    fg.set(bx, by - 2, p.mid);
  } else if (wingPose === 'mid') {
    fg.line(bx - 1, by, bx + 2, by - 1, p.lit);
    fg.set(bx, by, p.mid);
  } else if (wingPose === 'down') {
    fg.line(bx - 1, by, bx - 2, by + 2, p.lit);
    fg.set(bx, by + 2, p.dark);
  } else {
    fg.line(bx - 2, by, bx + 1, by + 1, p.lit);
    fg.set(bx - 1, Math.round(by + 1), p.dark);
  }
}

function drawAnimalSongbirdFledglingIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const blink = frame === 3 || frame === 15;
  const headTilt = frame >= 6 && frame <= 8;
  const tailFlick = frame === 10 || frame === 11;
  const wingRuffle = frame === 11 || frame === 12 ? 'ruffle' : 'folded';

  drawSongbirdFledglingPerched(fg, {
    bx: 7.8,
    by: 9.7,
    hx: 9.4,
    hy: headTilt ? 7.1 : 7.8,
    tailY: tailFlick ? 8.5 : 9.5,
    wing: wingRuffle,
    blink,
    beakDy: headTilt ? -0.5 : 0,
  });

  fg.outline(SONGBIRD_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalSongbirdFledglingFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  let by = 9.7;
  let hx = 9.4;
  let hy = 7.8;
  let tailY = 9.5;
  let peckBeak = false;
  let beakDy = 0;
  let wing: 'folded' | 'ruffle' = 'folded';
  const blink = frame === 9 || frame === 13 || frame === 15;

  if (frame === 1) {
    hx = 10.4; hy = 8.6; tailY = 8.8; beakDy = 1;
  } else if (frame === 2) {
    by = 10.1; hx = 10.8; hy = 10.2; tailY = 8.0; peckBeak = true;
  } else if (frame === 3) {
    hx = 10.4; hy = 9.0; tailY = 8.8; beakDy = 1;
  } else if (frame === 4) {
    by = 10.1; hx = 11.2; hy = 10.2; tailY = 8.0; peckBeak = true;
  } else if (frame === 5) {
    hx = 10.2; hy = 8.2; tailY = 8.8;
  } else if (frame === 6 || frame === 7) {
    hx = 9.4; hy = 7.1; tailY = frame === 7 ? 8.5 : 9.5;
  } else if (frame === 10) {
    wing = 'ruffle';
  } else if (frame === 11) {
    tailY = 8.5;
  } else if (frame === 12 || frame === 13) {
    hx = 10.0; hy = 7.8;
  } else if (frame === 14) {
    hx = 9.4; hy = 7.1;
  }

  drawSongbirdFledglingPerched(fg, {
    bx: 7.8,
    by,
    hx,
    hy,
    tailY,
    wing,
    blink,
    peckBeak,
    beakDy,
  });

  fg.outline(SONGBIRD_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalSongbirdFledglingRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = SONGBIRD_PAL;
  const inhale = frame >= 3 && frame <= 10;
  const peak = frame >= 5 && frame <= 8;
  const blink = frame === 6 || frame === 7 || frame === 15;
  const fluff = frame === 12;

  // Stubby lowered tail
  fg.set(5, 11, p.dark);

  // Fluffy low settled fledgling ball anchored directly on y = 12
  fg.ellipse(7.8, 10.9, 2.25, 1.5, p.mid);
  fg.set(7, 9, p.lit);
  fg.set(8, 9, p.lit);
  if (inhale) {
    fg.set(6, 9, p.lit);
    if (peak) fg.set(7, 8, p.lit);
  }
  fg.set(7, 12, p.belly);
  fg.set(8, 12, p.belly);
  fg.set(9, 12, p.belly);
  fg.set(6, fluff ? 10 : 11, p.dark);
  fg.set(7, peak ? 10 : 11, p.dark);

  // Tucked oversized round head
  const hx = 9.2;
  const hy = 9.3;
  fg.ellipse(hx, hy, 1.65, 1.45, p.mid);
  fg.set(Math.round(hx), Math.round(hy - 1), p.lit);
  if (!blink) fg.set(Math.round(hx + 1), Math.round(hy), p.eye);
  fg.set(Math.round(hx + 2), Math.round(hy), p.beak);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSongbirdFledglingFly(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const t = (frame / 16) * Math.PI * 2;
  const bob = Math.round(Math.sin(t) * 1.0);
  const by = 8.4 + bob;
  const flap = frame % 4;
  const wingPose: 'up' | 'mid' | 'down' | 'recovery' =
    flap === 0 ? 'up' : flap === 1 ? 'mid' : flap === 2 ? 'down' : 'recovery';

  drawSongbirdFledglingAir(fg, 8, by, wingPose, 'tucked');

  fg.outline(SONGBIRD_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalSongbirdFledglingTakeoff(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = SONGBIRD_PAL;

  if (frame === 0) {
    drawSongbirdFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, wing: 'folded' });
  } else if (frame === 1) {
    drawSongbirdFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.1, tailY: 8.5, wing: 'loosen' });
  } else if (frame === 2) {
    drawSongbirdFledglingPerched(fg, { bx: 7.8, by: 10.4, hx: 10.2, hy: 8.6, tailY: 10.2, wing: 'loosen', squashY: 1 });
  } else if (frame === 3) {
    fg.line(7, 10, 6, 12, p.beak);
    fg.set(9, 12, p.beak);
    drawSongbirdFledglingAir(fg, 8, 8.6, 'up', 'tucked', 0, -0.4);
  } else if (frame === 4) {
    fg.set(6, 10, p.beak);
    drawSongbirdFledglingAir(fg, 8, 7.6, 'down', 'tucked', 0, -0.4);
  } else if (frame === 5) {
    drawSongbirdFledglingAir(fg, 8, 6.8, 'mid', 'tucked', 0, -0.4);
  } else if (frame === 6) {
    drawSongbirdFledglingAir(fg, 8, 6.0, 'up', 'tucked', 0, -0.4);
  } else if (frame === 7) {
    drawSongbirdFledglingAir(fg, 8, 6.0, 'down', 'tucked', 0, 0);
  } else if (frame === 8) {
    drawSongbirdFledglingAir(fg, 8, 6.8, 'recovery', 'tucked', 0, 0);
  } else if (frame === 9) {
    drawSongbirdFledglingAir(fg, 8, 6.8, 'up', 'tucked', 0, 0);
  } else if (frame === 10) {
    drawSongbirdFledglingAir(fg, 8, 7.6, 'mid', 'tucked', 0, 0);
  } else if (frame === 11) {
    drawSongbirdFledglingAir(fg, 8, 7.6, 'down', 'tucked', 0, 0);
  } else if (frame === 12) {
    drawSongbirdFledglingAir(fg, 8, 8.4, 'up', 'tucked', 0, 0);
  } else if (frame === 13) {
    drawSongbirdFledglingAir(fg, 8, 8.4, 'mid', 'tucked', 0, 0);
  } else if (frame === 14) {
    drawSongbirdFledglingAir(fg, 8, 8.4, 'down', 'tucked', 0, 0);
  } else {
    drawSongbirdFledglingAir(fg, 8, 8.4, 'recovery', 'tucked', 0, 0);
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalSongbirdFledglingLand(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);

  if (frame === 0) {
    drawSongbirdFledglingAir(fg, 8, 8.4, 'recovery', 'tucked', 0, 0);
  } else if (frame === 1) {
    drawSongbirdFledglingAir(fg, 8, 8.4, 'flare', 'tucked', 0, 0);
  } else if (frame === 2) {
    drawSongbirdFledglingAir(fg, 8, 9.2, 'flare', 'reach', 1, 0);
  } else if (frame === 3) {
    drawSongbirdFledglingAir(fg, 8, 9.2, 'mid', 'reach', 1, 0);
  } else if (frame === 4) {
    drawSongbirdFledglingAir(fg, 8, 9.2, 'down', 'reach', 0, 0);
  } else if (frame === 5) {
    drawSongbirdFledglingAir(fg, 8, 10.2, 'flare', 'planted', -1, 0.4);
  } else if (frame === 6) {
    drawSongbirdFledglingAir(fg, 8, 9.4, 'down', 'planted', -1, 0);
  } else if (frame === 7) {
    drawSongbirdFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, tailY: 8.5, wing: 'loosen' });
  } else if (frame === 8) {
    drawSongbirdFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, tailY: 9.5, wing: 'ruffle' });
  } else if (frame === 9) {
    drawSongbirdFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, tailY: 9.5, wing: 'tuck' });
  } else if (frame === 10) {
    drawSongbirdFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, tailY: 9.5, wing: 'folded', beakDy: -0.5 });
  } else if (frame === 11) {
    drawSongbirdFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.1, tailY: 9.5, wing: 'folded' });
  } else if (frame === 12) {
    drawSongbirdFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, tailY: 9.5, wing: 'folded', blink: true });
  } else if (frame === 13) {
    drawSongbirdFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, tailY: 8.5, wing: 'folded' });
  } else if (frame === 14) {
    drawSongbirdFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, tailY: 9.5, wing: 'folded', blink: true });
  } else {
    drawSongbirdFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, tailY: 9.5, wing: 'folded' });
  }

  fg.outline(SONGBIRD_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalSongbirdFledglingDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  // Dry-ground drink sequence (feet planted at y = 12, zero water pixels):
  // 0 neutral -> 1..2 bend forward -> 3..5 sip down -> 6..9 classic upward swallow tilt -> 10..15 return
  let by = 9.7;
  let hx = 9.4;
  let hy = 7.8;
  let tailY = 9.5;
  let peckBeak = false;
  let beakDy = 0;
  let wing: 'folded' | 'ruffle' = 'folded';
  const blink = frame === 7 || frame === 12 || frame === 15;

  if (frame === 1) {
    hx = 10.2; hy = 8.8; tailY = 8.8; beakDy = 1;
  } else if (frame === 2) {
    by = 10.1; hx = 10.8; hy = 9.8; tailY = 8.2; beakDy = 1;
  } else if (frame >= 3 && frame <= 5) {
    by = 10.2; hx = 11.0; hy = 10.3; tailY = 8.0; peckBeak = true;
  } else if (frame === 6) {
    hx = 10.0; hy = 8.4; tailY = 9.0;
  } else if (frame >= 7 && frame <= 9) {
    // Classic bird drinking tip-up swallow
    hx = 9.2; hy = 7.0; tailY = 9.8; beakDy = -1;
    if (frame === 9) wing = 'ruffle';
  } else if (frame === 10 || frame === 11) {
    hx = 9.4; hy = 7.4;
  }

  drawSongbirdFledglingPerched(fg, {
    bx: 7.8,
    by,
    hx,
    hy,
    tailY,
    wing,
    blink,
    peckBeak,
    beakDy,
  });

  fg.outline(SONGBIRD_PAL.outline);
  return fg.toCanvas();
}

export const SONGBIRD_FLEDGLING_ITEMS: SpriteAssetDef[] = [
  { name: 'animal_songbird_fledgling_idle_4x4', label: 'Songbird Fledgling — Idle Alert (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalSongbirdFledglingIdle },
  { name: 'animal_songbird_fledgling_feed_4x4', label: 'Songbird Fledgling — Feed & Peck (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalSongbirdFledglingFeed },
  { name: 'animal_songbird_fledgling_rest_4x4', label: 'Songbird Fledgling — Rest Loop (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalSongbirdFledglingRest },
  { name: 'animal_songbird_fledgling_takeoff_4x4', label: 'Songbird Fledgling — Takeoff (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalSongbirdFledglingTakeoff },
  { name: 'animal_songbird_fledgling_fly_4x4', label: 'Songbird Fledgling — Flying Loop (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalSongbirdFledglingFly },
  { name: 'animal_songbird_fledgling_land_4x4', label: 'Songbird Fledgling — Landing (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalSongbirdFledglingLand },
  { name: 'animal_songbird_fledgling_drink_4x4', label: 'Songbird Fledgling — Drink Sip (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalSongbirdFledglingDrink },
];

// ----------------------------------------------------------------------------
// 2) ROBIN FLEDGLING (16×16, matches WPAL.robin + mottled juvenile breast)
// ----------------------------------------------------------------------------

const ROBIN_PAL = {
  outline: hex('#291c18'),
  dark: hex('#69412e'),
  mid: hex('#8c5a40'),
  lit: hex('#b07756'),
  breast: hex('#e0643b'),
  spot: hex('#e8b584'),
  beak: hex('#f0c854'),
  feet: hex('#d99b43'),
  eye: hex('#171210'),
};

function drawRobinFledglingPerched(
  fg: PixelGrid,
  opts: {
    bx?: number;
    by?: number;
    hx?: number;
    hy?: number;
    tailY?: number;
    wing?: 'folded' | 'loosen' | 'ruffle' | 'tuck';
    squashY?: number;
    blink?: boolean;
    peckBeak?: boolean;
    beakDy?: number;
  } = {}
): void {
  const p = ROBIN_PAL;
  const bx = opts.bx ?? 7.8;
  const by = opts.by ?? 9.7;
  const hx = opts.hx ?? 9.4;
  const hy = opts.hy ?? 7.8;
  const tailY = opts.tailY ?? 9.5;
  const wing = opts.wing ?? 'folded';
  const squashY = opts.squashY ?? 0;

  // Feet planted at y = 12 across all perched poses
  fg.set(Math.round(bx - 1), 12, p.feet);
  fg.set(Math.round(bx + 1), 12, p.feet);

  // Stubby tail tuft
  fg.set(Math.round(bx - 3), Math.round(tailY), p.dark);

  // Round puffball body with juvenile speckled robin breast (not solid adult red)
  fg.ellipse(bx, by, 2.0, 1.65 + squashY * 0.2, p.mid);
  fg.set(Math.round(bx - 1), Math.round(by - 1), p.lit);
  fg.set(Math.round(bx), Math.round(by - 1), p.lit);
  fg.set(Math.round(bx), Math.round(by + 1), p.spot);
  fg.set(Math.round(bx + 1), Math.round(by), p.breast);
  fg.set(Math.round(bx + 1), Math.round(by + 1), p.dark);
  fg.set(Math.round(bx + 2), Math.round(by), p.spot);

  // Stubby wing bud
  if (wing === 'folded') {
    fg.set(Math.round(bx - 1), Math.round(by), p.dark);
  } else if (wing === 'ruffle') {
    fg.set(Math.round(bx - 1), Math.round(by - 1), p.dark);
    fg.set(Math.round(bx - 2), Math.round(by), p.lit);
  } else if (wing === 'loosen') {
    fg.set(Math.round(bx - 1), Math.round(by - 1), p.lit);
    fg.set(Math.round(bx - 1), Math.round(by), p.dark);
  } else {
    fg.set(Math.round(bx - 1), Math.round(by), p.dark);
    fg.set(Math.round(bx - 1), Math.round(by - 1), p.lit);
  }

  // Proportionally larger rounded head & short beak
  fg.ellipse(hx, hy, 1.65, 1.55, p.mid);
  fg.set(Math.round(hx), Math.round(hy - 1), p.lit);
  if (!opts.blink) fg.set(Math.round(hx + 1), Math.round(hy), p.eye);
  if (opts.peckBeak) {
    fg.set(Math.round(hx + 1), 12, p.beak);
    fg.set(Math.round(hx + 2), 12, p.beak);
  } else {
    fg.set(Math.round(hx + 2), Math.round(hy + (opts.beakDy ?? 0)), p.beak);
  }
}

function drawRobinFledglingAir(
  fg: PixelGrid,
  bx: number,
  by: number,
  wingPose: 'up' | 'mid' | 'down' | 'recovery' | 'flare',
  legsMode: 'tucked' | 'reach' | 'planted' = 'tucked',
  tailDy = 0,
  headDy = 0
): void {
  const p = ROBIN_PAL;
  if (legsMode === 'planted') {
    fg.set(bx - 1, 12, p.feet);
    fg.set(bx + 1, 12, p.feet);
  } else if (legsMode === 'reach') {
    fg.set(bx - 1, Math.min(12, Math.round(by + 2.5)), p.feet);
    fg.set(bx + 1, Math.min(12, Math.round(by + 2.5)), p.feet);
  }

  if (wingPose === 'up') {
    fg.line(bx - 1, by - 1, bx - 2, by - 3, p.dark);
    fg.set(bx, by - 2, p.mid);
  } else if (wingPose === 'flare') {
    fg.line(bx - 1, by - 1, bx - 3, by - 3, p.dark);
    fg.set(bx, by - 2, p.mid);
  } else if (wingPose === 'mid') {
    fg.line(bx - 1, by - 1, bx - 3, by - 1, p.dark);
  } else if (wingPose === 'recovery') {
    fg.line(bx - 1, by - 1, bx - 2, by - 2, p.dark);
  }

  fg.set(bx - 3, Math.round(by + tailDy), p.dark);

  fg.ellipse(bx, by, 2.0, 1.5, p.mid);
  fg.set(bx - 1, Math.round(by - 1), p.lit);
  fg.set(bx, Math.round(by - 1), p.lit);
  fg.set(bx, Math.round(by + 1), p.spot);
  fg.set(bx + 1, Math.round(by + 1), p.breast);
  fg.set(bx + 2, Math.round(by), p.spot);

  const hx = bx + 1.6;
  const hy = by - 1.4 + headDy;
  fg.ellipse(hx, hy, 1.6, 1.45, p.mid);
  fg.set(Math.round(hx), Math.round(hy - 1), p.lit);
  fg.set(Math.round(hx + 1), Math.round(hy - 0.3), p.eye);
  fg.set(Math.round(hx + 2), Math.round(hy + 0.3), p.beak);

  if (wingPose === 'up') {
    fg.line(bx - 1, by, bx + 1, by - 3, p.lit);
    fg.set(bx, by - 2, p.mid);
  } else if (wingPose === 'flare') {
    fg.line(bx - 1, by, bx - 2, by - 3, p.lit);
    fg.set(bx, by - 2, p.mid);
  } else if (wingPose === 'mid') {
    fg.line(bx - 1, by, bx + 2, by - 1, p.lit);
    fg.set(bx, by, p.mid);
  } else if (wingPose === 'down') {
    fg.line(bx - 1, by, bx - 2, by + 2, p.lit);
    fg.set(bx, by + 2, p.dark);
  } else {
    fg.line(bx - 2, by, bx + 1, by + 1, p.lit);
    fg.set(bx - 1, Math.round(by + 1), p.dark);
  }
}

function drawAnimalRobinFledglingIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const blink = frame === 3 || frame === 15;
  const headPerk = frame >= 6 && frame <= 8;
  const tailFlick = frame === 2 || frame === 13;
  const wingRuffle = frame === 10 ? 'ruffle' : 'folded';

  drawRobinFledglingPerched(fg, {
    bx: 7.8,
    by: 9.7,
    hx: 9.4,
    hy: headPerk ? 7.1 : 7.8,
    tailY: tailFlick ? 8.5 : 9.5,
    wing: wingRuffle,
    blink,
  });

  fg.outline(ROBIN_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalRobinFledglingFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  let by = 9.7;
  let hx = 9.4;
  let hy = 7.8;
  let tailY = 9.5;
  let peckBeak = false;
  let beakDy = 0;
  let wing: 'folded' | 'ruffle' = 'folded';
  const blink = frame === 9 || frame === 13 || frame === 15;

  if (frame === 1) {
    hx = 10.4; hy = 8.6; tailY = 8.8; beakDy = 1;
  } else if (frame === 2) {
    by = 10.1; hx = 10.8; hy = 10.2; tailY = 8.0; peckBeak = true;
  } else if (frame === 3) {
    hx = 10.4; hy = 9.0; tailY = 8.8; beakDy = 1;
  } else if (frame === 4) {
    by = 10.1; hx = 11.2; hy = 10.2; tailY = 8.0; peckBeak = true;
  } else if (frame === 5) {
    hx = 10.2; hy = 8.6; tailY = 8.8; beakDy = 1;
  } else if (frame === 6) {
    hx = 10.0; hy = 8.0;
  } else if (frame === 8) {
    hx = 9.4; hy = 7.1;
  } else if (frame === 10 || frame === 14) {
    wing = 'ruffle';
  } else if (frame === 11) {
    tailY = 8.5;
  } else if (frame === 12 || frame === 13) {
    hx = 10.0; hy = 7.8;
  }

  drawRobinFledglingPerched(fg, {
    bx: 7.8,
    by,
    hx,
    hy,
    tailY,
    wing,
    blink,
    peckBeak,
    beakDy,
  });

  fg.outline(ROBIN_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalRobinFledglingRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = ROBIN_PAL;
  const inhale = frame >= 3 && frame <= 10;
  const peak = frame >= 5 && frame <= 8;
  const blink = frame === 6 || frame === 7 || frame === 15;
  const fluff = frame === 12;

  fg.set(5, 11, p.dark);

  fg.ellipse(7.8, 10.9, 2.25, 1.5, p.mid);
  fg.set(7, 9, p.lit);
  fg.set(8, 9, p.lit);
  if (inhale) {
    fg.set(6, 9, p.lit);
    if (peak) fg.set(7, 8, p.lit);
  }
  // Mottled juvenile breast + tucked plumage along y = 12
  fg.set(8, 11, p.spot);
  fg.set(9, 10, p.breast);
  fg.set(9, 11, p.dark);
  fg.set(10, 10, p.spot);
  fg.line(7, 12, 9, 12, p.dark);

  fg.set(6, fluff ? 10 : 11, p.dark);
  fg.set(7, peak ? 10 : 11, p.dark);

  const hx = 9.2;
  const hy = 9.3;
  fg.ellipse(hx, hy, 1.65, 1.45, p.mid);
  fg.set(Math.round(hx), Math.round(hy - 1), p.lit);
  if (!blink) fg.set(Math.round(hx + 1), Math.round(hy), p.eye);
  fg.set(Math.round(hx + 2), Math.round(hy), p.beak);

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalRobinFledglingFly(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const t = (frame / 16) * Math.PI * 2;
  const bob = Math.round(Math.sin(t) * 1.0);
  const by = 8.4 + bob;
  const flap = frame % 4;
  const wingPose: 'up' | 'mid' | 'down' | 'recovery' =
    flap === 0 ? 'up' : flap === 1 ? 'mid' : flap === 2 ? 'down' : 'recovery';

  drawRobinFledglingAir(fg, 8, by, wingPose, 'tucked');

  fg.outline(ROBIN_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalRobinFledglingTakeoff(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = ROBIN_PAL;

  if (frame === 0) {
    drawRobinFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, wing: 'folded' });
  } else if (frame === 1) {
    drawRobinFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.1, tailY: 8.5, wing: 'loosen' });
  } else if (frame === 2) {
    drawRobinFledglingPerched(fg, { bx: 7.8, by: 10.4, hx: 10.2, hy: 8.6, tailY: 10.2, wing: 'loosen', squashY: 1 });
  } else if (frame === 3) {
    drawRobinFledglingPerched(fg, { bx: 7.8, by: 10.4, hx: 10.2, hy: 8.6, tailY: 10.2, wing: 'ruffle', squashY: 1 });
  } else if (frame === 4) {
    fg.line(7, 10, 6, 12, p.feet);
    fg.set(9, 12, p.feet);
    drawRobinFledglingAir(fg, 8, 8.6, 'up', 'tucked', 0, -0.4);
  } else if (frame === 5) {
    fg.set(6, 10, p.feet);
    drawRobinFledglingAir(fg, 8, 7.6, 'down', 'tucked', 0, -0.4);
  } else if (frame === 6) {
    drawRobinFledglingAir(fg, 8, 6.8, 'mid', 'tucked', 0, -0.4);
  } else if (frame === 7) {
    drawRobinFledglingAir(fg, 8, 6.0, 'up', 'tucked', 0, -0.4);
  } else if (frame === 8) {
    drawRobinFledglingAir(fg, 8, 6.0, 'down', 'tucked', 0, 0);
  } else if (frame === 9) {
    drawRobinFledglingAir(fg, 8, 6.8, 'mid', 'tucked', 0, 0);
  } else if (frame === 10) {
    drawRobinFledglingAir(fg, 8, 7.6, 'recovery', 'tucked', 0, 0);
  } else if (frame === 11) {
    drawRobinFledglingAir(fg, 8, 7.6, 'up', 'tucked', 0, 0);
  } else if (frame === 12) {
    drawRobinFledglingAir(fg, 8, 8.4, 'mid', 'tucked', 0, 0);
  } else if (frame === 13) {
    drawRobinFledglingAir(fg, 8, 8.4, 'down', 'tucked', 0, 0);
  } else if (frame === 14) {
    drawRobinFledglingAir(fg, 8, 8.4, 'up', 'tucked', 0, 0);
  } else {
    drawRobinFledglingAir(fg, 8, 8.4, 'recovery', 'tucked', 0, 0);
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalRobinFledglingLand(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);

  if (frame === 0) {
    drawRobinFledglingAir(fg, 8, 8.4, 'recovery', 'tucked', 0, 0);
  } else if (frame === 1) {
    drawRobinFledglingAir(fg, 8, 8.4, 'flare', 'tucked', 0, 0);
  } else if (frame === 2) {
    drawRobinFledglingAir(fg, 8, 9.2, 'flare', 'reach', 1, 0);
  } else if (frame === 3) {
    drawRobinFledglingAir(fg, 8, 9.2, 'mid', 'reach', 1, 0);
  } else if (frame === 4) {
    drawRobinFledglingAir(fg, 8, 9.2, 'down', 'reach', 0, 0);
  } else if (frame === 5) {
    drawRobinFledglingAir(fg, 8, 10.2, 'flare', 'planted', -1, 0.4);
  } else if (frame === 6) {
    drawRobinFledglingAir(fg, 8, 9.4, 'down', 'planted', -1, 0);
  } else if (frame === 7) {
    drawRobinFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, tailY: 8.5, wing: 'loosen' });
  } else if (frame === 8) {
    drawRobinFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, tailY: 9.5, wing: 'ruffle' });
  } else if (frame === 9) {
    drawRobinFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, tailY: 9.5, wing: 'tuck' });
  } else if (frame === 10) {
    drawRobinFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, tailY: 9.5, wing: 'folded', beakDy: -0.5 });
  } else if (frame === 11) {
    drawRobinFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.1, tailY: 9.5, wing: 'folded' });
  } else if (frame === 12) {
    drawRobinFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, tailY: 9.5, wing: 'folded', blink: true });
  } else if (frame === 13) {
    drawRobinFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, tailY: 8.5, wing: 'folded' });
  } else if (frame === 14) {
    drawRobinFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, tailY: 9.5, wing: 'folded', blink: true });
  } else {
    drawRobinFledglingPerched(fg, { bx: 7.8, by: 9.7, hx: 9.4, hy: 7.8, tailY: 9.5, wing: 'folded' });
  }

  fg.outline(ROBIN_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalRobinFledglingDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  let by = 9.7;
  let hx = 9.4;
  let hy = 7.8;
  let tailY = 9.5;
  let peckBeak = false;
  let beakDy = 0;
  let wing: 'folded' | 'ruffle' = 'folded';
  const blink = frame === 7 || frame === 12 || frame === 15;

  if (frame === 1) {
    hx = 10.2; hy = 8.8; tailY = 8.8; beakDy = 1;
  } else if (frame === 2) {
    by = 10.1; hx = 10.8; hy = 9.8; tailY = 8.2; beakDy = 1;
  } else if (frame >= 3 && frame <= 5) {
    by = 10.2; hx = 11.0; hy = 10.3; tailY = 8.0; peckBeak = true;
  } else if (frame === 6) {
    hx = 10.0; hy = 8.4; tailY = 9.0;
  } else if (frame >= 7 && frame <= 9) {
    hx = 9.2; hy = 7.0; tailY = 9.8; beakDy = -1;
    if (frame === 9) wing = 'ruffle';
  } else if (frame === 10 || frame === 11) {
    hx = 9.4; hy = 7.4;
  }

  drawRobinFledglingPerched(fg, {
    bx: 7.8,
    by,
    hx,
    hy,
    tailY,
    wing,
    blink,
    peckBeak,
    beakDy,
  });

  fg.outline(ROBIN_PAL.outline);
  return fg.toCanvas();
}

export const ROBIN_FLEDGLING_ITEMS: SpriteAssetDef[] = [
  { name: 'animal_robin_fledgling_idle_4x4', label: 'Robin Fledgling — Idle Alert (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalRobinFledglingIdle },
  { name: 'animal_robin_fledgling_feed_4x4', label: 'Robin Fledgling — Feed & Peck (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalRobinFledglingFeed },
  { name: 'animal_robin_fledgling_rest_4x4', label: 'Robin Fledgling — Rest Loop (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalRobinFledglingRest },
  { name: 'animal_robin_fledgling_takeoff_4x4', label: 'Robin Fledgling — Takeoff (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalRobinFledglingTakeoff },
  { name: 'animal_robin_fledgling_fly_4x4', label: 'Robin Fledgling — Flying Loop (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalRobinFledglingFly },
  { name: 'animal_robin_fledgling_land_4x4', label: 'Robin Fledgling — Landing (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalRobinFledglingLand },
  { name: 'animal_robin_fledgling_drink_4x4', label: 'Robin Fledgling — Drink Sip (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalRobinFledglingDrink },
];

// ----------------------------------------------------------------------------
// 3) MALLARD DUCKLING (16×16, brown-and-yellow down, matches WPAL.mallard)
// ----------------------------------------------------------------------------

const MALLARD_DUCKLING_PAL = {
  outline: hex('#1a211d'),
  downDark: hex('#9e8542'),
  downMid: hex('#cfaf58'),
  downLit: hex('#edd279'),
  bodyDark: hex('#6b5c4f'),
  bodyMid: hex('#8c7a6b'),
  bodyLit: hex('#b09c8b'),
  bill: hex('#f0b63a'),
  eye: hex('#121614'),
};

function drawMallardDucklingBodyAndHead(
  fg: PixelGrid,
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
    billUp?: boolean;
    blink?: boolean;
    headTurn?: boolean;
  }
): void {
  const p = MALLARD_DUCKLING_PAL;
  const bx = opts.bx ?? 7.6;
  const by = opts.by;
  const ry = opts.ry ?? 1.5;
  const tailX = opts.tailX ?? 5;
  const tailY = opts.tailY ?? Math.round(by - 1);
  const wingDy = opts.wingDy ?? 0;
  const hx = opts.hx ?? 9.6;
  const hy = opts.hy ?? by - 2.6;

  // Tiny upturned fuzzy duckling tail tuft
  fg.set(tailX, tailY, p.bodyDark);

  // Fluffy compact down body: warm mottled brown back + muted golden-yellow chest & belly
  fg.ellipse(bx, by, 2.35, ry, p.downMid);
  fg.ellipse(bx - 0.5, by - 0.7 + wingDy, 1.5, 0.75, p.bodyMid);
  fg.set(Math.round(bx - 1), Math.round(by - 1 + wingDy), p.bodyDark);
  fg.set(Math.round(bx), Math.round(by), p.bodyLit);
  fg.set(Math.round(bx + 1), Math.round(by + 1), p.downLit);
  fg.set(Math.round(bx + 2), Math.round(by), p.downLit);

  // Soft golden neck blend + oversized round duckling head with brown cap (no adult green head)
  fg.set(Math.round(hx - 1), Math.round(by - 1), p.downMid);
  fg.ellipse(hx, hy, 1.55, 1.45, p.downLit);
  fg.set(Math.round(hx - 1), Math.round(hy - 1), p.bodyDark);
  fg.set(Math.round(hx), Math.round(hy - 1), p.bodyMid);

  if (opts.headTurn) {
    fg.set(Math.round(hx - 1), Math.round(hy), p.downDark);
    if (!opts.blink) fg.set(Math.round(hx), Math.round(hy), p.eye);
    fg.set(Math.round(hx + 1), Math.round(hy), p.bill);
    fg.set(Math.round(hx + 2), Math.round(hy), p.bill);
  } else {
    if (!opts.blink) fg.set(Math.round(hx + 0.6), Math.round(hy), p.eye);
    const bY = opts.billUp ? Math.round(hy - 0.5) : Math.round(hy);
    fg.set(Math.round(hx + 1.5), bY, p.bill);
    fg.set(Math.round(hx + 2.3), opts.billUp ? bY - 1 : bY, p.bill);
    if (opts.billOpen) {
      fg.set(Math.round(hx + 2.3), Math.round(bY + 1), p.bill);
    }
  }
}

function drawAnimalDuckMallardDucklingIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = MALLARD_DUCKLING_PAL;
  const breath = frame >= 4 && frame <= 7 ? 0.12 : frame === 15 ? 0.06 : 0;
  const blink = frame === 3 || frame === 13;
  const tailWag = frame === 6 || frame === 14 ? -1 : 0;
  const headTurn = frame >= 8 && frame <= 10;

  // Feet anchored at y = 13
  fg.set(7, 13, p.bill);
  fg.set(9, 13, p.bill);

  const by = 10.9;
  drawMallardDucklingBodyAndHead(fg, {
    by,
    ry: 1.55 + breath,
    tailY: Math.round(by - 1 + tailWag),
    hx: headTurn ? 9.2 : 9.6,
    hy: by - 2.6,
    blink,
    headTurn,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckMallardDucklingWalk(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = MALLARD_DUCKLING_PAL;
  const step = frame % 8;
  const second = frame >= 8;

  let leftX = 7;
  let rightX = 9;
  let leftY = 13;
  let rightY = 13;
  let bob = 0;
  let wingRoll = 0;
  let tailUp = 0;

  if (step === 1) {
    leftX = 8; leftY = 12; rightX = 9; bob = 0.4; wingRoll = -0.25;
  } else if (step === 2) {
    leftX = 8; leftY = 12; rightX = 8; bob = 0.8; tailUp = -1;
  } else if (step === 3) {
    leftX = 8; rightX = 7; wingRoll = 0.2;
  } else if (step === 5) {
    leftX = 6; rightX = 9; rightY = 12; bob = 0.4; wingRoll = 0.3;
  } else if (step === 6) {
    leftX = 6; rightX = 10; rightY = 12; bob = 0.8; tailUp = -1;
  } else if (step === 7) {
    leftX = 7; rightX = 10; wingRoll = -0.2;
  }

  fg.set(leftX, leftY, p.bill);
  fg.set(rightX, rightY, p.bill);

  const by = 10.9 - bob;
  drawMallardDucklingBodyAndHead(fg, {
    by,
    ry: 1.55,
    tailY: Math.round(by - 1 + tailUp),
    wingDy: wingRoll,
    hx: 9.6,
    hy: by - 2.6,
    blink: frame === 11,
    billOpen: second && step === 4,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckMallardDucklingFloat(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  let bob = 0;
  if (frame >= 3 && frame <= 5) bob = 0.4;
  else if (frame >= 9 && frame <= 11) bob = -0.3;
  else if (frame === 12 || frame === 13) bob = 0.4;
  else if (frame === 14) bob = 0.25;

  const by = 9.5 + bob;
  drawMallardDucklingBodyAndHead(fg, {
    by,
    ry: 1.45,
    tailY: Math.round(by - 1 + (frame === 10 ? -1 : 0)),
    hx: 9.6,
    hy: by - 2.5,
    blink: frame === 6 || frame === 15,
  });

  clipGridToWaterline(fg, 10);
  fg.outline(MALLARD_DUCKLING_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalDuckMallardDucklingSwim(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const sub = frame % 8;
  const headBobY = sub === 2 || sub === 3 ? 0.4 : 0;
  const headReachX = sub === 1 || sub === 2 ? 0.3 : 0;
  const tailMotion = sub === 4 || sub === 5 ? -1 : 0;

  const by = 9.5;
  drawMallardDucklingBodyAndHead(fg, {
    by,
    ry: 1.45,
    tailY: Math.round(by - 1 + tailMotion),
    hx: 9.6 + headReachX,
    hy: by - 2.5 + headBobY,
    blink: frame === 12,
    billOpen: frame === 11,
  });

  clipGridToWaterline(fg, 10);
  fg.outline(MALLARD_DUCKLING_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalDuckMallardDucklingFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = MALLARD_DUCKLING_PAL;

  if (frame >= 5 && frame <= 7) {
    // Tiny upended duckling rump above waterline y = 10
    const wiggle = frame === 6 ? -0.35 : 0;
    const rearY = 8.9 + wiggle;
    fg.set(5, Math.round(rearY - 3), p.bodyDark);
    fg.set(6, Math.round(rearY - 2), p.bodyMid);
    fg.ellipse(7.2, rearY, 1.9, 1.55, p.downMid);
    fg.ellipse(6.9, rearY - 0.6, 1.2, 0.8, p.bodyMid);
    fg.set(8, Math.round(rearY + 1), p.downLit);
  } else if (frame === 4 || frame === 8) {
    const emerging = frame === 8;
    const by = 9.3;
    fg.set(5, 7, p.bodyDark);
    fg.ellipse(7.4, by, 2.2, 1.5, p.downMid);
    fg.ellipse(7.0, by - 0.6, 1.4, 0.75, p.bodyMid);
    fg.set(9, 10, p.downLit);
    fg.ellipse(10.0, emerging ? 9.1 : 9.6, 1.4, 1.3, p.downLit);
    fg.set(9.5, emerging ? 8 : 9, p.bodyDark);
  } else if (frame === 3) {
    const by = 9.5;
    fg.set(5, 8, p.bodyDark);
    fg.ellipse(7.5, by, 2.3, 1.45, p.downMid);
    fg.ellipse(7.1, by - 0.6, 1.4, 0.75, p.bodyMid);
    fg.ellipse(10.2, 9.0, 1.45, 1.35, p.downLit);
    fg.set(9.5, 8, p.bodyDark);
    fg.set(11, 9, p.eye);
    fg.set(12, 10, p.bill);
  } else if (frame === 2 || frame === 9) {
    const by = 9.5;
    drawMallardDucklingBodyAndHead(fg, {
      by,
      ry: 1.45,
      tailY: Math.round(by - 1),
      hx: 10.2,
      hy: 8.1,
    });
    fg.set(11.5, 9.5, p.bill);
    fg.set(12.2, 10, p.bill);
  } else if (frame === 1 || frame === 10) {
    const by = 9.5;
    drawMallardDucklingBodyAndHead(fg, {
      by,
      ry: 1.45,
      tailY: Math.round(by - 1),
      hx: 9.9,
      hy: 7.4,
    });
  } else {
    const bob = frame === 12 || frame === 13 ? 0.4 : 0;
    const by = 9.5 + bob;
    drawMallardDucklingBodyAndHead(fg, {
      by,
      ry: 1.45,
      tailY: Math.round(by - 1 + (frame === 13 ? -1 : 0)),
      hx: 9.6,
      hy: by - 2.5,
      billOpen: frame === 11,
      blink: frame === 14 || frame === 15,
    });
  }

  clipGridToWaterline(fg, 10);
  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckMallardDucklingRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = MALLARD_DUCKLING_PAL;

  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.18;
  else if (frame >= 5 && frame <= 8) breath = 0.4;
  else if (frame >= 9 && frame <= 11) breath = 0.18;

  const blink = frame === 5 || frame === 6 || frame === 13;
  const headSettle = (frame >= 5 && frame <= 8) || frame === 15 ? 0.25 : 0;

  const by = 11.8;
  fg.set(6, 13, p.downDark);
  fg.set(7, 13, p.downDark);
  fg.set(8, 13, p.downDark);
  fg.set(5, 11, p.bodyDark);

  fg.ellipse(7.6, by, 2.45, 1.5 + breath, p.downMid);
  fg.ellipse(7.0, by - 0.6 - breath * 0.3, 1.5, 0.75, p.bodyMid);
  fg.set(9, 12, p.downLit);
  fg.set(10, 12, p.downLit);

  const hx = 9.1;
  const hy = 9.5 + headSettle;
  fg.ellipse(hx, hy, 1.55, 1.35, p.downLit);
  fg.set(Math.round(hx - 1), Math.round(hy - 1), p.bodyDark);
  fg.set(Math.round(hx), Math.round(hy - 1), p.bodyMid);
  if (!blink) fg.set(Math.round(hx + 0.6), Math.round(hy), p.eye);
  fg.set(10.8, Math.round(hy + 0.5), p.bill);
  fg.set(11.6, Math.round(hy + 0.8), p.bill);

  clipGridToWaterline(fg, 13);
  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckMallardDucklingFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const sub = frame % 4;
  const by = sub === 2 ? 9.0 : sub === 1 ? 9.3 : sub === 3 ? 9.4 : 9.6;
  const tailLift = sub === 2 ? -2 : sub === 0 ? -1 : -1.5;

  drawMallardDucklingBodyAndHead(fg, {
    bx: 7.5,
    by,
    ry: 1.4,
    tailX: sub === 1 || sub === 2 ? 4 : 5,
    tailY: Math.round(by + tailLift),
    hx: sub === 1 || sub === 2 ? 10.2 : 10.0,
    hy: sub === 2 ? 6.9 : 7.3,
    billOpen: frame === 5 || frame === 6 || frame === 13,
  });

  clipGridToWaterline(fg, 10);
  fg.outline(MALLARD_DUCKLING_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalDuckMallardDucklingDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = MALLARD_DUCKLING_PAL;

  // Dry ground drink sequence (feet planted at y = 13, zero water pixels):
  // 0 idle -> 1..2 lean & dip bill -> 3..5 sip near ground -> 6..9 head-back swallow -> 10..15 idle
  fg.set(7, 13, p.bill);
  fg.set(9, 13, p.bill);

  const by = frame >= 2 && frame <= 5 ? 11.2 : 10.9;
  let hx = 9.6;
  let hy = by - 2.6;
  let billUp = false;
  let billOpen = false;
  const blink = frame === 7 || frame === 12 || frame === 15;

  if (frame === 1) {
    hx = 10.2; hy = 9.4;
  } else if (frame === 2) {
    hx = 10.7; hy = 10.6;
  } else if (frame >= 3 && frame <= 5) {
    hx = 11.0; hy = 11.2;
    billOpen = frame === 4;
  } else if (frame === 6) {
    hx = 9.9; hy = 9.0;
  } else if (frame >= 7 && frame <= 9) {
    // Classic duckling skyward tip-back swallow
    hx = 9.3; hy = 7.7; billUp = true;
  } else if (frame === 10 || frame === 11) {
    hx = 9.5; hy = 8.1;
  }

  drawMallardDucklingBodyAndHead(fg, {
    by,
    ry: 1.55,
    tailY: Math.round(by - 1),
    hx,
    hy,
    billUp,
    billOpen,
    blink,
  });

  if (frame >= 3 && frame <= 5) {
    fg.set(12, 12, p.bill);
    fg.set(13, 12, p.bill);
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

export const DUCK_MALLARD_DUCKLING_ITEMS: SpriteAssetDef[] = [
  { name: 'animal_duck_mallard_duckling_idle_4x4', label: 'Mallard Duckling — Land Idle (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalDuckMallardDucklingIdle },
  { name: 'animal_duck_mallard_duckling_walk_4x4', label: 'Mallard Duckling — Land Walk (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalDuckMallardDucklingWalk },
  { name: 'animal_duck_mallard_duckling_float_4x4', label: 'Mallard Duckling — Water Float (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalDuckMallardDucklingFloat },
  { name: 'animal_duck_mallard_duckling_swim_4x4', label: 'Mallard Duckling — Water Swim (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalDuckMallardDucklingSwim },
  { name: 'animal_duck_mallard_duckling_feed_4x4', label: 'Mallard Duckling — Water Dabble Feed (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalDuckMallardDucklingFeed },
  { name: 'animal_duck_mallard_duckling_rest_4x4', label: 'Mallard Duckling — Land Rest (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalDuckMallardDucklingRest },
  { name: 'animal_duck_mallard_duckling_flee_4x4', label: 'Mallard Duckling — Water Flee (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalDuckMallardDucklingFlee },
  { name: 'animal_duck_mallard_duckling_drink_4x4', label: 'Mallard Duckling — Drink Sip (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalDuckMallardDucklingDrink },
];

// ----------------------------------------------------------------------------
// 4) WHITE DUCKLING (16×16, soft buttercream-yellow down, matches WPAL.pekin)
// ----------------------------------------------------------------------------

const WHITE_DUCKLING_PAL = {
  outline: hex('#26242b'),
  dark: hex('#cfc284'),
  mid: hex('#ede2a6'),
  lit: hex('#faf3cc'),
  bill: hex('#f0952e'),
  eye: hex('#1c1a21'),
};

function drawWhiteDucklingBodyAndHead(
  fg: PixelGrid,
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
    billUp?: boolean;
    blink?: boolean;
    headTurn?: boolean;
  }
): void {
  const p = WHITE_DUCKLING_PAL;
  const bx = opts.bx ?? 7.6;
  const by = opts.by;
  const ry = opts.ry ?? 1.5;
  const tailX = opts.tailX ?? 5;
  const tailY = opts.tailY ?? Math.round(by - 1);
  const wingDy = opts.wingDy ?? 0;
  const hx = opts.hx ?? 9.5;
  const hy = opts.hy ?? by - 2.6;

  // Tiny upturned fuzzy duckling tail tuft
  fg.set(tailX, tailY, p.dark);

  // Fluffy buttercream-yellow Pekin duckling body
  fg.ellipse(bx, by, 2.3, ry, p.mid);
  fg.ellipse(bx - 0.3, by - 0.6 + wingDy, 1.5, 0.75, p.lit);
  fg.set(Math.round(bx - 1), Math.round(by + 1 + wingDy * 0.5), p.dark);

  // Short fluffy neck + large rounded cream-yellow head
  fg.set(Math.round(hx - 1), Math.round(by - 1), p.mid);
  fg.ellipse(hx, hy, 1.55, 1.45, p.lit);

  if (opts.headTurn) {
    fg.set(Math.round(hx - 1), Math.round(hy), p.mid);
    if (!opts.blink) fg.set(Math.round(hx + 0.3), Math.round(hy), p.eye);
    fg.set(Math.round(hx + 1.2), Math.round(hy), p.bill);
    fg.set(Math.round(hx + 2.1), Math.round(hy), p.bill);
  } else {
    if (!opts.blink) fg.set(Math.round(hx + 0.8), Math.round(hy), p.eye);
    const bY = opts.billUp ? Math.round(hy - 0.5) : Math.round(hy);
    fg.set(Math.round(hx + 1.6), bY, p.bill);
    fg.set(Math.round(hx + 2.4), opts.billUp ? bY - 1 : bY, p.bill);
    if (opts.billOpen) {
      fg.set(Math.round(hx + 2.4), Math.round(bY + 1), p.bill);
    }
  }
}

function drawAnimalDuckWhiteDucklingIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WHITE_DUCKLING_PAL;
  const breath = frame >= 4 && frame <= 7 ? 0.12 : frame === 15 ? 0.06 : 0;
  const blink = frame === 3 || frame === 13;
  const tailWag = frame === 6 || frame === 14 ? -1 : 0;
  const headTurn = frame >= 8 && frame <= 10;

  fg.set(7, 13, p.bill);
  fg.set(9, 13, p.bill);

  const by = 10.9;
  drawWhiteDucklingBodyAndHead(fg, {
    by,
    ry: 1.55 + breath,
    tailY: Math.round(by - 1 + tailWag),
    hx: headTurn ? 9.1 : 9.5,
    hy: by - 2.6,
    blink,
    headTurn,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckWhiteDucklingWalk(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WHITE_DUCKLING_PAL;
  const step = frame % 8;
  const second = frame >= 8;

  let leftX = 7;
  let rightX = 9;
  let leftY = 13;
  let rightY = 13;
  let bob = 0;
  let wingRoll = 0;
  let tailUp = 0;

  if (step === 1) {
    leftX = 8; leftY = 12; rightX = 9; bob = 0.4; wingRoll = -0.25;
  } else if (step === 2) {
    leftX = 8; leftY = 12; rightX = 8; bob = 0.8; tailUp = -1;
  } else if (step === 3) {
    leftX = 8; rightX = 7; wingRoll = 0.2;
  } else if (step === 5) {
    leftX = 6; rightX = 9; rightY = 12; bob = 0.4; wingRoll = 0.3;
  } else if (step === 6) {
    leftX = 6; rightX = 10; rightY = 12; bob = 0.8; tailUp = -1;
  } else if (step === 7) {
    leftX = 7; rightX = 10; wingRoll = -0.2;
  }

  fg.set(leftX, leftY, p.bill);
  fg.set(rightX, rightY, p.bill);

  const by = 10.9 - bob;
  drawWhiteDucklingBodyAndHead(fg, {
    by,
    ry: 1.55,
    tailY: Math.round(by - 1 + tailUp),
    wingDy: wingRoll,
    hx: 9.5,
    hy: by - 2.6,
    blink: frame === 11,
    billOpen: second && step === 4,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckWhiteDucklingFloat(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  let bob = 0;
  if (frame >= 3 && frame <= 5) bob = 0.4;
  else if (frame >= 9 && frame <= 11) bob = -0.3;
  else if (frame === 12 || frame === 13) bob = 0.4;
  else if (frame === 14) bob = 0.25;

  const by = 9.5 + bob;
  drawWhiteDucklingBodyAndHead(fg, {
    by,
    ry: 1.45,
    tailY: Math.round(by - 1 + (frame === 10 ? -1 : 0)),
    hx: 9.5,
    hy: by - 2.5,
    blink: frame === 6 || frame === 15,
  });

  clipGridToWaterline(fg, 10);
  fg.outline(WHITE_DUCKLING_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalDuckWhiteDucklingSwim(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const sub = frame % 8;
  const headBobY = sub === 2 || sub === 3 ? 0.4 : 0;
  const headReachX = sub === 1 || sub === 2 ? 0.3 : 0;
  const tailMotion = sub === 4 || sub === 5 ? -1 : 0;

  const by = 9.5;
  drawWhiteDucklingBodyAndHead(fg, {
    by,
    ry: 1.45,
    tailY: Math.round(by - 1 + tailMotion),
    hx: 9.5 + headReachX,
    hy: by - 2.5 + headBobY,
    blink: frame === 12,
    billOpen: frame === 11,
  });

  clipGridToWaterline(fg, 10);
  fg.outline(WHITE_DUCKLING_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalDuckWhiteDucklingFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WHITE_DUCKLING_PAL;

  if (frame >= 5 && frame <= 7) {
    const wiggle = frame === 6 ? -0.35 : 0;
    const rearY = 8.9 + wiggle;
    fg.set(5, Math.round(rearY - 3), p.dark);
    fg.set(6, Math.round(rearY - 2), p.lit);
    fg.ellipse(7.2, rearY, 1.9, 1.55, p.mid);
    fg.ellipse(6.9, rearY - 0.6, 1.3, 0.8, p.lit);
    fg.set(6, Math.round(rearY + 1), p.dark);
  } else if (frame === 4 || frame === 8) {
    const emerging = frame === 8;
    const by = 9.3;
    fg.set(5, 7, p.dark);
    fg.ellipse(7.4, by, 2.2, 1.5, p.mid);
    fg.ellipse(7.0, by - 0.6, 1.4, 0.75, p.lit);
    fg.set(6, 10, p.dark);
    fg.ellipse(9.9, emerging ? 9.1 : 9.6, 1.45, 1.3, p.lit);
  } else if (frame === 3) {
    const by = 9.5;
    fg.set(5, 8, p.dark);
    fg.ellipse(7.5, by, 2.3, 1.45, p.mid);
    fg.ellipse(7.1, by - 0.6, 1.4, 0.75, p.lit);
    fg.ellipse(10.1, 9.0, 1.45, 1.35, p.lit);
    fg.set(11, 9, p.eye);
    fg.set(12, 10, p.bill);
  } else if (frame === 2 || frame === 9) {
    const by = 9.5;
    drawWhiteDucklingBodyAndHead(fg, {
      by,
      ry: 1.45,
      tailY: Math.round(by - 1),
      hx: 10.1,
      hy: 8.1,
    });
    fg.set(11.5, 9.5, p.bill);
    fg.set(12.2, 10, p.bill);
  } else if (frame === 1 || frame === 10) {
    const by = 9.5;
    drawWhiteDucklingBodyAndHead(fg, {
      by,
      ry: 1.45,
      tailY: Math.round(by - 1),
      hx: 9.8,
      hy: 7.4,
    });
  } else {
    const bob = frame === 12 || frame === 13 ? 0.4 : 0;
    const by = 9.5 + bob;
    drawWhiteDucklingBodyAndHead(fg, {
      by,
      ry: 1.45,
      tailY: Math.round(by - 1 + (frame === 13 ? -1 : 0)),
      hx: 9.5,
      hy: by - 2.5,
      billOpen: frame === 11,
      blink: frame === 14 || frame === 15,
    });
  }

  clipGridToWaterline(fg, 10);
  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckWhiteDucklingRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WHITE_DUCKLING_PAL;

  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.18;
  else if (frame >= 5 && frame <= 8) breath = 0.4;
  else if (frame >= 9 && frame <= 11) breath = 0.18;

  const blink = frame === 5 || frame === 6 || frame === 13;
  const headSettle = (frame >= 5 && frame <= 8) || frame === 15 ? 0.25 : 0;

  const by = 11.8;
  fg.set(6, 13, p.dark);
  fg.set(7, 13, p.dark);
  fg.set(8, 13, p.dark);
  fg.set(5, 11, p.dark);

  fg.ellipse(7.6, by, 2.4, 1.5 + breath, p.mid);
  fg.ellipse(7.0, by - 0.6 - breath * 0.3, 1.5, 0.75, p.lit);
  fg.set(6, 12, p.dark);

  const hx = 9.0;
  const hy = 9.5 + headSettle;
  fg.ellipse(hx, hy, 1.55, 1.35, p.lit);
  if (!blink) fg.set(Math.round(hx + 0.7), Math.round(hy), p.eye);
  fg.set(10.8, Math.round(hy + 0.5), p.bill);
  fg.set(11.6, Math.round(hy + 0.8), p.bill);

  clipGridToWaterline(fg, 13);
  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalDuckWhiteDucklingFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const sub = frame % 4;
  const by = sub === 2 ? 9.0 : sub === 1 ? 9.3 : sub === 3 ? 9.4 : 9.6;
  const tailLift = sub === 2 ? -2 : sub === 0 ? -1 : -1.5;

  drawWhiteDucklingBodyAndHead(fg, {
    bx: 7.5,
    by,
    ry: 1.4,
    tailX: sub === 1 || sub === 2 ? 4 : 5,
    tailY: Math.round(by + tailLift),
    hx: sub === 1 || sub === 2 ? 10.1 : 9.9,
    hy: sub === 2 ? 6.9 : 7.3,
    billOpen: frame === 5 || frame === 6 || frame === 13,
  });

  clipGridToWaterline(fg, 10);
  fg.outline(WHITE_DUCKLING_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalDuckWhiteDucklingDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = WHITE_DUCKLING_PAL;

  fg.set(7, 13, p.bill);
  fg.set(9, 13, p.bill);

  const by = frame >= 2 && frame <= 5 ? 11.2 : 10.9;
  let hx = 9.5;
  let hy = by - 2.6;
  let billUp = false;
  let billOpen = false;
  const blink = frame === 7 || frame === 12 || frame === 15;

  if (frame === 1) {
    hx = 10.1; hy = 9.4;
  } else if (frame === 2) {
    hx = 10.6; hy = 10.6;
  } else if (frame >= 3 && frame <= 5) {
    hx = 10.9; hy = 11.2;
    billOpen = frame === 4;
  } else if (frame === 6) {
    hx = 9.8; hy = 9.0;
  } else if (frame >= 7 && frame <= 9) {
    hx = 9.2; hy = 7.7; billUp = true;
  } else if (frame === 10 || frame === 11) {
    hx = 9.4; hy = 8.1;
  }

  drawWhiteDucklingBodyAndHead(fg, {
    by,
    ry: 1.55,
    tailY: Math.round(by - 1),
    hx,
    hy,
    billUp,
    billOpen,
    blink,
  });

  if (frame >= 3 && frame <= 5) {
    fg.set(12, 12, p.bill);
    fg.set(13, 12, p.bill);
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

export const DUCK_WHITE_DUCKLING_ITEMS: SpriteAssetDef[] = [
  { name: 'animal_duck_white_duckling_idle_4x4', label: 'White Duckling — Land Idle (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalDuckWhiteDucklingIdle },
  { name: 'animal_duck_white_duckling_walk_4x4', label: 'White Duckling — Land Walk (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalDuckWhiteDucklingWalk },
  { name: 'animal_duck_white_duckling_float_4x4', label: 'White Duckling — Water Float (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalDuckWhiteDucklingFloat },
  { name: 'animal_duck_white_duckling_swim_4x4', label: 'White Duckling — Water Swim (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalDuckWhiteDucklingSwim },
  { name: 'animal_duck_white_duckling_feed_4x4', label: 'White Duckling — Water Dabble Feed (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalDuckWhiteDucklingFeed },
  { name: 'animal_duck_white_duckling_rest_4x4', label: 'White Duckling — Land Rest (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalDuckWhiteDucklingRest },
  { name: 'animal_duck_white_duckling_flee_4x4', label: 'White Duckling — Water Flee (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalDuckWhiteDucklingFlee },
  { name: 'animal_duck_white_duckling_drink_4x4', label: 'White Duckling — Drink Sip (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalDuckWhiteDucklingDrink },
];

// ============================================================================
// DESERT & SAVANNAH JUVENILES (Gazelle Calf, Arabian & Bactrian Camel Calves,
// and Scorpion Nymph)
// ============================================================================

// ----------------------------------------------------------------------------
// 1) GAZELLE CALF (24×24, hornless, taller ears, shorter body, matches WPAL.gazelle)
// ----------------------------------------------------------------------------

const GAZELLE_PAL = {
  outline: hex('#241911'),
  dark: hex('#9c6a32'),
  mid: hex('#d49b57'),
  lit: hex('#eba86a'),
  stripe: hex('#47311e'),
  cream: hex('#f7efe2'),
  horn: hex('#362a24'),
  eye: hex('#17110d'),
};

function drawGazelleCalfBody(
  fg: PixelGrid,
  by: number,
  opts?: {
    rx?: number;
    ry?: number;
    breath?: number;
    tailDy?: number;
    tailDx?: number;
  }
): void {
  const p = GAZELLE_PAL;
  const rx = opts?.rx ?? 3.2;
  const ry = opts?.ry ?? 1.7;
  const breath = opts?.breath ?? 0;
  const tailDy = opts?.tailDy ?? 0;
  const tailDx = opts?.tailDx ?? 0;
  const rby = Math.round(by);

  // Tiny flicking calf tail
  fg.set(7 + tailDx, rby - 1 + tailDy, p.cream);
  fg.set(7 + tailDx, rby + tailDy, p.stripe);

  // Shorter compact torso with softer juvenile flank mark & cream belly
  fg.ellipse(11.0, by, rx, ry + breath, p.mid);
  fg.ellipse(11.0, by - 0.6 - breath * 0.25, Math.max(2.1, rx - 0.7), 0.8 + breath * 0.2, p.lit);
  fg.line(10, Math.round(by + 1), 12, Math.round(by + 1), p.stripe);
  fg.line(9, Math.round(by + 2 + breath * 0.35), 12, Math.round(by + 2 + breath * 0.35), p.cream);
}

function drawGazelleCalfHead(
  fg: PixelGrid,
  hx: number,
  hy: number,
  opts?: {
    earDy?: number;
    blink?: boolean;
    turn?: boolean;
    muzzleDy?: number;
  }
): void {
  const p = GAZELLE_PAL;
  const earDy = opts?.earDy ?? 0;
  const blink = opts?.blink ?? false;
  const turn = opts?.turn ?? false;
  const muzzleDy = opts?.muzzleDy ?? 0;

  const rx = Math.round(hx);
  const ry = Math.round(hy);

  // Hornless juvenile head with larger rounded forehead & tall sensitive ears
  if (turn) {
    fg.ellipse(rx, ry, 1.6, 1.35, p.lit);
    fg.set(rx + 1, ry + muzzleDy, p.cream);
    if (!blink) fg.set(rx + 1, ry, p.eye);
    fg.line(rx - 2, ry - 1 + earDy, rx - 2, ry - 2 + earDy, p.mid);
    fg.line(rx + 1, ry - 2 + earDy, rx + 1, ry - 3 + earDy, p.mid);
    return;
  }

  fg.ellipse(rx, ry, 1.7, 1.35, p.lit);
  fg.set(rx + 2, ry + muzzleDy, p.cream);
  if (!blink) fg.set(rx, ry, p.eye);
  // Tall expressive juvenile ears (no adult horns)
  fg.line(rx - 1, ry - 1 + earDy, rx - 2, ry - 3 + earDy, p.mid);
  fg.set(rx - 2, ry - 2 + earDy, p.dark);
}

function drawAnimalGazelleCalfIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = GAZELLE_PAL;
  const earFlick = frame === 2 || frame === 3 || frame === 13 ? -1 : 0;
  const tailFlick = frame === 11 || frame === 12 ? -1 : 0;
  const breath = frame >= 3 && frame <= 5 ? 0.12 : 0;
  const blink = frame === 14;
  const turning = frame >= 6 && frame <= 10;
  const fullTurn = frame >= 7 && frame <= 9;
  const by = 14.4;

  // Slender lanky calf legs planted at y = 20
  [9, 13].forEach((x) => {
    fg.line(x, Math.round(by + 2), x, 19, p.dark);
    fg.set(x, 20, p.horn);
  });
  [8, 12].forEach((x) => {
    fg.line(x, Math.round(by + 2), x, 19, p.mid);
    fg.set(x, 20, p.horn);
  });

  drawGazelleCalfBody(fg, by, { breath, tailDy: tailFlick });

  const hx = turning ? 14.6 : 15.2;
  const hy = turning ? 9.6 : 10.2;
  fg.line(13, Math.round(by), Math.round(hx - 1), Math.round(hy + 1), p.mid);
  fg.set(13, Math.round(by + 1), p.cream);

  drawGazelleCalfHead(fg, hx, hy, {
    earDy: earFlick,
    blink,
    turn: fullTurn,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalGazelleCalfRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = GAZELLE_PAL;
  const stride = ((frame % 8) / 8) * Math.PI * 2;
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.7);
  const headBob = Math.round(Math.max(0, Math.sin(stride + 0.5)) * 0.6);
  const earFlick = frame === 3 || frame === 11 ? -1 : 0;
  const blink = frame === 10;
  const by = 14.4 - bob;

  function leg(hx: number, hy: number, phase: number, far: boolean) {
    const swing = Math.sin(stride + phase) * 1.8;
    const lift = Math.max(0, Math.cos(stride + phase)) * 1.3;
    const fx = Math.round(hx + swing);
    const fy = Math.round(20 - lift);
    fg.line(hx, Math.round(hy), fx, fy - 1, far ? p.dark : p.mid);
    fg.set(fx, fy, p.horn);
  }

  leg(9, by + 2, Math.PI, true);
  leg(13, by + 2, 0, true);

  drawGazelleCalfBody(fg, by);

  leg(8, by + 2, 0, false);
  leg(12, by + 2, Math.PI, false);

  const hx = 15.2;
  const hy = Math.round(by - 4.2 + headBob * 0.5);
  fg.line(13, Math.round(by), hx - 1, hy + 1, p.mid);
  fg.set(13, Math.round(by + 1), p.cream);

  drawGazelleCalfHead(fg, hx, hy, {
    earDy: earFlick,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalGazelleCalfGraze(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = GAZELLE_PAL;
  const by = 14.4;

  [9, 13].forEach((x) => {
    fg.line(x, Math.round(by + 2), x, 19, p.dark);
    fg.set(x, 20, p.horn);
  });
  [8, 12].forEach((x) => {
    fg.line(x, Math.round(by + 2), x, 19, p.mid);
    fg.set(x, 20, p.horn);
  });

  drawGazelleCalfBody(fg, by, { tailDy: frame === 2 || frame === 9 ? -1 : 0 });

  let hx = 15.2;
  let hy = 10.2;
  let muzzleDy = 0;
  let earDy = 0;
  let blink = false;

  if (frame === 1) {
    hx = 15.5; hy = 12.2;
  } else if (frame === 2) {
    hx = 16.0; hy = 14.6;
  } else if (frame === 3) {
    hx = 16.5; hy = 16.8; muzzleDy = 1;
  } else if (frame === 4 || frame === 6 || frame === 8) {
    hx = 16.6; hy = 18.2; muzzleDy = 1;
  } else if (frame === 5 || frame === 7) {
    hx = 16.6; hy = 17.4;
  } else if (frame === 9) {
    hx = 16.0; hy = 15.2; muzzleDy = 1;
  } else if (frame === 10) {
    hx = 15.8; hy = 12.8;
  } else if (frame === 11) {
    hx = 15.4; hy = 11.0; muzzleDy = 1;
  } else if (frame === 12 || frame === 13) {
    hx = 15.2; hy = 9.5;
    if (frame === 12) earDy = -1;
    else muzzleDy = 1;
  } else if (frame === 14) {
    earDy = -1;
  } else if (frame === 15) {
    blink = true;
  }

  fg.line(13, Math.round(by), Math.round(hx - 1), Math.round(hy + 1), p.mid);
  fg.set(13, Math.round(by + 1), p.cream);

  drawGazelleCalfHead(fg, hx, hy, {
    earDy,
    blink,
    muzzleDy,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalGazelleCalfRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = GAZELLE_PAL;

  let breath = 0;
  if (frame >= 1 && frame <= 2) breath = 0.15;
  else if (frame >= 3 && frame <= 8) breath = 0.3;
  else if (frame >= 9 && frame <= 11) breath = 0.15;

  const blink = frame === 5 || frame === 6 || frame === 13;
  const earFlick = frame === 10 || frame === 15 ? -1 : 0;
  const by = 18.0;

  drawGazelleCalfBody(fg, by, { rx: 3.3, ry: 1.7, breath });

  // Tucked calf legs cleanly on y = 20
  fg.line(8, 19, 10, 20, p.dark);
  fg.set(10, 20, p.horn);
  fg.line(13, 19, 12, 20, p.mid);
  fg.line(12, 20, 14, 20, p.dark);
  fg.set(14, 20, p.horn);

  const hx = 15.0;
  const hy = frame === 14 ? 14.5 : 13.8;
  fg.line(13, 17, 14, Math.round(hy + 1), p.mid);
  fg.set(13, 18, p.cream);

  drawGazelleCalfHead(fg, hx, hy, {
    blink,
    earDy: earFlick,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalGazelleCalfFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = GAZELLE_PAL;
  // Bouncy gazelle fawn stotting/pronk gallop (8-frame stride × 2)
  const sub = frame % 8;
  const second = frame >= 8;

  if (sub === 0) {
    const by = 15.0;
    drawGazelleCalfBody(fg, by, { rx: 3.0, ry: 1.7, tailDy: -1 });
    fg.line(9, 17, 10, 19, p.dark); fg.set(10, 20, p.horn);
    fg.line(8, 17, 9, 19, p.mid); fg.set(9, 20, p.horn);
    fg.line(13, 17, 15, 19, p.dark); fg.set(15, 19, p.horn);
    fg.line(12, 17, 14, 18, p.mid); fg.set(14, 19, p.horn);
    fg.line(13, 15, 14, 11, p.mid);
    drawGazelleCalfHead(fg, 15, 10, { earDy: 1 });
  } else if (sub === 1) {
    const by = 13.4;
    drawGazelleCalfBody(fg, by, { rx: 3.3, ry: 1.65, tailDx: -1, tailDy: -1 });
    fg.line(9, 15, 7, 19, p.dark); fg.set(7, 20, p.horn);
    fg.line(8, 15, 8, 19, p.mid); fg.set(8, 20, p.horn);
    fg.line(13, 15, 16, 17, p.dark); fg.set(16, 17, p.horn);
    fg.line(12, 15, 15, 18, p.mid); fg.set(15, 18, p.horn);
    fg.line(13, 13, 15, 10, p.mid);
    drawGazelleCalfHead(fg, 16, 9, { earDy: 1 });
  } else if (sub === 2 || sub === 3) {
    const by = sub === 3 ? 11.4 : 12.0;
    drawGazelleCalfBody(fg, by, { rx: 3.5, ry: 1.6, tailDx: -1, tailDy: sub === 3 && second ? -2 : -1 });
    fg.line(8, Math.round(by + 1), 5, 16, p.dark); fg.set(5, 16, p.horn);
    fg.line(8, Math.round(by + 2), 6, 17, p.mid); fg.set(6, 17, p.horn);
    fg.line(13, Math.round(by + 1), 17, 15, p.dark); fg.set(17, 15, p.horn);
    fg.line(13, Math.round(by + 2), 16, 16, p.mid); fg.set(16, 16, p.horn);
    fg.line(13, Math.round(by), 15, Math.round(by - 3), p.mid);
    drawGazelleCalfHead(fg, 16, Math.round(by - 4), { earDy: 1, blink: sub === 3 && second });
  } else if (sub === 4) {
    const by = 13.0;
    drawGazelleCalfBody(fg, by, { rx: 3.3, ry: 1.65, tailDx: -1, tailDy: -1 });
    fg.line(9, 15, 7, 18, p.dark); fg.set(7, 18, p.horn);
    fg.line(8, 15, 8, 18, p.mid); fg.set(8, 18, p.horn);
    fg.line(13, 15, 15, 19, p.dark); fg.set(15, 20, p.horn);
    fg.line(12, 15, 14, 19, p.mid); fg.set(14, 20, p.horn);
    fg.line(13, 13, 15, 10, p.mid);
    drawGazelleCalfHead(fg, 16, 9, { earDy: 1 });
  } else if (sub === 5) {
    const by = 14.2;
    drawGazelleCalfBody(fg, by, { rx: 3.2, ry: 1.7, tailDy: -1 });
    fg.line(9, 16, 9, 19, p.dark); fg.set(9, 19, p.horn);
    fg.line(8, 16, 9, 20, p.mid); fg.set(9, 20, p.horn);
    fg.line(13, 16, 15, 19, p.dark); fg.set(15, 20, p.horn);
    fg.line(12, 16, 14, 19, p.mid); fg.set(14, 20, p.horn);
    fg.line(13, 14, 14, 11, p.mid);
    drawGazelleCalfHead(fg, 15, 10);
  } else {
    const by = 14.8;
    drawGazelleCalfBody(fg, by, { rx: 3.0, ry: 1.75, tailDy: -1 });
    fg.line(9, 16, 11, 19, p.dark); fg.set(11, 20, p.horn);
    fg.line(8, 16, 10, 19, p.mid); fg.set(10, 20, p.horn);
    fg.line(13, 16, 13, 19, p.dark); fg.set(13, 20, p.horn);
    fg.line(12, 16, 12, 19, p.mid); fg.set(12, 20, p.horn);
    fg.line(13, 15, 14, 11, p.mid);
    drawGazelleCalfHead(fg, 15, 10, { earDy: sub === 7 && !second ? 1 : 0 });
  }

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalGazelleCalfDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = GAZELLE_PAL;
  const by = 14.4;

  // Hooves strictly planted on dry ground at y = 20 (zero water pixels)
  [9, 13].forEach((x) => {
    fg.line(x, Math.round(by + 2), x, 19, p.dark);
    fg.set(x, 20, p.horn);
  });
  [8, 12].forEach((x) => {
    fg.line(x, Math.round(by + 2), x, 19, p.mid);
    fg.set(x, 20, p.horn);
  });

  drawGazelleCalfBody(fg, by, { tailDy: frame === 5 || frame === 7 ? -1 : 0 });

  let hx = 15.2;
  let hy = 10.2;
  let muzzleDy = 0;
  let earDy = 0;
  let blink = false;

  if (frame === 1) {
    hx = 15.6; hy = 12.6;
  } else if (frame === 2) {
    hx = 16.2; hy = 15.6;
  } else if (frame >= 3 && frame <= 8) {
    hx = 16.7;
    hy = frame === 5 || frame === 7 ? 17.8 : 18.6;
    muzzleDy = 1;
    blink = frame === 6;
  } else if (frame === 9 || frame === 10) {
    hx = 15.8; hy = frame === 9 ? 15.0 : 12.2;
  } else if (frame === 11 || frame === 12) {
    hx = 15.2; hy = 9.6; earDy = frame === 12 ? -1 : 0;
  } else if (frame === 14 || frame === 15) {
    blink = frame === 15;
  }

  fg.line(13, Math.round(by), Math.round(hx - 1), Math.round(hy + 1), p.mid);
  fg.set(13, Math.round(by + 1), p.cream);

  drawGazelleCalfHead(fg, hx, hy, {
    earDy,
    blink,
    muzzleDy,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

export const GAZELLE_CALF_ITEMS: SpriteAssetDef[] = [
  { name: 'animal_gazelle_calf_idle_4x4', label: 'Gazelle Calf — Idle (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalGazelleCalfIdle },
  { name: 'animal_gazelle_calf_roam_4x4', label: 'Gazelle Calf — Roam Walk (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalGazelleCalfRoam },
  { name: 'animal_gazelle_calf_graze_4x4', label: 'Gazelle Calf — Graze (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalGazelleCalfGraze },
  { name: 'animal_gazelle_calf_rest_4x4', label: 'Gazelle Calf — Rest (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalGazelleCalfRest },
  { name: 'animal_gazelle_calf_flee_4x4', label: 'Gazelle Calf — Flee Gallop (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalGazelleCalfFlee },
  { name: 'animal_gazelle_calf_drink_4x4', label: 'Gazelle Calf — Drink Sip (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalGazelleCalfDrink },
];

// ----------------------------------------------------------------------------
// 2) ARABIAN CAMEL CALF (24×24, gangly legs, tiny woolly hump, matches WPAL.camel)
// ----------------------------------------------------------------------------

const CAMEL_ARABIAN_PAL = {
  outline: hex('#291c11'),
  dark: hex('#a67436'),
  mid: hex('#d6a056'),
  lit: hex('#ecc078'),
  tuft: hex('#8f5e28'),
  hoof: hex('#3b2b1e'),
  eye: hex('#1c140d'),
};

function drawArabianCamelCalfBodyAndHump(
  fg: PixelGrid,
  bx: number,
  by: number,
  opts?: {
    breath?: number;
    sway?: number;
    stretch?: number;
  }
): void {
  const p = CAMEL_ARABIAN_PAL;
  const breath = opts?.breath ?? 0;
  const sway = opts?.sway ?? 0;
  const stretch = opts?.stretch ?? 0;

  // Compact baby barrel & soft shaded underbelly
  fg.ellipse(bx, by + 0.8 + breath * 0.3, 3.25 + stretch * 0.35, 1.95 + breath * 0.3, p.mid);
  // Tiny developing woolly calf hump (much lower/smaller than adult dromedary)
  fg.ellipse(bx + sway * 0.25, by - 1.2 - breath * 0.3, 1.75, 1.1 + breath * 0.2, p.lit);
  fg.set(Math.round(bx + sway * 0.25), Math.round(by - 2 - breath * 0.4), p.tuft);
  fg.ellipse(bx, by + 2.2 + breath * 0.35, 2.4 + stretch * 0.2, 0.7, p.dark);
}

function drawArabianCamelCalfNeckAndHead(
  fg: PixelGrid,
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
): void {
  const p = CAMEL_ARABIAN_PAL;
  const dipY = opts?.dipY ?? 1.5;
  const earFlick = opts?.earFlick ?? 0;
  const earBack = opts?.earBack ?? false;
  const blink = opts?.blink ?? false;
  const chew = opts?.chew ?? 0;

  const rx = Math.round(hx);
  const ry = Math.round(hy);
  const chestX = Math.round(bx + 2.6);
  const chestY = Math.round(by + 1.2);
  const bendX = Math.round(bx + 4.1);
  const bendY = Math.min(18, Math.round(by + dipY));

  fg.line(chestX, chestY, bendX, bendY, p.mid);
  fg.line(bendX, bendY, rx - 1, ry + 1, p.mid);
  fg.line(chestX + 1, chestY - 1, bendX - 1, bendY - 1, p.lit);
  fg.line(bendX - 1, bendY - 1, rx - 1, ry, p.lit);

  // Rounder baby camel head & shorter soft muzzle
  fg.ellipse(rx, ry, 1.75, 1.3, p.lit);
  fg.set(rx + 2, ry + chew, p.mid);
  if (!blink) fg.set(rx, ry - 1, p.eye);
  if (earBack) {
    fg.set(rx - 2, ry - 1, p.dark);
    fg.set(rx - 3, ry - 1, p.tuft);
  } else {
    fg.set(rx - 2, ry - 1 + earFlick, p.tuft);
  }
}

function drawAnimalCamelArabianCalfIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = CAMEL_ARABIAN_PAL;
  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.28;
  else if (frame >= 5 && frame <= 8) breath = 0.55;
  else if (frame >= 9 && frame <= 11) breath = 0.28;

  const earFlick = frame === 2 || frame === 3 || frame === 12 ? -1 : 0;
  const tailSwish = frame === 9 || frame === 10 ? -1 : 0;
  const blink = frame === 6 || frame === 15;
  const by = 13.8;

  // Gangly long calf legs planted cleanly at y = 20
  [9, 13].forEach((x) => {
    fg.line(x, Math.round(by + 2), x, 19, p.dark);
    fg.set(x, 20, p.hoof);
  });

  fg.line(7, Math.round(by + 1), 6 + tailSwish, Math.round(by + 3), p.dark);
  fg.set(6 + tailSwish, Math.round(by + 3), p.tuft);

  drawArabianCamelCalfBodyAndHump(fg, 10.6, by, { breath });

  [8, 12].forEach((x) => {
    fg.line(x, Math.round(by + 2), x, 19, p.mid);
    fg.set(x, 20, p.hoof);
  });

  drawArabianCamelCalfNeckAndHead(fg, 10.6, by, 15.8, by - 3.6 - breath * 0.2, {
    earFlick,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelArabianCalfRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = CAMEL_ARABIAN_PAL;
  const stride = (frame / 16) * Math.PI * 2;
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.65);
  const sway = Math.sin(stride);
  const by = 13.8 - bob * 0.45;

  function paceLeg(hx: number, hy: number, phase: number, far: boolean) {
    const swing = Math.sin(stride + phase) * 1.9;
    const lift = Math.max(0, Math.cos(stride + phase)) * 1.3;
    const fx = Math.round(hx + swing);
    const fy = Math.round(20 - lift);
    fg.line(hx, Math.round(hy), fx, fy - 1, far ? p.dark : p.mid);
    fg.set(fx, fy, p.hoof);
  }

  paceLeg(9, by + 2, Math.PI, true);
  paceLeg(13, by + 2, Math.PI, true);

  const tailWave = Math.round(Math.sin(stride) * 0.7);
  fg.line(7, Math.round(by + 1), 6 + tailWave, Math.round(by + 3), p.dark);
  fg.set(6 + tailWave, Math.round(by + 3), p.tuft);

  drawArabianCamelCalfBodyAndHump(fg, 10.6, by, { sway });

  paceLeg(8, by + 2, 0, false);
  paceLeg(12, by + 2, 0, false);

  drawArabianCamelCalfNeckAndHead(fg, 10.6, by, 15.8, by - 3.6 + Math.round(sway * 0.3), {
    blink: frame === 11,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelArabianCalfGraze(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = CAMEL_ARABIAN_PAL;
  const by = 13.8;

  [9, 13].forEach((x) => {
    fg.line(x, Math.round(by + 2), x, 19, p.dark);
    fg.set(x, 20, p.hoof);
  });
  fg.line(7, Math.round(by + 1), 6, Math.round(by + 3), p.dark);
  fg.set(6, Math.round(by + 3), p.tuft);

  drawArabianCamelCalfBodyAndHump(fg, 10.6, by, {
    breath: frame >= 9 && frame <= 12 ? 0.25 : 0,
  });

  [8, 12].forEach((x) => {
    fg.line(x, Math.round(by + 2), x, 19, p.mid);
    fg.set(x, 20, p.hoof);
  });

  let hx = 15.8;
  let hy = 10.2;
  let dipY = 1.5;
  let chew = 0;
  let earFlick = 0;
  let blink = false;

  if (frame === 1) {
    hx = 16.2; hy = 12.2; dipY = 2;
  } else if (frame === 2) {
    hx = 16.6; hy = 14.8; dipY = 3;
  } else if (frame === 3) {
    hx = 16.8; hy = 17.0; dipY = 4;
  } else if (frame === 4 || frame === 6) {
    hx = 16.6; hy = 18.2; dipY = 4;
    if (frame === 6) chew = 1;
  } else if (frame === 5) {
    hx = 16.7; hy = 17.4; dipY = 4;
  } else if (frame === 7) {
    hx = 16.5; hy = 15.4; dipY = 3;
  } else if (frame === 8) {
    hx = 16.2; hy = 12.8; dipY = 2;
  } else if (frame === 9 || frame === 11 || frame === 13) {
    chew = 1;
    blink = frame === 11;
  } else if (frame === 12) {
    earFlick = -1;
  } else if (frame === 15) {
    blink = true;
  }

  drawArabianCamelCalfNeckAndHead(fg, 10.6, by, hx, hy, {
    dipY,
    chew,
    earFlick,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelArabianCalfRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = CAMEL_ARABIAN_PAL;
  let breath = 0;
  if (frame >= 1 && frame <= 3) breath = 0.25;
  else if (frame >= 4 && frame <= 7) breath = 0.55;
  else if (frame >= 8 && frame <= 11) breath = 0.25;

  const blink = frame === 5 || frame === 6 || frame === 14 || frame === 15;
  const earFlick = frame === 10 ? -1 : 0;
  const chew = frame === 7 || frame === 9 ? 1 : 0;
  const by = 16.4;

  fg.line(8, 18, 9, 19, p.dark); fg.set(7, 20, p.hoof);
  fg.line(13, 18, 12, 19, p.dark); fg.set(13, 20, p.hoof);
  fg.line(7, 17, 6, 19, p.dark); fg.set(6, 19, p.tuft);

  drawArabianCamelCalfBodyAndHump(fg, 10.6, by, { breath });

  fg.line(8, 18, 9, 19, p.mid);
  fg.line(9, 19, 7, 20, p.mid);
  fg.set(7, 20, p.hoof);

  fg.line(12, 18, 14, 19, p.mid);
  fg.line(14, 19, 12, 20, p.mid);
  fg.set(12, 20, p.hoof);

  drawArabianCamelCalfNeckAndHead(fg, 10.6, by, 15.8, by - 3.0 - breath * 0.2, {
    earFlick,
    blink,
    chew,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelArabianCalfFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = CAMEL_ARABIAN_PAL;
  const sub = frame % 8;
  const second = frame >= 8;

  let by = 13.4;
  let stretch = 0;
  let frX = 9; let frY = 20;
  let ffX = 13; let ffY = 20;
  let nrX = 8; let nrY = 20;
  let nfX = 12; let nfY = 20;
  let hx = 16.6; let hy = 11.4;

  if (sub === 0) {
    by = 14.0; frX = 10; nrX = 9; ffX = 12; ffY = 19; nfX = 13; nfY = 19; hx = 16.2; hy = 11.8;
  } else if (sub === 1) {
    by = 13.2; stretch = 0.4; frX = 6; nrX = 5; ffX = 15; ffY = 18; nfX = 14; nfY = 19; hx = 16.8; hy = 11.2;
  } else if (sub === 2 || sub === 3) {
    by = sub === 3 ? 12.5 : 12.7; stretch = 0.7;
    frX = sub === 3 ? 5 : 6; frY = 18; nrX = 6; nrY = 19;
    ffX = 16; ffY = 18; nfX = 15; nfY = 19; hx = 16.9; hy = 11.0;
  } else if (sub === 4) {
    by = 13.2; stretch = 0.4; frX = 6; frY = 19; nrX = 7; nrY = 19;
    ffX = 15; ffY = 20; nfX = 14; nfY = 20; hx = 16.6; hy = 11.5;
  } else if (sub === 5) {
    by = 13.8; frX = 8; frY = 19; nrX = 9; nrY = 19;
    ffX = 14; ffY = 20; nfX = 13; nfY = 20; hx = 16.4; hy = 11.9;
  } else {
    by = 14.1; frX = 10; nrX = 9; ffX = 12; nfX = 11; hx = 16.2; hy = 12.0;
  }

  const drawLeg = (hipX: number, fx: number, fy: number, far: boolean) => {
    fg.line(hipX, Math.round(by + 2), fx, fy - 1, far ? p.dark : p.mid);
    fg.set(fx, fy, p.hoof);
  };

  drawLeg(9, frX, frY, true);
  drawLeg(13, ffX, ffY, true);

  const tailY = Math.round(by + 2 + (sub === 2 || sub === 3 ? -1 : 0));
  fg.line(7, Math.round(by + 1), 5, tailY, p.dark);
  fg.set(4, tailY, p.tuft);

  drawArabianCamelCalfBodyAndHump(fg, 10.6, by, { stretch });

  drawLeg(8, nrX, nrY, false);
  drawLeg(12, nfX, nfY, false);

  drawArabianCamelCalfNeckAndHead(fg, 10.6, by, hx, hy, {
    dipY: 0,
    earBack: true,
    blink: second && sub === 3,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelArabianCalfDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = CAMEL_ARABIAN_PAL;
  const by = 13.8;

  // Hooves strictly planted on dry ground at y = 20
  [9, 13].forEach((x) => {
    fg.line(x, Math.round(by + 2), x, 19, p.dark);
    fg.set(x, 20, p.hoof);
  });
  fg.line(7, Math.round(by + 1), 6, Math.round(by + 3), p.dark);
  fg.set(6, Math.round(by + 3), p.tuft);

  drawArabianCamelCalfBodyAndHump(fg, 10.6, by);

  [8, 12].forEach((x) => {
    fg.line(x, Math.round(by + 2), x, 19, p.mid);
    fg.set(x, 20, p.hoof);
  });

  let hx = 15.8;
  let hy = 10.2;
  let dipY = 1.5;
  let chew = 0;
  let blink = false;

  if (frame === 1) {
    hx = 16.2; hy = 12.6; dipY = 2;
  } else if (frame === 2) {
    hx = 16.6; hy = 15.6; dipY = 3;
  } else if (frame >= 3 && frame <= 8) {
    hx = 16.9;
    hy = frame === 5 || frame === 7 ? 17.8 : 18.5;
    dipY = 4;
    chew = frame === 4 || frame === 6 ? 1 : 0;
    blink = frame === 6;
  } else if (frame === 9 || frame === 10) {
    hx = 16.2; hy = frame === 9 ? 15.2 : 12.4; dipY = frame === 9 ? 3 : 2;
  } else if (frame === 11 || frame === 12) {
    chew = frame === 11 ? 1 : 0;
    blink = frame === 12;
  } else if (frame === 15) {
    blink = true;
  }

  drawArabianCamelCalfNeckAndHead(fg, 10.6, by, hx, hy, {
    dipY,
    chew,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

export const CAMEL_ARABIAN_CALF_ITEMS: SpriteAssetDef[] = [
  { name: 'animal_camel_arabian_calf_idle_4x4', label: 'Arabian Camel Calf — Idle (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalCamelArabianCalfIdle },
  { name: 'animal_camel_arabian_calf_roam_4x4', label: 'Arabian Camel Calf — Roam Walk (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalCamelArabianCalfRoam },
  { name: 'animal_camel_arabian_calf_graze_4x4', label: 'Arabian Camel Calf — Graze (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalCamelArabianCalfGraze },
  { name: 'animal_camel_arabian_calf_rest_4x4', label: 'Arabian Camel Calf — Rest Kneeling (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalCamelArabianCalfRest },
  { name: 'animal_camel_arabian_calf_flee_4x4', label: 'Arabian Camel Calf — Flee Run (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalCamelArabianCalfFlee },
  { name: 'animal_camel_arabian_calf_drink_4x4', label: 'Arabian Camel Calf — Drink Sip (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalCamelArabianCalfDrink },
];

// ----------------------------------------------------------------------------
// 3) BACTRIAN CAMEL CALF (24×24, twin mini humps, woolly coat, matches WPAL.camelBactrian)
// ----------------------------------------------------------------------------

const CAMEL_BACTRIAN_PAL = {
  outline: hex('#24170f'),
  dark: hex('#704728'),
  mid: hex('#9e683b'),
  lit: hex('#c78c56'),
  mane: hex('#693f22'),
  maneDark: hex('#4f2f1a'),
  tuft: hex('#59361d'),
  hoof: hex('#362519'),
  eye: hex('#1a110b'),
};

function drawBactrianCamelCalfBodyAndHumps(
  fg: PixelGrid,
  bx: number,
  by: number,
  opts?: {
    breath?: number;
    sway?: number;
    stretch?: number;
  }
): void {
  const p = CAMEL_BACTRIAN_PAL;
  const breath = opts?.breath ?? 0;
  const sway = opts?.sway ?? 0;
  const stretch = opts?.stretch ?? 0;
  const baseY = Math.round(by);
  const shift = Math.round(sway * 0.2);

  // Stocky woolly baby barrel & soft shaded underbelly
  fg.ellipse(bx, by + 0.9 + breath * 0.3, 3.6 + stretch * 0.4, 2.05 + breath * 0.3, p.mid);
  fg.ellipse(bx, by + 2.3 + breath * 0.35, 2.7 + stretch * 0.2, 0.75, p.dark);

  // Two clearly separated small woolly Bactrian calf humps (1-2px saddle gap)
  const rx1 = Math.round(bx - 2) + shift;
  fg.rect(rx1 - 1, baseY - 2, 2, 2, p.lit);
  fg.set(rx1, baseY - 3 - (breath >= 0.5 ? 1 : 0), p.tuft);

  const fx1 = Math.round(bx + 2) + shift;
  fg.rect(fx1 - 1, baseY - 2, 2, 2, p.lit);
  fg.set(fx1, baseY - 3 - (breath >= 0.5 ? 1 : 0), p.tuft);

  // Saddle notch shadow between the two baby humps
  fg.set(Math.round(bx) + shift, baseY - 1, p.dark);

  // Light juvenile chest wool (softer than full adult mane)
  fg.set(Math.round(bx + 3), baseY + 1, p.mane);
  fg.set(Math.round(bx + 2), baseY + 2, p.maneDark);
}

function drawBactrianCamelCalfNeckAndHead(
  fg: PixelGrid,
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
): void {
  const p = CAMEL_BACTRIAN_PAL;
  const dipY = opts?.dipY ?? 1.5;
  const earFlick = opts?.earFlick ?? 0;
  const earBack = opts?.earBack ?? false;
  const blink = opts?.blink ?? false;
  const chew = opts?.chew ?? 0;

  const rx = Math.round(hx);
  const ry = Math.round(hy);
  const chestX = Math.round(bx + 2.7);
  const chestY = Math.round(by + 1.0);
  const bendX = Math.round(bx + 4.1);
  const bendY = Math.min(18, Math.round(by + dipY));

  fg.line(chestX, chestY, bendX, bendY, p.mid);
  fg.line(bendX, bendY, rx - 1, ry + 1, p.mid);
  fg.line(chestX + 1, chestY - 1, bendX - 1, bendY - 1, p.lit);
  fg.line(bendX - 1, bendY - 1, rx - 1, ry, p.lit);
  fg.set(bendX, Math.min(18, bendY + 1), p.mane);

  // Woolly crown & rounder baby Bactrian head
  fg.ellipse(rx, ry, 1.8, 1.3, p.lit);
  fg.set(rx - 1, ry - 2, p.tuft);
  fg.set(rx + 2, ry + chew, p.mid);
  if (!blink) fg.set(rx, ry - 1, p.eye);
  if (earBack) {
    fg.set(rx - 2, ry - 1, p.dark);
    fg.set(rx - 3, ry - 1, p.tuft);
  } else {
    fg.set(rx - 2, ry - 1 + earFlick, p.tuft);
  }
}

function drawAnimalCamelBactrianCalfIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = CAMEL_BACTRIAN_PAL;
  let breath = 0;
  if (frame >= 2 && frame <= 4) breath = 0.28;
  else if (frame >= 5 && frame <= 8) breath = 0.55;
  else if (frame >= 9 && frame <= 11) breath = 0.28;

  const earFlick = frame === 2 || frame === 3 || frame === 12 ? -1 : 0;
  const tailSwish = frame === 9 || frame === 10 ? -1 : 0;
  const blink = frame === 6 || frame === 15;
  const by = 14.2;

  [9, 13].forEach((x) => {
    fg.line(x, Math.round(by + 2), x, 19, p.dark);
    fg.set(x, 20, p.hoof);
  });

  fg.line(6, Math.round(by + 1), 5 + tailSwish, Math.round(by + 3), p.dark);
  fg.set(5 + tailSwish, Math.round(by + 3), p.tuft);

  drawBactrianCamelCalfBodyAndHumps(fg, 10.2, by, { breath });

  [8, 12].forEach((x, idx) => {
    fg.line(x, Math.round(by + 2), x, 19, p.mid);
    fg.set(x, Math.round(by + 2), idx === 1 ? p.mane : p.dark);
    fg.set(x, 20, p.hoof);
  });

  drawBactrianCamelCalfNeckAndHead(fg, 10.2, by, 15.6, by - 3.4 - breath * 0.2, {
    earFlick,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelBactrianCalfRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = CAMEL_BACTRIAN_PAL;
  const stride = (frame / 16) * Math.PI * 2;
  const bob = Math.round(Math.abs(Math.sin(stride)) * 0.8);
  const sway = Math.sin(stride) * 1.1;
  const by = 14.2 - bob * 0.4;

  function paceLeg(hx: number, hy: number, phase: number, far: boolean, front: boolean) {
    const swing = Math.sin(stride + phase) * 1.8;
    const lift = Math.max(0, Math.cos(stride + phase)) * 1.2;
    const fx = Math.round(hx + swing);
    const fy = Math.round(20 - lift);
    fg.line(hx, Math.round(hy), fx, fy - 1, far ? p.dark : p.mid);
    if (!far) fg.set(hx, Math.round(hy), front ? p.mane : p.dark);
    fg.set(fx, fy, p.hoof);
  }

  paceLeg(9, by + 2, Math.PI, true, false);
  paceLeg(13, by + 2, Math.PI, true, true);

  const tailWave = Math.round(Math.sin(stride) * 0.7);
  fg.line(6, Math.round(by + 1), 5 + tailWave, Math.round(by + 3), p.dark);
  fg.set(5 + tailWave, Math.round(by + 3), p.tuft);

  drawBactrianCamelCalfBodyAndHumps(fg, 10.2, by, { sway });

  paceLeg(8, by + 2, 0, false, false);
  paceLeg(12, by + 2, 0, false, true);

  drawBactrianCamelCalfNeckAndHead(fg, 10.2, by, 15.6 + Math.round(sway * 0.2), by - 3.4 + Math.round(sway * 0.4), {
    blink: frame === 11,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelBactrianCalfGraze(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = CAMEL_BACTRIAN_PAL;
  const by = 14.2;

  [9, 13].forEach((x) => {
    fg.line(x, Math.round(by + 2), x, 19, p.dark);
    fg.set(x, 20, p.hoof);
  });
  fg.line(6, Math.round(by + 1), 5, Math.round(by + 3), p.dark);
  fg.set(5, Math.round(by + 3), p.tuft);

  drawBactrianCamelCalfBodyAndHumps(fg, 10.2, by, {
    breath: frame >= 5 && frame <= 8 ? 0.25 : 0,
  });

  [8, 12].forEach((x, idx) => {
    fg.line(x, Math.round(by + 2), x, 19, p.mid);
    fg.set(x, Math.round(by + 2), idx === 1 ? p.mane : p.dark);
    fg.set(x, 20, p.hoof);
  });

  let hx = 15.6;
  let hy = 10.8;
  let dipY = 1.5;
  let chew = 0;
  let earFlick = 0;
  let blink = false;

  if (frame === 1) {
    hx = 16.0; hy = 12.8; dipY = 2;
  } else if (frame === 2) {
    hx = 16.4; hy = 15.0; dipY = 3;
  } else if (frame === 3) {
    hx = 16.6; hy = 17.0; dipY = 4;
  } else if (frame === 4 || frame === 6 || frame === 8) {
    hx = 16.4; hy = 17.8; dipY = 4;
    if (frame === 6 || frame === 8) chew = 1;
  } else if (frame === 5 || frame === 7) {
    hx = 16.5; hy = 17.0; dipY = 4;
    blink = frame === 7;
  } else if (frame === 9) {
    hx = 16.3; hy = 14.8; dipY = 3;
  } else if (frame === 10) {
    hx = 16.0; hy = 12.2; dipY = 2;
  } else if (frame === 11 || frame === 12 || frame === 14) {
    chew = frame === 12 || frame === 14 ? 1 : 0;
  } else if (frame === 13) {
    earFlick = -1;
  } else if (frame === 15) {
    blink = true;
  }

  drawBactrianCamelCalfNeckAndHead(fg, 10.2, by, hx, hy, {
    dipY,
    chew,
    earFlick,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelBactrianCalfRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = CAMEL_BACTRIAN_PAL;
  let breath = 0;
  if (frame >= 1 && frame <= 3) breath = 0.25;
  else if (frame >= 4 && frame <= 7) breath = 0.55;
  else if (frame >= 8 && frame <= 11) breath = 0.25;

  const blink = frame === 5 || frame === 6 || frame === 14 || frame === 15;
  const earFlick = frame === 10 ? -1 : 0;
  const chew = frame === 7 || frame === 9 ? 1 : 0;
  const by = 16.6;

  fg.line(8, 18, 9, 19, p.dark); fg.set(7, 20, p.hoof);
  fg.line(13, 18, 12, 19, p.dark); fg.set(13, 20, p.hoof);
  fg.line(6, 17, 5, 19, p.dark); fg.set(5, 19, p.tuft);

  drawBactrianCamelCalfBodyAndHumps(fg, 10.2, by, { breath });

  fg.line(7, 18, 9, 19, p.mid);
  fg.line(9, 19, 7, 20, p.mid);
  fg.set(7, 20, p.hoof);

  fg.line(12, 18, 14, 19, p.mid);
  fg.line(14, 19, 12, 20, p.mid);
  fg.set(12, 20, p.hoof);

  drawBactrianCamelCalfNeckAndHead(fg, 10.2, by, 15.6, by - 2.8 - breath * 0.2, {
    earFlick,
    blink,
    chew,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelBactrianCalfFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = CAMEL_BACTRIAN_PAL;
  const sub = frame % 8;
  const second = frame >= 8;

  let by = 13.8;
  let stretch = 0;
  let frX = 9; let frY = 20;
  let ffX = 13; let ffY = 20;
  let nrX = 8; let nrY = 20;
  let nfX = 12; let nfY = 20;
  let hx = 16.4; let hy = 11.8;

  if (sub === 0) {
    by = 14.3; frX = 10; nrX = 9; ffX = 12; ffY = 19; nfX = 13; nfY = 19; hx = 16.0; hy = 12.2;
  } else if (sub === 1) {
    by = 13.5; stretch = 0.4; frX = 6; nrX = 5; ffX = 15; ffY = 18; nfX = 14; nfY = 19; hx = 16.6; hy = 11.6;
  } else if (sub === 2 || sub === 3) {
    by = sub === 3 ? 12.8 : 13.0; stretch = 0.65;
    frX = sub === 3 ? 5 : 6; frY = 18; nrX = 6; nrY = 19;
    ffX = 16; ffY = 18; nfX = 15; nfY = 19; hx = 16.7; hy = 11.4;
  } else if (sub === 4) {
    by = 13.5; stretch = 0.4; frX = 6; frY = 19; nrX = 7; nrY = 19;
    ffX = 15; ffY = 20; nfX = 14; nfY = 20; hx = 16.4; hy = 11.9;
  } else if (sub === 5) {
    by = 14.1; frX = 8; frY = 19; nrX = 9; nrY = 19;
    ffX = 14; ffY = 20; nfX = 13; nfY = 20; hx = 16.2; hy = 12.2;
  } else {
    by = 14.4; frX = 10; nrX = 9; ffX = 12; nfX = 11; hx = 16.0; hy = 12.3;
  }

  const drawLeg = (hipX: number, fx: number, fy: number, far: boolean, front: boolean) => {
    fg.line(hipX, Math.round(by + 2), fx, fy - 1, far ? p.dark : p.mid);
    if (!far) fg.set(hipX, Math.round(by + 2), front ? p.mane : p.dark);
    fg.set(fx, fy, p.hoof);
  };

  drawLeg(9, frX, frY, true, false);
  drawLeg(13, ffX, ffY, true, true);

  const tailY = Math.round(by + 2 + (sub === 2 || sub === 3 ? -1 : 0));
  fg.line(6, Math.round(by + 1), 4, tailY, p.dark);
  fg.set(4, tailY, p.tuft);

  drawBactrianCamelCalfBodyAndHumps(fg, 10.2, by, { stretch });

  drawLeg(8, nrX, nrY, false, false);
  drawLeg(12, nfX, nfY, false, true);

  drawBactrianCamelCalfNeckAndHead(fg, 10.2, by, hx, hy, {
    dipY: 0,
    earBack: true,
    blink: second && sub === 3,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalCamelBactrianCalfDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(24, 24);
  const p = CAMEL_BACTRIAN_PAL;
  const by = 14.2;

  [9, 13].forEach((x) => {
    fg.line(x, Math.round(by + 2), x, 19, p.dark);
    fg.set(x, 20, p.hoof);
  });
  fg.line(6, Math.round(by + 1), 5, Math.round(by + 3), p.dark);
  fg.set(5, Math.round(by + 3), p.tuft);

  drawBactrianCamelCalfBodyAndHumps(fg, 10.2, by);

  [8, 12].forEach((x, idx) => {
    fg.line(x, Math.round(by + 2), x, 19, p.mid);
    fg.set(x, Math.round(by + 2), idx === 1 ? p.mane : p.dark);
    fg.set(x, 20, p.hoof);
  });

  let hx = 15.6;
  let hy = 10.8;
  let dipY = 1.5;
  let chew = 0;
  let blink = false;

  if (frame === 1) {
    hx = 16.0; hy = 13.0; dipY = 2;
  } else if (frame === 2) {
    hx = 16.4; hy = 15.8; dipY = 3;
  } else if (frame >= 3 && frame <= 8) {
    hx = 16.7;
    hy = frame === 5 || frame === 7 ? 17.8 : 18.5;
    dipY = 4;
    chew = frame === 4 || frame === 6 ? 1 : 0;
    blink = frame === 6;
  } else if (frame === 9 || frame === 10) {
    hx = 16.0; hy = frame === 9 ? 15.2 : 12.6; dipY = frame === 9 ? 3 : 2;
  } else if (frame === 11 || frame === 12) {
    chew = frame === 11 ? 1 : 0;
    blink = frame === 12;
  } else if (frame === 15) {
    blink = true;
  }

  drawBactrianCamelCalfNeckAndHead(fg, 10.2, by, hx, hy, {
    dipY,
    chew,
    blink,
  });

  fg.outline(p.outline);
  return fg.toCanvas();
}

export const CAMEL_BACTRIAN_CALF_ITEMS: SpriteAssetDef[] = [
  { name: 'animal_camel_bactrian_calf_idle_4x4', label: 'Bactrian Camel Calf — Idle (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalCamelBactrianCalfIdle },
  { name: 'animal_camel_bactrian_calf_roam_4x4', label: 'Bactrian Camel Calf — Roam Walk (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalCamelBactrianCalfRoam },
  { name: 'animal_camel_bactrian_calf_graze_4x4', label: 'Bactrian Camel Calf — Graze (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalCamelBactrianCalfGraze },
  { name: 'animal_camel_bactrian_calf_rest_4x4', label: 'Bactrian Camel Calf — Rest Kneeling (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalCamelBactrianCalfRest },
  { name: 'animal_camel_bactrian_calf_flee_4x4', label: 'Bactrian Camel Calf — Flee Run (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalCamelBactrianCalfFlee },
  { name: 'animal_camel_bactrian_calf_drink_4x4', label: 'Bactrian Camel Calf — Drink Sip (4×4)', cellW: 24, cellH: 24, animated: true, fn: drawAnimalCamelBactrianCalfDrink },
];

// ----------------------------------------------------------------------------
// 4) SCORPION NYMPH (16×16, paler amber carapace, stubby pincers, compact tail)
// ----------------------------------------------------------------------------

const SCORPION_NYMPH_PAL = {
  outline: hex('#241510'),
  dark: hex('#854b27'),
  mid: hex('#b86f3b'),
  lit: hex('#dba05e'),
  stinger: hex('#ebba52'),
  eye: hex('#170f0c'),
};

function drawScorpionNymphLegs(
  fg: PixelGrid,
  offsets: [number, number, number] = [0, 0, 0],
  lift: [number, number, number] = [0, 0, 0]
): void {
  const p = SCORPION_NYMPH_PAL;
  const anchors = [6, 8, 10];
  for (let i = 0; i < 3; i++) {
    const hipX = anchors[i];
    const footX = hipX - 1 + offsets[i];
    const footY = 13 + lift[i];
    fg.set(hipX, 12 + lift[i], p.dark);
    fg.set(footX, footY, p.dark);
  }
}

function drawScorpionNymphBody(fg: PixelGrid, bx: number, by: number): void {
  const p = SCORPION_NYMPH_PAL;
  const rx = Math.round(bx);
  const ry = Math.round(by);
  // Shorter oval pale-amber nymph carapace
  fg.ellipse(bx, by, 2.3, 1.15, p.mid);
  fg.set(rx - 1, ry - 1, p.lit);
  fg.set(rx, ry - 1, p.dark);
  fg.set(rx + 1, ry - 1, p.eye);
}

function drawScorpionNymphPincers(
  fg: PixelGrid,
  mode:
    | 'ready'
    | 'twitchFar'
    | 'twitchNear'
    | 'feedPull'
    | 'feedMouth'
    | 'rest'
    | 'flee'
    | 'drinkDip'
    | 'attackBrace',
  bx = 7.8,
  by = 10.6
): void {
  const p = SCORPION_NYMPH_PAL;
  const ox = Math.round(bx + 1.8); // 10
  const oy = Math.round(by); // 11

  if (mode === 'feedPull' || mode === 'feedMouth' || mode === 'drinkDip') {
    const inX = mode === 'feedMouth' ? 0 : 1;
    fg.set(ox, oy - 1, p.lit);
    fg.set(ox + inX, oy - 1, p.mid);
    fg.set(ox, oy + 1, p.lit);
    fg.set(ox + inX, oy + 1, p.dark);
  } else if (mode === 'rest') {
    fg.set(ox, oy - 1, p.mid);
    fg.set(ox + 1, oy - 1, p.dark);
    fg.set(ox, oy + 1, p.mid);
    fg.set(ox + 1, oy + 1, p.dark);
  } else if (mode === 'flee') {
    fg.set(ox, oy - 1, p.lit);
    fg.set(ox + 1, oy - 1, p.mid);
    fg.set(ox, oy + 1, p.lit);
    fg.set(ox + 1, oy + 1, p.dark);
  } else if (mode === 'attackBrace') {
    fg.set(ox, oy - 1, p.lit);
    fg.set(ox + 1, oy - 2, p.mid);
    fg.set(ox, oy + 1, p.lit);
    fg.set(ox + 1, oy + 1, p.dark);
  } else {
    // Shorter stubby nymph pincers
    const farDy = mode === 'twitchFar' ? -1 : 0;
    const nearDy = mode === 'twitchNear' ? -1 : 0;
    fg.set(ox, oy - 1, p.lit);
    fg.set(ox + 1, oy - 2 + farDy, p.mid);
    fg.set(ox + 2, oy - 2 + farDy, p.dark);

    fg.set(ox, oy + 1, p.lit);
    fg.set(ox + 1, oy + 1 + nearDy, p.mid);
    fg.set(ox + 2, oy + 1 + nearDy, p.dark);
  }
}

function drawScorpionNymphTail(
  fg: PixelGrid,
  pts: Array<[number, number]>,
  stinger: [number, number]
): void {
  const p = SCORPION_NYMPH_PAL;
  for (let i = 0; i < pts.length - 1; i++) {
    const col = i === 0 ? p.dark : i === pts.length - 2 ? p.lit : p.mid;
    fg.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], col);
  }
  const tip = pts[pts.length - 1];
  fg.set(tip[0], tip[1], p.lit);
  fg.set(stinger[0], stinger[1], p.stinger);
}

function drawAnimalScorpionNymphIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  drawScorpionNymphLegs(fg);
  const pincerMode =
    frame === 3 || frame === 4
      ? 'twitchNear'
      : frame === 12 || frame === 13
        ? 'twitchFar'
        : 'ready';
  drawScorpionNymphPincers(fg, pincerMode);
  drawScorpionNymphBody(fg, 7.8, 10.6);

  const tailAdj = frame >= 7 && frame <= 10 ? 1 : 0;
  drawScorpionNymphTail(
    fg,
    [
      [5, 10],
      [4, 8],
      [6 + tailAdj, 6],
    ],
    [7 + tailAdj, 7]
  );

  fg.outline(SCORPION_NYMPH_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalScorpionNymphRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const step = frame % 4;
  const sway = frame % 8 >= 2 && frame % 8 <= 5 ? -1 : 0;
  const bob = step === 1 || step === 3 ? -1 : 0;

  if (step === 0) {
    drawScorpionNymphLegs(fg, [0, 0, 0], [-1, 0, -1]);
  } else if (step === 1) {
    drawScorpionNymphLegs(fg, [1, -1, 1], [0, -1, 0]);
  } else if (step === 2) {
    drawScorpionNymphLegs(fg, [0, 0, 0], [0, -1, 0]);
  } else {
    drawScorpionNymphLegs(fg, [-1, 1, -1], [-1, 0, -1]);
  }

  drawScorpionNymphPincers(fg, step === 2 ? 'twitchFar' : 'ready');
  drawScorpionNymphBody(fg, 7.8, 10.6);

  drawScorpionNymphTail(
    fg,
    [
      [5, 10],
      [4, 8 + bob],
      [6 + (sway < 0 ? 1 : 0), 6 + bob],
    ],
    [7 + (sway < 0 ? 1 : 0), 7 + bob]
  );

  fg.outline(SCORPION_NYMPH_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalScorpionNymphFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  drawScorpionNymphLegs(fg);
  const lowDip = frame >= 3 && frame <= 8 ? 0.4 : 0;
  let mode: 'ready' | 'feedPull' | 'feedMouth' = 'ready';
  if (frame === 1 || frame === 2 || frame === 9 || frame === 10) mode = 'feedPull';
  else if (frame >= 3 && frame <= 8) mode = 'feedMouth';

  drawScorpionNymphPincers(fg, mode, 7.8, 10.6 + lowDip);
  drawScorpionNymphBody(fg, 7.8, 10.6 + lowDip);

  const tailRelax = frame >= 3 && frame <= 8 ? 1 : 0;
  drawScorpionNymphTail(
    fg,
    [
      [5, 10],
      [4, 8 + tailRelax],
      [6, 6 + tailRelax],
    ],
    [7, 7 + tailRelax]
  );

  fg.outline(SCORPION_NYMPH_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalScorpionNymphRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const p = SCORPION_NYMPH_PAL;
  const breath = frame >= 5 && frame <= 10 ? 0.35 : 0;

  [6, 8, 10].forEach((lx) => {
    fg.set(lx - 1, 13, p.dark);
  });

  drawScorpionNymphPincers(fg, 'rest', 7.8, 11.4);
  drawScorpionNymphBody(fg, 7.8, 11.4 + breath * 0.2);

  drawScorpionNymphTail(
    fg,
    [
      [5, 11],
      [4, 9],
      [6, 8],
    ],
    [7, 9]
  );

  fg.outline(p.outline);
  return fg.toCanvas();
}

function drawAnimalScorpionNymphFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const fast = frame % 2;
  const sub = frame % 4;
  const dartX = sub === 1 || sub === 2 ? 0.5 : 0;

  if (fast === 0) {
    drawScorpionNymphLegs(fg, [-1, 1, -1], [-1, 0, -1]);
  } else {
    drawScorpionNymphLegs(fg, [1, -1, 1], [0, -1, 0]);
  }

  drawScorpionNymphPincers(fg, 'flee', 7.8 + dartX, 11.3);
  drawScorpionNymphBody(fg, 7.8 + dartX, 11.3);

  const tailBob = fast === 0 ? 0 : -1;
  drawScorpionNymphTail(
    fg,
    [
      [5, 11],
      [3, 9],
      [5, 7 + tailBob],
    ],
    [6, 8 + tailBob]
  );

  fg.outline(SCORPION_NYMPH_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalScorpionNymphAttack(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  drawScorpionNymphLegs(fg);

  let bx = 7.8;
  let pts: Array<[number, number]> = [
    [5, 10],
    [4, 8],
    [6, 6],
  ];
  let stinger: [number, number] = [7, 7];
  let pincerMode: 'ready' | 'attackBrace' = 'ready';

  if (frame === 1) {
    bx = 7.4; pts = [[5, 10], [3, 8], [5, 5]]; stinger = [6, 5]; pincerMode = 'attackBrace';
  } else if (frame === 2 || frame === 3) {
    bx = 7.2; pts = [[5, 10], [3, 7], [4, 4]]; stinger = [5, 4]; pincerMode = 'attackBrace';
  } else if (frame === 4) {
    bx = 8.2; pts = [[6, 10], [6, 7], [9, 5]]; stinger = [10, 6]; pincerMode = 'attackBrace';
  } else if (frame === 5) {
    bx = 8.5; pts = [[6, 10], [7, 7], [11, 6]]; stinger = [12, 7]; pincerMode = 'attackBrace';
  } else if (frame === 6) {
    bx = 8.3; pts = [[6, 10], [7, 7], [10, 6]]; stinger = [11, 7]; pincerMode = 'attackBrace';
  } else if (frame === 7) {
    bx = 8.0; pts = [[6, 10], [5, 7], [8, 5]]; stinger = [9, 6]; pincerMode = 'attackBrace';
  } else if (frame === 8) {
    bx = 7.8; pts = [[5, 10], [4, 8], [7, 6]]; stinger = [8, 7]; pincerMode = 'attackBrace';
  } else if (frame === 9 || frame === 10) {
    pts = [[5, 10], [4, 8], [7, 6]]; stinger = [8, 7];
  } else if (frame === 11 || frame === 12) {
    pts = [[5, 10], [4, 8], [6, 6]]; stinger = [7, 6];
  }

  drawScorpionNymphPincers(fg, pincerMode, bx, 10.6);
  drawScorpionNymphBody(fg, bx, 10.6);
  drawScorpionNymphTail(fg, pts, stinger);

  fg.outline(SCORPION_NYMPH_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalScorpionNymphDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  // Dry-ground drink sequence: legs planted at y = 13, lower head/mouthparts toward ground surface
  drawScorpionNymphLegs(fg);
  const dipping = frame >= 2 && frame <= 9;
  const by = dipping ? 11.4 : 10.6;
  const mode = dipping ? 'drinkDip' : frame === 1 || frame === 10 ? 'feedPull' : 'ready';

  drawScorpionNymphPincers(fg, mode, 7.8, by);
  drawScorpionNymphBody(fg, 7.8, by);

  const tailDrop = dipping ? 1 : 0;
  drawScorpionNymphTail(
    fg,
    [
      [5, 10 + tailDrop],
      [4, 8 + tailDrop],
      [6, 6 + tailDrop],
    ],
    [7, 7 + tailDrop]
  );

  fg.outline(SCORPION_NYMPH_PAL.outline);
  return fg.toCanvas();
}

export const SCORPION_NYMPH_ITEMS: SpriteAssetDef[] = [
  { name: 'animal_scorpion_nymph_idle_4x4', label: 'Scorpion Nymph — Idle (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalScorpionNymphIdle },
  { name: 'animal_scorpion_nymph_roam_4x4', label: 'Scorpion Nymph — Roam (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalScorpionNymphRoam },
  { name: 'animal_scorpion_nymph_feed_4x4', label: 'Scorpion Nymph — Feed (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalScorpionNymphFeed },
  { name: 'animal_scorpion_nymph_rest_4x4', label: 'Scorpion Nymph — Rest (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalScorpionNymphRest },
  { name: 'animal_scorpion_nymph_flee_4x4', label: 'Scorpion Nymph — Flee (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalScorpionNymphFlee },
  { name: 'animal_scorpion_nymph_attack_4x4', label: 'Scorpion Nymph — Attack Sting (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalScorpionNymphAttack },
  { name: 'animal_scorpion_nymph_drink_4x4', label: 'Scorpion Nymph — Drink Sip (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalScorpionNymphDrink },
];

// =============================================================================
// PENGUIN CHICK (16x16, 4x4) — Fluffy gray-silver down puffball + pale face mask
// =============================================================================

const PENGUIN_CHICK_PAL = {
  outline: hex('#161a24'),
  dark: hex('#3b4661'),
  downDark: hex('#566487'),
  downMid: hex('#7e8ca3'),
  downLit: hex('#aab6cc'),
  belly: hex('#f2f6fa'),
  bellyShade: hex('#cdd9e6'),
  beak: hex('#f09432'),
  eye: hex('#11141c'),
};

function drawPenguinChickFeet(fg: PixelGrid, lx: number, ly: number, rx: number, ry: number): void {
  fg.set(lx, ly, PENGUIN_CHICK_PAL.beak);
  fg.set(rx, ry, PENGUIN_CHICK_PAL.beak);
}

function drawPenguinChickBody(
  fg: PixelGrid,
  bx: number,
  by: number,
  opts?: { inhale?: boolean; gulp?: boolean; lean?: boolean; squash?: boolean }
): void {
  const rx = opts?.squash ? 2.6 : 2.35;
  const ry = opts?.squash ? 1.9 : 2.25;
  fg.ellipse(bx, by, rx, ry, PENGUIN_CHICK_PAL.downMid);
  fg.ellipse(bx - 0.3, by - 0.8, rx - 0.6, ry * 0.55, PENGUIN_CHICK_PAL.downLit);
  fg.ellipse(bx + 0.4, by + 0.5, 1.5, ry * 0.68, PENGUIN_CHICK_PAL.belly);
  fg.set(Math.round(bx + 0.4), Math.round(by + ry - 0.5), PENGUIN_CHICK_PAL.bellyShade);
  if (opts?.inhale) {
    fg.set(Math.round(bx + 2), Math.round(by), PENGUIN_CHICK_PAL.belly);
  }
  if (opts?.gulp) {
    fg.set(Math.round(bx + 1.4), Math.round(by - 1.5), PENGUIN_CHICK_PAL.belly);
  }

  // Tiny stubby fuzzy wing buds tucked against sides
  const bxi = Math.round(bx);
  const byi = Math.round(by);
  if (opts?.lean) {
    fg.set(bxi - 2, byi, PENGUIN_CHICK_PAL.dark);
    fg.set(bxi - 3, byi + 1, PENGUIN_CHICK_PAL.dark);
  } else {
    fg.set(bxi - 2, byi, PENGUIN_CHICK_PAL.dark);
    fg.set(bxi - 2, byi + 1, PENGUIN_CHICK_PAL.downDark);
    fg.set(bxi + 2, byi, PENGUIN_CHICK_PAL.dark);
  }
}

function drawPenguinChickHead(
  fg: PixelGrid,
  hx: number,
  hy: number,
  opts?: { blink?: boolean; beakX?: number; beakY?: number; sleeping?: boolean }
): void {
  const rx = Math.round(hx);
  const ry = Math.round(hy);
  fg.ellipse(rx, ry, 1.85, 1.65, PENGUIN_CHICK_PAL.downDark);
  fg.set(rx - 1, ry - 1, PENGUIN_CHICK_PAL.downMid);
  fg.set(rx, ry - 1, PENGUIN_CHICK_PAL.downMid);
  // Iconic pale down face patch around cheek & eye
  fg.set(rx + 1, ry, PENGUIN_CHICK_PAL.belly);
  fg.set(rx + 1, ry + 1, PENGUIN_CHICK_PAL.belly);
  fg.set(rx, ry + 1, PENGUIN_CHICK_PAL.bellyShade);

  // Expressive eye
  const eyeCol = opts?.sleeping || opts?.blink ? PENGUIN_CHICK_PAL.dark : PENGUIN_CHICK_PAL.eye;
  fg.set(rx + 1, ry, eyeCol);

  // Stubby 1px chick bill kept strictly connected to head
  const bx = opts?.beakX ?? rx + 2;
  const by = opts?.beakY ?? ry;
  if (by > ry) {
    fg.set(bx - 1, by, PENGUIN_CHICK_PAL.downDark);
  } else if (by < ry) {
    fg.set(bx - 1, by + 1, PENGUIN_CHICK_PAL.downDark);
  }
  fg.set(bx, by, PENGUIN_CHICK_PAL.beak);
}

function drawAnimalPenguinChickIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const tilt = frame >= 8 && frame <= 12 ? 1 : 0;
  const blink = frame === 3 || frame === 4 || frame === 15;
  const inhale = frame >= 5 && frame <= 9;

  drawPenguinChickFeet(fg, 6, 13, 9, 13);
  drawPenguinChickBody(fg, 7.8, 10.2, { inhale });
  drawPenguinChickHead(fg, 8, 7 + tilt, { blink });

  fg.outline(PENGUIN_CHICK_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalPenguinChickRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  // Rapid cute chick waddle (8-frame stride x2 across 16 frames)
  const step = frame % 8;
  const tilt = step < 4 ? -1 : 1;
  const bob = step === 1 || step === 2 || step === 5 || step === 6 ? -1 : 0;
  const swayX = step === 1 || step === 2 ? -0.4 : step === 5 || step === 6 ? 0.4 : 0;
  const blink = frame === 11;

  drawPenguinChickFeet(fg, 6, step < 4 ? 12 : 13, 9, step < 4 ? 13 : 12);

  const bx = 7.8 + swayX;
  const by = 10.2 + bob;
  drawPenguinChickBody(fg, bx, by);

  // Little balancing wing buds
  const bxi = Math.round(bx);
  const byi = Math.round(by);
  fg.set(bxi - 3, byi + (tilt < 0 ? -1 : 0), PENGUIN_CHICK_PAL.dark);
  fg.set(bxi + 3, byi + (tilt > 0 ? -1 : 0), PENGUIN_CHICK_PAL.dark);

  drawPenguinChickHead(fg, Math.round(bx), 7 + bob, { blink });

  fg.outline(PENGUIN_CHICK_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalPenguinChickSlide(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  // Chubby down chick belly slide centered in cell, trailing feet, wing buds out
  const kick = Math.floor(frame / 2) % 2;
  const glideBob = frame % 8 >= 2 && frame % 8 <= 5 ? -1 : 0;
  const blink = frame === 7 || frame === 14;

  // Trailing feet
  fg.set(3, 11 + glideBob + (kick ? 0 : -1), PENGUIN_CHICK_PAL.beak);
  fg.set(4, 11 + glideBob + (kick ? 1 : 0), PENGUIN_CHICK_PAL.beak);

  const by = 10.3 + glideBob;
  fg.ellipse(7.2, by, 3.0, 1.7, PENGUIN_CHICK_PAL.downMid);
  fg.ellipse(6.8, by - 0.5, 2.2, 0.9, PENGUIN_CHICK_PAL.downLit);
  fg.line(5, Math.round(by + 1.5), 9, Math.round(by + 1.5), PENGUIN_CHICK_PAL.belly);
  fg.set(7, Math.round(by + 1.5), PENGUIN_CHICK_PAL.bellyShade);

  // Stubby flipper out for balance
  fg.set(6, Math.round(by), PENGUIN_CHICK_PAL.dark);
  fg.set(5, Math.round(by) + (kick ? 1 : 0), PENGUIN_CHICK_PAL.dark);

  // Round fuzzy chick head peeking forward
  drawPenguinChickHead(fg, 10, 9 + glideBob, { blink, beakX: 12, beakY: 9 + glideBob });

  fg.outline(PENGUIN_CHICK_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalPenguinChickFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  // Feet planted at y=13; dip stubby beak low, lift head & swallow cleanly
  let hx = 8;
  let hy = 7;
  let bx = 7.8;
  let by = 10.2;
  let beakX = 10;
  let beakY = 7;
  let gulp = false;
  let blink = false;
  let lean = false;

  if (frame === 1) {
    hx = 9; hy = 8; bx = 8.1; by = 10.4; beakX = 11; beakY = 8;
  } else if (frame === 2) {
    hx = 9; hy = 9; bx = 8.3; by = 10.6; beakX = 12; beakY = 9; lean = true;
  } else if (frame === 3 || frame === 5) {
    hx = 10; hy = 9; bx = 8.4; by = 10.7; beakX = 12; beakY = 10; lean = true;
  } else if (frame === 4) {
    hx = 10; hy = 10; bx = 8.5; by = 10.8; beakX = 12; beakY = 11; lean = true;
  } else if (frame === 6) {
    hx = 9; hy = 8; bx = 8.1; by = 10.4; beakX = 11; beakY = 8;
  } else if (frame === 7) {
    hx = 8; hy = 7; bx = 7.9; by = 10.2; beakX = 10; beakY = 7;
  } else if (frame === 8 || frame === 11) {
    hx = 8; hy = 6; beakX = 10; beakY = 6;
  } else if (frame === 9 || frame === 10) {
    hx = 8; hy = 6; beakX = 10; beakY = 5; gulp = true; blink = frame === 10;
  } else if (frame === 12) {
    hx = 8; hy = 7; beakX = 10; beakY = 6;
  } else if (frame === 15) {
    blink = true;
  }

  drawPenguinChickFeet(fg, 6, 13, 9, 13);
  drawPenguinChickBody(fg, bx, by, { gulp, lean });
  drawPenguinChickHead(fg, hx, hy, { blink, beakX, beakY });

  fg.outline(PENGUIN_CHICK_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalPenguinChickRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  // Settled fuzzy down puffball at y=13
  const inhale = frame >= 4 && frame <= 10;
  const blink = (frame >= 5 && frame <= 7) || frame >= 13;

  drawPenguinChickBody(fg, 8, 10.9, { squash: true, inhale });
  // Tucked feet visible at y=13
  drawPenguinChickFeet(fg, 6, 13, 10, 13);
  // Head nestled low into down shoulders
  drawPenguinChickHead(fg, 8, 8, { blink, sleeping: blink });

  fg.outline(PENGUIN_CHICK_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalPenguinChickFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  // Frantic baby scurry with flapping wing buds
  const step = frame % 4;
  const bob = step === 1 || step === 3 ? -1 : 0;

  const by = 10.1 + bob * 0.5;
  drawPenguinChickBody(fg, 8.0, by, { lean: true });

  // Flapping little wing buds out wide
  const fy = Math.round(by) - 1;
  if (step < 2) {
    fg.set(5, fy, PENGUIN_CHICK_PAL.dark);
    fg.set(4, fy, PENGUIN_CHICK_PAL.downDark);
    fg.set(11, fy + 1, PENGUIN_CHICK_PAL.dark);
  } else {
    fg.set(5, fy + 1, PENGUIN_CHICK_PAL.dark);
    fg.set(11, fy, PENGUIN_CHICK_PAL.dark);
    fg.set(12, fy, PENGUIN_CHICK_PAL.downDark);
  }

  // Quick scurry steps anchored at y=13
  if (step === 0) {
    drawPenguinChickFeet(fg, 6, 13, 10, 12);
  } else if (step === 1) {
    drawPenguinChickFeet(fg, 7, 12, 9, 13);
  } else if (step === 2) {
    drawPenguinChickFeet(fg, 6, 12, 9, 13);
  } else {
    drawPenguinChickFeet(fg, 6, 13, 9, 12);
  }

  drawPenguinChickHead(fg, 9, 7, { blink: frame === 11, beakX: 11, beakY: 7 });

  fg.outline(PENGUIN_CHICK_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalPenguinChickSwim(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  // Compact fuzzy swim centered around y=8.4 with 8-frame wing-bud stroke
  const sub = frame % 8;
  const wave = Math.sin((sub / 8) * Math.PI * 2);
  const bodyY = Math.round(8.3 + wave * 0.5);
  const footKick = sub % 4 < 2 ? 0 : 1;
  const blink = frame === 11;

  // Trailing webbed feet
  fg.set(3, bodyY, PENGUIN_CHICK_PAL.beak);
  fg.set(3, bodyY + (footKick ? 0 : 1), PENGUIN_CHICK_PAL.beak);
  fg.set(4, bodyY + (footKick ? 0 : 1), PENGUIN_CHICK_PAL.beak);

  // Compact horizontal chick body
  fg.ellipse(7.3, bodyY, 2.9, 1.55, PENGUIN_CHICK_PAL.downMid);
  fg.ellipse(7.0, bodyY - 0.5, 2.1, 0.85, PENGUIN_CHICK_PAL.downLit);
  fg.line(5, bodyY + 1, 9, bodyY + 1, PENGUIN_CHICK_PAL.belly);
  fg.set(7, bodyY + 1, PENGUIN_CHICK_PAL.bellyShade);

  // Forward round chick head
  drawPenguinChickHead(fg, 10, bodyY, { blink, beakX: 13, beakY: bodyY });

  // Stubby 8-frame flipper stroke
  if (sub === 0) {
    fg.set(9, bodyY - 2, PENGUIN_CHICK_PAL.dark);
  } else if (sub === 1) {
    fg.set(9, bodyY - 1, PENGUIN_CHICK_PAL.dark);
  } else if (sub === 2 || sub === 3) {
    fg.set(8, bodyY + 2, PENGUIN_CHICK_PAL.dark);
    fg.set(7, bodyY + 2, PENGUIN_CHICK_PAL.downDark);
  } else if (sub === 4) {
    fg.set(6, bodyY + 2, PENGUIN_CHICK_PAL.dark);
  } else if (sub === 5) {
    fg.set(6, bodyY - 2, PENGUIN_CHICK_PAL.dark);
  } else if (sub === 6 || sub === 7) {
    fg.set(7, bodyY - 2, PENGUIN_CHICK_PAL.dark);
    fg.set(8, bodyY - 2, PENGUIN_CHICK_PAL.downDark);
  }

  fg.outline(PENGUIN_CHICK_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalPenguinChickDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  // Dry-ground drink sequence: feet planted at y=13, bend down toward ground surface, then tilt up to sip
  let hx = 8;
  let hy = 7;
  let bx = 7.8;
  let by = 10.2;
  let beakX = 10;
  let beakY = 7;
  let gulp = false;
  let blink = false;
  let lean = false;

  if (frame === 1) {
    hx = 9; hy = 8; bx = 8.1; by = 10.4; beakX = 11; beakY = 9;
  } else if (frame >= 2 && frame <= 6) {
    // Low dry-ground dip with sipping motion on frames 3..5
    hx = 10;
    hy = frame === 4 ? 10 : 9;
    bx = 8.4;
    by = 10.7;
    beakX = 12;
    beakY = frame === 4 ? 12 : 11;
    lean = true;
    blink = frame === 5;
  } else if (frame === 7) {
    hx = 9; hy = 8; bx = 8.1; by = 10.4; beakX = 11; beakY = 8;
  } else if (frame >= 8 && frame <= 11) {
    // Tipping stubby bill up to swallow water
    hx = 8;
    hy = 6;
    beakX = 10;
    beakY = frame === 9 || frame === 10 ? 5 : 6;
    gulp = frame === 9 || frame === 10;
    blink = frame === 10;
  } else if (frame === 12 || frame === 13) {
    hx = 8; hy = 7; beakX = 10; beakY = 7;
  } else if (frame === 15) {
    blink = true;
  }

  drawPenguinChickFeet(fg, 6, 13, 9, 13);
  drawPenguinChickBody(fg, bx, by, { gulp, lean });
  drawPenguinChickHead(fg, hx, hy, { blink, beakX, beakY });

  fg.outline(PENGUIN_CHICK_PAL.outline);
  return fg.toCanvas();
}

export const PENGUIN_CHICK_ITEMS: SpriteAssetDef[] = [
  { name: 'animal_penguin_chick_idle_4x4', label: 'Penguin Chick — Idle (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalPenguinChickIdle },
  { name: 'animal_penguin_chick_roam_4x4', label: 'Penguin Chick — Roam Waddle (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalPenguinChickRoam },
  { name: 'animal_penguin_chick_slide_4x4', label: 'Penguin Chick — Slide (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalPenguinChickSlide },
  { name: 'animal_penguin_chick_feed_4x4', label: 'Penguin Chick — Feed (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalPenguinChickFeed },
  { name: 'animal_penguin_chick_rest_4x4', label: 'Penguin Chick — Rest (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalPenguinChickRest },
  { name: 'animal_penguin_chick_flee_4x4', label: 'Penguin Chick — Flee Scurry (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalPenguinChickFlee },
  { name: 'animal_penguin_chick_swim_4x4', label: 'Penguin Chick — Swim (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalPenguinChickSwim },
  { name: 'animal_penguin_chick_drink_4x4', label: 'Penguin Chick — Drink (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalPenguinChickDrink },
];

// =============================================================================
// SNOW FOX KIT (16x16, 4x4) — Soft blue-gray puppy down, stubby muzzle & tail
// =============================================================================

const SNOW_FOX_KIT_PAL = {
  outline: hex('#1d2638'),
  paw: hex('#617494'),
  dark: hex('#8ea4c4'),
  downMid: hex('#b8c8e0'),
  mid: hex('#dce6f5'),
  lit: hex('#f7faff'),
  nose: hex('#1b202b'),
  eye: hex('#121620'),
};

type KitEarPose = 'alert' | 'twitch' | 'forward' | 'pinned' | 'relaxed';

function drawSnowFoxKitLeg(
  fg: PixelGrid,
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
  fg.line(hx, hy, px, py, far ? SNOW_FOX_KIT_PAL.dark : SNOW_FOX_KIT_PAL.mid);
  fg.set(px, py, SNOW_FOX_KIT_PAL.paw);
}

function drawSnowFoxKitTail(
  fg: PixelGrid,
  rumpX: number,
  rumpY: number,
  mode: 'low' | 'flick' | 'stream' | 'high' | 'dive',
  dy = 0
): void {
  const rx = Math.round(rumpX);
  const ry = Math.round(rumpY);

  if (mode === 'high') {
    fg.set(rx, ry, SNOW_FOX_KIT_PAL.mid);
    fg.set(rx - 1, ry - 1, SNOW_FOX_KIT_PAL.lit);
    fg.set(rx - 2, ry - 1, SNOW_FOX_KIT_PAL.lit);
    fg.set(rx - 2, ry - 2, SNOW_FOX_KIT_PAL.mid);
    return;
  }
  if (mode === 'dive') {
    fg.set(rx, ry, SNOW_FOX_KIT_PAL.mid);
    fg.set(rx - 1, ry - 1, SNOW_FOX_KIT_PAL.lit);
    fg.set(rx - 1, ry - 2, SNOW_FOX_KIT_PAL.mid);
    fg.set(rx - 2, ry - 2, SNOW_FOX_KIT_PAL.lit);
    return;
  }
  if (mode === 'stream') {
    fg.set(rx, ry, SNOW_FOX_KIT_PAL.mid);
    fg.set(rx - 1, ry, SNOW_FOX_KIT_PAL.lit);
    fg.set(Math.max(2, rx - 2), ry, SNOW_FOX_KIT_PAL.lit);
    fg.set(Math.max(2, rx - 2), ry + 1, SNOW_FOX_KIT_PAL.downMid);
    return;
  }

  // Shorter fluffy puppy puff-tail
  const tipDy = mode === 'flick' ? -1 : dy;
  fg.set(rx, ry, SNOW_FOX_KIT_PAL.mid);
  fg.set(rx - 1, ry, SNOW_FOX_KIT_PAL.lit);
  fg.set(rx - 1, ry + 1, SNOW_FOX_KIT_PAL.downMid);
  fg.set(rx - 2, ry + tipDy, SNOW_FOX_KIT_PAL.lit);
  fg.set(rx - 2, ry + 1 + tipDy, SNOW_FOX_KIT_PAL.paw);
}

function drawSnowFoxKitBody(
  fg: PixelGrid,
  bx: number,
  by: number,
  opts?: { compact?: boolean; stretch?: boolean; chestPuff?: boolean }
): void {
  const rx = opts?.stretch ? 2.5 : opts?.compact ? 2.0 : 2.15;
  const ry = opts?.stretch ? 1.15 : 1.35;
  fg.ellipse(bx, by, rx, ry, SNOW_FOX_KIT_PAL.downMid);
  fg.ellipse(bx, by - 0.5, rx - 0.4, 0.75, SNOW_FOX_KIT_PAL.mid);
  fg.line(
    Math.round(bx - rx + 1),
    Math.round(by + 1),
    Math.round(bx + rx - 1),
    Math.round(by + 1),
    SNOW_FOX_KIT_PAL.dark
  );
  fg.set(Math.round(bx + rx - 0.3), Math.round(by), SNOW_FOX_KIT_PAL.lit);
  if (opts?.chestPuff) {
    fg.set(Math.round(bx + rx), Math.round(by), SNOW_FOX_KIT_PAL.lit);
  }
}

function drawSnowFoxKitHead(
  fg: PixelGrid,
  hx: number,
  hy: number,
  opts?: { ear?: KitEarPose; blink?: boolean; bite?: boolean; tiltDown?: boolean }
): void {
  const rx = Math.round(hx);
  const ry = Math.round(hy);
  const ear = opts?.ear ?? 'alert';

  if (opts?.tiltDown) {
    fg.ellipse(rx, ry, 1.75, 1.45, SNOW_FOX_KIT_PAL.mid);
    fg.set(rx - 1, ry + 1, SNOW_FOX_KIT_PAL.lit);
    fg.set(rx, ry + 1, SNOW_FOX_KIT_PAL.lit);
    // Short stubby puppy nose tilted down
    fg.set(rx + 1, ry + 1, SNOW_FOX_KIT_PAL.lit);
    fg.set(rx + 1, ry + 2, opts?.bite ? SNOW_FOX_KIT_PAL.dark : SNOW_FOX_KIT_PAL.mid);
    fg.set(rx + 2, ry + 2, SNOW_FOX_KIT_PAL.nose);
    fg.set(rx + 1, ry, opts?.blink ? SNOW_FOX_KIT_PAL.dark : SNOW_FOX_KIT_PAL.eye);
    fg.set(rx - 1, ry - 2, SNOW_FOX_KIT_PAL.dark);
    fg.set(rx, ry - 2, SNOW_FOX_KIT_PAL.lit);
    return;
  }

  // Rounder puppy cranium + fluffy pale cheeks
  fg.ellipse(rx, ry, 1.75, 1.45, SNOW_FOX_KIT_PAL.mid);
  fg.set(rx - 1, ry - 1, SNOW_FOX_KIT_PAL.lit);
  fg.set(rx, ry - 1, SNOW_FOX_KIT_PAL.lit);
  fg.set(rx - 1, ry + 1, SNOW_FOX_KIT_PAL.lit);
  fg.set(rx, ry + 1, SNOW_FOX_KIT_PAL.lit);
  fg.set(rx + 1, ry + 1, SNOW_FOX_KIT_PAL.mid);

  // Shorter stubby kit muzzle (2px instead of adult 3px)
  fg.set(rx + 2, ry, SNOW_FOX_KIT_PAL.nose);
  if (opts?.bite) {
    fg.set(rx + 2, ry + 1, SNOW_FOX_KIT_PAL.dark);
  }
  fg.set(rx + 1, ry, opts?.blink ? SNOW_FOX_KIT_PAL.dark : SNOW_FOX_KIT_PAL.eye);

  // Cute short kit ears
  if (ear === 'pinned') {
    fg.set(rx - 1, ry - 2, SNOW_FOX_KIT_PAL.mid);
    fg.set(rx - 2, ry - 2, SNOW_FOX_KIT_PAL.dark);
  } else if (ear === 'twitch') {
    fg.set(rx - 1, ry - 2, SNOW_FOX_KIT_PAL.lit);
    fg.set(rx, ry - 2, SNOW_FOX_KIT_PAL.dark);
    fg.set(rx - 1, Math.max(1, ry - 3), SNOW_FOX_KIT_PAL.mid);
  } else if (ear === 'forward') {
    fg.set(rx - 1, ry - 2, SNOW_FOX_KIT_PAL.dark);
    fg.set(rx, ry - 2, SNOW_FOX_KIT_PAL.lit);
    fg.set(rx + 1, ry - 2, SNOW_FOX_KIT_PAL.dark);
  } else if (ear === 'relaxed') {
    fg.set(rx - 1, ry - 2, SNOW_FOX_KIT_PAL.dark);
    fg.set(rx, ry - 2, SNOW_FOX_KIT_PAL.lit);
  } else {
    fg.set(rx - 1, ry - 2, SNOW_FOX_KIT_PAL.dark);
    fg.set(rx, ry - 2, SNOW_FOX_KIT_PAL.lit);
    fg.set(rx - 1, Math.max(1, ry - 3), SNOW_FOX_KIT_PAL.lit);
  }
}

function drawAnimalFoxSnowKitIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const breath = frame >= 4 && frame <= 9;
  const ear: KitEarPose =
    frame === 2 || frame === 3 || frame === 11 || frame === 12 ? 'twitch' : 'alert';
  const tailMode = frame === 6 || frame === 7 ? 'flick' : 'low';
  const tailDy = frame === 8 || frame === 15 ? -1 : 0;
  const blink = frame === 13 || frame === 15;

  const by = 10.7;
  drawSnowFoxKitLeg(fg, 6, by + 1, 6, 13, true);
  drawSnowFoxKitLeg(fg, 9, by + 1, 9, 13, true);

  drawSnowFoxKitTail(fg, 5, Math.round(by), tailMode, tailDy);
  drawSnowFoxKitBody(fg, 7.6, by, { chestPuff: breath });

  drawSnowFoxKitLeg(fg, 6, by + 1, 5, 13, false);
  drawSnowFoxKitLeg(fg, 9, by + 1, 8, 13, false);

  drawSnowFoxKitHead(fg, 10, 8, { ear, blink });

  fg.outline(SNOW_FOX_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxSnowKitRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  // Bouncy compact puppy trot (8-frame stride x2)
  const sub = frame % 8;
  const bob = sub === 1 || sub === 2 || sub === 5 || sub === 6 ? -1 : 0;
  const by = 10.7 + bob;
  const tailWave = Math.round(Math.sin((frame / 16) * Math.PI * 2));
  const blink = frame === 11;

  let frX = 6, frY = 13, ffX = 9, ffY = 13, nrX = 5, nrY = 13, nfX = 8, nfY = 13;
  if (sub === 0) {
    nrX = 5; nrY = 12; ffX = 9; ffY = 12;
  } else if (sub === 1 || sub === 2) {
    frX = 5; frY = 13; nfX = 7; nfY = 13; nrX = 6; nrY = 12; ffX = 10; ffY = 12;
  } else if (sub === 3) {
    frX = 5; nfX = 8; nrX = 6; ffX = 9;
  } else if (sub === 4) {
    frX = 6; frY = 12; nfX = 8; nfY = 12;
  } else if (sub === 5 || sub === 6) {
    nrX = 4; nrY = 13; ffX = 8; ffY = 13; frX = 7; frY = 12; nfX = 10; nfY = 12;
  }

  drawSnowFoxKitLeg(fg, 6, by + 1, frX, frY, true);
  drawSnowFoxKitLeg(fg, 9, by + 1, ffX, ffY, true);
  drawSnowFoxKitTail(fg, 5, Math.round(by), 'low', tailWave < 0 ? -1 : 0);
  drawSnowFoxKitBody(fg, 7.6, by);
  drawSnowFoxKitLeg(fg, 5, by + 1, nrX, nrY, false);
  drawSnowFoxKitLeg(fg, 8, by + 1, nfX, nfY, false);

  drawSnowFoxKitHead(fg, 10, 8 + bob, { ear: 'alert', blink });

  fg.outline(SNOW_FOX_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxSnowKitRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const inhale = frame >= 4 && frame <= 10;
  const earTwitch = frame === 8 || frame === 9;
  const tailShift = frame >= 5 && frame <= 9 ? 1 : 0;

  fg.ellipse(7, 11.7, 2.5, 1.4, SNOW_FOX_KIT_PAL.downMid);
  fg.ellipse(7, 11.0, 1.9, 0.85, SNOW_FOX_KIT_PAL.mid);
  if (inhale) {
    fg.set(6, 10, SNOW_FOX_KIT_PAL.lit);
    fg.set(7, 10, SNOW_FOX_KIT_PAL.lit);
  }
  fg.line(5, 13, 8, 13, SNOW_FOX_KIT_PAL.dark);
  fg.set(5, 13, SNOW_FOX_KIT_PAL.paw);

  const hx = 9;
  const hy = 10;
  fg.ellipse(hx, hy, 1.55, 1.3, SNOW_FOX_KIT_PAL.lit);
  fg.set(hx + 1, hy, SNOW_FOX_KIT_PAL.dark);
  fg.set(hx + 2, hy + 1, SNOW_FOX_KIT_PAL.nose);
  fg.set(hx - 1, hy - 2, SNOW_FOX_KIT_PAL.dark);
  fg.set(hx, hy - 2, SNOW_FOX_KIT_PAL.lit);
  if (earTwitch) fg.set(hx - 1, hy - 3, SNOW_FOX_KIT_PAL.mid);

  fg.line(6, 11, 9, 11, SNOW_FOX_KIT_PAL.dark);
  fg.ellipse(8.3, 12.4, 1.9, 0.8, SNOW_FOX_KIT_PAL.lit);
  fg.line(7, 13, 10, 13, SNOW_FOX_KIT_PAL.paw);
  fg.set(10, 12 - (tailShift > 0 ? 1 : 0), SNOW_FOX_KIT_PAL.mid);
  if (frame === 15) fg.set(10, 12, SNOW_FOX_KIT_PAL.dark);

  fg.outline(SNOW_FOX_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxSnowKitFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const sub = frame % 8;
  const blink = frame === 11;

  let by = 11.2, stretch = true;
  let frX = 6, frY = 13, ffX = 9, ffY = 13, nrX = 5, nrY = 13, nfX = 8, nfY = 13;
  if (sub === 0) {
    stretch = false;
  } else if (sub === 1) {
    by = 10.5; frX = 4; nrX = 5; ffX = 11; ffY = 12; nfX = 10; nfY = 12;
  } else if (sub === 2 || sub === 3) {
    by = 9.8; frX = 3; frY = 11; nrX = 4; nrY = 12; ffX = 11; ffY = 11; nfX = 10; nfY = 12;
  } else if (sub === 4) {
    by = 10.6; frX = 5; frY = 12; nrX = 6; nrY = 12; ffX = 11; ffY = 13; nfX = 10; nfY = 13;
  } else if (sub === 5) {
    frX = 7; frY = 12; nrX = 6; nrY = 12;
  } else {
    stretch = false;
  }

  drawSnowFoxKitLeg(fg, 6, by + 1, frX, frY, true);
  drawSnowFoxKitLeg(fg, 9, by + 1, ffX, ffY, true);
  drawSnowFoxKitTail(fg, 5, Math.round(by), 'stream');
  drawSnowFoxKitBody(fg, 7.6, by, { stretch });
  drawSnowFoxKitLeg(fg, 5, by + 1, nrX, nrY, false);
  drawSnowFoxKitLeg(fg, 8, by + 1, nfX, nfY, false);
  drawSnowFoxKitHead(fg, 10, Math.round(by) - 2, { ear: 'pinned', blink });

  fg.outline(SNOW_FOX_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxSnowKitFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const by = 10.7;

  drawSnowFoxKitLeg(fg, 6, by + 1, 6, 13, true);
  drawSnowFoxKitLeg(fg, 9, by + 1, 9, 13, true);
  drawSnowFoxKitTail(fg, 5, Math.round(by), frame >= 7 && frame <= 10 ? 'flick' : 'low');
  drawSnowFoxKitBody(fg, 7.6, by, { chestPuff: frame >= 8 && frame <= 10 });
  drawSnowFoxKitLeg(fg, 6, by + 1, 5, 13, false);
  drawSnowFoxKitLeg(fg, 9, by + 1, 8, 13, false);

  let hx = 10, hy = 8, tiltDown = false, bite = false, blink = false;
  let ear: KitEarPose = 'alert';

  if (frame === 1) {
    hy = 9; ear = 'forward';
  } else if (frame === 2) {
    hx = 10; hy = 10; tiltDown = true; ear = 'forward';
  } else if (frame === 3 || frame === 11) {
    hx = 11; hy = 10; tiltDown = true; bite = true;
  } else if (frame === 4 || frame === 5 || frame === 12) {
    hx = 11; hy = 11; tiltDown = true; blink = frame === 5;
  } else if (frame === 6 || frame === 13) {
    hx = 10; hy = 10; tiltDown = true;
  } else if (frame >= 7 && frame <= 10) {
    hx = 10; hy = 9; bite = frame === 7 || frame === 9; blink = frame === 8; ear = 'relaxed';
  } else if (frame === 14) {
    hy = 9;
  } else if (frame === 15) {
    blink = true;
  }

  if (hy >= 10) {
    fg.line(9, Math.round(by), hx, hy, SNOW_FOX_KIT_PAL.mid);
  }
  drawSnowFoxKitHead(fg, hx, hy, { ear, blink, bite, tiltDown });

  fg.outline(SNOW_FOX_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxSnowKitPounce(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  // Adorable miniature fox kit hop-and-dive pounce strictly inside [1..14]
  if (frame === 0 || frame === 14 || frame === 15) {
    const by = 10.7;
    drawSnowFoxKitLeg(fg, 6, by + 1, 6, 13, true);
    drawSnowFoxKitLeg(fg, 9, by + 1, 9, 13, true);
    drawSnowFoxKitTail(fg, 5, Math.round(by), 'low');
    drawSnowFoxKitBody(fg, 7.6, by);
    drawSnowFoxKitLeg(fg, 6, by + 1, 5, 13, false);
    drawSnowFoxKitLeg(fg, 9, by + 1, 8, 13, false);
    drawSnowFoxKitHead(fg, 10, 8, { ear: frame === 0 ? 'forward' : 'alert', blink: frame === 14 });
  } else if (frame === 1 || frame === 2) {
    const by = 11.4;
    drawSnowFoxKitLeg(fg, 6, by, 5, 13, true);
    drawSnowFoxKitLeg(fg, 9, by, 9, 13, true);
    drawSnowFoxKitTail(fg, 5, Math.round(by), 'low');
    drawSnowFoxKitBody(fg, 7.6, by, { compact: true });
    drawSnowFoxKitLeg(fg, 5, by, 4, 13, false);
    drawSnowFoxKitLeg(fg, 8, by, 8, 13, false);
    drawSnowFoxKitHead(fg, 10, 10, { ear: 'forward' });
  } else if (frame === 3 || frame === 4) {
    const lift = frame === 4 ? 1 : 0;
    drawSnowFoxKitLeg(fg, 6, 11 - lift, 5, 13 - lift, true);
    drawSnowFoxKitLeg(fg, 5, 11 - lift, 4, 13 - lift, false);
    drawSnowFoxKitTail(fg, 5, 10 - lift, 'low');
    fg.ellipse(7.5, 9.2 - lift, 2.2, 1.3, SNOW_FOX_KIT_PAL.downMid);
    fg.ellipse(7.5, 8.7 - lift, 1.7, 0.8, SNOW_FOX_KIT_PAL.mid);
    drawSnowFoxKitLeg(fg, 9, 9 - lift, 11, 10 - lift, true);
    drawSnowFoxKitLeg(fg, 8, 10 - lift, 10, 11 - lift, false);
    drawSnowFoxKitHead(fg, 10, 7 - lift, { ear: 'forward' });
  } else if (frame === 5 || frame === 6) {
    const apexY = 7.6;
    const pitch = frame === 6 ? 1 : 0;
    drawSnowFoxKitLeg(fg, 5, apexY + 1, 4, apexY + 3, true);
    drawSnowFoxKitLeg(fg, 5, apexY + 1, 3, apexY + 3, false);
    drawSnowFoxKitTail(fg, 5, Math.round(apexY), 'high');
    fg.ellipse(7.5, apexY, 2.2, 1.3, SNOW_FOX_KIT_PAL.downMid);
    fg.ellipse(7.5, apexY - 0.5, 1.7, 0.8, SNOW_FOX_KIT_PAL.mid);
    drawSnowFoxKitLeg(fg, 9, apexY + 1, 11, apexY + 3 + pitch, true);
    drawSnowFoxKitLeg(fg, 8, apexY + 1, 10, apexY + 4 + pitch, false);
    drawSnowFoxKitHead(fg, 10, Math.round(apexY) - 2 + pitch, { ear: 'forward', tiltDown: frame === 6 });
  } else if (frame === 7 || frame === 8) {
    const dy = frame === 8 ? 2 : 0;
    drawSnowFoxKitTail(fg, 5, 8 + dy, 'dive');
    drawSnowFoxKitLeg(fg, 5, 9 + dy, 4, 10 + dy, true);
    drawSnowFoxKitLeg(fg, 5, 9 + dy, 4, 11 + dy, false);
    fg.ellipse(7.5, 8.8 + dy, 2.1, 1.3, SNOW_FOX_KIT_PAL.downMid);
    fg.ellipse(7.8, 8.3 + dy, 1.6, 0.8, SNOW_FOX_KIT_PAL.mid);
    drawSnowFoxKitLeg(fg, 9, 9 + dy, 11, 11 + dy, true);
    drawSnowFoxKitLeg(fg, 8, 10 + dy, 10, 12 + dy, false);
    drawSnowFoxKitHead(fg, 10, 9 + dy, { ear: 'pinned', tiltDown: true });
  } else if (frame >= 9 && frame <= 11) {
    const wiggle = frame === 10 ? 1 : 0;
    drawSnowFoxKitTail(fg, 5, 10 - wiggle, 'dive');
    drawSnowFoxKitLeg(fg, 6, 11, 5, 13, true);
    drawSnowFoxKitLeg(fg, 5, 11, 4, 13, false);
    fg.ellipse(7.3, 10.6, 2.1, 1.3, SNOW_FOX_KIT_PAL.downMid);
    fg.ellipse(7.1, 10.0, 1.6, 0.8, SNOW_FOX_KIT_PAL.mid);
    drawSnowFoxKitLeg(fg, 9, 11, 10, 13, true);
    drawSnowFoxKitLeg(fg, 8, 12, 9, 13, false);
    drawSnowFoxKitHead(fg, 10, 11, { ear: 'pinned', tiltDown: true, blink: true });
  } else {
    const pull = frame === 12 ? 1 : 0;
    const by = 10.7 + pull * 0.4;
    drawSnowFoxKitLeg(fg, 6, by + 1, 6, 13, true);
    drawSnowFoxKitLeg(fg, 9, by + 1, 9, 13, true);
    drawSnowFoxKitTail(fg, 5, Math.round(by), 'low', pull ? -1 : 0);
    drawSnowFoxKitBody(fg, 7.6, by);
    drawSnowFoxKitLeg(fg, 6, by + 1, 5, 13, false);
    drawSnowFoxKitLeg(fg, 9, by + 1, 8, 13, false);
    drawSnowFoxKitHead(fg, 10, 8 + pull, { ear: 'alert', tiltDown: frame === 12 });
  }

  fg.outline(SNOW_FOX_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxSnowKitDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  // Dry-ground drink sequence: paws anchored at y=13, dip muzzle, lap, lift gently
  const by = 10.7;
  drawSnowFoxKitLeg(fg, 6, by + 1, 6, 13, true);
  drawSnowFoxKitLeg(fg, 9, by + 1, 9, 13, true);
  drawSnowFoxKitTail(fg, 5, Math.round(by), frame >= 8 && frame <= 11 ? 'flick' : 'low');
  drawSnowFoxKitBody(fg, 7.6, by);
  drawSnowFoxKitLeg(fg, 6, by + 1, 5, 13, false);
  drawSnowFoxKitLeg(fg, 9, by + 1, 8, 13, false);

  let hx = 10, hy = 8, tiltDown = false, bite = false, blink = false;
  let ear: KitEarPose = 'alert';

  if (frame === 1) {
    hy = 9; ear = 'forward';
  } else if (frame >= 2 && frame <= 8) {
    hx = 11;
    hy = frame === 4 || frame === 6 ? 11 : 10;
    tiltDown = true;
    bite = frame === 3 || frame === 5 || frame === 7;
    blink = frame === 6;
    ear = 'relaxed';
  } else if (frame === 9 || frame === 10) {
    hx = 10; hy = 9; ear = 'relaxed'; blink = frame === 10;
  } else if (frame === 11 || frame === 12) {
    hx = 10; hy = 8; bite = frame === 11;
  } else if (frame === 15) {
    blink = true;
  }

  if (hy >= 10) fg.line(9, Math.round(by), hx, hy, SNOW_FOX_KIT_PAL.mid);
  drawSnowFoxKitHead(fg, hx, hy, { ear, blink, bite, tiltDown });

  fg.outline(SNOW_FOX_KIT_PAL.outline);
  return fg.toCanvas();
}

export const FOX_SNOW_KIT_ITEMS: SpriteAssetDef[] = [
  { name: 'animal_fox_snow_kit_idle_4x4', label: 'Snow Fox Kit — Idle (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxSnowKitIdle },
  { name: 'animal_fox_snow_kit_roam_4x4', label: 'Snow Fox Kit — Roam Trot (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxSnowKitRoam },
  { name: 'animal_fox_snow_kit_rest_4x4', label: 'Snow Fox Kit — Rest Curled (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxSnowKitRest },
  { name: 'animal_fox_snow_kit_flee_4x4', label: 'Snow Fox Kit — Flee Run (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxSnowKitFlee },
  { name: 'animal_fox_snow_kit_feed_4x4', label: 'Snow Fox Kit — Feed (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxSnowKitFeed },
  { name: 'animal_fox_snow_kit_pounce_4x4', label: 'Snow Fox Kit — Pounce (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxSnowKitPounce },
  { name: 'animal_fox_snow_kit_drink_4x4', label: 'Snow Fox Kit — Drink (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxSnowKitDrink },
];

// =============================================================================
// RED FOX KIT (16x16, 4x4) — Rounder kit head, warm coat, dark socks & ears
// =============================================================================

const RED_FOX_KIT_PAL = {
  outline: hex('#21120e'),
  sock: hex('#2b2428'),
  dark: hex('#8c3318'),
  mid: hex('#c74c23'),
  lit: hex('#eb6c34'),
  belly: hex('#f5ead6'),
  nose: hex('#1a1214'),
  eye: hex('#140e10'),
};

function drawRedFoxKitLeg(
  fg: PixelGrid,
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
  fg.line(hx, hy, px, py, far ? RED_FOX_KIT_PAL.dark : RED_FOX_KIT_PAL.mid);
  fg.set(px, py, RED_FOX_KIT_PAL.sock);
}

function drawRedFoxKitTail(
  fg: PixelGrid,
  rumpX: number,
  rumpY: number,
  mode: 'low' | 'flick' | 'stream' | 'high' | 'dive',
  dy = 0
): void {
  const rx = Math.round(rumpX);
  const ry = Math.round(rumpY);

  if (mode === 'high') {
    fg.set(rx, ry, RED_FOX_KIT_PAL.mid);
    fg.set(rx - 1, ry - 1, RED_FOX_KIT_PAL.lit);
    fg.set(rx - 2, ry - 1, RED_FOX_KIT_PAL.belly);
    fg.set(rx - 2, ry - 2, RED_FOX_KIT_PAL.belly);
    return;
  }
  if (mode === 'dive') {
    fg.set(rx, ry, RED_FOX_KIT_PAL.mid);
    fg.set(rx - 1, ry - 1, RED_FOX_KIT_PAL.lit);
    fg.set(rx - 1, ry - 2, RED_FOX_KIT_PAL.belly);
    fg.set(rx - 2, ry - 2, RED_FOX_KIT_PAL.belly);
    return;
  }
  if (mode === 'stream') {
    fg.set(rx, ry, RED_FOX_KIT_PAL.mid);
    fg.set(rx - 1, ry, RED_FOX_KIT_PAL.lit);
    fg.set(Math.max(2, rx - 2), ry, RED_FOX_KIT_PAL.belly);
    fg.set(Math.max(2, rx - 2), ry + 1, RED_FOX_KIT_PAL.dark);
    return;
  }

  // Shorter compact kit brush tail with signature white belly tip
  const tipDy = mode === 'flick' ? -1 : dy;
  fg.set(rx, ry, RED_FOX_KIT_PAL.mid);
  fg.set(rx - 1, ry, RED_FOX_KIT_PAL.lit);
  fg.set(rx - 1, ry + 1, RED_FOX_KIT_PAL.dark);
  fg.set(rx - 2, ry + tipDy, RED_FOX_KIT_PAL.belly);
  fg.set(rx - 2, ry + 1 + tipDy, RED_FOX_KIT_PAL.belly);
}

function drawRedFoxKitBody(
  fg: PixelGrid,
  bx: number,
  by: number,
  opts?: { compact?: boolean; stretch?: boolean; chestPuff?: boolean }
): void {
  const rx = opts?.stretch ? 2.5 : opts?.compact ? 2.0 : 2.15;
  const ry = opts?.stretch ? 1.15 : 1.3;
  fg.ellipse(bx, by, rx, ry, RED_FOX_KIT_PAL.mid);
  fg.ellipse(bx, by - 0.5, rx - 0.4, 0.7, RED_FOX_KIT_PAL.lit);
  fg.line(
    Math.round(bx - rx + 1),
    Math.round(by + 1),
    Math.round(bx + rx - 2),
    Math.round(by + 1),
    RED_FOX_KIT_PAL.dark
  );
  fg.set(Math.round(bx + rx - 0.4), Math.round(by), RED_FOX_KIT_PAL.belly);
  if (opts?.chestPuff) {
    fg.set(Math.round(bx + rx), Math.round(by + 1), RED_FOX_KIT_PAL.belly);
  }
}

function drawRedFoxKitHead(
  fg: PixelGrid,
  hx: number,
  hy: number,
  opts?: { ear?: KitEarPose; blink?: boolean; bite?: boolean; tiltDown?: boolean }
): void {
  const rx = Math.round(hx);
  const ry = Math.round(hy);
  const ear = opts?.ear ?? 'alert';

  if (opts?.tiltDown) {
    fg.ellipse(rx, ry, 1.7, 1.4, RED_FOX_KIT_PAL.mid);
    fg.set(rx, ry - 1, RED_FOX_KIT_PAL.lit);
    fg.set(rx - 1, ry + 1, RED_FOX_KIT_PAL.belly);
    fg.set(rx, ry + 1, RED_FOX_KIT_PAL.belly);
    fg.set(rx + 1, ry + 1, RED_FOX_KIT_PAL.lit);
    fg.set(rx + 1, ry + 2, opts?.bite ? RED_FOX_KIT_PAL.dark : RED_FOX_KIT_PAL.belly);
    fg.set(rx + 2, ry + 2, RED_FOX_KIT_PAL.nose);
    fg.set(rx + 1, ry, opts?.blink ? RED_FOX_KIT_PAL.dark : RED_FOX_KIT_PAL.eye);
    fg.set(rx - 1, ry - 2, RED_FOX_KIT_PAL.sock);
    fg.set(rx, ry - 2, RED_FOX_KIT_PAL.lit);
    return;
  }

  // Rounder kit cranium with cream throat bib & shorter stubby 2px muzzle
  fg.ellipse(rx, ry, 1.7, 1.4, RED_FOX_KIT_PAL.mid);
  fg.set(rx, ry - 1, RED_FOX_KIT_PAL.lit);
  fg.set(rx - 1, ry + 1, RED_FOX_KIT_PAL.belly);
  fg.set(rx, ry + 1, RED_FOX_KIT_PAL.belly);
  fg.set(rx + 1, ry + 1, RED_FOX_KIT_PAL.belly);

  fg.set(rx + 2, ry, RED_FOX_KIT_PAL.nose);
  if (opts?.bite) {
    fg.set(rx + 2, ry + 1, RED_FOX_KIT_PAL.belly);
  }
  fg.set(rx + 1, ry, opts?.blink ? RED_FOX_KIT_PAL.dark : RED_FOX_KIT_PAL.eye);

  if (ear === 'pinned') {
    fg.set(rx - 1, ry - 2, RED_FOX_KIT_PAL.sock);
    fg.set(rx - 2, ry - 2, RED_FOX_KIT_PAL.sock);
  } else if (ear === 'twitch') {
    fg.set(rx - 1, ry - 2, RED_FOX_KIT_PAL.lit);
    fg.set(rx, ry - 2, RED_FOX_KIT_PAL.sock);
    fg.set(rx - 1, Math.max(1, ry - 3), RED_FOX_KIT_PAL.sock);
  } else if (ear === 'forward') {
    fg.set(rx - 1, ry - 2, RED_FOX_KIT_PAL.sock);
    fg.set(rx, ry - 2, RED_FOX_KIT_PAL.lit);
    fg.set(rx + 1, ry - 2, RED_FOX_KIT_PAL.sock);
  } else if (ear === 'relaxed') {
    fg.set(rx - 1, ry - 2, RED_FOX_KIT_PAL.sock);
    fg.set(rx, ry - 2, RED_FOX_KIT_PAL.lit);
  } else {
    fg.set(rx - 1, ry - 2, RED_FOX_KIT_PAL.sock);
    fg.set(rx, ry - 2, RED_FOX_KIT_PAL.lit);
    fg.set(rx - 1, Math.max(1, ry - 3), RED_FOX_KIT_PAL.sock);
  }
}

function drawAnimalFoxRedKitIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const breath = frame >= 4 && frame <= 9;
  const ear: KitEarPose =
    frame === 2 || frame === 3 || frame === 11 || frame === 12 ? 'twitch' : 'alert';
  const tailMode = frame === 6 || frame === 7 ? 'flick' : 'low';
  const tailDy = frame === 8 || frame === 15 ? -1 : 0;
  const blink = frame === 13 || frame === 15;

  const by = 10.6;
  drawRedFoxKitLeg(fg, 6, by + 1, 6, 13, true);
  drawRedFoxKitLeg(fg, 9, by + 1, 9, 13, true);
  drawRedFoxKitTail(fg, 5, Math.round(by), tailMode, tailDy);
  drawRedFoxKitBody(fg, 7.6, by, { chestPuff: breath });
  drawRedFoxKitLeg(fg, 6, by + 1, 5, 13, false);
  drawRedFoxKitLeg(fg, 9, by + 1, 8, 13, false);
  drawRedFoxKitHead(fg, 10, 8, { ear, blink });

  fg.outline(RED_FOX_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxRedKitRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const sub = frame % 8;
  const bob = sub === 1 || sub === 2 || sub === 5 || sub === 6 ? -1 : 0;
  const by = 10.6 + bob;
  const tailWave = Math.round(Math.sin((frame / 16) * Math.PI * 2));
  const blink = frame === 11;

  let frX = 6, frY = 13, ffX = 9, ffY = 13, nrX = 5, nrY = 13, nfX = 8, nfY = 13;
  if (sub === 0) {
    nrX = 5; nrY = 12; ffX = 9; ffY = 12;
  } else if (sub === 1 || sub === 2) {
    frX = 5; frY = 13; nfX = 7; nfY = 13; nrX = 6; nrY = 12; ffX = 10; ffY = 12;
  } else if (sub === 3) {
    frX = 5; nfX = 8; nrX = 6; ffX = 9;
  } else if (sub === 4) {
    frX = 6; frY = 12; nfX = 8; nfY = 12;
  } else if (sub === 5 || sub === 6) {
    nrX = 4; nrY = 13; ffX = 8; ffY = 13; frX = 7; frY = 12; nfX = 10; nfY = 12;
  }

  drawRedFoxKitLeg(fg, 6, by + 1, frX, frY, true);
  drawRedFoxKitLeg(fg, 9, by + 1, ffX, ffY, true);
  drawRedFoxKitTail(fg, 5, Math.round(by), 'low', tailWave < 0 ? -1 : 0);
  drawRedFoxKitBody(fg, 7.6, by);
  drawRedFoxKitLeg(fg, 5, by + 1, nrX, nrY, false);
  drawRedFoxKitLeg(fg, 8, by + 1, nfX, nfY, false);
  drawRedFoxKitHead(fg, 10, 8 + bob, { ear: 'alert', blink });

  fg.outline(RED_FOX_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxRedKitRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const inhale = frame >= 4 && frame <= 10;
  const earTwitch = frame === 8 || frame === 9;
  const tailShift = frame >= 5 && frame <= 9 ? 1 : 0;

  fg.ellipse(7, 11.7, 2.5, 1.35, RED_FOX_KIT_PAL.mid);
  fg.ellipse(7, 11.0, 1.9, 0.8, RED_FOX_KIT_PAL.lit);
  if (inhale) {
    fg.set(6, 10, RED_FOX_KIT_PAL.lit);
    fg.set(7, 10, RED_FOX_KIT_PAL.lit);
  }
  fg.line(5, 13, 8, 13, RED_FOX_KIT_PAL.dark);
  fg.set(5, 13, RED_FOX_KIT_PAL.sock);

  const hx = 9;
  const hy = 10;
  fg.ellipse(hx, hy, 1.55, 1.3, RED_FOX_KIT_PAL.mid);
  fg.set(hx, hy - 1, RED_FOX_KIT_PAL.lit);
  fg.set(hx - 1, hy + 1, RED_FOX_KIT_PAL.belly);
  fg.set(hx + 1, hy, RED_FOX_KIT_PAL.dark);
  fg.set(hx + 2, hy + 1, RED_FOX_KIT_PAL.nose);
  fg.set(hx - 1, hy - 2, RED_FOX_KIT_PAL.sock);
  fg.set(hx, hy - 2, RED_FOX_KIT_PAL.lit);
  if (earTwitch) fg.set(hx - 1, hy - 3, RED_FOX_KIT_PAL.sock);

  fg.line(6, 11, 9, 11, RED_FOX_KIT_PAL.dark);
  fg.ellipse(8.2, 12.4, 1.9, 0.8, RED_FOX_KIT_PAL.mid);
  fg.line(7, 13, 10, 13, RED_FOX_KIT_PAL.dark);
  fg.set(9, 12, RED_FOX_KIT_PAL.belly);
  fg.set(10, 12 - (tailShift > 0 ? 1 : 0), RED_FOX_KIT_PAL.belly);
  if (frame === 15) fg.set(10, 12, RED_FOX_KIT_PAL.dark);

  fg.outline(RED_FOX_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxRedKitFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const sub = frame % 8;
  const blink = frame === 11;

  let by = 11.2, stretch = true;
  let frX = 6, frY = 13, ffX = 9, ffY = 13, nrX = 5, nrY = 13, nfX = 8, nfY = 13;
  if (sub === 0) {
    stretch = false;
  } else if (sub === 1) {
    by = 10.5; frX = 4; nrX = 5; ffX = 11; ffY = 12; nfX = 10; nfY = 12;
  } else if (sub === 2 || sub === 3) {
    by = 9.8; frX = 3; frY = 11; nrX = 4; nrY = 12; ffX = 11; ffY = 11; nfX = 10; nfY = 12;
  } else if (sub === 4) {
    by = 10.6; frX = 5; frY = 12; nrX = 6; nrY = 12; ffX = 11; ffY = 13; nfX = 10; nfY = 13;
  } else if (sub === 5) {
    frX = 7; frY = 12; nrX = 6; nrY = 12;
  } else {
    stretch = false;
  }

  drawRedFoxKitLeg(fg, 6, by + 1, frX, frY, true);
  drawRedFoxKitLeg(fg, 9, by + 1, ffX, ffY, true);
  drawRedFoxKitTail(fg, 5, Math.round(by), 'stream');
  drawRedFoxKitBody(fg, 7.6, by, { stretch });
  drawRedFoxKitLeg(fg, 5, by + 1, nrX, nrY, false);
  drawRedFoxKitLeg(fg, 8, by + 1, nfX, nfY, false);
  drawRedFoxKitHead(fg, 10, Math.round(by) - 2, { ear: 'pinned', blink });

  fg.outline(RED_FOX_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxRedKitFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const by = 10.6;

  drawRedFoxKitLeg(fg, 6, by + 1, 6, 13, true);
  drawRedFoxKitLeg(fg, 9, by + 1, 9, 13, true);
  drawRedFoxKitTail(fg, 5, Math.round(by), frame >= 7 && frame <= 10 ? 'flick' : 'low');
  drawRedFoxKitBody(fg, 7.6, by, { chestPuff: frame >= 8 && frame <= 10 });
  drawRedFoxKitLeg(fg, 6, by + 1, 5, 13, false);
  drawRedFoxKitLeg(fg, 9, by + 1, 8, 13, false);

  let hx = 10, hy = 8, tiltDown = false, bite = false, blink = false;
  let ear: KitEarPose = 'alert';

  if (frame === 1) {
    hy = 9; ear = 'forward';
  } else if (frame === 2) {
    hx = 10; hy = 10; tiltDown = true; ear = 'forward';
  } else if (frame === 3 || frame === 11) {
    hx = 11; hy = 10; tiltDown = true; bite = true;
  } else if (frame === 4 || frame === 5 || frame === 12) {
    hx = 11; hy = 11; tiltDown = true; blink = frame === 5;
  } else if (frame === 6 || frame === 13) {
    hx = 10; hy = 10; tiltDown = true;
  } else if (frame >= 7 && frame <= 10) {
    hx = 10; hy = 9; bite = frame === 7 || frame === 9; blink = frame === 8; ear = 'relaxed';
  } else if (frame === 14) {
    hy = 9;
  } else if (frame === 15) {
    blink = true;
  }

  if (hy >= 10) fg.line(9, Math.round(by), hx, hy, RED_FOX_KIT_PAL.mid);
  drawRedFoxKitHead(fg, hx, hy, { ear, blink, bite, tiltDown });

  fg.outline(RED_FOX_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxRedKitPounce(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  if (frame === 0 || frame === 14 || frame === 15) {
    const by = 10.6;
    drawRedFoxKitLeg(fg, 6, by + 1, 6, 13, true);
    drawRedFoxKitLeg(fg, 9, by + 1, 9, 13, true);
    drawRedFoxKitTail(fg, 5, Math.round(by), 'low');
    drawRedFoxKitBody(fg, 7.6, by);
    drawRedFoxKitLeg(fg, 6, by + 1, 5, 13, false);
    drawRedFoxKitLeg(fg, 9, by + 1, 8, 13, false);
    drawRedFoxKitHead(fg, 10, 8, { ear: frame === 0 ? 'forward' : 'alert', blink: frame === 14 });
  } else if (frame === 1 || frame === 2) {
    const by = 11.4;
    drawRedFoxKitLeg(fg, 6, by, 5, 13, true);
    drawRedFoxKitLeg(fg, 9, by, 9, 13, true);
    drawRedFoxKitTail(fg, 5, Math.round(by), 'low');
    drawRedFoxKitBody(fg, 7.6, by, { compact: true });
    drawRedFoxKitLeg(fg, 5, by, 4, 13, false);
    drawRedFoxKitLeg(fg, 8, by, 8, 13, false);
    drawRedFoxKitHead(fg, 10, 10, { ear: 'forward' });
  } else if (frame === 3 || frame === 4) {
    const lift = frame === 4 ? 1 : 0;
    drawRedFoxKitLeg(fg, 6, 11 - lift, 5, 13 - lift, true);
    drawRedFoxKitLeg(fg, 5, 11 - lift, 4, 13 - lift, false);
    drawRedFoxKitTail(fg, 5, 10 - lift, 'low');
    fg.ellipse(7.5, 9.2 - lift, 2.2, 1.25, RED_FOX_KIT_PAL.mid);
    fg.ellipse(7.5, 8.7 - lift, 1.7, 0.75, RED_FOX_KIT_PAL.lit);
    drawRedFoxKitLeg(fg, 9, 9 - lift, 11, 10 - lift, true);
    drawRedFoxKitLeg(fg, 8, 10 - lift, 10, 11 - lift, false);
    drawRedFoxKitHead(fg, 10, 7 - lift, { ear: 'forward' });
  } else if (frame === 5 || frame === 6) {
    const apexY = 7.6;
    const pitch = frame === 6 ? 1 : 0;
    drawRedFoxKitLeg(fg, 5, apexY + 1, 4, apexY + 3, true);
    drawRedFoxKitLeg(fg, 5, apexY + 1, 3, apexY + 3, false);
    drawRedFoxKitTail(fg, 5, Math.round(apexY), 'high');
    fg.ellipse(7.5, apexY, 2.2, 1.25, RED_FOX_KIT_PAL.mid);
    fg.ellipse(7.5, apexY - 0.5, 1.7, 0.75, RED_FOX_KIT_PAL.lit);
    drawRedFoxKitLeg(fg, 9, apexY + 1, 11, apexY + 3 + pitch, true);
    drawRedFoxKitLeg(fg, 8, apexY + 1, 10, apexY + 4 + pitch, false);
    drawRedFoxKitHead(fg, 10, Math.round(apexY) - 2 + pitch, { ear: 'forward', tiltDown: frame === 6 });
  } else if (frame === 7 || frame === 8) {
    const dy = frame === 8 ? 2 : 0;
    drawRedFoxKitTail(fg, 5, 8 + dy, 'dive');
    drawRedFoxKitLeg(fg, 5, 9 + dy, 4, 10 + dy, true);
    drawRedFoxKitLeg(fg, 5, 9 + dy, 4, 11 + dy, false);
    fg.ellipse(7.5, 8.8 + dy, 2.1, 1.25, RED_FOX_KIT_PAL.mid);
    fg.ellipse(7.8, 8.3 + dy, 1.6, 0.75, RED_FOX_KIT_PAL.lit);
    drawRedFoxKitLeg(fg, 9, 9 + dy, 11, 11 + dy, true);
    drawRedFoxKitLeg(fg, 8, 10 + dy, 10, 12 + dy, false);
    drawRedFoxKitHead(fg, 10, 9 + dy, { ear: 'pinned', tiltDown: true });
  } else if (frame >= 9 && frame <= 11) {
    const wiggle = frame === 10 ? 1 : 0;
    drawRedFoxKitTail(fg, 5, 10 - wiggle, 'dive');
    drawRedFoxKitLeg(fg, 6, 11, 5, 13, true);
    drawRedFoxKitLeg(fg, 5, 11, 4, 13, false);
    fg.ellipse(7.3, 10.6, 2.1, 1.25, RED_FOX_KIT_PAL.mid);
    fg.ellipse(7.1, 10.0, 1.6, 0.75, RED_FOX_KIT_PAL.lit);
    drawRedFoxKitLeg(fg, 9, 11, 10, 13, true);
    drawRedFoxKitLeg(fg, 8, 12, 9, 13, false);
    drawRedFoxKitHead(fg, 10, 11, { ear: 'pinned', tiltDown: true, blink: true });
  } else {
    const pull = frame === 12 ? 1 : 0;
    const by = 10.6 + pull * 0.4;
    drawRedFoxKitLeg(fg, 6, by + 1, 6, 13, true);
    drawRedFoxKitLeg(fg, 9, by + 1, 9, 13, true);
    drawRedFoxKitTail(fg, 5, Math.round(by), 'low', pull ? -1 : 0);
    drawRedFoxKitBody(fg, 7.6, by);
    drawRedFoxKitLeg(fg, 6, by + 1, 5, 13, false);
    drawRedFoxKitLeg(fg, 9, by + 1, 8, 13, false);
    drawRedFoxKitHead(fg, 10, 8 + pull, { ear: 'alert', tiltDown: frame === 12 });
  }

  fg.outline(RED_FOX_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxRedKitDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const by = 10.6;
  drawRedFoxKitLeg(fg, 6, by + 1, 6, 13, true);
  drawRedFoxKitLeg(fg, 9, by + 1, 9, 13, true);
  drawRedFoxKitTail(fg, 5, Math.round(by), frame >= 8 && frame <= 11 ? 'flick' : 'low');
  drawRedFoxKitBody(fg, 7.6, by);
  drawRedFoxKitLeg(fg, 6, by + 1, 5, 13, false);
  drawRedFoxKitLeg(fg, 9, by + 1, 8, 13, false);

  let hx = 10, hy = 8, tiltDown = false, bite = false, blink = false;
  let ear: KitEarPose = 'alert';

  if (frame === 1) {
    hy = 9; ear = 'forward';
  } else if (frame >= 2 && frame <= 8) {
    hx = 11;
    hy = frame === 4 || frame === 6 ? 11 : 10;
    tiltDown = true;
    bite = frame === 3 || frame === 5 || frame === 7;
    blink = frame === 6;
    ear = 'relaxed';
  } else if (frame === 9 || frame === 10) {
    hx = 10; hy = 9; ear = 'relaxed'; blink = frame === 10;
  } else if (frame === 11 || frame === 12) {
    hx = 10; hy = 8; bite = frame === 11;
  } else if (frame === 15) {
    blink = true;
  }

  if (hy >= 10) fg.line(9, Math.round(by), hx, hy, RED_FOX_KIT_PAL.mid);
  drawRedFoxKitHead(fg, hx, hy, { ear, blink, bite, tiltDown });

  fg.outline(RED_FOX_KIT_PAL.outline);
  return fg.toCanvas();
}

export const FOX_RED_KIT_ITEMS: SpriteAssetDef[] = [
  { name: 'animal_fox_red_kit_idle_4x4', label: 'Red Fox Kit — Idle (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxRedKitIdle },
  { name: 'animal_fox_red_kit_roam_4x4', label: 'Red Fox Kit — Roam Trot (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxRedKitRoam },
  { name: 'animal_fox_red_kit_rest_4x4', label: 'Red Fox Kit — Rest Curled (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxRedKitRest },
  { name: 'animal_fox_red_kit_flee_4x4', label: 'Red Fox Kit — Flee Run (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxRedKitFlee },
  { name: 'animal_fox_red_kit_feed_4x4', label: 'Red Fox Kit — Feed (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxRedKitFeed },
  { name: 'animal_fox_red_kit_pounce_4x4', label: 'Red Fox Kit — Pounce (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxRedKitPounce },
  { name: 'animal_fox_red_kit_drink_4x4', label: 'Red Fox Kit — Drink (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxRedKitDrink },
];

// =============================================================================
// FENNEC FOX KIT (16x16, 4x4) — Tiny desert body, round head & oversized ears
// =============================================================================

const FENNEC_KIT_PAL = {
  outline: hex('#2b1e16'),
  paw: hex('#b38252'),
  dark: hex('#c99863'),
  mid: hex('#e8c28e'),
  lit: hex('#f7dfb8'),
  belly: hex('#fff5e1'),
  nose: hex('#291c18'),
  eye: hex('#1c1412'),
};

function drawFennecKitLeg(
  fg: PixelGrid,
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
  fg.line(hx, hy, px, py, far ? FENNEC_KIT_PAL.dark : FENNEC_KIT_PAL.lit);
  fg.set(px, py, FENNEC_KIT_PAL.paw);
}

function drawFennecKitTail(
  fg: PixelGrid,
  rumpX: number,
  rumpY: number,
  mode: 'low' | 'flick' | 'stream' | 'high' | 'dive',
  dy = 0
): void {
  const rx = Math.round(rumpX);
  const ry = Math.round(rumpY);

  if (mode === 'high') {
    fg.set(rx, ry, FENNEC_KIT_PAL.mid);
    fg.set(rx - 1, ry - 1, FENNEC_KIT_PAL.lit);
    fg.set(rx - 2, ry - 1, FENNEC_KIT_PAL.paw);
    return;
  }
  if (mode === 'dive') {
    fg.set(rx, ry, FENNEC_KIT_PAL.mid);
    fg.set(rx - 1, ry - 1, FENNEC_KIT_PAL.lit);
    fg.set(rx - 1, ry - 2, FENNEC_KIT_PAL.paw);
    return;
  }
  if (mode === 'stream') {
    fg.set(rx, ry, FENNEC_KIT_PAL.mid);
    fg.set(rx - 1, ry, FENNEC_KIT_PAL.lit);
    fg.set(rx - 2, ry, FENNEC_KIT_PAL.paw);
    return;
  }

  const tipDy = mode === 'flick' ? -1 : dy;
  fg.set(rx, ry, FENNEC_KIT_PAL.mid);
  fg.set(rx - 1, ry, FENNEC_KIT_PAL.lit);
  fg.set(rx - 2, ry + 1 + tipDy, FENNEC_KIT_PAL.paw);
}

function drawFennecKitBody(
  fg: PixelGrid,
  bx: number,
  by: number,
  opts?: { compact?: boolean; stretch?: boolean; chestPuff?: boolean }
): void {
  const rx = opts?.stretch ? 2.1 : opts?.compact ? 1.7 : 1.85;
  const ry = opts?.stretch ? 1.0 : 1.1;
  fg.ellipse(bx, by, rx, ry, FENNEC_KIT_PAL.mid);
  fg.ellipse(bx, by - 0.4, rx - 0.35, 0.6, FENNEC_KIT_PAL.lit);
  fg.set(Math.round(bx), Math.round(by + 1), FENNEC_KIT_PAL.belly);
  fg.set(Math.round(bx + rx), Math.round(by), FENNEC_KIT_PAL.belly);
  if (opts?.chestPuff) {
    fg.set(Math.round(bx + rx), Math.round(by + 1), FENNEC_KIT_PAL.belly);
  }
}

function drawFennecKitHead(
  fg: PixelGrid,
  hx: number,
  hy: number,
  opts?: { ear?: KitEarPose; blink?: boolean; bite?: boolean; tiltDown?: boolean }
): void {
  const rx = Math.round(hx);
  const ry = Math.round(hy);
  const ear = opts?.ear ?? 'alert';

  if (opts?.tiltDown) {
    fg.ellipse(rx, ry, 1.5, 1.25, FENNEC_KIT_PAL.lit);
    fg.set(rx - 1, ry + 1, FENNEC_KIT_PAL.belly);
    fg.set(rx, ry + 1, FENNEC_KIT_PAL.belly);
    fg.set(rx + 1, ry + 1, FENNEC_KIT_PAL.lit);
    fg.set(rx + 1, ry + 2, opts?.bite ? FENNEC_KIT_PAL.dark : FENNEC_KIT_PAL.belly);
    fg.set(rx + 2, ry + 2, FENNEC_KIT_PAL.nose);
    fg.set(rx + 1, ry, opts?.blink ? FENNEC_KIT_PAL.dark : FENNEC_KIT_PAL.eye);
    const earTop = Math.max(1, ry - 4);
    fg.line(rx - 1, ry - 2, rx - 2, earTop, FENNEC_KIT_PAL.dark);
    fg.line(rx, ry - 2, rx - 1, earTop, FENNEC_KIT_PAL.belly);
    fg.set(rx + 1, ry - 2, FENNEC_KIT_PAL.dark);
    return;
  }

  // Round petite desert-kit head & short 1-2px button muzzle
  fg.ellipse(rx, ry, 1.5, 1.25, FENNEC_KIT_PAL.lit);
  fg.set(rx - 1, ry + 1, FENNEC_KIT_PAL.belly);
  fg.set(rx, ry + 1, FENNEC_KIT_PAL.belly);
  fg.set(rx + 1, ry + 1, FENNEC_KIT_PAL.belly);

  fg.set(rx + 2, ry, FENNEC_KIT_PAL.nose);
  if (opts?.bite) {
    fg.set(rx + 2, ry + 1, FENNEC_KIT_PAL.belly);
  }
  fg.set(rx + 1, ry, opts?.blink ? FENNEC_KIT_PAL.dark : FENNEC_KIT_PAL.eye);

  // Oversized signature Fennec ears clamped strictly >= 2 so outline >= 1
  const topY = Math.max(2, ry - 5);
  const midY = Math.max(2, ry - 4);
  const lowY = Math.max(2, ry - 3);
  if (ear === 'pinned') {
    fg.set(rx, ry - 2, FENNEC_KIT_PAL.lit);
    fg.set(rx - 1, ry - 2, FENNEC_KIT_PAL.belly);
    fg.set(rx - 2, ry - 2, FENNEC_KIT_PAL.dark);
    fg.set(rx - 2, lowY, FENNEC_KIT_PAL.belly);
    fg.set(rx - 3, lowY, FENNEC_KIT_PAL.dark);
  } else if (ear === 'twitch') {
    fg.set(rx + 1, ry - 2, FENNEC_KIT_PAL.dark);
    fg.set(rx + 1, lowY, FENNEC_KIT_PAL.belly);
    fg.set(rx + 1, midY, FENNEC_KIT_PAL.dark);
    fg.set(rx, ry - 2, FENNEC_KIT_PAL.belly);
    fg.set(rx - 1, ry - 2, FENNEC_KIT_PAL.dark);
    fg.set(rx - 1, lowY, FENNEC_KIT_PAL.belly);
    fg.set(rx - 2, lowY, FENNEC_KIT_PAL.dark);
    fg.set(rx - 2, midY, FENNEC_KIT_PAL.belly);
    fg.set(rx - 2, topY, FENNEC_KIT_PAL.dark);
  } else if (ear === 'forward') {
    fg.set(rx + 1, ry - 2, FENNEC_KIT_PAL.dark);
    fg.set(rx + 1, lowY, FENNEC_KIT_PAL.mid);
    fg.set(rx, ry - 2, FENNEC_KIT_PAL.belly);
    fg.set(rx - 1, ry - 2, FENNEC_KIT_PAL.dark);
    fg.set(rx, lowY, FENNEC_KIT_PAL.belly);
    fg.set(rx - 1, lowY, FENNEC_KIT_PAL.dark);
    fg.set(rx, midY, FENNEC_KIT_PAL.mid);
    fg.set(rx, topY, FENNEC_KIT_PAL.dark);
  } else if (ear === 'relaxed') {
    fg.set(rx, ry - 2, FENNEC_KIT_PAL.belly);
    fg.set(rx - 1, ry - 2, FENNEC_KIT_PAL.dark);
    fg.set(rx - 1, lowY, FENNEC_KIT_PAL.belly);
    fg.set(rx - 2, lowY, FENNEC_KIT_PAL.dark);
    fg.set(rx + 1, ry - 2, FENNEC_KIT_PAL.dark);
  } else {
    // Giant flared triangular kit ears
    fg.set(rx + 1, ry - 2, FENNEC_KIT_PAL.dark);
    fg.set(rx + 1, lowY, FENNEC_KIT_PAL.belly);
    fg.set(rx + 1, midY, FENNEC_KIT_PAL.dark);
    fg.set(rx, ry - 2, FENNEC_KIT_PAL.belly);
    fg.set(rx - 1, ry - 2, FENNEC_KIT_PAL.dark);
    fg.set(rx - 1, lowY, FENNEC_KIT_PAL.belly);
    fg.set(rx - 2, lowY, FENNEC_KIT_PAL.dark);
    fg.set(rx - 1, midY, FENNEC_KIT_PAL.belly);
    fg.set(rx - 2, midY, FENNEC_KIT_PAL.dark);
    fg.set(rx - 1, topY, FENNEC_KIT_PAL.dark);
  }
}

function drawAnimalFoxFennecKitIdle(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const breath = frame >= 4 && frame <= 9;
  const ear: KitEarPose =
    frame === 2 || frame === 3 || frame === 11 || frame === 12 ? 'twitch' : 'alert';
  const tailMode = frame === 6 || frame === 7 ? 'flick' : 'low';
  const tailDy = frame === 8 || frame === 15 ? -1 : 0;
  const blink = frame === 13 || frame === 15;

  const by = 11.4;
  drawFennecKitLeg(fg, 6, by + 1, 6, 13, true);
  drawFennecKitLeg(fg, 9, by + 1, 9, 13, true);
  drawFennecKitTail(fg, 5, Math.round(by), tailMode, tailDy);
  drawFennecKitBody(fg, 7.3, by, { chestPuff: breath });
  drawFennecKitLeg(fg, 6, by + 1, 5, 13, false);
  drawFennecKitLeg(fg, 8, by + 1, 8, 13, false);
  drawFennecKitHead(fg, 9, 9, { ear, blink });

  fg.outline(FENNEC_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxFennecKitRoam(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const step = frame % 4;
  const half = frame >= 8;
  const bob = step === 1 || step === 3 ? -1 : 0;
  const by = 11.4 + bob;
  const tailDy = frame % 8 >= 2 && frame % 8 <= 5 ? -1 : 0;
  const blink = frame === 11;
  const ear: KitEarPose = frame === 13 || frame === 14 ? 'twitch' : 'alert';

  let frX = 6, frY = 13, ffX = 9, ffY = 13, nrX = 5, nrY = 13, nfX = 8, nfY = 13;
  if (step === 0) {
    nrX = 5; nrY = 12; ffX = 9; ffY = 12;
  } else if (step === 1) {
    frX = 5; frY = 13; nrX = 6; nrY = 12; ffX = 9; ffY = 12;
  } else if (step === 2) {
    nrX = 5; nrY = 13; ffX = 8; ffY = 13; frX = 6; frY = 12; nfX = 9; nfY = 12;
  } else {
    nrX = 4; nrY = 13; ffX = 8; ffY = 13; frX = 6; frY = 12; nfX = 9; nfY = 12;
  }

  drawFennecKitLeg(fg, 6, by + 1, frX, frY, true);
  drawFennecKitLeg(fg, 9, by + 1, ffX, ffY, true);
  drawFennecKitTail(fg, 5, Math.round(by), 'low', half ? tailDy : 0);
  drawFennecKitBody(fg, 7.3, by);
  drawFennecKitLeg(fg, 5, by + 1, nrX, nrY, false);
  drawFennecKitLeg(fg, 8, by + 1, nfX, nfY, false);
  drawFennecKitHead(fg, 9, 9 + bob, { ear, blink });

  fg.outline(FENNEC_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxFennecKitRest(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const inhale = frame >= 4 && frame <= 10;
  const earTwitch = frame === 8 || frame === 9;
  const tailShift = frame >= 5 && frame <= 9 ? 1 : 0;

  fg.ellipse(7, 12.0, 2.2, 1.15, FENNEC_KIT_PAL.mid);
  fg.ellipse(7, 11.4, 1.7, 0.7, FENNEC_KIT_PAL.lit);
  if (inhale) {
    fg.set(6, 10, FENNEC_KIT_PAL.lit);
    fg.set(7, 10, FENNEC_KIT_PAL.lit);
  }
  fg.line(5, 13, 8, 13, FENNEC_KIT_PAL.belly);
  fg.set(5, 13, FENNEC_KIT_PAL.paw);

  const hx = 9;
  const hy = 10;
  fg.ellipse(hx, hy, 1.4, 1.2, FENNEC_KIT_PAL.lit);
  fg.set(hx + 1, hy, FENNEC_KIT_PAL.dark);
  fg.set(hx + 2, hy + 1, FENNEC_KIT_PAL.nose);
  // Big relaxed Fennec kit ears
  fg.set(hx, hy - 2, FENNEC_KIT_PAL.belly);
  fg.set(hx - 1, hy - 2, FENNEC_KIT_PAL.dark);
  fg.set(hx - 1, hy - 3, FENNEC_KIT_PAL.belly);
  fg.set(hx - 2, hy - 3, FENNEC_KIT_PAL.dark);
  fg.set(hx - 2, hy - 4, FENNEC_KIT_PAL.dark);
  fg.set(hx + 1, hy - 2, FENNEC_KIT_PAL.dark);
  if (earTwitch) fg.set(hx - 1, hy - 4, FENNEC_KIT_PAL.mid);

  fg.line(6, 11, 9, 11, FENNEC_KIT_PAL.dark);
  fg.ellipse(8.0, 12.5, 1.7, 0.7, FENNEC_KIT_PAL.mid);
  fg.set(9, 12 - (tailShift > 0 ? 1 : 0), FENNEC_KIT_PAL.paw);
  if (frame === 15) fg.set(9, 12, FENNEC_KIT_PAL.dark);

  fg.outline(FENNEC_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxFennecKitFlee(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const sub = frame % 8;
  const blink = frame === 11;

  let by = 11.4, stretch = true;
  let frX = 6, frY = 13, ffX = 9, ffY = 13, nrX = 5, nrY = 13, nfX = 8, nfY = 13;
  if (sub === 0) {
    stretch = false;
  } else if (sub === 1) {
    by = 10.8; frX = 4; nrX = 5; ffX = 11; ffY = 12; nfX = 10; nfY = 12;
  } else if (sub === 2 || sub === 3) {
    by = 10.2; frX = 3; frY = 12; nrX = 4; nrY = 12; ffX = 11; ffY = 11; nfX = 10; nfY = 12;
  } else if (sub === 4) {
    by = 11.0; frX = 5; frY = 12; nrX = 6; nrY = 12; ffX = 11; ffY = 13; nfX = 10; nfY = 13;
  } else if (sub === 5) {
    frX = 7; frY = 12; nrX = 6; nrY = 12;
  } else {
    stretch = false;
  }

  drawFennecKitLeg(fg, 6, by + 1, frX, frY, true);
  drawFennecKitLeg(fg, 9, by + 1, ffX, ffY, true);
  drawFennecKitTail(fg, 5, Math.round(by), 'stream');
  drawFennecKitBody(fg, 7.3, by, { stretch });
  drawFennecKitLeg(fg, 5, by + 1, nrX, nrY, false);
  drawFennecKitLeg(fg, 8, by + 1, nfX, nfY, false);
  drawFennecKitHead(fg, 9, Math.round(by) - 2, { ear: 'pinned', blink });

  fg.outline(FENNEC_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxFennecKitFeed(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const by = 11.4;

  drawFennecKitLeg(fg, 6, by + 1, 6, 13, true);
  drawFennecKitLeg(fg, 9, by + 1, 9, 13, true);
  drawFennecKitTail(fg, 5, Math.round(by), frame >= 7 && frame <= 10 ? 'flick' : 'low');
  drawFennecKitBody(fg, 7.3, by, { chestPuff: frame >= 8 && frame <= 10 });
  drawFennecKitLeg(fg, 6, by + 1, 5, 13, false);
  drawFennecKitLeg(fg, 8, by + 1, 8, 13, false);

  let hx = 9, hy = 9, tiltDown = false, bite = false, blink = false;
  let ear: KitEarPose = 'alert';

  if (frame === 1) {
    hy = 10; ear = 'forward';
  } else if (frame === 2) {
    hx = 10; hy = 10; tiltDown = true; ear = 'forward';
  } else if (frame === 3 || frame === 11) {
    hx = 10; hy = 11; tiltDown = true; bite = true;
  } else if (frame === 4 || frame === 5 || frame === 12) {
    hx = 10; hy = 11; tiltDown = true; blink = frame === 5;
  } else if (frame === 6 || frame === 13) {
    hx = 10; hy = 10; tiltDown = true;
  } else if (frame >= 7 && frame <= 10) {
    hx = 9; hy = 10; bite = frame === 7 || frame === 9; blink = frame === 8; ear = 'relaxed';
  } else if (frame === 14) {
    hy = 10;
  } else if (frame === 15) {
    blink = true;
  }

  if (hy >= 10) fg.line(8, Math.round(by), hx, hy, FENNEC_KIT_PAL.lit);
  drawFennecKitHead(fg, hx, hy, { ear, blink, bite, tiltDown });

  fg.outline(FENNEC_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxFennecKitPounce(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  if (frame === 0 || frame === 14 || frame === 15) {
    const by = 11.4;
    drawFennecKitLeg(fg, 6, by + 1, 6, 13, true);
    drawFennecKitLeg(fg, 9, by + 1, 9, 13, true);
    drawFennecKitTail(fg, 5, Math.round(by), 'low');
    drawFennecKitBody(fg, 7.3, by);
    drawFennecKitLeg(fg, 6, by + 1, 5, 13, false);
    drawFennecKitLeg(fg, 8, by + 1, 8, 13, false);
    drawFennecKitHead(fg, 9, 9, { ear: frame === 0 ? 'forward' : 'alert', blink: frame === 14 });
  } else if (frame === 1 || frame === 2) {
    const by = 12.0;
    drawFennecKitLeg(fg, 6, by, 5, 13, true);
    drawFennecKitLeg(fg, 9, by, 9, 13, true);
    drawFennecKitTail(fg, 5, Math.round(by), 'low');
    drawFennecKitBody(fg, 7.3, by, { compact: true });
    drawFennecKitLeg(fg, 5, by, 4, 13, false);
    drawFennecKitLeg(fg, 8, by, 8, 13, false);
    drawFennecKitHead(fg, 9, 10, { ear: 'forward' });
  } else if (frame === 3 || frame === 4) {
    const lift = frame === 4 ? 1 : 0;
    drawFennecKitLeg(fg, 6, 11 - lift, 5, 13 - lift, true);
    drawFennecKitLeg(fg, 5, 11 - lift, 4, 13 - lift, false);
    drawFennecKitTail(fg, 5, 11 - lift, 'low');
    fg.ellipse(7.3, 9.8 - lift, 1.9, 1.1, FENNEC_KIT_PAL.mid);
    fg.ellipse(7.3, 9.3 - lift, 1.5, 0.65, FENNEC_KIT_PAL.lit);
    drawFennecKitLeg(fg, 9, 9 - lift, 10, 10 - lift, true);
    drawFennecKitLeg(fg, 8, 10 - lift, 9, 11 - lift, false);
    drawFennecKitHead(fg, 9, 8 - lift, { ear: 'forward' });
  } else if (frame === 5 || frame === 6) {
    const apexY = 8.4;
    const pitch = frame === 6 ? 1 : 0;
    drawFennecKitLeg(fg, 5, apexY + 1, 4, apexY + 3, true);
    drawFennecKitLeg(fg, 5, apexY + 1, 3, apexY + 3, false);
    drawFennecKitTail(fg, 5, Math.round(apexY), 'high');
    fg.ellipse(7.3, apexY, 1.9, 1.1, FENNEC_KIT_PAL.mid);
    fg.ellipse(7.3, apexY - 0.4, 1.5, 0.65, FENNEC_KIT_PAL.lit);
    drawFennecKitLeg(fg, 8, apexY + 1, 10, apexY + 2 + pitch, true);
    drawFennecKitLeg(fg, 8, apexY + 1, 9, apexY + 3 + pitch, false);
    drawFennecKitHead(fg, 9, Math.round(apexY) - 1 + pitch, { ear: 'forward', tiltDown: frame === 6 });
  } else if (frame === 7 || frame === 8) {
    const dy = frame === 8 ? 2 : 0;
    drawFennecKitTail(fg, 5, 8 + dy, 'dive');
    drawFennecKitLeg(fg, 5, 9 + dy, 4, 10 + dy, true);
    drawFennecKitLeg(fg, 5, 9 + dy, 4, 11 + dy, false);
    fg.ellipse(7.3, 9.2 + dy, 1.85, 1.1, FENNEC_KIT_PAL.mid);
    fg.ellipse(7.6, 8.7 + dy, 1.4, 0.65, FENNEC_KIT_PAL.lit);
    drawFennecKitLeg(fg, 8, 9 + dy, 10, 11 + dy, true);
    drawFennecKitLeg(fg, 8, 10 + dy, 9, 12 + dy, false);
    drawFennecKitHead(fg, 9, 9 + dy, { ear: 'pinned', tiltDown: true });
  } else if (frame >= 9 && frame <= 11) {
    const wiggle = frame === 10 ? 1 : 0;
    drawFennecKitTail(fg, 5, 10 - wiggle, 'dive');
    drawFennecKitLeg(fg, 6, 11, 5, 13, true);
    drawFennecKitLeg(fg, 5, 11, 4, 13, false);
    fg.ellipse(7.2, 10.9, 1.85, 1.1, FENNEC_KIT_PAL.mid);
    fg.ellipse(7.0, 10.3, 1.4, 0.65, FENNEC_KIT_PAL.lit);
    drawFennecKitLeg(fg, 9, 11, 10, 13, true);
    drawFennecKitLeg(fg, 8, 12, 9, 13, false);
    drawFennecKitHead(fg, 9, 11, { ear: 'pinned', tiltDown: true, blink: true });
  } else {
    const pull = frame === 12 ? 1 : 0;
    const by = 11.4;
    drawFennecKitLeg(fg, 6, by + 1, 6, 13, true);
    drawFennecKitLeg(fg, 9, by + 1, 9, 13, true);
    drawFennecKitTail(fg, 5, Math.round(by), 'low', pull ? -1 : 0);
    drawFennecKitBody(fg, 7.3, by);
    drawFennecKitLeg(fg, 6, by + 1, 5, 13, false);
    drawFennecKitLeg(fg, 8, by + 1, 8, 13, false);
    drawFennecKitHead(fg, 9, 9 + pull, { ear: 'alert', tiltDown: frame === 12 });
  }

  fg.outline(FENNEC_KIT_PAL.outline);
  return fg.toCanvas();
}

function drawAnimalFoxFennecKitDrink(frame: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);
  const by = 11.4;
  drawFennecKitLeg(fg, 6, by + 1, 6, 13, true);
  drawFennecKitLeg(fg, 9, by + 1, 9, 13, true);
  drawFennecKitTail(fg, 5, Math.round(by), frame >= 8 && frame <= 11 ? 'flick' : 'low');
  drawFennecKitBody(fg, 7.3, by);
  drawFennecKitLeg(fg, 6, by + 1, 5, 13, false);
  drawFennecKitLeg(fg, 8, by + 1, 8, 13, false);

  let hx = 9, hy = 9, tiltDown = false, bite = false, blink = false;
  let ear: KitEarPose = 'alert';

  if (frame === 1) {
    hy = 10; ear = 'forward';
  } else if (frame >= 2 && frame <= 8) {
    hx = 10;
    hy = frame === 4 || frame === 6 ? 11 : 10;
    tiltDown = true;
    bite = frame === 3 || frame === 5 || frame === 7;
    blink = frame === 6;
    ear = 'relaxed';
  } else if (frame === 9 || frame === 10) {
    hx = 9; hy = 10; ear = 'relaxed'; blink = frame === 10;
  } else if (frame === 11 || frame === 12) {
    hx = 9; hy = 9; bite = frame === 11;
  } else if (frame === 15) {
    blink = true;
  }

  if (hy >= 10) fg.line(8, Math.round(by), hx, hy, FENNEC_KIT_PAL.lit);
  drawFennecKitHead(fg, hx, hy, { ear, blink, bite, tiltDown });

  fg.outline(FENNEC_KIT_PAL.outline);
  return fg.toCanvas();
}

export const FOX_FENNEC_KIT_ITEMS: SpriteAssetDef[] = [
  { name: 'animal_fox_fennec_kit_idle_4x4', label: 'Fennec Fox Kit — Idle (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxFennecKitIdle },
  { name: 'animal_fox_fennec_kit_roam_4x4', label: 'Fennec Fox Kit — Roam Trot (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxFennecKitRoam },
  { name: 'animal_fox_fennec_kit_rest_4x4', label: 'Fennec Fox Kit — Rest Curled (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxFennecKitRest },
  { name: 'animal_fox_fennec_kit_flee_4x4', label: 'Fennec Fox Kit — Flee Run (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxFennecKitFlee },
  { name: 'animal_fox_fennec_kit_feed_4x4', label: 'Fennec Fox Kit — Feed (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxFennecKitFeed },
  { name: 'animal_fox_fennec_kit_pounce_4x4', label: 'Fennec Fox Kit — Pounce (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxFennecKitPounce },
  { name: 'animal_fox_fennec_kit_drink_4x4', label: 'Fennec Fox Kit — Drink (4×4)', cellW: 16, cellH: 16, animated: true, fn: drawAnimalFoxFennecKitDrink },
];

// =============================================================================
// EGGS (16x16, 4x4 Static Top Row) — Wild Bird, Duck, Chicken, Penguin
// =============================================================================

const EGG_PALS = {
  wild: {
    outline: hex('#2b3d40'),
    dark: hex('#4e7d79'),
    mid: hex('#72aba1'),
    lit: hex('#9fd1c6'),
    speckle: hex('#3c5b59'),
  },
  duck: {
    outline: hex('#3b4736'),
    dark: hex('#99ab89'),
    mid: hex('#c5d6b7'),
    lit: hex('#e6f0da'),
  },
  chicken: {
    outline: hex('#4a3729'),
    dark: hex('#ba926a'),
    mid: hex('#dfb98e'),
    lit: hex('#f7e4c6'),
  },
  penguin: {
    outline: hex('#313b52'),
    dark: hex('#99abc7'),
    mid: hex('#d5e0f0'),
    lit: hex('#f5f9ff'),
  },
};

function drawAnimalEggs(index: number): HTMLCanvasElement {
  const fg = new PixelGrid(16, 16);

  if (index === 0) {
    // 1. Wild bird — small (6x7 incl. outline), muted blue-green, subtle speckles
    const p = EGG_PALS.wild;
    fg.set(7, 8, p.lit);
    fg.set(8, 8, p.mid);

    fg.set(6, 9, p.lit);
    fg.set(7, 9, p.lit);
    fg.set(8, 9, p.speckle);
    fg.set(9, 9, p.mid);

    fg.set(6, 10, p.mid);
    fg.set(7, 10, p.mid);
    fg.set(8, 10, p.mid);
    fg.set(9, 10, p.dark);

    fg.set(6, 11, p.mid);
    fg.set(7, 11, p.speckle);
    fg.set(8, 11, p.dark);
    fg.set(9, 11, p.dark);

    fg.set(7, 12, p.dark);
    fg.set(8, 12, p.dark);

    fg.outline(p.outline);
  } else if (index === 1) {
    // 2. Duck — slightly larger (7x8 incl. outline), pale sage-green
    const p = EGG_PALS.duck;
    fg.set(8, 7, p.lit);

    fg.set(7, 8, p.lit);
    fg.set(8, 8, p.lit);
    fg.set(9, 8, p.mid);

    fg.set(6, 9, p.lit);
    fg.set(7, 9, p.lit);
    fg.set(8, 9, p.mid);
    fg.set(9, 9, p.mid);
    fg.set(10, 9, p.mid);

    fg.set(6, 10, p.mid);
    fg.set(7, 10, p.mid);
    fg.set(8, 10, p.mid);
    fg.set(9, 10, p.mid);
    fg.set(10, 10, p.dark);

    fg.set(6, 11, p.mid);
    fg.set(7, 11, p.mid);
    fg.set(8, 11, p.dark);
    fg.set(9, 11, p.dark);
    fg.set(10, 11, p.dark);

    fg.set(7, 12, p.dark);
    fg.set(8, 12, p.dark);
    fg.set(9, 12, p.dark);

    fg.outline(p.outline);
  } else if (index === 2) {
    // 3. Chicken — classic egg shape (8x9 incl. outline), warm tan / ivory
    const p = EGG_PALS.chicken;
    fg.set(7, 6, p.lit);
    fg.set(8, 6, p.mid);

    fg.set(6, 7, p.lit);
    fg.set(7, 7, p.lit);
    fg.set(8, 7, p.mid);
    fg.set(9, 7, p.mid);

    fg.set(6, 8, p.lit);
    fg.set(7, 8, p.lit);
    fg.set(8, 8, p.mid);
    fg.set(9, 8, p.mid);

    fg.set(5, 9, p.lit);
    fg.set(6, 9, p.mid);
    fg.set(7, 9, p.mid);
    fg.set(8, 9, p.mid);
    fg.set(9, 9, p.mid);
    fg.set(10, 9, p.dark);

    fg.set(5, 10, p.mid);
    fg.set(6, 10, p.mid);
    fg.set(7, 10, p.mid);
    fg.set(8, 10, p.mid);
    fg.set(9, 10, p.dark);
    fg.set(10, 10, p.dark);

    fg.set(5, 11, p.mid);
    fg.set(6, 11, p.mid);
    fg.set(7, 11, p.dark);
    fg.set(8, 11, p.dark);
    fg.set(9, 11, p.dark);
    fg.set(10, 11, p.dark);

    fg.set(6, 12, p.dark);
    fg.set(7, 12, p.dark);
    fg.set(8, 12, p.dark);
    fg.set(9, 12, p.dark);

    fg.outline(p.outline);
  } else if (index === 3) {
    // 4. Penguin — largest of the four (10x11 incl. outline), cool off-white + soft blue-gray shadow
    const p = EGG_PALS.penguin;
    fg.set(7, 4, p.lit);
    fg.set(8, 4, p.mid);

    fg.set(6, 5, p.lit);
    fg.set(7, 5, p.lit);
    fg.set(8, 5, p.mid);
    fg.set(9, 5, p.mid);

    fg.set(5, 6, p.lit);
    fg.set(6, 6, p.lit);
    fg.set(7, 6, p.lit);
    fg.set(8, 6, p.mid);
    fg.set(9, 6, p.mid);
    fg.set(10, 6, p.mid);

    fg.set(5, 7, p.lit);
    fg.set(6, 7, p.lit);
    fg.set(7, 7, p.mid);
    fg.set(8, 7, p.mid);
    fg.set(9, 7, p.mid);
    fg.set(10, 7, p.mid);

    fg.set(4, 8, p.lit);
    fg.set(5, 8, p.lit);
    fg.set(6, 8, p.mid);
    fg.set(7, 8, p.mid);
    fg.set(8, 8, p.mid);
    fg.set(9, 8, p.mid);
    fg.set(10, 8, p.dark);
    fg.set(11, 8, p.dark);

    fg.set(4, 9, p.mid);
    fg.set(5, 9, p.mid);
    fg.set(6, 9, p.mid);
    fg.set(7, 9, p.mid);
    fg.set(8, 9, p.mid);
    fg.set(9, 9, p.dark);
    fg.set(10, 9, p.dark);
    fg.set(11, 9, p.dark);

    fg.set(4, 10, p.mid);
    fg.set(5, 10, p.mid);
    fg.set(6, 10, p.mid);
    fg.set(7, 10, p.dark);
    fg.set(8, 10, p.dark);
    fg.set(9, 10, p.dark);
    fg.set(10, 10, p.dark);
    fg.set(11, 10, p.dark);

    fg.set(5, 11, p.mid);
    fg.set(6, 11, p.dark);
    fg.set(7, 11, p.dark);
    fg.set(8, 11, p.dark);
    fg.set(9, 11, p.dark);
    fg.set(10, 11, p.dark);

    fg.set(6, 12, p.dark);
    fg.set(7, 12, p.dark);
    fg.set(8, 12, p.dark);
    fg.set(9, 12, p.dark);

    fg.outline(p.outline);
  }

  return fg.toCanvas();
}

export const ANIMAL_EGGS_ITEMS: SpriteAssetDef[] = [
  {
    name: 'animal_eggs_4x4',
    label: 'Animal Eggs — Wild Bird, Duck, Chicken, Penguin (4×4)',
    cellW: 16,
    cellH: 16,
    animated: false,
    frameLabels: ['Wild Bird', 'Duck', 'Chicken', 'Penguin'],
    fn: drawAnimalEggs,
  },
];



