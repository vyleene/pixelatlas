import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import {
  AdultSex,
  CARRY_WALK_CARGO_ANCHORS,
  drawAdultHumanFrame,
} from '../pixel/humans';
import { WORLD_SECTIONS } from '../pixel/worldSuite';
import { StageBackdrop } from './SpriteCard';

interface CarryWalkPreviewProps {
  backdrop: StageBackdrop;
}

const WOOD_BUNDLE_GRIP = { x: 11, y: 13 };

export const CarryWalkPreview: React.FC<CarryWalkPreviewProps> = ({
  backdrop,
}) => {
  const [frame, setFrame] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [attachBundle, setAttachBundle] = useState<boolean>(true);
  const [compareWalk, setCompareWalk] = useState<boolean>(true);
  const [mirrored, setMirrored] = useState<boolean>(false);
  const [showAnchorPixel, setShowAnchorPixel] = useState<boolean>(false);

  const canvasRefs = useRef<Record<string, HTMLCanvasElement | null>>({});

  // Dedicated 10 FPS walk-speed playback loop
  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const interval = 1000 / 10;

    const tick = (ts: number) => {
      if (ts - lastTs >= interval) {
        lastTs = ts;
        setFrame((prev) => (prev + 1) % 16);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  const anchor = CARRY_WALK_CARGO_ANCHORS[frame % 16];

  useEffect(() => {
    const resSection = WORLD_SECTIONS.find((s) => s.id === 'sec-resources');
    const bundleAsset = resSection?.items.find(
      (i) => i.name === 'prop_wood_bundle'
    );
    const bundleCanvas = attachBundle ? bundleAsset?.fn(0, 0, 0) : undefined;

    const cellW = 24;
    const cellH = 24;
    const gap = 4;
    const stageW = compareWalk ? cellW * 2 + gap : cellW;

    for (const sex of ['male', 'female'] as AdultSex[]) {
      const walkCanvas = compareWalk
        ? drawAdultHumanFrame(sex, 'walk', frame)
        : undefined;
      const carryCanvas = drawAdultHumanFrame(sex, 'carry_walk', frame);

      for (const suffix of ['1x', '3x']) {
        const el = canvasRefs.current[`${sex}-${suffix}`];
        if (!el) continue;
        const ctx = el.getContext('2d');
        if (!ctx) continue;
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, stageW, cellH);

        const drawCell = (
          src: HTMLCanvasElement,
          dx: number,
          withBundle: boolean
        ) => {
          const paint = () => {
            ctx.drawImage(src, 0, 0);
            if (withBundle && bundleCanvas) {
              const bx = anchor.x - WOOD_BUNDLE_GRIP.x;
              const by = anchor.y - WOOD_BUNDLE_GRIP.y;
              ctx.drawImage(bundleCanvas, bx, by);
            }
            if (withBundle && showAnchorPixel && suffix === '3x') {
              ctx.fillStyle = 'rgba(104, 201, 88, 0.9)';
              ctx.fillRect(anchor.x, anchor.y, 1, 1);
            }
          };

          ctx.save();
          ctx.translate(dx, 0);
          if (mirrored) {
            ctx.translate(cellW, 0);
            ctx.scale(-1, 1);
          }
          paint();
          ctx.restore();
        };

        if (compareWalk && walkCanvas) {
          drawCell(walkCanvas, 0, false);
          drawCell(carryCanvas, cellW + gap, true);
        } else {
          drawCell(carryCanvas, 0, true);
        }
      }
    }
  }, [frame, attachBundle, compareWalk, mirrored, showAnchorPixel, anchor.x, anchor.y]);

  const stageClass =
    backdrop === 'grass'
      ? 'grass-stage'
      : backdrop === 'sand'
      ? 'sand-stage'
      : backdrop === 'snow'
      ? 'snow-stage'
      : 'checker-stage';

  const stageW = compareWalk ? 52 : 24;
  const stageH = 24;

  return (
    <div className="mb-6 bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <h3 className="text-sm font-semibold text-[#e6ebf5]">
            Carry Walk Loop (10 FPS) &amp; Wood Bundle Attachment Preview
          </h3>
          <p className="text-xs text-[#94a0b8]">
            Matches normal walk footfalls &amp; ground anchor (y=21) with bent
            elbows holding cargo in front of the waist. Cargo anchor (from
            24×24 top-left):{' '}
            <span className="font-mono-tabular text-[#d7e6ff]">
              ({anchor.x}, {anchor.y})
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-[#131720] border border-[#262e40] rounded-md p-1">
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setFrame((f) => (f + 15) % 16);
              }}
              title="Previous frame"
              aria-label="Previous carry walk frame"
              className="p-1 rounded text-[#98a4be] hover:text-white hover:bg-[#252d3e] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium text-white bg-[#252d3e] hover:bg-[#313c52] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3 h-3" aria-hidden="true" />
                  10 FPS
                </>
              ) : (
                <>
                  <Play className="w-3 h-3" aria-hidden="true" />
                  10 FPS
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setFrame((f) => (f + 1) % 16);
              }}
              title="Next frame"
              aria-label="Next carry walk frame"
              className="p-1 rounded text-[#98a4be] hover:text-white hover:bg-[#252d3e] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <span className="px-1.5 text-[11px] font-mono-tabular text-[#98a4be]">
              F{String(frame + 1).padStart(2, '0')}/16
            </span>
          </div>

          <button
            type="button"
            aria-pressed={attachBundle}
            onClick={() => setAttachBundle((v) => !v)}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              attachBundle
                ? 'bg-[#24422a] text-[#8ee69c] border-[#3c7046]'
                : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
            }`}
          >
            {attachBundle ? 'Wood Bundle: Attached' : 'Wood Bundle: Hidden'}
          </button>

          <button
            type="button"
            aria-pressed={compareWalk}
            onClick={() => setCompareWalk((v) => !v)}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              compareWalk
                ? 'bg-[#2a3347] text-white border-[#3e4b66]'
                : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
            }`}
          >
            {compareWalk ? 'Walk · Carry Side-by-Side' : 'Carry Only'}
          </button>

          <button
            type="button"
            aria-pressed={showAnchorPixel}
            onClick={() => setShowAnchorPixel((v) => !v)}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              showAnchorPixel
                ? 'bg-[#24422a] text-[#8ee69c] border-[#3c7046]'
                : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
            }`}
          >
            {showAnchorPixel ? 'Anchor Pixel: On' : 'Show Anchor Pixel'}
          </button>

          <button
            type="button"
            aria-pressed={mirrored}
            onClick={() => setMirrored((m) => !m)}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mirrored
                ? 'bg-[#2a3347] text-white border-[#3e4b66]'
                : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
            }`}
          >
            {mirrored ? 'Facing: Mirrored ←' : 'Mirror Check'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
        {(
          [
            {
              sex: 'male',
              label: 'Adult Male — Carry Walk',
              file: 'human_male_carry_walk_4x4.svg',
            },
            {
              sex: 'female',
              label: 'Adult Female — Carry Walk',
              file: 'human_female_carry_walk_4x4.svg',
            },
          ] as const
        ).map(({ sex, label, file }) => (
          <div
            key={sex}
            className="bg-[#131720] border border-[#262e40] rounded-lg p-3 flex flex-col gap-2"
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-[#edf1fa]">
                {label}
              </span>
              <span className="text-[10px] font-mono-tabular text-[#8f9bb5]">
                {file}
              </span>
            </div>

            <div
              className={`${stageClass} rounded border border-[#283044] px-4 py-3 flex flex-wrap items-end justify-between gap-6`}
            >
              <div className="flex flex-col items-center gap-1">
                <canvas
                  ref={(el) => {
                    canvasRefs.current[`${sex}-1x`] = el;
                  }}
                  width={stageW}
                  height={stageH}
                  style={{ width: stageW, height: stageH }}
                  className="pixel-canvas block"
                />
                <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
                  1× native
                </span>
              </div>

              <div className="flex flex-col items-center gap-1">
                <canvas
                  ref={(el) => {
                    canvasRefs.current[`${sex}-3x`] = el;
                  }}
                  width={stageW}
                  height={stageH}
                  style={{ width: stageW * 3, height: stageH * 3 }}
                  className="pixel-canvas block"
                />
                <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
                  3× crisp · {compareWalk ? 'Walk · Carry' : 'Carry'} · anchor (
                  {anchor.x}, {anchor.y})
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Row-major 16-frame cargo anchor strip */}
      <div className="grid grid-cols-4 sm:grid-cols-8 xl:grid-cols-16 gap-1">
        {CARRY_WALK_CARGO_ANCHORS.map((pt, idx) => {
          const active = frame === idx;
          return (
            <button
              key={pt.frame}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setFrame(idx);
              }}
              className={`px-1.5 py-1 rounded text-center text-[10px] font-mono-tabular border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#2a3347] text-white border-[#4b5c80]'
                  : 'bg-[#131720] text-[#8f9bb5] border-[#242c3d] hover:text-white'
              }`}
            >
              <div>F{String(pt.frame).padStart(2, '0')}</div>
              <div>
                {pt.x},{pt.y}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
