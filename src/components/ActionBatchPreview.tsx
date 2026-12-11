import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import {
  AdultSex,
  ChildType,
  drawAdultHumanFrame,
  drawChildHumanFrame,
  drawElderHumanFrame,
} from '../pixel/humans';
import { StageBackdrop } from './SpriteCard';

interface ActionBatchPreviewProps {
  backdrop: StageBackdrop;
}

function useOneShotPlayer(fps: number) {
  const [frame, setFrame] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [loop, setLoop] = useState<boolean>(true);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const interval = 1000 / fps;

    const tick = (ts: number) => {
      if (ts - lastTs >= interval) {
        lastTs = ts;
        setFrame((prev) => {
          if (prev >= 15) {
            if (!loop) {
              setIsPlaying(false);
              return 15;
            }
            return 0;
          }
          return prev + 1;
        });
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, fps, loop]);

  const replay = () => {
    setFrame(0);
    setIsPlaying(true);
  };

  return { frame, setFrame, isPlaying, setIsPlaying, loop, setLoop, replay };
}

export const ActionBatchPreview: React.FC<ActionBatchPreviewProps> = ({
  backdrop,
}) => {
  const craftPlayer = useOneShotPlayer(16); // Priority 1: 16 FPS (1s one-shot)
  const foragePlayer = useOneShotPlayer(10); // Priority 2 & Optional: 10 FPS (1.6s one-shot)

  const [mirrored, setMirrored] = useState<boolean>(false);
  const [compareLineage, setCompareLineage] = useState<'male' | 'female'>('male');

  const craftRefs = useRef<Record<string, HTMLCanvasElement | null>>({});
  const forageRefs = useRef<Record<string, HTMLCanvasElement | null>>({});
  const compareRefs = useRef<Record<string, HTMLCanvasElement | null>>({});

  // Draw Priority 1: Adult Axe Crafting (16 FPS)
  useEffect(() => {
    for (const sex of ['male', 'female'] as AdultSex[]) {
      const src = drawAdultHumanFrame(sex, 'craft_axe', craftPlayer.frame);
      for (const suffix of ['1x', '3x']) {
        const el = craftRefs.current[`${sex}-${suffix}`];
        if (!el) continue;
        const ctx = el.getContext('2d');
        if (!ctx) continue;
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, 24, 24);
        ctx.save();
        if (mirrored) {
          ctx.translate(24, 0);
          ctx.scale(-1, 1);
        }
        ctx.drawImage(src, 0, 0);
        ctx.restore();
      }
    }
  }, [craftPlayer.frame, mirrored]);

  // Draw Priority 2 (Elder Gather) + Optional (Child Gather & Adult Stone Pickup) at 10 FPS
  useEffect(() => {
    const entries: Array<{ key: string; canvas: HTMLCanvasElement }> = [
      {
        key: 'elder-male',
        canvas: drawElderHumanFrame('male', 'gather', foragePlayer.frame),
      },
      {
        key: 'elder-female',
        canvas: drawElderHumanFrame('female', 'gather', foragePlayer.frame),
      },
      {
        key: 'child-boy',
        canvas: drawChildHumanFrame('boy', 'gather', foragePlayer.frame),
      },
      {
        key: 'child-girl',
        canvas: drawChildHumanFrame('girl', 'gather', foragePlayer.frame),
      },
      {
        key: 'adult-stone-male',
        canvas: drawAdultHumanFrame('male', 'gather_stone', foragePlayer.frame),
      },
      {
        key: 'adult-stone-female',
        canvas: drawAdultHumanFrame('female', 'gather_stone', foragePlayer.frame),
      },
    ];

    for (const { key, canvas } of entries) {
      for (const suffix of ['1x', '3x']) {
        const el = forageRefs.current[`${key}-${suffix}`];
        if (!el) continue;
        const ctx = el.getContext('2d');
        if (!ctx) continue;
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, 24, 24);
        ctx.save();
        if (mirrored) {
          ctx.translate(24, 0);
          ctx.scale(-1, 1);
        }
        ctx.drawImage(canvas, 0, 0);
        ctx.restore();
      }
    }
  }, [foragePlayer.frame, mirrored]);

  // Draw Native-Size Silhouette Comparison:
  // Adult: existing gather | existing receive | new craft_axe | new gather_stone (4 cells = 108x24)
  // Elder: existing receive | new gather (2 cells = 52x24)
  // Child: existing receive | new gather (2 cells = 52x24)
  useEffect(() => {
    const adultSex: AdultSex = compareLineage;
    const childType: ChildType = compareLineage === 'male' ? 'boy' : 'girl';

    const drawStrip = (
      key: string,
      canvases: HTMLCanvasElement[],
      width: number
    ) => {
      for (const suffix of ['1x', '3x']) {
        const el = compareRefs.current[`${key}-${suffix}`];
        if (!el) continue;
        const ctx = el.getContext('2d');
        if (!ctx) continue;
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, width, 24);

        canvases.forEach((src, idx) => {
          const dx = idx * 28;
          ctx.save();
          ctx.translate(dx, 0);
          if (mirrored) {
            ctx.translate(24, 0);
            ctx.scale(-1, 1);
          }
          ctx.drawImage(src, 0, 0);
          ctx.restore();
        });
      }
    };

    const fCraft = craftPlayer.frame;
    const fForage = foragePlayer.frame;

    drawStrip(
      'adult-compare',
      [
        drawAdultHumanFrame(adultSex, 'gather', fForage),
        drawAdultHumanFrame(adultSex, 'receive', fForage),
        drawAdultHumanFrame(adultSex, 'craft_axe', fCraft),
        drawAdultHumanFrame(adultSex, 'gather_stone', fForage),
      ],
      108
    );

    drawStrip(
      'elder-compare',
      [
        drawElderHumanFrame(adultSex, 'receive', fForage),
        drawElderHumanFrame(adultSex, 'gather', fForage),
      ],
      52
    );

    drawStrip(
      'child-compare',
      [
        drawChildHumanFrame(childType, 'receive', fForage),
        drawChildHumanFrame(childType, 'gather', fForage),
      ],
      52
    );
  }, [compareLineage, craftPlayer.frame, foragePlayer.frame, mirrored]);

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
      {/* Priority 1 — Adult Axe Crafting (16 FPS One-Shot) */}
      <div className="bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#e6ebf5]">
              Priority 1 — Adult Axe Crafting (16 FPS · 1.0s One-Shot)
            </h3>
            <p className="text-xs text-[#94a0b8]">
              Lower into stance (F01–04), two waist-height adjustments (F05–10),
              brief hatchet lift (F11–14), and return to idle (F15–16).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-[#131720] border border-[#262e40] rounded-md p-1">
              <button
                type="button"
                onClick={() => {
                  craftPlayer.setIsPlaying(false);
                  craftPlayer.setFrame((f) => (f + 15) % 16);
                }}
                aria-label="Previous craft frame"
                className="p-1 rounded text-[#98a4be] hover:text-white hover:bg-[#252d3e] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => craftPlayer.setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium text-white bg-[#252d3e] hover:bg-[#313c52] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {craftPlayer.isPlaying ? (
                  <>
                    <Pause className="w-3 h-3" aria-hidden="true" />
                    16 FPS
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3" aria-hidden="true" />
                    16 FPS
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  craftPlayer.setIsPlaying(false);
                  craftPlayer.setFrame((f) => (f + 1) % 16);
                }}
                aria-label="Next craft frame"
                className="p-1 rounded text-[#98a4be] hover:text-white hover:bg-[#252d3e] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={craftPlayer.replay}
                title="Replay 1s one-shot"
                aria-label="Replay axe crafting one-shot"
                className="p-1 rounded text-[#98a4be] hover:text-white hover:bg-[#252d3e] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <span className="px-1.5 text-[11px] font-mono-tabular text-[#98a4be]">
                F{String(craftPlayer.frame + 1).padStart(2, '0')}/16
              </span>
            </div>

            <button
              type="button"
              aria-pressed={!craftPlayer.loop}
              onClick={() => craftPlayer.setLoop((l) => !l)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                !craftPlayer.loop
                  ? 'bg-[#24422a] text-[#8ee69c] border-[#3c7046]'
                  : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
              }`}
            >
              {craftPlayer.loop ? 'Mode: Loop' : 'Mode: One-Shot'}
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {(
            [
              {
                sex: 'male',
                label: 'Adult Male — Craft Axe',
                file: 'human_male_craft_axe_4x4.svg',
              },
              {
                sex: 'female',
                label: 'Adult Female — Craft Axe',
                file: 'human_female_craft_axe_4x4.svg',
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
                className={`${stageClass} rounded border border-[#283044] px-4 py-3 flex items-end justify-between gap-6`}
              >
                <div className="flex flex-col items-center gap-1">
                  <canvas
                    ref={(el) => {
                      craftRefs.current[`${sex}-1x`] = el;
                    }}
                    width={24}
                    height={24}
                    style={{ width: 24, height: 24 }}
                    className="pixel-canvas block"
                  />
                  <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
                    1× native
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <canvas
                    ref={(el) => {
                      craftRefs.current[`${sex}-3x`] = el;
                    }}
                    width={24}
                    height={24}
                    style={{ width: 72, height: 72 }}
                    className="pixel-canvas block"
                  />
                  <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
                    3× crisp · F{String(craftPlayer.frame + 1).padStart(2, '0')}
                    /16
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Priority 2 & Optional — Elder Foraging, Child Foraging & Adult Stone Pickup (10 FPS) */}
      <div className="bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#e6ebf5]">
              Priority 2 &amp; Follow-Up — Elder Forage, Child Forage &amp; Stone
              Pickup (10 FPS · 1.6s)
            </h3>
            <p className="text-xs text-[#94a0b8]">
              Generic ground pickups below the waist with no baked items; deep
              two-handed squat for stone pickup.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-[#131720] border border-[#262e40] rounded-md p-1">
              <button
                type="button"
                onClick={() => {
                  foragePlayer.setIsPlaying(false);
                  foragePlayer.setFrame((f) => (f + 15) % 16);
                }}
                aria-label="Previous forage frame"
                className="p-1 rounded text-[#98a4be] hover:text-white hover:bg-[#252d3e] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => foragePlayer.setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium text-white bg-[#252d3e] hover:bg-[#313c52] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {foragePlayer.isPlaying ? (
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
                  foragePlayer.setIsPlaying(false);
                  foragePlayer.setFrame((f) => (f + 1) % 16);
                }}
                aria-label="Next forage frame"
                className="p-1 rounded text-[#98a4be] hover:text-white hover:bg-[#252d3e] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={foragePlayer.replay}
                title="Replay 1.6s one-shot"
                aria-label="Replay forage one-shot"
                className="p-1 rounded text-[#98a4be] hover:text-white hover:bg-[#252d3e] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <span className="px-1.5 text-[11px] font-mono-tabular text-[#98a4be]">
                F{String(foragePlayer.frame + 1).padStart(2, '0')}/16
              </span>
            </div>

            <button
              type="button"
              aria-pressed={!foragePlayer.loop}
              onClick={() => foragePlayer.setLoop((l) => !l)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                !foragePlayer.loop
                  ? 'bg-[#24422a] text-[#8ee69c] border-[#3c7046]'
                  : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
              }`}
            >
              {foragePlayer.loop ? 'Mode: Loop' : 'Mode: One-Shot'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {(
            [
              {
                key: 'elder-male',
                title: 'Elder Male — Gather',
                file: 'human_elder_male_gather_4x4.svg',
              },
              {
                key: 'elder-female',
                title: 'Elder Female — Gather',
                file: 'human_elder_female_gather_4x4.svg',
              },
              {
                key: 'child-boy',
                title: 'Child Boy — Gather',
                file: 'human_boy_gather_4x4.svg',
              },
              {
                key: 'child-girl',
                title: 'Child Girl — Gather',
                file: 'human_girl_gather_4x4.svg',
              },
              {
                key: 'adult-stone-male',
                title: 'Adult Male — Stone Pickup',
                file: 'human_male_gather_stone_4x4.svg',
              },
              {
                key: 'adult-stone-female',
                title: 'Adult Female — Stone Pickup',
                file: 'human_female_gather_stone_4x4.svg',
              },
            ] as const
          ).map((item) => (
            <div
              key={item.key}
              className="bg-[#131720] border border-[#262e40] rounded-lg p-3 flex flex-col gap-2"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-[#edf1fa]">
                  {item.title}
                </span>
                <span className="text-[10px] font-mono-tabular text-[#8f9bb5]">
                  {item.file}
                </span>
              </div>
              <div
                className={`${stageClass} rounded border border-[#283044] px-4 py-2.5 flex items-end justify-between gap-4`}
              >
                <div className="flex flex-col items-center gap-1">
                  <canvas
                    ref={(el) => {
                      forageRefs.current[`${item.key}-1x`] = el;
                    }}
                    width={24}
                    height={24}
                    style={{ width: 24, height: 24 }}
                    className="pixel-canvas block"
                  />
                  <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
                    1×
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <canvas
                    ref={(el) => {
                      forageRefs.current[`${item.key}-3x`] = el;
                    }}
                    width={24}
                    height={24}
                    style={{ width: 72, height: 72 }}
                    className="pixel-canvas block"
                  />
                  <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
                    3× crisp
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Native-Size Readability Comparison: Existing Gather & Receive vs New Craft & Forage */}
      <div className="bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#e6ebf5]">
              Native-Size Silhouette Check — Gather &amp; Receive vs. Craft &amp;
              Forage
            </h3>
            <p className="text-xs text-[#94a0b8]">
              Side-by-side 1× native comparison verifying each action reads
              distinctly at gameplay scale without labels.
            </p>
          </div>

          <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
            {(
              [
                { id: 'male', label: 'Male / Boy' },
                { id: 'female', label: 'Female / Girl' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCompareLineage(opt.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                  compareLineage === opt.id
                    ? 'bg-[#2a3347] text-white'
                    : 'text-[#98a4be] hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-3">
          {/* Adult comparison */}
          <div className="bg-[#131720] border border-[#262e40] rounded-lg p-3 flex flex-col gap-2 xl:col-span-2">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-[#edf1fa]">
                Adult: Gather · Receive · Craft Axe · Stone Pickup
              </span>
              <span className="text-[10px] font-mono-tabular text-[#8f9bb5]">
                1× native (108×24) &amp; 3×
              </span>
            </div>
            <div
              className={`${stageClass} rounded border border-[#283044] px-3 py-2.5 flex flex-wrap items-end justify-between gap-4`}
            >
              <canvas
                ref={(el) => {
                  compareRefs.current['adult-compare-1x'] = el;
                }}
                width={108}
                height={24}
                style={{ width: 108, height: 24 }}
                className="pixel-canvas block"
              />
              <canvas
                ref={(el) => {
                  compareRefs.current['adult-compare-3x'] = el;
                }}
                width={108}
                height={24}
                style={{ width: 324, height: 72 }}
                className="pixel-canvas block"
              />
            </div>
          </div>

          {/* Elder & Child comparisons */}
          <div className="bg-[#131720] border border-[#262e40] rounded-lg p-3 flex flex-col gap-2">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-[#edf1fa]">
                Elder &amp; Child: Receive · Forage
              </span>
              <span className="text-[10px] font-mono-tabular text-[#8f9bb5]">
                1× native (52×24)
              </span>
            </div>
            <div
              className={`${stageClass} rounded border border-[#283044] px-3 py-2.5 flex flex-col gap-2`}
            >
              <div className="flex items-end justify-between gap-3">
                <canvas
                  ref={(el) => {
                    compareRefs.current['elder-compare-1x'] = el;
                  }}
                  width={52}
                  height={24}
                  style={{ width: 52, height: 24 }}
                  className="pixel-canvas block"
                />
                <canvas
                  ref={(el) => {
                    compareRefs.current['elder-compare-3x'] = el;
                  }}
                  width={52}
                  height={24}
                  style={{ width: 156, height: 72 }}
                  className="pixel-canvas block"
                />
              </div>
              <div className="flex items-end justify-between gap-3">
                <canvas
                  ref={(el) => {
                    compareRefs.current['child-compare-1x'] = el;
                  }}
                  width={52}
                  height={24}
                  style={{ width: 52, height: 24 }}
                  className="pixel-canvas block"
                />
                <canvas
                  ref={(el) => {
                    compareRefs.current['child-compare-3x'] = el;
                  }}
                  width={52}
                  height={24}
                  style={{ width: 156, height: 72 }}
                  className="pixel-canvas block"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
