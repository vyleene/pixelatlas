import { RGBA, hex, mulberry32 } from './core';

export const COASTAL_LOGICAL_W = 480;
export const COASTAL_LOGICAL_H = 270;
export const COASTAL_EXPORT_SCALE = 4;
export const COASTAL_EXPORT_W = COASTAL_LOGICAL_W * COASTAL_EXPORT_SCALE; // 1920
export const COASTAL_EXPORT_H = COASTAL_LOGICAL_H * COASTAL_EXPORT_SCALE; // 1080

export interface CoastalAnimationOptions {
  windStrength: number; // 0..2 (default 1)
  waveIntensity: number; // 0..2 (default 1)
  showWaves: boolean;
  showTrees: boolean;
  showWindAndLeaves: boolean;
  showBirds: boolean;
  showCloudShadows: boolean;
}

export const DEFAULT_COASTAL_OPTIONS: CoastalAnimationOptions = {
  windStrength: 1.0,
  waveIntensity: 1.0,
  showWaves: true,
  showTrees: true,
  showWindAndLeaves: true,
  showBirds: true,
  showCloudShadows: true,
};

// Palette matched closely to the Coastal Peninsula reference artwork
const C_PAL = {
  // Deep Ocean & Wave Ripples
  seaDeepest: hex('#082348'),
  seaDeep: hex('#0a2a54'),
  seaMidDeep: hex('#0d3261'),
  seaRippleDark: hex('#10477a'),
  seaRippleMid: hex('#185a94'),
  seaRippleHi: hex('#2372b0'),
  seaGlint: hex('#56a9d6'),

  // Coastal Shallows & Cove Water
  shallowOuter: hex('#0b426b'),
  shallowMid: hex('#0c5b82'),
  shallowInner: hex('#117b9c'),
  shallowBright: hex('#1da0ba'),
  shallowGlow: hex('#43c5d4'),

  // Foam & Surf
  foamDeep: hex('#6bc2d6'),
  foamMid: hex('#bae9f2'),
  foamBright: hex('#f2fbff'),

  // Sand & Wet Shore
  sandWet: hex('#9e6c4b'),
  sandShade: hex('#cf915d'),
  sandMid: hex('#eeb372'),
  sandLit: hex('#f8d292'),
  sandBright: hex('#fce3b0'),

  // Cliffs & Mountains
  cliffHi: hex('#e5a773'),
  cliffLit: hex('#d89060'),
  cliffMid: hex('#b56c48'),
  cliffDark: hex('#824737'),
  cliffDeep: hex('#592d29'),
  cliffShadowHi: hex('#5b5173'),
  cliffShadowMid: hex('#463d5c'),
  cliffShadowDark: hex('#322b45'),
  cliffCrevice: hex('#221c30'),

  // Mountains Distant Cool Slopes
  mtnShadow: hex('#384876'),
  mtnShadowDark: hex('#263052'),

  // Rocks & Boulders
  rockHi: hex('#a8a2b2'),
  rockMid: hex('#7a7388'),
  rockDark: hex('#4a435c'),
  rockDeep: hex('#2d273b'),

  // Grass & Foliage
  grassHi: hex('#a5bc36'),
  grassLit: hex('#8ba632'),
  grassMid: hex('#6e8d2e'),
  grassShade: hex('#4f712a'),
  grassDeep: hex('#2b5642'),
  grassTreeShadow: hex('#1e4236'),

  // Trees
  trunkLit: hex('#9e5735'),
  trunkMid: hex('#703927'),
  trunkDark: hex('#42201d'),
  leafHi: hex('#b4ca3c'),
  leafLit: hex('#8db032'),
  leafMid: hex('#588836'),
  leafShade: hex('#2e6246'),
  leafDeep: hex('#194038'),

  // Birds & Atmospheric accents
  birdWhite: hex('#f2f6fa'),
  birdWing: hex('#b7cadb'),
  birdDark: hex('#364966'),
};

function hash2(ix: number, iy: number): number {
  let h = ix * 374761393 + iy * 668265263;
  h = (h ^ (h >> 13)) * 1274126177;
  return ((h ^ (h >> 16)) >>> 0) / 4294967296;
}

function smoothNoise2(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm2(x: number, y: number, octaves = 3): number {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    val += smoothNoise2(x * freq, y * freq) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2.02;
  }
  return val / norm;
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function ellipseField(
  px: number,
  py: number,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  rot = 0
): number {
  const dx = px - cx;
  const dy = py - cy;
  const c = Math.cos(rot);
  const s = Math.sin(rot);
  const ux = (dx * c + dy * s) / rx;
  const uy = (-dx * s + dy * c) / ry;
  return Math.sqrt(ux * ux + uy * uy);
}

interface GrassTuft {
  x: number;
  y: number;
  tall: number;
  bright: boolean;
  phase: number;
}

interface TreeDef {
  x: number;
  y: number;
  scaleBucket: 0 | 1 | 2; // 0=small, 1=medium, 2=tall
  variant: 0 | 1 | 2;
  phase: number;
}

interface TreeStampPixel {
  dx: number;
  dy: number;
  r: number;
  g: number;
  b: number;
  alpha: number; // 255 = opaque, <255 = shadow blend
}

interface SeaStack {
  x: number;
  y: number;
  rx: number;
  ry: number;
  height: number;
  phase: number;
}

interface WaveRipple {
  x: number;
  y: number;
  len: number;
  speed: number;
  phase: number;
  tier: number;
}

interface WindStreak {
  x: number;
  y: number;
  len: number;
  speed: number;
  phase: number;
  vy: number;
}

interface LeafParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  gold: boolean;
}

interface BirdDef {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  speed: number;
  phase: number;
  flapSpeed: number;
}

interface SprayCluster {
  x: number;
  y: number;
  phase: number;
  dir: number;
}

const TERRAIN_WATER = 0;
const TERRAIN_SAND = 1;
const TERRAIN_CLIFF = 2;
const TERRAIN_GRASS = 3;
const TERRAIN_MOUNTAIN = 4;

export class CoastalSceneEngine {
  readonly w = COASTAL_LOGICAL_W;
  readonly h = COASTAL_LOGICAL_H;

  private basePixels: Uint8ClampedArray;
  private framePixels: Uint8ClampedArray;
  private terrainType: Uint8Array;
  private waterDepth: Float32Array;
  private coveGlow: Float32Array;
  private beachMask: Uint8Array;
  private beachShoreDist: Float32Array;

  // Fast precomputed index lists for animated water/beach passes
  private shallowWaterPixels: Array<{ idx: number; x: number; y: number; d: number; cove: number }> = [];
  private beachPixels: Array<{ idx: number; x: number; y: number; bd: number }> = [];

  // Pre-baked tree stamps indexed by [variant * 3 + scaleBucket][swayIdx (0..4 => sway -2..+2)]
  private treeStamps: TreeStampPixel[][][] = [];

  private grassTufts: GrassTuft[] = [];
  private trees: TreeDef[] = [];
  private seaStacks: SeaStack[] = [];
  private waveRipples: WaveRipple[] = [];
  private windStreaks: WindStreak[] = [];
  private leaves: LeafParticle[] = [];
  private birds: BirdDef[] = [];
  private sprays: SprayCluster[] = [];

  private offscreenCanvas: HTMLCanvasElement | null = null;
  private offscreenCtx: CanvasRenderingContext2D | null = null;
  private imgData: ImageData | null = null;

  constructor() {
    const len = this.w * this.h;
    this.basePixels = new Uint8ClampedArray(len * 4);
    this.framePixels = new Uint8ClampedArray(len * 4);
    this.terrainType = new Uint8Array(len);
    this.waterDepth = new Float32Array(len);
    this.coveGlow = new Float32Array(len);
    this.beachMask = new Uint8Array(len);
    this.beachShoreDist = new Float32Array(len);

    this.bakeStaticTerrain();
    this.prebakeTreeStamps();
    this.populateAmbientEntities();
  }

  private setBasePixel(x: number, y: number, col: RGBA): void {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = (y * this.w + x) * 4;
    this.basePixels[i] = col[0];
    this.basePixels[i + 1] = col[1];
    this.basePixels[i + 2] = col[2];
    this.basePixels[i + 3] = 255;
  }

  private setFramePixel(x: number, y: number, col: RGBA): void {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = (y * this.w + x) * 4;
    this.framePixels[i] = col[0];
    this.framePixels[i + 1] = col[1];
    this.framePixels[i + 2] = col[2];
    this.framePixels[i + 3] = 255;
  }

  private blendFramePixel(x: number, y: number, col: RGBA, alpha: number): void {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const a = clamp(alpha, 0, 1);
    if (a <= 0.01) return;
    const i = (y * this.w + x) * 4;
    this.framePixels[i] = Math.round(this.framePixels[i] * (1 - a) + col[0] * a);
    this.framePixels[i + 1] = Math.round(this.framePixels[i + 1] * (1 - a) + col[1] * a);
    this.framePixels[i + 2] = Math.round(this.framePixels[i + 2] * (1 - a) + col[2] * a);
  }

  private bakeStaticTerrain(): void {
    const w = this.w;
    const h = this.h;

    const plateauElev = new Float32Array(w * h);
    const sandScore = new Float32Array(w * h);
    const mountainElev = new Float32Array(w * h);

    // Sculpted plateau lobes matching the reference Coastal Peninsula composition
    const plateaus = [
      // Narrow northern headland above Cove 1
      { cx: 294, cy: 13, rx: 30, ry: 11, rot: -0.1, h: 0.96 },
      { cx: 365, cy: 16, rx: 64, ry: 22, rot: -0.05, h: 1.0 },
      // Upper-west grassy headland south of Cove 1
      { cx: 256, cy: 69, rx: 34, ry: 13, rot: -0.18, h: 0.98 },
      { cx: 308, cy: 84, rx: 70, ry: 26, rot: -0.08, h: 1.04 },
      // Iconic upper-west cliff bastion jutting west
      { cx: 204, cy: 92, rx: 32, ry: 14, rot: -0.2, h: 0.98 },
      // Mid-west cliff bastion jutting furthest west
      { cx: 186, cy: 124, rx: 32, ry: 15, rot: -0.18, h: 0.96 },
      { cx: 266, cy: 128, rx: 64, ry: 24, rot: -0.08, h: 1.04 },
      // Mid-lower terraced headland
      { cx: 226, cy: 160, rx: 40, ry: 16, rot: -0.16, h: 0.98 },
      { cx: 312, cy: 160, rx: 72, ry: 28, rot: -0.06, h: 1.06 },
      // Lower cove guarding promontory
      { cx: 278, cy: 188, rx: 28, ry: 13, rot: -0.22, h: 0.94 },
      // Broad eastern wooded slopes behind Cove 2
      { cx: 424, cy: 128, rx: 98, ry: 78, rot: 0.05, h: 1.12 },
      { cx: 452, cy: 212, rx: 58, ry: 52, rot: 0.1, h: 1.05 },
      // Bottom-right cliff promontory framing the southern mouth of Cove 2
      { cx: 396, cy: 246, rx: 42, ry: 14, rot: -0.14, h: 0.98 },
      { cx: 456, cy: 252, rx: 42, ry: 18, rot: 0.0, h: 1.02 },
    ];

    // Jagged mountain peaks rising along top-right horizon
    const peaks = [
      { cx: 388, cy: 8, rx: 30, ry: 22, h: 1.55 },
      { cx: 444, cy: 4, rx: 38, ry: 28, h: 1.85 },
      { cx: 472, cy: 20, rx: 30, ry: 24, h: 1.62 },
      { cx: 416, cy: 24, rx: 26, ry: 18, h: 1.32 },
      { cx: 348, cy: 10, rx: 22, ry: 15, h: 1.18 },
    ];

    // Sea stacks & offshore rocky islets
    this.seaStacks = [
      { x: 220, y: 42, rx: 7.5, ry: 4.5, height: 8, phase: 0.2 },
      { x: 254, y: 26, rx: 4.5, ry: 3, height: 5, phase: 1.4 },
      { x: 146, y: 135, rx: 6, ry: 4, height: 7, phase: 2.1 },
      { x: 162, y: 152, rx: 5.5, ry: 3.5, height: 6, phase: 3.3 },
      { x: 182, y: 160, rx: 5, ry: 3.5, height: 6, phase: 0.9 },
      { x: 196, y: 176, rx: 6, ry: 4, height: 7, phase: 4.0 },
      { x: 240, y: 196, rx: 6.5, ry: 4, height: 7, phase: 2.8 },
      { x: 294, y: 224, rx: 6, ry: 4, height: 7, phase: 1.7 },
      { x: 338, y: 213, rx: 5.5, ry: 3.5, height: 6, phase: 5.1 },
      { x: 322, y: 245, rx: 6.5, ry: 4, height: 7, phase: 3.9 },
      { x: 298, y: 262, rx: 5.5, ry: 3.5, height: 5, phase: 0.5 },
    ];

    // 1. Evaluate plateau elevation, carved coves, sand crescents, and mountains
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = y * w + x;
        const n = fbm2(x * 0.045, y * 0.045, 3);
        const micro = fbm2(x * 0.14 + 31, y * 0.14 + 17, 2);

        let pVal = 0;
        for (let k = 0; k < plateaus.length; k++) {
          const p = plateaus[k];
          const d = ellipseField(x + (n - 0.5) * 12, y + (micro - 0.5) * 7, p.cx, p.cy, p.rx, p.ry, p.rot);
          if (d < 1.32) {
            const contrib = clamp((1.06 - d) * 3.1, 0, 1) * p.h;
            if (contrib > pVal) pVal = contrib;
          }
        }

        // Carve Upper Cove (Bay 1: x=265..352, y=22..72)
        const dCove1 = ellipseField(x + (n - 0.5) * 7, y + (micro - 0.5) * 5, 304, 46, 46, 22, 0.14);
        const cove1Carve = clamp((1.12 - dCove1) * 3.2, 0, 1);

        // Carve Lower Grand Cove (Bay 2: x=265..405, y=194..265)
        const dCove2 = ellipseField(x + (n - 0.5) * 9, y + (micro - 0.5) * 6, 330, 234, 68, 34, 0.14);
        const cove2Carve = clamp((1.1 - dCove2) * 3.4, 0, 1);

        pVal = Math.max(0, pVal - cove1Carve * 1.4 - cove2Carve * 1.45);
        plateauElev[idx] = pVal;

        // Beach sand crescents hugging inner cove arcs
        const s1 = ellipseField(x + (n - 0.5) * 5, y + (micro - 0.5) * 3, 312, 46, 44, 20, 0.14);
        const beach1 =
          s1 > 0.72 && s1 < 1.15 && x > 286 && y > 18 && y < 74 && pVal < 0.7
            ? clamp(1 - Math.abs(s1 - 0.92) / 0.22, 0, 1)
            : 0;

        const s2 = ellipseField(x + (n - 0.5) * 6, y + (micro - 0.5) * 4, 338, 234, 66, 31, 0.14);
        const beach2 =
          s2 > 0.72 && s2 < 1.16 && x > 292 && y > 192 && y < 252 && pVal < 0.72
            ? clamp(1 - Math.abs(s2 - 0.93) / 0.23, 0, 1)
            : 0;

        sandScore[idx] = Math.max(beach1, beach2);

        // Upper-right mountains
        let mVal = 0;
        for (let k = 0; k < peaks.length; k++) {
          const pk = peaks[k];
          const dx = Math.abs(x - pk.cx) / pk.rx;
          const dy = Math.abs(y - pk.cy) / pk.ry;
          const ridge = dx * 0.92 + dy * 1.12 + (n - 0.5) * 0.2 + (micro - 0.5) * 0.1;
          const v = clamp((1.0 - ridge) * pk.h, 0, 1.9);
          if (v > mVal) mVal = v;
        }
        mountainElev[idx] = mVal;
      }
    }

    // 2. Project bold vertical sandstone cliff walls downward below grassy rims
    const cliffInfo = new Float32Array(w * h);
    const cliffLight = new Float32Array(w * h);
    for (let x = 0; x < w; x++) {
      let activeRimY = -999;
      let activeRimDrop = 24;

      for (let y = 0; y < h; y++) {
        const idx = y * w + x;
        const pVal = plateauElev[idx];
        const mVal = mountainElev[idx];

        // Mountains rise cleanly in top-right (independent of plateau threshold)
        if (mVal > 0.28 && x > 325 && y < 60) {
          this.terrainType[idx] = TERRAIN_MOUNTAIN;
          activeRimY = -999;
          continue;
        }

        if (pVal >= 0.56) {
          this.terrainType[idx] = TERRAIN_GRASS;
          activeRimY = y;
          const colNoise = fbm2(x * 0.11, y * 0.08, 2);
          activeRimDrop = Math.round(22 + colNoise * 13);
        } else {
          const distDown = y - activeRimY;
          if (activeRimY >= 0 && distDown > 0 && distDown <= activeRimDrop && sandScore[idx] < 0.44) {
            const edgeJagged = Math.round((fbm2(x * 0.22, y * 0.12, 2) - 0.5) * 6);
            if (distDown <= activeRimDrop + edgeJagged) {
              this.terrainType[idx] = TERRAIN_CLIFF;
              cliffInfo[idx] = clamp(distDown / activeRimDrop, 0, 1);
              const cragWave = Math.sin(x * 0.46 + fbm2(x * 0.15, y * 0.08, 2) * 4.5);
              const subCrag = Math.sin(x * 1.1 + y * 0.12);
              cliffLight[idx] = cragWave * 0.72 + subCrag * 0.28;
              continue;
            }
          }

          if (sandScore[idx] >= 0.34) {
            this.terrainType[idx] = TERRAIN_SAND;
            this.beachMask[idx] = 1;
          } else {
            this.terrainType[idx] = TERRAIN_WATER;
          }
        }
      }
    }

    // 3. Stamp offshore sea stacks
    for (const st of this.seaStacks) {
      const x0 = Math.floor(st.x - st.rx - 2);
      const x1 = Math.ceil(st.x + st.rx + 2);
      const y0 = Math.floor(st.y - st.ry - st.height - 2);
      const y1 = Math.ceil(st.y + st.ry + 2);
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          if (x < 0 || y < 0 || x >= w || y >= h) continue;
          const idx = y * w + x;
          const baseDist = ellipseField(x, y, st.x, st.y, st.rx, st.ry);
          const coneHeight = st.height * clamp(1 - baseDist * 0.72, 0, 1);
          const dy = st.y - y;
          if (baseDist <= 1.05 || (dy > 0 && dy <= coneHeight + (fbm2(x * 0.3, y * 0.3, 2) - 0.5) * 3)) {
            this.terrainType[idx] = TERRAIN_CLIFF;
            this.beachMask[idx] = 0;
            cliffInfo[idx] = clamp(1 - dy / Math.max(1, st.height), 0, 1);
            cliffLight[idx] =
              ((st.x - x) / Math.max(1, st.rx)) * 0.8 + (fbm2(x * 0.35, y * 0.25, 2) - 0.5) * 0.6;
          }
        }
      }
    }

    // 4. Compute waterDepth and beachShoreDist
    const INF = 9999;
    const dist = new Float32Array(w * h);
    const beachDist = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) {
      dist[i] = this.terrainType[i] === TERRAIN_WATER ? INF : 0;
      beachDist[i] = this.terrainType[i] === TERRAIN_WATER ? 0 : INF;
    }
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (dist[i] > 0) {
          if (x > 0) dist[i] = Math.min(dist[i], dist[i - 1] + 1);
          if (y > 0) dist[i] = Math.min(dist[i], dist[i - w] + 1.15);
          if (x > 0 && y > 0) dist[i] = Math.min(dist[i], dist[i - w - 1] + 1.52);
          if (x < w - 1 && y > 0) dist[i] = Math.min(dist[i], dist[i - w + 1] + 1.52);
        }
        if (beachDist[i] > 0) {
          if (x > 0) beachDist[i] = Math.min(beachDist[i], beachDist[i - 1] + 1);
          if (y > 0) beachDist[i] = Math.min(beachDist[i], beachDist[i - w] + 1.15);
          if (x > 0 && y > 0) beachDist[i] = Math.min(beachDist[i], beachDist[i - w - 1] + 1.52);
          if (x < w - 1 && y > 0) beachDist[i] = Math.min(beachDist[i], beachDist[i - w + 1] + 1.52);
        }
      }
    }
    for (let y = h - 1; y >= 0; y--) {
      for (let x = w - 1; x >= 0; x--) {
        const i = y * w + x;
        if (dist[i] > 0) {
          if (x < w - 1) dist[i] = Math.min(dist[i], dist[i + 1] + 1);
          if (y < h - 1) dist[i] = Math.min(dist[i], dist[i + w] + 1.15);
          if (x < w - 1 && y < h - 1) dist[i] = Math.min(dist[i], dist[i + w + 1] + 1.52);
          if (x > 0 && y < h - 1) dist[i] = Math.min(dist[i], dist[i + w - 1] + 1.52);
        }
        if (beachDist[i] > 0) {
          if (x < w - 1) beachDist[i] = Math.min(beachDist[i], beachDist[i + 1] + 1);
          if (y < h - 1) beachDist[i] = Math.min(beachDist[i], beachDist[i + w] + 1.15);
          if (x < w - 1 && y < h - 1) beachDist[i] = Math.min(beachDist[i], beachDist[i + w + 1] + 1.52);
          if (x > 0 && y < h - 1) beachDist[i] = Math.min(beachDist[i], beachDist[i + w - 1] + 1.52);
        }
      }
    }
    this.waterDepth.set(dist);
    this.beachShoreDist.set(beachDist);

    // 5. Paint static landmass & cache active shallow-water / beach index lists
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = y * w + x;
        const t = this.terrainType[idx];
        const n = fbm2(x * 0.11, y * 0.11, 2);
        const detail = hash2(x, y);

        if (t === TERRAIN_WATER) {
          const d = dist[idx];
          const c1 = clamp(1 - ellipseField(x, y, 306, 46, 50, 24) * 0.85, 0, 1);
          const c2 = clamp(1 - ellipseField(x, y, 330, 232, 76, 40) * 0.8, 0, 1);
          const coveFactor = Math.max(c1, c2);
          this.coveGlow[idx] = coveFactor;

          const effDepth = d - coveFactor * 12;
          let col: RGBA = C_PAL.seaDeep;
          if (effDepth < 3.5) col = C_PAL.shallowBright;
          else if (effDepth < 8.5) col = C_PAL.shallowInner;
          else if (effDepth < 16.5) col = C_PAL.shallowMid;
          else if (effDepth < 27) col = C_PAL.shallowOuter;
          else if (effDepth < 42) col = C_PAL.seaMidDeep;
          else if (x + y * 0.35 < 165) col = C_PAL.seaDeepest;
          this.setBasePixel(x, y, col);

          if (d <= 22) {
            this.shallowWaterPixels.push({ idx, x, y, d, cove: coveFactor });
          }
        } else if (t === TERRAIN_SAND) {
          const bd = beachDist[idx];
          let col: RGBA = C_PAL.sandMid;
          if (bd < 2.2) col = C_PAL.sandShade;
          else if (bd > 6.0 && n > 0.45) col = C_PAL.sandBright;
          else if (bd > 3.8 || detail > 0.72) col = C_PAL.sandLit;
          if (y > 0 && this.terrainType[(y - 1) * w + x] === TERRAIN_GRASS) {
            col = C_PAL.sandShade;
          }
          this.setBasePixel(x, y, col);
          this.beachPixels.push({ idx, x, y, bd });
        } else if (t === TERRAIN_CLIFF) {
          const frac = cliffInfo[idx];
          const lt = cliffLight[idx] + (detail - 0.5) * 0.25;
          const topIsGrass = y > 0 && this.terrainType[(y - 1) * w + x] === TERRAIN_GRASS;
          const top2IsGrass = y > 1 && this.terrainType[(y - 2) * w + x] === TERRAIN_GRASS;
          if (topIsGrass) {
            this.setBasePixel(x, y, C_PAL.cliffCrevice);
          } else if (top2IsGrass && lt < 0.2) {
            this.setBasePixel(x, y, C_PAL.cliffShadowDark);
          } else {
            let col: RGBA;
            if (lt > 0.34) col = frac < 0.38 ? C_PAL.cliffHi : C_PAL.cliffLit;
            else if (lt > 0.04) col = C_PAL.cliffLit;
            else if (lt > -0.22) col = C_PAL.cliffMid;
            else if (lt > -0.46) col = C_PAL.cliffShadowHi;
            else if (lt > -0.68) col = C_PAL.cliffShadowMid;
            else col = C_PAL.cliffShadowDark;
            if (Math.floor(y * 0.22 + n * 2) % 4 === 0 && detail > 0.68) {
              col = lt > 0 ? C_PAL.cliffDark : C_PAL.cliffCrevice;
            }
            this.setBasePixel(x, y, col);
          }
        } else if (t === TERRAIN_MOUNTAIN) {
          const mCur = mountainElev[idx];
          const mLeft = x > 0 ? mountainElev[y * w + x - 1] : mCur;
          const slope = (mCur - mLeft) * 14 + (n - 0.5) * 0.42;
          let col: RGBA;
          if (mCur < 0.56 && n > 0.44) {
            col = slope > 0.08 ? C_PAL.grassLit : C_PAL.grassShade;
          } else if (slope > 0.3) {
            col = C_PAL.cliffHi;
          } else if (slope > 0.04) {
            col = C_PAL.cliffLit;
          } else if (slope > -0.18) {
            col = C_PAL.cliffMid;
          } else if (slope > -0.42) {
            col = C_PAL.mtnShadow;
          } else {
            col = C_PAL.mtnShadowDark;
          }
          this.setBasePixel(x, y, col);
        } else {
          // TERRAIN_GRASS
          const southIsCliff = y < h - 1 && this.terrainType[(y + 1) * w + x] === TERRAIN_CLIFF;
          const westIsWater = x > 0 && this.terrainType[y * w + x - 1] === TERRAIN_WATER;
          let col: RGBA = C_PAL.grassMid;
          if (southIsCliff || westIsWater) {
            col = C_PAL.grassHi;
          } else if (n > 0.62) {
            col = detail > 0.72 ? C_PAL.grassHi : C_PAL.grassLit;
          } else if (n > 0.44) {
            col = C_PAL.grassLit;
          } else if (n < 0.24) {
            col = C_PAL.grassShade;
          }
          if (detail > 0.975 && n > 0.48) col = C_PAL.sandMid;
          this.setBasePixel(x, y, col);
        }
      }
    }

    // 6. Scatter crisp rocky boulders across grassy plateaus
    const boulders = [
      [216, 86, 5, 3],
      [246, 98, 6, 4],
      [278, 128, 9, 5],
      [224, 120, 4, 3],
      [252, 166, 6, 4],
      [338, 166, 7, 4],
      [424, 248, 8, 5],
      [392, 250, 5, 3],
      [320, 96, 5, 3],
      [352, 42, 4, 3],
    ];
    for (const [bx, by, rx, ry] of boulders) {
      for (let yy = by - ry - 1; yy <= by + ry + 1; yy++) {
        for (let xx = bx - rx - 1; xx <= bx + rx + 1; xx++) {
          if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
          const idx = yy * w + xx;
          if (this.terrainType[idx] !== TERRAIN_GRASS) continue;
          const d = ellipseField(xx, yy, bx, by, rx, ry);
          if (d <= 1.0) {
            const lx = (xx - bx) / rx;
            const ly = (yy - by) / ry;
            let col = C_PAL.rockMid;
            if (lx + ly < -0.35) col = C_PAL.rockHi;
            else if (lx + ly > 0.35) col = C_PAL.rockDark;
            if (yy === Math.floor(by + ry)) col = C_PAL.rockDeep;
            this.setBasePixel(xx, yy, col);
          }
        }
      }
    }
  }

  private prebakeTreeStamps(): void {
    const scales = [0.88, 1.04, 1.22];
    for (let variant = 0; variant < 3; variant++) {
      for (let sb = 0; sb < 3; sb++) {
        const sc = scales[sb];
        const swayFrames: TreeStampPixel[][] = [];

        for (let sway = -2; sway <= 2; sway++) {
          const map = new Map<string, TreeStampPixel>();
          const put = (dx: number, dy: number, col: RGBA, alpha = 255) => {
            const rx = Math.round(dx);
            const ry = Math.round(dy);
            map.set(`${rx},${ry}`, { dx: rx, dy: ry, r: col[0], g: col[1], b: col[2], alpha });
          };

          const trunkH = Math.round(6 * sc);
          const crownW = Math.round(8.2 * sc);
          const crownH = Math.round(6.0 * sc);
          const cy = -trunkH - Math.round(3.4 * sc);
          const swayMid = Math.round(sway * 0.55);

          // Ground shadow
          for (let sy = -2; sy <= 2; sy++) {
            for (let sx = -Math.round(crownW * 0.85); sx <= Math.round(crownW * 1.05); sx++) {
              const d = (sx / (crownW * 0.95)) ** 2 + (sy / 2.1) ** 2;
              if (d <= 1) {
                put(2 + sx + Math.round(swayMid * 0.4), sy, C_PAL.grassTreeShadow, 115);
              }
            }
          }

          // Rooted warm-brown trunk + flared roots
          for (let y = -trunkH; y <= 0; y++) {
            const p = -y / Math.max(1, trunkH);
            const lean = Math.round(swayMid * 0.35 * p);
            put(-1 + lean, y, C_PAL.trunkLit);
            put(lean, y, C_PAL.trunkMid);
            if (sc > 1.05) put(1 + lean, y, C_PAL.trunkDark);
          }
          put(-2, 0, C_PAL.trunkMid);
          put(1, 0, C_PAL.trunkDark);

          const drawLobe = (
            lx: number,
            ly: number,
            rx: number,
            ry: number,
            mode: 'base' | 'mid' | 'top'
          ) => {
            const x0 = Math.floor(lx - rx);
            const x1 = Math.ceil(lx + rx);
            const y0 = Math.floor(ly - ry);
            const y1 = Math.ceil(ly + ry);
            for (let py = y0; py <= y1; py++) {
              for (let px = x0; px <= x1; px++) {
                const dx = (px - lx) / rx;
                const dy = (py - ly) / ry;
                if (dx * dx + dy * dy > 1.0) continue;
                const jitter = (hash2(px * 3 + variant, py * 3 + sb) - 0.5) * 0.28;
                const light = -dx * 0.48 - dy * 0.68 + jitter;
                let col: RGBA;
                if (mode === 'base') {
                  col = light > 0.25 ? C_PAL.leafMid : light > -0.18 ? C_PAL.leafShade : C_PAL.leafDeep;
                } else if (mode === 'mid') {
                  col =
                    light > 0.4
                      ? C_PAL.leafLit
                      : light > 0.05
                      ? C_PAL.leafMid
                      : light > -0.3
                      ? C_PAL.leafShade
                      : C_PAL.leafDeep;
                } else {
                  col =
                    light > 0.32
                      ? C_PAL.leafHi
                      : light > -0.02
                      ? C_PAL.leafLit
                      : light > -0.35
                      ? C_PAL.leafMid
                      : C_PAL.leafShade;
                }
                put(px, py, col);
              }
            }
          };

          const ox = variant === 1 ? -1 : variant === 2 ? 1 : 0;
          drawLobe(swayMid, cy + 2, crownW, crownH * 0.8, 'base');
          drawLobe(-crownW * 0.42 + swayMid, cy, crownW * 0.62, crownH * 0.65, 'mid');
          drawLobe(crownW * 0.42 + swayMid, cy + 0.5, crownW * 0.6, crownH * 0.62, 'mid');
          drawLobe(ox + sway, cy - crownH * 0.32, crownW * 0.72, crownH * 0.68, 'top');

          swayFrames.push(Array.from(map.values()));
        }
        this.treeStamps.push(swayFrames);
      }
    }
  }

  private populateAmbientEntities(): void {
    const rng = mulberry32(42069);

    const groveZones: Array<{
      x0: number;
      x1: number;
      y0: number;
      y1: number;
      count: number;
    }> = [
      { x0: 300, x1: 358, y0: 14, y1: 28, count: 6 },
      { x0: 244, x1: 332, y0: 66, y1: 102, count: 16 },
      { x0: 344, x1: 472, y0: 54, y1: 148, count: 24 },
      { x0: 365, x1: 472, y0: 152, y1: 220, count: 16 },
      { x0: 416, x1: 474, y0: 228, y1: 256, count: 6 },
    ];

    const rawTrees: TreeDef[] = [];
    for (const z of groveZones) {
      let placed = 0;
      let tries = 0;
      while (placed < z.count && tries < z.count * 22) {
        tries++;
        const tx = Math.round(z.x0 + rng() * (z.x1 - z.x0));
        const ty = Math.round(z.y0 + rng() * (z.y1 - z.y0));
        if (tx < 8 || ty < 12 || tx >= this.w - 4 || ty >= this.h - 4) continue;
        const idx = ty * this.w + tx;
        const idxBelow = Math.min(this.h - 1, ty + 4) * this.w + tx;
        if (this.terrainType[idx] !== TERRAIN_GRASS || this.terrainType[idxBelow] !== TERRAIN_GRASS) {
          continue;
        }
        const tooClose = rawTrees.some((o) => Math.hypot(o.x - tx, (o.y - ty) * 1.4) < 10);
        if (tooClose) continue;
        rawTrees.push({
          x: tx,
          y: ty,
          scaleBucket: (Math.floor(rng() * 3) as 0 | 1 | 2),
          variant: (Math.floor(rng() * 3) as 0 | 1 | 2),
          phase: rng() * Math.PI * 2,
        });
        placed++;
      }
    }
    this.trees = rawTrees.sort((a, b) => a.y - b.y);

    // Grass tufts across grassy plateaus
    for (let i = 0; i < 420 && this.grassTufts.length < 135; i++) {
      const gx = Math.round(165 + rng() * 305);
      const gy = Math.round(12 + rng() * 248);
      if (gx < 2 || gy < 4 || gx >= this.w - 2 || gy >= this.h - 2) continue;
      if (this.terrainType[gy * this.w + gx] !== TERRAIN_GRASS) continue;
      const nearTrunk = this.trees.some((tr) => Math.abs(tr.x - gx) < 4 && Math.abs(tr.y - gy) < 4);
      if (nearTrunk) continue;
      this.grassTufts.push({
        x: gx,
        y: gy,
        tall: rng() > 0.55 ? 3 : 2,
        bright: rng() > 0.35,
        phase: rng() * Math.PI * 2,
      });
    }

    // Open-sea ripples
    for (let i = 0; i < 72; i++) {
      const rx = rng() * 330;
      const ry = 8 + rng() * (this.h - 18);
      const ix = Math.floor(rx);
      const iy = Math.floor(ry);
      if (this.terrainType[iy * this.w + ix] === TERRAIN_WATER && this.waterDepth[iy * this.w + ix] > 10) {
        this.waveRipples.push({
          x: rx,
          y: ry,
          len: 5 + Math.floor(rng() * 11),
          speed: 4.5 + rng() * 5.0,
          phase: rng() * Math.PI * 2,
          tier: Math.floor(rng() * 3),
        });
      }
    }

    // Wind streaks
    for (let i = 0; i < 14; i++) {
      this.windStreaks.push({
        x: rng() * this.w,
        y: 18 + rng() * (this.h - 36),
        len: 10 + Math.floor(rng() * 16),
        speed: 36 + rng() * 26,
        phase: rng() * Math.PI * 2,
        vy: -3.5 - rng() * 3.0,
      });
    }

    // Detached leaves
    for (let i = 0; i < 24; i++) {
      const tr = this.trees[i % Math.max(1, this.trees.length)];
      this.leaves.push({
        x: (tr ? tr.x : 300) + (rng() - 0.5) * 30,
        y: (tr ? tr.y - 8 : 110) + (rng() - 0.5) * 20,
        vx: 10 + rng() * 12,
        vy: -2 + rng() * 6,
        phase: rng() * Math.PI * 2,
        gold: rng() > 0.45,
      });
    }

    // Coastal seabirds
    this.birds = [
      { cx: 215, cy: 58, rx: 32, ry: 12, speed: 0.42, phase: 0.2, flapSpeed: 6.2 },
      { cx: 238, cy: 48, rx: 24, ry: 10, speed: 0.48, phase: 1.7, flapSpeed: 6.8 },
      { cx: 162, cy: 118, rx: 28, ry: 13, speed: 0.36, phase: 2.9, flapSpeed: 5.5 },
      { cx: 318, cy: 208, rx: 36, ry: 15, speed: 0.38, phase: 4.1, flapSpeed: 6.0 },
      { cx: 336, cy: 222, rx: 26, ry: 11, speed: 0.45, phase: 5.4, flapSpeed: 6.5 },
      { cx: 120, cy: 175, rx: 40, ry: 16, speed: 0.31, phase: 1.1, flapSpeed: 5.2 },
      { cx: 295, cy: 44, rx: 22, ry: 9, speed: 0.44, phase: 3.6, flapSpeed: 6.4 },
    ];

    // Wave-crash sea spray clusters
    this.sprays = [
      { x: 179, y: 102, phase: 0.4, dir: -1 },
      { x: 154, y: 137, phase: 1.6, dir: -1 },
      { x: 169, y: 153, phase: 2.7, dir: -1 },
      { x: 202, y: 178, phase: 3.9, dir: -1 },
      { x: 244, y: 199, phase: 5.0, dir: -1 },
      { x: 220, y: 45, phase: 1.1, dir: 0 },
    ];
  }

  private windAt(x: number, y: number, timeSec: number, strength: number): number {
    if (strength <= 0.001) return 0;
    const wave1 = Math.sin(x * 0.022 + y * 0.012 - timeSec * 1.65);
    const wave2 = Math.sin(x * 0.041 - y * 0.018 - timeSec * 2.45) * 0.45;
    return (0.42 + wave1 * 0.72 + wave2) * strength;
  }

  private drawTreeStamp(tr: TreeDef, timeSec: number, windStrength: number): void {
    const gust = this.windAt(tr.x, tr.y, timeSec, windStrength);
    const microFlutter = Math.sin(timeSec * 3.8 + tr.phase) * 0.35 * windStrength;
    const sway = Math.round(clamp((gust + microFlutter) * 1.15, -2, 2));
    const bob = Math.round(Math.sin(timeSec * 2.5 + tr.phase) * 0.25 * Math.min(1.2, windStrength));

    const stamp = this.treeStamps[tr.variant * 3 + tr.scaleBucket][sway + 2];
    const w = this.w;
    const h = this.h;
    const fp = this.framePixels;

    for (let k = 0; k < stamp.length; k++) {
      const p = stamp[k];
      const px = tr.x + p.dx;
      const py = tr.y + p.dy + (p.dy < -2 ? bob : 0);
      if (px < 0 || py < 0 || px >= w || py >= h) continue;
      const idx = (py * w + px) * 4;
      if (p.alpha === 255) {
        fp[idx] = p.r;
        fp[idx + 1] = p.g;
        fp[idx + 2] = p.b;
      } else {
        const a = p.alpha / 255;
        fp[idx] = Math.round(fp[idx] * (1 - a) + p.r * a);
        fp[idx + 1] = Math.round(fp[idx + 1] * (1 - a) + p.g * a);
        fp[idx + 2] = Math.round(fp[idx + 2] * (1 - a) + p.b * a);
      }
    }
  }

  renderFrame(timeSec: number, opts: CoastalAnimationOptions = DEFAULT_COASTAL_OPTIONS): Uint8ClampedArray {
    this.framePixels.set(this.basePixels);

    const w = this.w;
    const h = this.h;
    const fp = this.framePixels;
    const waveAmt = opts.showWaves ? opts.waveIntensity : 0;
    const windAmt = opts.windStrength;

    // 1. Animated coastal waves, cove surf & wet sand (using precomputed shallow/beach lists!)
    if (waveAmt > 0.01) {
      const wavePhase = timeSec * 1.55 * (0.7 + 0.3 * waveAmt);
      const waveAmtCap = Math.min(1.35, waveAmt);

      for (let i = 0; i < this.shallowWaterPixels.length; i++) {
        const sw = this.shallowWaterPixels[i];
        const d = sw.d;
        const swell = Math.sin(d * 0.72 + wavePhase - sw.x * 0.045 + sw.y * 0.035);
        if (d <= 2.3 + Math.sin(wavePhase + sw.y * 0.14) * 0.85 * waveAmt) {
          const foamPulse = Math.sin(wavePhase * 1.3 + sw.x * 0.25 + sw.y * 0.2);
          const col =
            foamPulse > 0.15 ? C_PAL.foamBright : foamPulse > -0.35 ? C_PAL.foamMid : C_PAL.foamDeep;
          const pIdx = sw.idx * 4;
          fp[pIdx] = col[0];
          fp[pIdx + 1] = col[1];
          fp[pIdx + 2] = col[2];
        } else if (sw.cove > 0.25 && swell > 0.66 && d < 16) {
          const a = 0.55 * Math.min(1.2, waveAmt);
          const pIdx = sw.idx * 4;
          fp[pIdx] = Math.round(fp[pIdx] * (1 - a) + C_PAL.shallowGlow[0] * a);
          fp[pIdx + 1] = Math.round(fp[pIdx + 1] * (1 - a) + C_PAL.shallowGlow[1] * a);
          fp[pIdx + 2] = Math.round(fp[pIdx + 2] * (1 - a) + C_PAL.shallowGlow[2] * a);
        } else if (d < 8 && swell > 0.78) {
          const a = 0.42 * Math.min(1.2, waveAmt);
          const pIdx = sw.idx * 4;
          fp[pIdx] = Math.round(fp[pIdx] * (1 - a) + C_PAL.foamMid[0] * a);
          fp[pIdx + 1] = Math.round(fp[pIdx + 1] * (1 - a) + C_PAL.foamMid[1] * a);
          fp[pIdx + 2] = Math.round(fp[pIdx + 2] * (1 - a) + C_PAL.foamMid[2] * a);
        }
      }

      const tickT = Math.floor(timeSec * 3);
      for (let i = 0; i < this.beachPixels.length; i++) {
        const bp = this.beachPixels[i];
        const wash = (Math.sin(wavePhase - bp.y * 0.065) * 0.5 + 0.5) * 2.6 * waveAmtCap;
        const pIdx = bp.idx * 4;
        if (bp.bd <= 2.4 + wash * 0.75) {
          fp[pIdx] = Math.round(fp[pIdx] * 0.38 + C_PAL.sandWet[0] * 0.62);
          fp[pIdx + 1] = Math.round(fp[pIdx + 1] * 0.38 + C_PAL.sandWet[1] * 0.62);
          fp[pIdx + 2] = Math.round(fp[pIdx + 2] * 0.38 + C_PAL.sandWet[2] * 0.62);
        }
        if (bp.bd <= 0.8 + wash && bp.bd >= wash - 0.55 && hash2(bp.x + tickT, bp.y) > 0.18) {
          const col = bp.bd > wash ? C_PAL.foamBright : C_PAL.foamMid;
          fp[pIdx] = col[0];
          fp[pIdx + 1] = col[1];
          fp[pIdx + 2] = col[2];
        }
      }

      // Sea-stack expanding foam rings
      for (const st of this.seaStacks) {
        const ringCycle = (timeSec * 0.65 * (0.7 + 0.3 * waveAmt) + st.phase) % 1;
        const expand = 1.0 + ringCycle * 3.8;
        const alpha = (1 - ringCycle) * 0.85 * Math.min(1.2, waveAmt);
        const rx = st.rx + expand;
        const ry = st.ry + expand * 0.62;
        const steps = Math.round(rx * 6);
        for (let s = 0; s < steps; s++) {
          const ang = (s / steps) * Math.PI * 2;
          const px = Math.round(st.x + Math.cos(ang) * rx);
          const py = Math.round(st.y + Math.sin(ang) * ry);
          if (px >= 0 && py >= 0 && px < w && py < h && this.terrainType[py * w + px] === TERRAIN_WATER) {
            this.blendFramePixel(px, py, ringCycle < 0.35 ? C_PAL.foamBright : C_PAL.foamMid, alpha);
          }
        }
      }

      // Open-sea drifting wave ripples & sun glints
      for (const rip of this.waveRipples) {
        const driftX = (rip.x + timeSec * rip.speed * waveAmt) % 340;
        const bobY = Math.round(rip.y + Math.sin(timeSec * 1.4 + rip.phase) * 1.2);
        const shimmer = Math.sin(timeSec * 2.1 + rip.phase) * 0.5 + 0.5;
        const col =
          rip.tier === 2 && shimmer > 0.75
            ? C_PAL.seaRippleHi
            : rip.tier >= 1
            ? C_PAL.seaRippleMid
            : C_PAL.seaRippleDark;
        const activeLen = Math.max(2, Math.round(rip.len * (0.55 + 0.45 * shimmer)));
        for (let dx = 0; dx < activeLen; dx++) {
          const px = Math.round(driftX + dx);
          const py = bobY + (dx > activeLen * 0.7 ? 1 : 0);
          if (
            px >= 0 &&
            py >= 0 &&
            px < w &&
            py < h &&
            this.terrainType[py * w + px] === TERRAIN_WATER &&
            this.waterDepth[py * w + px] > 10
          ) {
            this.setFramePixel(px, py, col);
          }
        }
        if (shimmer > 0.94) {
          const gx = Math.round(driftX + activeLen * 0.4);
          if (
            gx >= 0 &&
            bobY >= 0 &&
            gx < w &&
            bobY < h &&
            this.terrainType[bobY * w + gx] === TERRAIN_WATER &&
            this.waterDepth[bobY * w + gx] > 12
          ) {
            this.blendFramePixel(gx, bobY, C_PAL.seaGlint, 0.75);
          }
        }
      }

      // Headland wave crash sea-spray
      for (const sp of this.sprays) {
        const cyc = (timeSec * 0.85 * waveAmt + sp.phase) % 1;
        if (cyc < 0.55) {
          const prog = cyc / 0.55;
          const up = Math.sin(prog * Math.PI) * 5.5;
          const alpha = (1 - prog) * 0.9;
          this.blendFramePixel(sp.x + sp.dir * prog * 2, sp.y - up, C_PAL.foamBright, alpha);
          this.blendFramePixel(sp.x - 2 + sp.dir * prog, sp.y - up * 0.7, C_PAL.foamMid, alpha * 0.85);
          this.blendFramePixel(sp.x + 2, sp.y - up * 0.5, C_PAL.foamMid, alpha * 0.75);
        }
      }
    }

    // 2. Soft drifting cloud shadows across sea and coast (stepped 2x2 for pixel-art speed)
    if (opts.showCloudShadows) {
      const clouds = [
        { bx: 90, by: 70, rx: 52, ry: 22, sx: 8.5, sy: -2.2 },
        { bx: 280, by: 135, rx: 64, ry: 26, sx: 7.0, sy: -1.8 },
        { bx: 170, by: 220, rx: 46, ry: 18, sx: 9.2, sy: -2.4 },
      ];
      const cosR = Math.cos(-0.2);
      const sinR = Math.sin(-0.2);
      for (const cl of clouds) {
        const cx = ((cl.bx + timeSec * cl.sx) % (w + 140)) - 70;
        const cy = ((cl.by + timeSec * cl.sy + h + 80) % (h + 80)) - 40;
        const x0 = Math.max(0, Math.floor(cx - cl.rx));
        const x1 = Math.min(w - 1, Math.ceil(cx + cl.rx));
        const y0 = Math.max(0, Math.floor(cy - cl.ry));
        const y1 = Math.min(h - 1, Math.ceil(cy + cl.ry));
        const invRx = 1 / cl.rx;
        const invRy = 1 / cl.ry;
        for (let py = y0; py <= y1; py++) {
          const dy = py - cy;
          const rowOff = py * w;
          for (let px = x0; px <= x1; px++) {
            const dx = px - cx;
            const ux = (dx * cosR + dy * sinR) * invRx;
            const uy = (-dx * sinR + dy * cosR) * invRy;
            const dSq = ux * ux + uy * uy;
            if (dSq < 1.0) {
              const factor = 1 - (1 - dSq) * 0.14;
              const pIdx = (rowOff + px) * 4;
              fp[pIdx] = Math.round(fp[pIdx] * factor);
              fp[pIdx + 1] = Math.round(fp[pIdx + 1] * factor);
              fp[pIdx + 2] = Math.round(fp[pIdx + 2] * factor);
            }
          }
        }
      }
    }

    // 3. Swaying plateau grass tufts
    for (const g of this.grassTufts) {
      const gust = this.windAt(g.x, g.y, timeSec, windAmt);
      const lean = Math.round(clamp(gust * 1.1 + Math.sin(timeSec * 3.1 + g.phase) * 0.25 * windAmt, -1, 2));
      this.setFramePixel(g.x, g.y, C_PAL.grassShade);
      for (let s = 1; s <= g.tall; s++) {
        const lx = g.x + Math.round((lean * s) / g.tall);
        this.setFramePixel(lx, g.y - s, s === g.tall && g.bright ? C_PAL.grassHi : C_PAL.grassLit);
      }
    }

    // 4. Depth-sorted swaying coastal trees (fast cached stamp blit)
    if (opts.showTrees) {
      for (const tr of this.trees) {
        this.drawTreeStamp(tr, timeSec, windAmt);
      }
    }

    // 5. Wind streaks & fluttering leaves
    if (opts.showWindAndLeaves && windAmt > 0.05) {
      for (const st of this.windStreaks) {
        const travel = timeSec * st.speed * (0.45 + 0.55 * windAmt);
        const sx = ((st.x + travel) % (w + 40)) - 20;
        const sy = (((st.y + timeSec * st.vy * windAmt) % h) + h) % h;
        const fade = Math.sin(timeSec * 1.6 + st.phase) * 0.5 + 0.5;
        if (fade < 0.22) continue;
        const col = sx > 220 ? C_PAL.foamBright : C_PAL.seaGlint;
        for (let k = 0; k < st.len; k++) {
          const taper = 1 - Math.abs((k / st.len) * 2 - 1);
          const py = Math.round(sy + Math.sin(k * 0.28 + st.phase) * 0.7);
          this.blendFramePixel(Math.round(sx + k), py, col, 0.24 * fade * taper * Math.min(1.4, windAmt));
        }
      }

      for (const lf of this.leaves) {
        const lx = (((lf.x + timeSec * lf.vx * (0.4 + 0.6 * windAmt)) % w) + w) % w;
        const ly = (((lf.y + timeSec * lf.vy + Math.sin(timeSec * 3.4 + lf.phase) * 4) % h) + h) % h;
        this.setFramePixel(Math.round(lx), Math.round(ly), lf.gold ? C_PAL.leafHi : C_PAL.leafLit);
      }
    }

    // 6. Soaring coastal seabirds
    if (opts.showBirds) {
      for (const bd of this.birds) {
        const ang = timeSec * bd.speed + bd.phase;
        const bx = Math.round(bd.cx + Math.cos(ang) * bd.rx);
        const by = Math.round(bd.cy + Math.sin(ang) * bd.ry);
        const flap = Math.sin(timeSec * bd.flapSpeed + bd.phase);
        this.setFramePixel(bx, by, C_PAL.birdWhite);
        if (flap > 0.35) {
          this.setFramePixel(bx - 1, by - 1, C_PAL.birdWhite);
          this.setFramePixel(bx + 1, by - 1, C_PAL.birdWing);
          this.setFramePixel(bx - 2, by - 1, C_PAL.birdDark);
        } else if (flap < -0.35) {
          this.setFramePixel(bx - 1, by + 1, C_PAL.birdWing);
          this.setFramePixel(bx + 1, by + 1, C_PAL.birdDark);
        } else {
          this.setFramePixel(bx - 1, by, C_PAL.birdWhite);
          this.setFramePixel(bx + 1, by, C_PAL.birdWing);
          this.setFramePixel(bx - 2, by - 1, C_PAL.birdWing);
          this.setFramePixel(bx + 2, by - 1, C_PAL.birdDark);
        }
      }
    }

    return fp;
  }

  /**
   * Renders the current animation state at exact crisp 1920x1080 (or target canvas dimensions)
   * using nearest-neighbor 4x integer upscaling from the 480x270 logical pixel grid.
   */
  drawToCanvas(
    targetCanvas: HTMLCanvasElement,
    timeSec: number,
    opts: CoastalAnimationOptions = DEFAULT_COASTAL_OPTIONS
  ): void {
    const pixels = this.renderFrame(timeSec, opts);
    if (!this.offscreenCanvas) {
      this.offscreenCanvas = document.createElement('canvas');
      this.offscreenCanvas.width = this.w;
      this.offscreenCanvas.height = this.h;
      this.offscreenCtx = this.offscreenCanvas.getContext('2d');
      if (this.offscreenCtx) {
        this.imgData = this.offscreenCtx.createImageData(this.w, this.h);
      }
    }
    if (!this.offscreenCanvas || !this.offscreenCtx || !this.imgData) return;

    this.imgData.data.set(pixels);
    this.offscreenCtx.putImageData(this.imgData, 0, 0);

    const ctx = targetCanvas.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(this.offscreenCanvas, 0, 0, targetCanvas.width, targetCanvas.height);
  }
}
