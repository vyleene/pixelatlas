import React, { useEffect, useRef, useState } from 'react';
import {
  drawBiomeGroundTile,
  drawRoundedTilledEdgeTile,
  drawTilledSoilTile,
  WORLD_SECTIONS,
} from '../pixel/worldSuite';

interface TilledSoilPreviewProps {
  frame: number;
}

const PLOT_W = 7;
const PLOT_H = 4;

// 7x4 farm field: 4x2 connected plot on left, 1x1 isolated bed on right
const FARM_MASK: number[][] = [
  [0, 0, 0, 0, 0, 0, 0],
  [0, 1, 1, 1, 1, 0, 0],
  [0, 1, 1, 1, 1, 1, 0],
  [0, 0, 0, 0, 0, 0, 0],
];

function resolveRoundedIndex(grid: number[][], tx: number, ty: number): number {
  const at = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < PLOT_W && y < PLOT_H && grid[y][x] === 1;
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

export const TilledSoilPreview: React.FC<TilledSoilPreviewProps> = ({ frame }) => {
  const [showCrops, setShowCrops] = useState<boolean>(true);
  const [tileMode, setTileMode] = useState<'rounded' | 'full'>('rounded');
  const [showGrid, setShowGrid] = useState<boolean>(false);
  const [zoom, setZoom] = useState<2 | 4>(4);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rawW = PLOT_W * 16;
  const rawH = PLOT_H * 16;

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, rawW, rawH);

    // 1. Base Plains grass ground tiles (16x16)
    for (let ty = 0; ty < PLOT_H; ty++) {
      for (let tx = 0; tx < PLOT_W; tx++) {
        const variant = (tx * 5 + ty * 3) % 16;
        const grass = drawBiomeGroundTile('plains', variant, 'normal');
        ctx.drawImage(grass, tx * 16, ty * 16);
      }
    }

    // 2. Tilled ground tiles over Plains ground
    for (let ty = 0; ty < PLOT_H; ty++) {
      for (let tx = 0; tx < PLOT_W; tx++) {
        if (FARM_MASK[ty][tx] !== 1) continue;
        const soilTile =
          tileMode === 'rounded'
            ? drawRoundedTilledEdgeTile(resolveRoundedIndex(FARM_MASK, tx, ty))
            : drawTilledSoilTile((tx * 3 + ty * 7) % 16);
        ctx.drawImage(soilTile, tx * 16, ty * 16);
      }
    }

    // 3. Optional live animated crops from sec-crops planted on tilled tiles
    if (showCrops) {
      const cropsSec = WORLD_SECTIONS.find((s) => s.id === 'sec-crops');
      const getCrop = (name: string) =>
        cropsSec?.items.find((i) => i.name === name)?.fn(frame % 16, Math.floor((frame % 16) / 4), frame % 4);

      const placements: Array<{ tx: number; ty: number; name: string; dx?: number; dy?: number }> = [
        { tx: 1, ty: 1, name: 'crop_wheat_4x4' },
        { tx: 2, ty: 1, name: 'crop_wheat_4x4' },
        { tx: 3, ty: 1, name: 'crop_carrot_4x4' },
        { tx: 4, ty: 1, name: 'crop_tomato_4x4' },
        { tx: 1, ty: 2, name: 'crop_pumpkin_4x4' },
        { tx: 2, ty: 2, name: 'crop_carrot_4x4' },
        { tx: 3, ty: 2, name: 'crop_corn_4x4', dx: -4, dy: -8 },
        { tx: 4, ty: 2, name: 'crop_wheat_4x4' },
        { tx: 5, ty: 2, name: 'crop_tomato_4x4' },
      ];

      for (const pl of placements) {
        const sprite = getCrop(pl.name);
        if (!sprite) continue;
        const destX = pl.tx * 16 + (pl.dx ?? 0);
        const destY = pl.ty * 16 + (pl.dy ?? 0);
        ctx.drawImage(sprite, destX, destY);
      }
    }

    // 4. Optional 16x16 grid lines
    if (showGrid) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 1;
      for (let tx = 1; tx < PLOT_W; tx++) {
        ctx.beginPath();
        ctx.moveTo(tx * 16 + 0.5, 0);
        ctx.lineTo(tx * 16 + 0.5, rawH);
        ctx.stroke();
      }
      for (let ty = 1; ty < PLOT_H; ty++) {
        ctx.beginPath();
        ctx.moveTo(0, ty * 16 + 0.5);
        ctx.lineTo(rawW, ty * 16 + 0.5);
        ctx.stroke();
      }
    }
  }, [frame, showCrops, tileMode, showGrid, rawW, rawH]);

  return (
    <div className="bg-[#1b212e] border border-[#2b3347] rounded-lg p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[#e6ebf5]">
            Tilled Soil Plot Preview Over Plains Ground (16×16 Native)
          </h3>
          <p className="text-xs text-[#94a0b8]">
            Seamless 4-row plowed earth (<code>terrain_tilled_soil</code>) and
            rounded-edge crop beds (<code>terrain_edges_tilled_4x4</code>) paired with transparent 60° top-down crop overlays.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
            {(
              [
                { id: 'rounded', label: 'Rounded Edges' },
                { id: 'full', label: 'Full Furrow Tiles' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setTileMode(m.id)}
                className={`px-2 py-0.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  tileMode === m.id
                    ? 'bg-[#2a3347] text-white'
                    : 'text-[#98a4be] hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-pressed={showCrops}
            onClick={() => setShowCrops((v) => !v)}
            className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
              showCrops
                ? 'bg-[#24422a] text-[#8ee69c] border-[#3c7046]'
                : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
            }`}
          >
            {showCrops ? 'Crops: On' : 'Soil Only'}
          </button>

          <button
            type="button"
            aria-pressed={showGrid}
            onClick={() => setShowGrid((g) => !g)}
            className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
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
                className={`px-2 py-0.5 text-xs font-mono-tabular font-medium rounded transition-colors cursor-pointer ${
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
