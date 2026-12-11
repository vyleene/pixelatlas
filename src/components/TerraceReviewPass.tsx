import React, { useEffect, useMemo, useRef, useState } from 'react';
import { HUMAN_SECTION } from '../pixel/humans';
import {
  BiomeId,
  ElevationTier,
  PathBiomeId,
  ROUNDED_EDGE_FRAME_LABELS,
  TERRACE_FRAME_LABELS,
  drawBiomeGroundTile,
  drawRoundedGroundEdgeTile,
  drawRoundedGroundNotchTile,
  drawSettlementPathTile,
  drawShallowWaterTile,
  drawTerraceKitTile,
  drawWoodStairsTile,
} from '../pixel/worldSuite';

const MAP_W = 12;
const MAP_H = 8;
const TILE_PX = 16;

// 12x8 plateau layout containing long edges, all 4 outer corners, and north + south inward notches
const PLATEAU_L1: number[][] = [
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0],
  [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
];

// Optional second step on top of L1 to demonstrate kit reuse for higher terraces
const PLATEAU_L2: number[][] = [
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
  [0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
];

function resolveTerraceTileIndex(
  grid: number[][],
  tx: number,
  ty: number
): number {
  const at = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < MAP_W && y < MAP_H && grid[y][x] === 1;

  const n = at(tx, ty - 1);
  const s = at(tx, ty + 1);
  const w = at(tx - 1, ty);
  const e = at(tx + 1, ty);

  if (n && s && w && e) {
    if (!at(tx - 1, ty - 1)) return 8; // Inner NW
    if (!at(tx + 1, ty - 1)) return 9; // Inner NE
    if (!at(tx - 1, ty + 1)) return 10; // Inner SW
    if (!at(tx + 1, ty + 1)) return 11; // Inner SE
    return -1; // Interior solid ground
  }

  // Outer corners
  if (!n && !w && s && e) return 4;
  if (!n && !e && s && w) return 5;
  if (!s && !w && n && e) return 6;
  if (!s && !e && n && w) return 7;

  // Straight edges
  if (!n) return 0;
  if (!s) return 1;
  if (!w) return 2;
  if (!e) return 3;

  return -1;
}

type RoundedSlot =
  | { kind: 'edge'; idx: number }
  | { kind: 'notch'; notch: 'nw' | 'ne' | 'sw' | 'se' }
  | { kind: 'interior' };

function resolveRoundedSlot(grid: number[][], tx: number, ty: number): RoundedSlot {
  const at = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < MAP_W && y < MAP_H && grid[y][x] === 1;

  const n = at(tx, ty - 1);
  const s = at(tx, ty + 1);
  const w = at(tx - 1, ty);
  const e = at(tx + 1, ty);

  if (!n && !s && !w && !e) return { kind: 'edge', idx: 0 }; // Isolated
  if (!n && s && !w && !e) return { kind: 'edge', idx: 1 }; // North Cap
  if (n && !s && !w && !e) return { kind: 'edge', idx: 2 }; // South Cap
  if (!n && !s && !w && e) return { kind: 'edge', idx: 3 }; // West Cap
  if (!n && !s && w && !e) return { kind: 'edge', idx: 4 }; // East Cap
  if (!n && !s && w && e) return { kind: 'edge', idx: 5 }; // Horizontal Strip
  if (n && s && !w && !e) return { kind: 'edge', idx: 6 }; // Vertical Strip
  if (!n && s && !w && e) return { kind: 'edge', idx: 8 }; // Outer NW
  if (!n && s && w && !e) return { kind: 'edge', idx: 9 }; // Outer NE
  if (n && !s && !w && e) return { kind: 'edge', idx: 10 }; // Outer SW
  if (n && !s && w && !e) return { kind: 'edge', idx: 11 }; // Outer SE
  if (!n && s && w && e) return { kind: 'edge', idx: 12 }; // North Edge
  if (n && !s && w && e) return { kind: 'edge', idx: 13 }; // South Edge
  if (n && s && !w && e) return { kind: 'edge', idx: 14 }; // West Edge
  if (n && s && w && !e) return { kind: 'edge', idx: 15 }; // East Edge

  if (!at(tx - 1, ty - 1)) return { kind: 'notch', notch: 'nw' };
  if (!at(tx + 1, ty - 1)) return { kind: 'notch', notch: 'ne' };
  if (!at(tx - 1, ty + 1)) return { kind: 'notch', notch: 'sw' };
  if (!at(tx + 1, ty + 1)) return { kind: 'notch', notch: 'se' };
  return { kind: 'interior' };
}

const BIOME_OPTIONS: Array<{ id: BiomeId; label: string }> = [
  { id: 'plains', label: 'Plains' },
  { id: 'savanna', label: 'Savanna' },
  { id: 'desert', label: 'Desert' },
  { id: 'beach', label: 'Beach' },
  { id: 'snow', label: 'Tundra' },
  { id: 'mountain', label: 'Mountain' },
];

const ELEVATION_OPTIONS: Array<{ id: ElevationTier; label: string }> = [
  { id: 'low', label: 'Low' },
  { id: 'normal', label: 'Normal' },
  { id: 'high', label: 'High' },
];

interface TerraceReviewPassProps {
  frame?: number;
}

export const TerraceReviewPass: React.FC<TerraceReviewPassProps> = ({ frame = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const overlayRef = useRef<HTMLCanvasElement | null>(null);

  const [biome, setBiome] = useState<BiomeId>('plains');
  const [elevation, setElevation] = useState<ElevationTier>('normal');
  const [edgeStyle, setEdgeStyle] = useState<'rounded' | 'terrace'>('terrace');
  const [baseLayer, setBaseLayer] = useState<'ground' | 'water'>('ground');
  const [hillShading, setHillShading] = useState<boolean>(false);
  const [showStairs, setShowStairs] = useState<boolean>(true);
  const [stepsCount, setStepsCount] = useState<1 | 2>(1);
  const [zoom, setZoom] = useState<1 | 2 | 3 | 4>(3);
  const [showTileGrid, setShowTileGrid] = useState<boolean>(false);
  const [hoveredTileInfo, setHoveredTileInfo] = useState<string | null>(null);

  const rawW = MAP_W * TILE_PX;
  const rawH = MAP_H * TILE_PX;
  const dispW = rawW * zoom;
  const dispH = rawH * zoom;

  const tileLookup = useMemo(() => {
    const out: string[][] = [];
    const describeCell = (grid: number[][], x: number, y: number, tier: string) => {
      if (edgeStyle === 'rounded') {
        const slot = resolveRoundedSlot(grid, x, y);
        if (slot.kind === 'edge') {
          return `${tier} · ${ROUNDED_EDGE_FRAME_LABELS[slot.idx]}`;
        }
        if (slot.kind === 'notch') {
          return `${tier} · Inward Notch ${slot.notch.toUpperCase()}`;
        }
        return `${tier} · Interior Ground (07 / 16-Var)`;
      }
      const idx = resolveTerraceTileIndex(grid, x, y);
      return idx >= 0
        ? `${tier} · ${TERRACE_FRAME_LABELS[idx]}`
        : `${tier} · Interior Ground`;
    };

    for (let y = 0; y < MAP_H; y++) {
      const row: string[] = [];
      for (let x = 0; x < MAP_W; x++) {
        if (stepsCount === 2 && PLATEAU_L2[y][x] === 1) {
          row.push(describeCell(PLATEAU_L2, x, y, 'Tier 2'));
        } else if (PLATEAU_L1[y][x] === 1) {
          row.push(describeCell(PLATEAU_L1, x, y, 'Tier 1'));
        } else {
          row.push(baseLayer === 'water' ? 'Shallow Water' : 'Lower Ground (Existing)');
        }
      }
      out.push(row);
    }
    return out;
  }, [stepsCount, edgeStyle, baseLayer]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, rawW, rawH);

    // 1. Base Layer: existing biome ground tiles or shallow water
    for (let y = 0; y < MAP_H; y++) {
      for (let x = 0; x < MAP_W; x++) {
        const varIdx = (x * 7 + y * 13) % 16;
        const baseTile =
          baseLayer === 'water'
            ? drawShallowWaterTile((x * 3 + y * 5) % 16)
            : drawBiomeGroundTile(biome, varIdx, elevation);
        ctx.drawImage(baseTile, x * TILE_PX, y * TILE_PX);
      }
    }

    // 2. Optional ambient hill shading comparison toggle (defaults OFF per review pass)
    const drawHillShadePass = (grid: number[][]) => {
      if (!hillShading) return;
      ctx.save();
      for (let y = 0; y < MAP_H; y++) {
        for (let x = 0; x < MAP_W; x++) {
          if (grid[y][x] === 1) continue;
          const above = y > 0 && grid[y - 1][x] === 1;
          const left = x > 0 && grid[y][x - 1] === 1;
          if (above) {
            ctx.fillStyle = 'rgba(10, 15, 12, 0.14)';
            ctx.fillRect(x * TILE_PX, y * TILE_PX, TILE_PX, 5);
          }
          if (left) {
            ctx.fillStyle = 'rgba(10, 15, 12, 0.10)';
            ctx.fillRect(x * TILE_PX, y * TILE_PX, 4, TILE_PX);
          }
        }
      }
      ctx.restore();
    };

    const drawPlateauLayer = (grid: number[][], isBaseOverWater: boolean) => {
      drawHillShadePass(grid);
      for (let y = 0; y < MAP_H; y++) {
        for (let x = 0; x < MAP_W; x++) {
          if (grid[y][x] !== 1) continue;
          const varIdx = (x * 5 + y * 11 + 3) % 16;

          if (edgeStyle === 'rounded') {
            const slot = resolveRoundedSlot(grid, x, y);
            if (slot.kind === 'edge') {
              const rTile = drawRoundedGroundEdgeTile(biome, slot.idx, {
                overWater: isBaseOverWater,
                elevation,
              });
              ctx.drawImage(rTile, x * TILE_PX, y * TILE_PX);
            } else if (slot.kind === 'notch') {
              const nTile = drawRoundedGroundNotchTile(biome, slot.notch, varIdx, {
                overWater: isBaseOverWater,
                elevation,
              });
              ctx.drawImage(nTile, x * TILE_PX, y * TILE_PX);
            } else {
              const gTile = drawBiomeGroundTile(biome, varIdx, elevation);
              ctx.drawImage(gTile, x * TILE_PX, y * TILE_PX);
            }
          } else {
            const tileIdx = resolveTerraceTileIndex(grid, x, y);
            if (tileIdx === -1) {
              const gTile = drawBiomeGroundTile(biome, varIdx, elevation);
              ctx.drawImage(gTile, x * TILE_PX, y * TILE_PX);
            } else {
              const edgeTile = drawTerraceKitTile(biome, tileIdx, {
                overWater: isBaseOverWater,
                elevation,
              });
              ctx.drawImage(edgeTile, x * TILE_PX, y * TILE_PX);
            }
          }
        }
      }
    };

    // 2.5 Optional ground-level settlement paths leading to L1 stairs
    const pathBiome: PathBiomeId =
      biome === 'snow' || biome === 'mountain'
        ? 'tundra'
        : biome === 'plains'
        ? 'plains'
        : 'savanna';
    if (showStairs) {
      const groundPaths: Array<{ x: number; y: number; idx: number }> = [
        { x: 0, y: 3, idx: 5 }, // West entry path -> West stair (1,3)
        { x: 11, y: 3, idx: 5 }, // East entry path -> East stair (10,3)
        { x: 5, y: 0, idx: 6 }, // North notch path -> North stair (5,2)
        { x: 5, y: 1, idx: 6 },
        { x: 9, y: 6, idx: 6 }, // South single stair approach (9,5)
        { x: 9, y: 7, idx: 6 },
        { x: 2, y: 7, idx: 10 }, // Wide South stair approach -> (2..3, 6)
        { x: 3, y: 7, idx: 11 },
      ];
      for (const gp of groundPaths) {
        const tile =
          baseLayer === 'water'
            ? drawWoodStairsTile(gp.idx === 5 ? 14 : 15)
            : drawSettlementPathTile(pathBiome, gp.idx);
        ctx.drawImage(tile, gp.x * TILE_PX, gp.y * TILE_PX);
      }
    }

    // 3. Tier 1 plateau
    drawPlateauLayer(PLATEAU_L1, baseLayer === 'water');

    // 3.5 Wood stairs bridging ground <-> Tier 1 plateau
    if (showStairs) {
      const l1Stairs: Array<{ x: number; y: number; slot: number }> = [
        { x: 1, y: 3, slot: 2 }, // West climb (W->E)
        { x: 10, y: 3, slot: 3 }, // East climb (E->W)
        { x: 5, y: 2, slot: 1 }, // North climb (N->S)
        { x: 2, y: 6, slot: 4 }, // Wide South left cap
        { x: 3, y: 6, slot: 6 }, // Wide South right cap
        { x: 9, y: 5, slot: 0 }, // Single South climb (S->N)
      ];
      for (const st of l1Stairs) {
        ctx.drawImage(drawWoodStairsTile(st.slot), st.x * TILE_PX, st.y * TILE_PX);
      }
    }

    // 4. Optional Tier 2 stacked step reusing the exact same kit
    if (stepsCount === 2) {
      drawPlateauLayer(PLATEAU_L2, false);
      if (showStairs) {
        ctx.drawImage(drawWoodStairsTile(0), 4 * TILE_PX, 4 * TILE_PX); // South Tier 1->2
        ctx.drawImage(drawWoodStairsTile(3), 5 * TILE_PX, 3 * TILE_PX); // East Tier 1->2
      }
    }

    // 5. Reference animated humans walking along stairs & terraces
    if (showStairs) {
      const maleWalk = HUMAN_SECTION.items.find((i) => i.name === 'human_male_walk_4x4');
      const femaleWalk = HUMAN_SECTION.items.find((i) => i.name === 'human_female_walk_4x4');
      const boyRoam = HUMAN_SECTION.items.find((i) => i.name === 'human_boy_roam_4x4');

      // Animated climb progression across stair spans
      const climbPhase = (frame % 16) / 16;
      const maleSprite = maleWalk?.fn(frame % 16, Math.floor((frame % 16) / 4), frame % 4);
      const femaleSprite = femaleWalk?.fn((frame + 4) % 16, Math.floor(((frame + 4) % 16) / 4), (frame + 4) % 4);
      const boySprite = boyRoam?.fn((frame + 8) % 16, Math.floor(((frame + 8) % 16) / 4), (frame + 8) % 4);

      const actors: Array<{ sprite?: HTMLCanvasElement; footX: number; footY: number }> = [
        // Female crossing West stair (tx=1, ty=3) onto terrace
        {
          sprite: femaleSprite,
          footX: Math.round(14 + climbPhase * 12),
          footY: 56 - Math.round(climbPhase * 2),
        },
        // Boy patrolling near North/Tier-2 terrace
        {
          sprite: boySprite,
          footX: Math.round(78 + Math.sin(climbPhase * Math.PI * 2) * 5),
          footY: stepsCount === 2 ? 56 : 48,
        },
        // Male climbing single South stair (tx=9, ty=5) from path onto terrace
        {
          sprite: maleSprite,
          footX: 152,
          footY: Math.round(98 - climbPhase * 12),
        },
      ];

      actors.sort((a, b) => a.footY - b.footY);
      for (const act of actors) {
        if (act.sprite) {
          ctx.drawImage(act.sprite, act.footX - 12, act.footY - 20);
        }
      }
    }
  }, [biome, elevation, edgeStyle, baseLayer, hillShading, showStairs, stepsCount, frame, rawW, rawH]);

  useEffect(() => {
    const ov = overlayRef.current;
    if (!ov) return;
    const ctx = ov.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, dispW, dispH);
    if (!showTileGrid) return;

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 1;
    for (let x = 1; x < MAP_W; x++) {
      const px = x * TILE_PX * zoom + 0.5;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, dispH);
      ctx.stroke();
    }
    for (let y = 1; y < MAP_H; y++) {
      const py = y * TILE_PX * zoom + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(dispW, py);
      ctx.stroke();
    }
  }, [dispW, dispH, showTileGrid, zoom]);

  const handlePointerMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const tx = Math.min(
      MAP_W - 1,
      Math.max(0, Math.floor(((e.clientX - rect.left) / rect.width) * MAP_W))
    );
    const ty = Math.min(
      MAP_H - 1,
      Math.max(0, Math.floor(((e.clientY - rect.top) / rect.height) * MAP_H))
    );
    setHoveredTileInfo(`(${tx}, ${ty}) · ${tileLookup[ty][tx]}`);
  };

  return (
    <div className="mb-6 bg-[#1b212e] border border-[#2b3347] rounded-lg p-4">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
        <div>
          <h3 className="text-sm font-semibold text-white tracking-tight">
            Plateau Review Pass — Rounded Edges &amp; Connected Terrace
          </h3>
          <p className="mt-1 text-xs text-[#98a4be] max-w-2xl leading-relaxed">
            Assembled with the 16-tile rounded-edge ground set (25% radius corners,
            2 px south drop rim, and 16 interior ground &amp; elevation-shadow tiles),
            plus a switch to compare against the earth-face terrace kit.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-[#94a0b8]">
          <span>
            {rawW}×{rawH} px map
          </span>
          <span aria-hidden="true">·</span>
          <span>16×16 grid</span>
          <span aria-hidden="true">·</span>
          <span>{hoveredTileInfo ?? 'Hover tile to inspect slot'}</span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center gap-3 mb-4 pb-3 border-b border-[#252c3d]">
        <div
          role="group"
          aria-label="Review biome"
          className="flex items-center gap-1 p-1 bg-[#131720] border border-[#262e40] rounded-md"
        >
          {BIOME_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setBiome(opt.id)}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                biome === opt.id
                  ? 'bg-[#2a3347] text-white'
                  : 'text-[#98a4be] hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div
          role="group"
          aria-label="Elevation palette"
          className="flex items-center gap-1 p-1 bg-[#131720] border border-[#262e40] rounded-md"
        >
          {ELEVATION_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setElevation(opt.id)}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                elevation === opt.id
                  ? 'bg-[#2a3347] text-white'
                  : 'text-[#98a4be] hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div
          role="group"
          aria-label="Edge tile kit"
          className="flex items-center gap-1 p-1 bg-[#131720] border border-[#262e40] rounded-md"
        >
          <button
            type="button"
            onClick={() => setEdgeStyle('rounded')}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              edgeStyle === 'rounded'
                ? 'bg-[#2a3347] text-white'
                : 'text-[#98a4be] hover:text-white'
            }`}
          >
            Rounded Edges
          </button>
          <button
            type="button"
            onClick={() => setEdgeStyle('terrace')}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              edgeStyle === 'terrace'
                ? 'bg-[#2a3347] text-white'
                : 'text-[#98a4be] hover:text-white'
            }`}
          >
            Terrace Earth
          </button>
        </div>

        <div
          role="group"
          aria-label="Base backdrop layer"
          className="flex items-center gap-1 p-1 bg-[#131720] border border-[#262e40] rounded-md"
        >
          <button
            type="button"
            onClick={() => setBaseLayer('ground')}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              baseLayer === 'ground'
                ? 'bg-[#2a3347] text-white'
                : 'text-[#98a4be] hover:text-white'
            }`}
          >
            Over Ground
          </button>
          <button
            type="button"
            onClick={() => setBaseLayer('water')}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              baseLayer === 'water'
                ? 'bg-[#2a3347] text-white'
                : 'text-[#98a4be] hover:text-white'
            }`}
          >
            Over Water
          </button>
        </div>

        <button
          type="button"
          aria-pressed={showStairs}
          onClick={() => setShowStairs((v) => !v)}
          className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            showStairs
              ? 'bg-[#24422a] text-[#8ee69c] border-[#3c7046]'
              : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
          }`}
        >
          Wood Stairs &amp; Humans: {showStairs ? 'On' : 'Off'}
        </button>

        <button
          type="button"
          aria-pressed={hillShading}
          onClick={() => setHillShading((v) => !v)}
          className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            hillShading
              ? 'bg-[#252d3e] text-white border-[#3e4b66]'
              : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
          }`}
        >
          Hill Shading: {hillShading ? 'On' : 'Off'}
        </button>

        <div
          role="group"
          aria-label="Elevation steps"
          className="flex items-center gap-1 p-1 bg-[#131720] border border-[#262e40] rounded-md"
        >
          <button
            type="button"
            onClick={() => setStepsCount(1)}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              stepsCount === 1
                ? 'bg-[#2a3347] text-white'
                : 'text-[#98a4be] hover:text-white'
            }`}
          >
            1 Step
          </button>
          <button
            type="button"
            onClick={() => setStepsCount(2)}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              stepsCount === 2
                ? 'bg-[#2a3347] text-white'
                : 'text-[#98a4be] hover:text-white'
            }`}
          >
            2 Steps (Reused)
          </button>
        </div>

        <div
          role="group"
          aria-label="Play zoom"
          className="flex items-center gap-1 p-1 bg-[#131720] border border-[#262e40] rounded-md"
        >
          {([1, 2, 3, 4] as const).map((z) => (
            <button
              key={z}
              type="button"
              onClick={() => setZoom(z)}
              className={`px-2 py-1 text-xs font-mono-tabular font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                zoom === z
                  ? 'bg-[#2a3347] text-white'
                  : 'text-[#98a4be] hover:text-white'
              }`}
            >
              {z}×
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-pressed={showTileGrid}
          onClick={() => setShowTileGrid((v) => !v)}
          className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            showTileGrid
              ? 'bg-[#252d3e] text-white border-[#3e4b66]'
              : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
          }`}
        >
          16×16 Grid: {showTileGrid ? 'Shown' : 'Hidden'}
        </button>
      </div>

      {/* Live Assembly Viewport */}
      <div className="bg-[#131720] border border-[#262e40] rounded-md p-4 overflow-x-auto flex items-center justify-center">
        <div className="relative inline-block shrink-0">
          <canvas
            ref={canvasRef}
            width={rawW}
            height={rawH}
            style={{ width: dispW, height: dispH }}
            onMouseMove={handlePointerMove}
            onMouseLeave={() => setHoveredTileInfo(null)}
            className="pixel-canvas block cursor-crosshair"
          />
          <canvas
            ref={overlayRef}
            width={dispW}
            height={dispH}
            className="absolute inset-0 pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
};
