import React, { useEffect, useMemo, useRef, useState } from 'react';
import { makeSheet } from '../pixel/core';
import { WORLD_SECTIONS } from '../pixel/worldSuite';
import { StageBackdrop } from './SpriteCard';

interface SettlementBatchPreviewProps {
  backdrop: StageBackdrop;
}

type GateEdge = 'north' | 'east' | 'south' | 'west';

export const SettlementBatchPreview: React.FC<SettlementBatchPreviewProps> = ({
  backdrop,
}) => {
  const [gateEdge, setGateEdge] = useState<GateEdge>('south');
  const [gateOpen, setGateOpen] = useState<boolean>(true);
  const [showTileGrid, setShowTileGrid] = useState<boolean>(false);
  const [showAnchor, setShowAnchor] = useState<boolean>(true);
  const [campfirePlaying, setCampfirePlaying] = useState<boolean>(false);
  const [campfireFrame, setCampfireFrame] = useState<number>(0);

  const penNativeRef = useRef<HTMLCanvasElement | null>(null);
  const penZoomRef = useRef<HTMLCanvasElement | null>(null);
  const fireUnlitRef = useRef<HTMLCanvasElement | null>(null);
  const fireLitNativeRef = useRef<HTMLCanvasElement | null>(null);
  const fireLitZoomRef = useRef<HTMLCanvasElement | null>(null);
  const fireStripRef = useRef<HTMLCanvasElement | null>(null);

  // 6 FPS timer specifically matching Godot AnimatedSprite2D campfire playback
  useEffect(() => {
    if (!campfirePlaying) return;
    const id = window.setInterval(() => {
      setCampfireFrame((f) => (f + 1) % 6);
    }, Math.round(1000 / 6));
    return () => window.clearInterval(id);
  }, [campfirePlaying]);

  const assetMap = useMemo(() => {
    const sec = WORLD_SECTIONS.find((s) => s.id === 'sec-fences-campfires');
    const byName = new Map<string, HTMLCanvasElement>();
    if (!sec) return byName;
    for (const item of sec.items) {
      const c = item.singleSprite
        ? item.fn(0, 0, 0)
        : makeSheet(
            item.cellW,
            item.cellH,
            item.fn,
            item.cols ?? 4,
            item.rows ?? 4
          );
      byName.set(item.name, c);
    }
    return byName;
  }, []);

  // 4x3 tile pen (128x96 native -> 256x192 at 2x Godot scale)
  const penCols = 4;
  const penRows = 3;
  const penW = penCols * 32;
  const penH = penRows * 32;

  useEffect(() => {
    const pick = (name: string) => assetMap.get(name);
    const gState = gateOpen ? 'open' : 'closed';

    // 4x3 closed rectangular pen layout; interior tiles (1,1) & (2,1) are left transparent
    const grid: Array<Array<string | null>> = [
      [
        'fence_corner_nw',
        gateEdge === 'north' ? `fence_gate_${gState}_north` : 'fence_north',
        'fence_north',
        'fence_corner_ne',
      ],
      [
        gateEdge === 'west' ? `fence_gate_${gState}_west` : 'fence_west',
        null,
        null,
        gateEdge === 'east' ? `fence_gate_${gState}_east` : 'fence_east',
      ],
      [
        'fence_corner_sw',
        gateEdge === 'south' ? `fence_gate_${gState}_south` : 'fence_south',
        'fence_south',
        'fence_corner_se',
      ],
    ];

    const sheepSection = WORLD_SECTIONS.find((s) => s.id === 'sec-livestock');
    const sheepItem = sheepSection?.items.find((i) => i.name === 'animal_sheep_idle_4x4');
    const sheepFrame = sheepItem ? sheepItem.fn(0, 0, 0) : null;

    for (const target of [penNativeRef.current, penZoomRef.current]) {
      if (!target) continue;
      const ctx = target.getContext('2d');
      if (!ctx) continue;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, penW, penH);

      for (let r = 0; r < penRows; r++) {
        for (let c = 0; c < penCols; c++) {
          const tileName = grid[r][c];
          if (!tileName) continue;
          const tileCanvas = pick(tileName);
          if (tileCanvas) {
            ctx.drawImage(tileCanvas, c * 32, r * 32);
          }
        }
      }

      // Draw a reference sheep inside transparent pen interior to confirm scale
      if (sheepFrame) {
        ctx.drawImage(sheepFrame, 44, 40);
      }

      if (showTileGrid && target === penZoomRef.current) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1;
        for (let c = 1; c < penCols; c++) {
          ctx.beginPath();
          ctx.moveTo(c * 32 + 0.5, 0);
          ctx.lineTo(c * 32 + 0.5, penH);
          ctx.stroke();
        }
        for (let r = 1; r < penRows; r++) {
          ctx.beginPath();
          ctx.moveTo(0, r * 32 + 0.5);
          ctx.lineTo(penW, r * 32 + 0.5);
          ctx.stroke();
        }
      }
    }
  }, [assetMap, gateEdge, gateOpen, showTileGrid, penW, penH]);

  // Draw Campfire Unlit, 6 FPS Lit loop (1x & 2x), and full 192x32 strip
  useEffect(() => {
    const unlit = assetMap.get('campfire_unlit');
    const litStrip = assetMap.get('campfire_lit_6x1');

    if (fireUnlitRef.current && unlit) {
      const ctx = fireUnlitRef.current.getContext('2d');
      if (ctx) {
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, 32, 32);
        ctx.drawImage(unlit, 0, 0);
      }
    }

    if (fireStripRef.current && litStrip) {
      const ctx = fireStripRef.current.getContext('2d');
      if (ctx) {
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, 192, 32);
        ctx.drawImage(litStrip, 0, 0);
      }
    }

    for (const target of [fireLitNativeRef.current, fireLitZoomRef.current]) {
      if (!target || !litStrip) continue;
      const ctx = target.getContext('2d');
      if (!ctx) continue;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, 32, 32);
      ctx.drawImage(
        litStrip,
        (campfireFrame % 6) * 32,
        0,
        32,
        32,
        0,
        0,
        32,
        32
      );
    }
  }, [assetMap, campfireFrame]);

  const stageClass =
    backdrop === 'grass'
      ? 'grass-stage'
      : backdrop === 'sand'
      ? 'sand-stage'
      : backdrop === 'snow'
      ? 'snow-stage'
      : 'checker-stage';

  return (
    <div className="mb-6 space-y-4">
      {/* 1. Closed Rectangular Sheep Pen Verification (2x Godot Scale) */}
      <div className="bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#e6ebf5]">
              Sheep-Pen Seam &amp; Gate Verification (4×3 Tiles · 32×32 Native → 64×64 Godot 2×)
            </h3>
            <p className="text-xs text-[#94a0b8]">
              Edge-aligned wooden rails meet across tile boundaries with no gaps or
              double-thick posts; open/closed gates keep identical posts &amp; pivots.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
              {(['north', 'east', 'south', 'west'] as GateEdge[]).map((edge) => (
                <button
                  key={edge}
                  type="button"
                  onClick={() => setGateEdge(edge)}
                  className={`px-2 py-0.5 text-xs font-medium rounded capitalize transition-colors cursor-pointer whitespace-nowrap ${
                    gateEdge === edge
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  {edge}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-pressed={gateOpen}
              onClick={() => setGateOpen((o) => !o)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                gateOpen
                  ? 'bg-[#24422a] text-[#8ee69c] border-[#3c7046]'
                  : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
              }`}
            >
              Gate: {gateOpen ? 'Open' : 'Closed'}
            </button>

            <button
              type="button"
              aria-pressed={showTileGrid}
              onClick={() => setShowTileGrid((g) => !g)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                showTileGrid
                  ? 'bg-[#2a3347] text-white border-[#3e4b66]'
                  : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
              }`}
            >
              Tile Grid
            </button>
          </div>
        </div>

        <div
          className={`${stageClass} rounded border border-[#283044] px-4 py-4 flex flex-wrap items-end justify-between gap-6`}
        >
          <div className="flex flex-col items-start gap-1.5">
            <canvas
              ref={penNativeRef}
              width={penW}
              height={penH}
              style={{ width: penW, height: penH }}
              className="pixel-canvas block"
            />
            <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
              1× native ({penW}×{penH} · 32×32 tiles)
            </span>
          </div>

          <div className="flex flex-col items-start gap-1.5">
            <canvas
              ref={penZoomRef}
              width={penW}
              height={penH}
              style={{ width: penW * 2, height: penH * 2 }}
              className="pixel-canvas block"
            />
            <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
              2× Godot scale ({penW * 2}×{penH * 2} · 64×64 tiles)
            </span>
          </div>
        </div>
      </div>

      {/* 2. Campfire Stability & 6 FPS Seamless Loop Verification */}
      <div className="bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#e6ebf5]">
              Cooking Campfire — Unlit &amp; 6 FPS Lit Loop Verification
            </h3>
            <p className="text-xs text-[#94a0b8]">
              Shared anchor <span className="font-mono-tabular text-[#d7e6ff]">(16, 20)</span>; stones, split
              logs, and cooking support stay fixed while only flames and embers animate.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCampfirePlaying((p) => !p)}
              className="px-2.5 py-1 text-xs font-medium rounded-md border bg-[#252d3e] text-white border-[#343f57] hover:bg-[#313b52] transition-colors cursor-pointer"
            >
              {campfirePlaying ? 'Pause 6 FPS' : 'Play 6 FPS'}
            </button>
            <button
              type="button"
              onClick={() => {
                setCampfirePlaying(false);
                setCampfireFrame((f) => (f + 1) % 6);
              }}
              className="px-2.5 py-1 text-xs font-medium rounded-md border bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white transition-colors cursor-pointer"
            >
              Step Frame ({campfireFrame + 1}/6)
            </button>
            <button
              type="button"
              aria-pressed={showAnchor}
              onClick={() => setShowAnchor((a) => !a)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                showAnchor
                  ? 'bg-[#2a3347] text-white border-[#3e4b66]'
                  : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
              }`}
            >
              Anchor (16, 20)
            </button>
          </div>
        </div>

        <div
          className={`${stageClass} rounded border border-[#283044] px-4 py-4 flex flex-wrap items-end justify-between gap-6`}
        >
          <div className="flex items-end gap-6">
            <div className="flex flex-col items-center gap-1.5">
              <div className="relative inline-block">
                <canvas
                  ref={fireUnlitRef}
                  width={32}
                  height={32}
                  style={{ width: 64, height: 64 }}
                  className="pixel-canvas block"
                />
                {showAnchor && (
                  <div
                    aria-hidden="true"
                    style={{ left: 16 * 2, top: 20 * 2 }}
                    className="absolute w-1.5 h-1.5 -ml-[3px] -mt-[3px] border border-[#7fd44e] bg-[#7fd44e]/40 pointer-events-none"
                  />
                )}
              </div>
              <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
                Unlit 2× (64×64)
              </span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <canvas
                ref={fireLitNativeRef}
                width={32}
                height={32}
                style={{ width: 32, height: 32 }}
                className="pixel-canvas block"
              />
              <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
                1× (32×32)
              </span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <div className="relative inline-block">
                <canvas
                  ref={fireLitZoomRef}
                  width={32}
                  height={32}
                  style={{ width: 64, height: 64 }}
                  className="pixel-canvas block"
                />
                {showAnchor && (
                  <div
                    aria-hidden="true"
                    style={{ left: 16 * 2, top: 20 * 2 }}
                    className="absolute w-1.5 h-1.5 -ml-[3px] -mt-[3px] border border-[#7fd44e] bg-[#7fd44e]/40 pointer-events-none"
                  />
                )}
              </div>
              <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
                Lit 2× · F{campfireFrame + 1}/6
              </span>
            </div>
          </div>

          <div className="flex flex-col items-start gap-1.5">
            <canvas
              ref={fireStripRef}
              width={192}
              height={32}
              style={{ width: 384, height: 64 }}
              className="pixel-canvas block"
            />
            <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
              campfire_lit_6x1.png (192×32 native @ 2×)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
