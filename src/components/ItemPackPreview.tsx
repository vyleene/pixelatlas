import React, { useEffect, useRef, useState } from 'react';
import { AdultSex, drawAdultHumanFrame } from '../pixel/humans';
import { WORLD_SECTIONS } from '../pixel/worldSuite';
import { StageBackdrop } from './SpriteCard';

interface ItemPackPreviewProps {
  backdrop: StageBackdrop;
}

interface PackEntry {
  name: string;
  label: string;
  category: 'Resource' | 'Optional Tool';
  grip?: { x: number; y: number; adultAnchorX: number; adultAnchorY: number };
  note: string;
}

const ITEM_PACK: PackEntry[] = [
  {
    name: 'item_raw_game',
    label: 'Raw Game',
    category: 'Resource',
    note: 'Extracted from food_raw_4x4 (slot 0), no baked shadow, centered at (11.5, 11.5).',
  },
  {
    name: 'item_wood_log',
    label: 'Wood Log',
    category: 'Resource',
    note: 'Short oak log with bark grain & cut end, visually centered at (11.5, 11.0).',
  },
  {
    name: 'prop_wood_bundle',
    label: 'Wood Bundle (Prop)',
    category: 'Resource',
    grip: { x: 11, y: 13, adultAnchorX: 13, adultAnchorY: 14 },
    note: '3 short bound logs sized for torso carry. Grip: (11, 13) from top-left.',
  },
  {
    name: 'item_stone_hatchet',
    label: 'Stone Hatchet',
    category: 'Optional Tool',
    grip: { x: 9, y: 14, adultAnchorX: 13, adultAnchorY: 14 },
    note: 'Compact stone head + short haft. Grip: (9, 14) from top-left.',
  },
  {
    name: 'item_wooden_mallet',
    label: 'Wooden Mallet',
    category: 'Optional Tool',
    grip: { x: 11, y: 14, adultAnchorX: 13, adultAnchorY: 14 },
    note: 'Chunky T-block oak silhouette distinct from hatchet. Grip: (11, 14) from top-left.',
  },
];

export const ItemPackPreview: React.FC<ItemPackPreviewProps> = ({ backdrop }) => {
  const [adultSex, setAdultSex] = useState<AdultSex>('male');
  const [showMarkers, setShowMarkers] = useState<boolean>(false);
  const canvasRefs = useRef<Record<string, HTMLCanvasElement | null>>({});

  useEffect(() => {
    const resSection = WORLD_SECTIONS.find((s) => s.id === 'sec-resources');
    const adultIdle = drawAdultHumanFrame(adultSex, 'idle', 0);
    const adultCarry = drawAdultHumanFrame(adultSex, 'give', 2);

    for (const entry of ITEM_PACK) {
      const asset = resSection?.items.find((i) => i.name === entry.name);
      const itemCanvas = asset?.fn(0, 0, 0);
      if (!itemCanvas) continue;

      // 1. Standalone item 1x and 3x
      for (const suffix of ['solo-1x', 'solo-3x']) {
        const el = canvasRefs.current[`${entry.name}-${suffix}`];
        if (!el) continue;
        const ctx = el.getContext('2d');
        if (!ctx) continue;
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, 24, 24);
        ctx.drawImage(itemCanvas, 0, 0);
        if (showMarkers && suffix === 'solo-3x' && entry.grip) {
          ctx.fillStyle = 'rgba(104, 201, 88, 0.85)';
          ctx.fillRect(entry.grip.x, entry.grip.y, 1, 1);
        }
      }

      // 2. Preview beside existing adult sprite at native scale (44x24: adult at x=0, item at x=20)
      for (const suffix of ['beside-1x', 'beside-3x']) {
        const el = canvasRefs.current[`${entry.name}-${suffix}`];
        if (!el) continue;
        const ctx = el.getContext('2d');
        if (!ctx) continue;
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, 44, 24);
        ctx.drawImage(adultIdle, 0, 0);
        ctx.drawImage(itemCanvas, 20, 0);
      }

      // 3. Held/aligned preview for props & tools using exact grip (x, y) anchored to adult hand
      if (entry.grip) {
        const dx = entry.grip.adultAnchorX - entry.grip.x;
        const dy = entry.grip.adultAnchorY - entry.grip.y;
        for (const suffix of ['held-1x', 'held-3x']) {
          const el = canvasRefs.current[`${entry.name}-${suffix}`];
          if (!el) continue;
          const ctx = el.getContext('2d');
          if (!ctx) continue;
          ctx.imageSmoothingEnabled = false;
          ctx.clearRect(0, 0, 28, 24);
          ctx.drawImage(adultCarry, 0, 0);
          ctx.drawImage(itemCanvas, dx, dy);
        }
      }
    }
  }, [adultSex, showMarkers]);

  const stageClass =
    backdrop === 'grass'
      ? 'grass-stage'
      : backdrop === 'sand'
      ? 'sand-stage'
      : backdrop === 'snow'
      ? 'snow-stage'
      : 'checker-stage';

  return (
    <div className="mb-6 bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <h3 className="text-sm font-semibold text-[#e6ebf5]">
            Kinfield Item Pack — Native Scale Beside Adult &amp; Grip Alignment Preview
          </h3>
          <p className="text-xs text-[#94a0b8]">
            24×24 individual transparent items &amp; held props/tools shown beside
            the existing adult sprite at 1× native and 3× scale (items remain
            separate from human sheets).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
            {(['male', 'female'] as AdultSex[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setAdultSex(s)}
                className={`px-2.5 py-1 text-xs font-medium rounded capitalize transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  adultSex === s
                    ? 'bg-[#2a3347] text-white'
                    : 'text-[#98a4be] hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-pressed={showMarkers}
            onClick={() => setShowMarkers((m) => !m)}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              showMarkers
                ? 'bg-[#24422a] text-[#8ee69c] border-[#3c7046]'
                : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
            }`}
          >
            {showMarkers ? 'Grip Pixel: On' : 'Show Grip Pixel'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {ITEM_PACK.map((entry) => (
          <div
            key={entry.name}
            className="bg-[#131720] border border-[#262e40] rounded-lg p-3 flex flex-col gap-2"
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-[#edf1fa]">
                {entry.label}
              </span>
              <span className="text-[10px] font-mono-tabular text-[#8f9bb5]">
                {entry.name}.svg · {entry.category}
              </span>
            </div>

            <div
              className={`${stageClass} rounded border border-[#283044] px-3 py-2.5 flex flex-wrap items-end justify-between gap-3`}
            >
              {/* Solo 1x & 3x */}
              <div className="flex items-end gap-2">
                <div className="flex flex-col items-center gap-1">
                  <canvas
                    ref={(el) => {
                      canvasRefs.current[`${entry.name}-solo-1x`] = el;
                    }}
                    width={24}
                    height={24}
                    style={{ width: 24, height: 24 }}
                    className="pixel-canvas block"
                  />
                  <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1 rounded">
                    1×
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <canvas
                    ref={(el) => {
                      canvasRefs.current[`${entry.name}-solo-3x`] = el;
                    }}
                    width={24}
                    height={24}
                    style={{ width: 72, height: 72 }}
                    className="pixel-canvas block"
                  />
                  <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1 rounded">
                    3× item
                  </span>
                </div>
              </div>

              {/* Beside adult at 1x native */}
              <div className="flex flex-col items-center gap-1">
                <canvas
                  ref={(el) => {
                    canvasRefs.current[`${entry.name}-beside-1x`] = el;
                  }}
                  width={44}
                  height={24}
                  style={{ width: 44, height: 24 }}
                  className="pixel-canvas block"
                />
                <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1 rounded">
                  1× beside
                </span>
              </div>

              {/* Held at grip coordinate (props & tools) or 2x beside */}
              {entry.grip ? (
                <div className="flex items-end gap-2">
                  <div className="flex flex-col items-center gap-1">
                    <canvas
                      ref={(el) => {
                        canvasRefs.current[`${entry.name}-held-1x`] = el;
                      }}
                      width={28}
                      height={24}
                      style={{ width: 28, height: 24 }}
                      className="pixel-canvas block"
                    />
                    <span className="text-[10px] font-mono-tabular text-[#8ee69c] bg-[#131720]/80 px-1 rounded">
                      1× held
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <canvas
                      ref={(el) => {
                        canvasRefs.current[`${entry.name}-held-3x`] = el;
                      }}
                      width={28}
                      height={24}
                      style={{ width: 84, height: 72 }}
                      className="pixel-canvas block"
                    />
                    <span className="text-[10px] font-mono-tabular text-[#8ee69c] bg-[#131720]/80 px-1 rounded">
                      3× grip ({entry.grip.x}, {entry.grip.y})
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1">
                  <canvas
                    ref={(el) => {
                      canvasRefs.current[`${entry.name}-beside-3x`] = el;
                    }}
                    width={44}
                    height={24}
                    style={{ width: 132, height: 72 }}
                    className="pixel-canvas block"
                  />
                  <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1 rounded">
                    3× beside adult
                  </span>
                </div>
              )}
            </div>

            <p className="text-[11px] text-[#94a0b8] leading-snug">{entry.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
