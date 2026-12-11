import React, { useEffect, useRef, useState } from 'react';
import {
  BiomeId,
  PathBiomeId,
  drawSettlementPathTile,
  drawBiomeGroundTile,
  WORLD_SECTIONS,
} from '../pixel/worldSuite';

interface SettlementPathPreviewProps {
  frame: number;
}

const MAP_W = 10;
const MAP_H = 7;

// 10x7 village layout with crossroads, T-junction, L-bends, straight roads, and doorway spurs
const PATH_MASK: number[][] = [
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
  [0, 1, 1, 1, 1, 0, 1, 1, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
];

function resolvePathIndex(grid: number[][], tx: number, ty: number): number {
  const at = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < MAP_W && y < MAP_H && grid[y][x] === 1;
  const n = at(tx, ty - 1);
  const s = at(tx, ty + 1);
  const w = at(tx - 1, ty);
  const e = at(tx + 1, ty);

  if (!n && !s && !w && !e) return 0;
  if (!n && s && !w && !e) return 1;
  if (n && !s && !w && !e) return 2;
  if (!n && !s && !w && e) return 3;
  if (!n && !s && w && !e) return 4;
  if (!n && !s && w && e) return 5;
  if (n && s && !w && !e) return 6;
  if (n && s && w && e) return 7;
  if (!n && s && !w && e) return 8;
  if (!n && s && w && !e) return 9;
  if (n && !s && !w && e) return 10;
  if (n && !s && w && !e) return 11;
  if (!n && s && w && e) return 12;
  if (n && !s && w && e) return 13;
  if (n && s && !w && e) return 14;
  return 15;
}

const BIOME_TABS: Array<{ id: PathBiomeId; groundBiome: BiomeId; label: string }> = [
  { id: 'plains', groundBiome: 'plains', label: 'Plains' },
  { id: 'birch', groundBiome: 'birch', label: 'Birch' },
  { id: 'savanna', groundBiome: 'savanna', label: 'Savanna' },
  { id: 'tundra', groundBiome: 'snow', label: 'Tundra' },
];

export const SettlementPathPreview: React.FC<SettlementPathPreviewProps> = ({
  frame,
}) => {
  const [biome, setBiome] = useState<PathBiomeId>('plains');
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [zoom, setZoom] = useState<2 | 4>(4);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rawW = MAP_W * 16;
  const rawH = MAP_H * 16;

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, rawW, rawH);

    const activeBiome = BIOME_TABS.find((b) => b.id === biome) ?? BIOME_TABS[0];

    // 1. Base Biome Ground Tiles (16x16)
    for (let ty = 0; ty < MAP_H; ty++) {
      for (let tx = 0; tx < MAP_W; tx++) {
        const variant = (tx * 5 + ty * 3) % 16;
        const ground = drawBiomeGroundTile(activeBiome.groundBiome, variant, 'normal');
        ctx.drawImage(ground, tx * 16, ty * 16);
      }
    }

    // 2. Settlement Path Tiles connecting houses & buildings
    for (let ty = 0; ty < MAP_H; ty++) {
      for (let tx = 0; tx < MAP_W; tx++) {
        if (PATH_MASK[ty][tx] !== 1) continue;
        const idx = resolvePathIndex(PATH_MASK, tx, ty);
        const pathTile = drawSettlementPathTile(biome, idx);
        ctx.drawImage(pathTile, tx * 16, ty * 16);
      }
    }

    // 3. Reference Settlement Buildings & Hearth aligned to path spurs
    const bldSec = WORLD_SECTIONS.find((s) => s.id === 'sec-buildings');
    const fenceFireSec = WORLD_SECTIONS.find((s) => s.id === 'sec-fences-campfires');

    const getBuilding = (name: string) =>
      bldSec?.items.find((i) => i.name === name)?.fn(0, 0, 0);

    const tier3House = getBuilding('house_tier_3_complete');
    const tier2House = getBuilding('house_tier_2_complete');
    const tier1House = getBuilding('house_tier_1_complete');
    const campfireLitItem = fenceFireSec?.items.find((i) => i.name === 'campfire_lit_6x1');
    const fireFrame = campfireLitItem?.fn(frame % 6, 0, frame % 6);

    // Tier 3 stone homestead doorway centered above (tx=1, ty=2)
    if (tier3House) {
      ctx.drawImage(tier3House, 14, 5);
    }

    // Tier 2 timber cabin doorway centered above (tx=7, ty=2)
    if (tier2House) {
      ctx.drawImage(tier2House, 108, 5);
    }

    // Tier 1 thatch hut positioned above lower-left spur (tx=1, ty=5)
    if (tier1House) {
      ctx.drawImage(tier1House, 12, 53);
    }

    // Lit campfire placed on east hearth pad next to (tx=7, ty=5)
    if (fireFrame) {
      ctx.drawImage(fireFrame, 122, 68);
    }

    // 4. Optional 16x16 grid overlay
    if (showGrid) {
      ctx.strokeStyle =
        biome === 'tundra'
          ? 'rgba(30, 45, 70, 0.28)'
          : 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 1;
      for (let tx = 1; tx < MAP_W; tx++) {
        ctx.beginPath();
        ctx.moveTo(tx * 16 + 0.5, 0);
        ctx.lineTo(tx * 16 + 0.5, rawH);
        ctx.stroke();
      }
      for (let ty = 1; ty < MAP_H; ty++) {
        ctx.beginPath();
        ctx.moveTo(0, ty * 16 + 0.5);
        ctx.lineTo(rawW, ty * 16 + 0.5);
        ctx.stroke();
      }
    }
  }, [biome, frame, showGrid, rawW, rawH]);

  return (
    <div className="bg-[#1b212e] border border-[#2b3347] rounded-lg p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[#e6ebf5]">
            Settlement Path Network Preview (Plains, Birch, Savanna &amp; Tundra · 16×16)
          </h3>
          <p className="text-xs text-[#94a0b8]">
            Autotiled village footpaths connecting the stone-footed house, timber
            house, lean-to shelter, and campfire across biomes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
            {BIOME_TABS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBiome(b.id)}
                className={`px-2.5 py-0.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  biome === b.id
                    ? 'bg-[#2a3347] text-white'
                    : 'text-[#98a4be] hover:text-white'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-pressed={showGrid}
            onClick={() => setShowGrid((g) => !g)}
            className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              showGrid
                ? 'bg-[#2a3347] text-white border-[#3e4b66]'
                : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
            }`}
          >
            16×16 Grid
          </button>

          <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
            {([2, 4] as const).map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => setZoom(z)}
                className={`px-2 py-0.5 text-xs font-mono-tabular font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  zoom === z
                    ? 'bg-[#2a3347] text-white'
                    : 'text-[#98a4be] hover:text-white'
                }`}
              >
                {z}×
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#131720] border border-[#262e40] rounded-md p-4 flex items-center justify-center overflow-x-auto">
        <canvas
          ref={canvasRef}
          width={rawW}
          height={rawH}
          style={{ width: rawW * zoom, height: rawH * zoom }}
          className="pixel-canvas block"
        />
      </div>
    </div>
  );
};
