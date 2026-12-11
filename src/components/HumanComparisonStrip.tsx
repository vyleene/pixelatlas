import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SpriteAssetDef, SpriteSectionDef } from '../pixel/worldSuite';
import { StageBackdrop } from './SpriteCard';

type HumanClipKey = 'idle' | 'roam' | 'rest' | 'flee';

const HUMAN_BEHAVIORS: Array<{ key: HumanClipKey; label: string }> = [
  { key: 'idle', label: 'Idle' },
  { key: 'roam', label: 'Roam' },
  { key: 'rest', label: 'Rest' },
  { key: 'flee', label: 'Flee' },
];

interface HumanComparisonPair {
  title: string;
  subtitle: string;
  adultByClip: Record<HumanClipKey, string>;
  childByClip: Record<HumanClipKey, string>;
}

const HUMAN_PAIRS: HumanComparisonPair[] = [
  {
    title: 'Adult Male & Child Boy',
    subtitle:
      '24×24 · Boy is ~4px shorter with larger head, cowlick, ochre smock, suspenders & 2px boots',
    adultByClip: {
      idle: 'human_male_idle_4x4',
      roam: 'human_male_walk_4x4',
      rest: 'human_male_rest_4x4',
      flee: 'human_male_run_4x4',
    },
    childByClip: {
      idle: 'human_boy_idle_4x4',
      roam: 'human_boy_roam_4x4',
      rest: 'human_boy_rest_4x4',
      flee: 'human_boy_flee_4x4',
    },
  },
  {
    title: 'Adult Female & Child Girl',
    subtitle:
      '24×24 · Girl is ~4px shorter with bob & berry ribbon, sage pinafore, cream blouse & 2px boots',
    adultByClip: {
      idle: 'human_female_idle_4x4',
      roam: 'human_female_walk_4x4',
      rest: 'human_female_rest_4x4',
      flee: 'human_female_run_4x4',
    },
    childByClip: {
      idle: 'human_girl_idle_4x4',
      roam: 'human_girl_roam_4x4',
      rest: 'human_girl_rest_4x4',
      flee: 'human_girl_flee_4x4',
    },
  },
];

interface HumanPairTileProps {
  pair: HumanComparisonPair;
  behavior: HumanClipKey;
  mirrored: boolean;
  frame: number;
  backdrop: StageBackdrop;
  assetsByName: Map<string, SpriteAssetDef>;
}

const HumanPairTile: React.FC<HumanPairTileProps> = ({
  pair,
  behavior,
  mirrored,
  frame,
  backdrop,
  assetsByName,
}) => {
  const nativeRef = useRef<HTMLCanvasElement | null>(null);
  const zoomedRef = useRef<HTMLCanvasElement | null>(null);

  const adultDef = assetsByName.get(pair.adultByClip[behavior]);
  const childDef = assetsByName.get(pair.childByClip[behavior]);

  const cellW = 24;
  const cellH = 24;
  const stageW = cellW * 2 + 4;
  const stageH = cellH;
  const zoomScale = 3;

  useEffect(() => {
    const col = frame % 4;
    const row = Math.floor(frame / 4) % 4;
    const adultCanvas = adultDef?.fn(frame, row, col);
    const childCanvas = childDef?.fn(frame, row, col);

    for (const target of [nativeRef.current, zoomedRef.current]) {
      if (!target) continue;
      const ctx = target.getContext('2d');
      if (!ctx) continue;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, stageW, stageH);

      const drawCell = (src: HTMLCanvasElement | undefined, dx: number) => {
        if (!src) return;
        if (!mirrored) {
          ctx.drawImage(src, dx, 0);
        } else {
          ctx.save();
          ctx.translate(dx + cellW, 0);
          ctx.scale(-1, 1);
          ctx.drawImage(src, 0, 0);
          ctx.restore();
        }
      };

      drawCell(adultCanvas, 0);
      drawCell(childCanvas, cellW + 4);
    }
  }, [adultDef, childDef, frame, mirrored, stageW, stageH]);

  const stageClass =
    backdrop === 'grass'
      ? 'grass-stage'
      : backdrop === 'sand'
      ? 'sand-stage'
      : backdrop === 'snow'
      ? 'snow-stage'
      : 'checker-stage';

  return (
    <div className="bg-[#131720] border border-[#262e40] rounded-lg p-3 flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-semibold text-[#edf1fa]">
          {pair.title}
        </span>
        <span className="text-[10px] font-mono-tabular text-[#8f9bb5]">
          Adult · Child {mirrored ? '(Mirrored ←)' : '(Facing →)'}
        </span>
      </div>

      <div
        className={`${stageClass} rounded border border-[#283044] px-3 py-2.5 flex items-end justify-between gap-4`}
      >
        <div className="flex flex-col items-center gap-1">
          <canvas
            ref={nativeRef}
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
            ref={zoomedRef}
            width={stageW}
            height={stageH}
            style={{ width: stageW * zoomScale, height: stageH * zoomScale }}
            className="pixel-canvas block"
          />
          <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
            {zoomScale}× crisp
          </span>
        </div>
      </div>

      <p className="text-[11px] text-[#94a0b8] leading-snug">{pair.subtitle}</p>
    </div>
  );
};

interface HumanComparisonStripProps {
  section: SpriteSectionDef;
  frame: number;
  backdrop: StageBackdrop;
}

export const HumanComparisonStrip: React.FC<HumanComparisonStripProps> = ({
  section,
  frame,
  backdrop,
}) => {
  const [behavior, setBehavior] = useState<HumanClipKey>('idle');
  const [mirrored, setMirrored] = useState<boolean>(false);

  const assetsByName = useMemo(() => {
    const map = new Map<string, SpriteAssetDef>();
    for (const item of section.items) {
      map.set(item.name, item);
    }
    return map;
  }, [section.items]);

  return (
    <div className="mb-6 bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <h3 className="text-sm font-semibold text-[#e6ebf5]">
            Adult vs. Child Scale, Ground Anchor &amp; Mirror Preview
          </h3>
          <p className="text-xs text-[#94a0b8]">
            Side-by-side 1× native and 3× nearest-neighbor loops comparing
            children directly against adults.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
            {HUMAN_BEHAVIORS.map((b) => (
              <button
                key={b.key}
                type="button"
                onClick={() => setBehavior(b.key)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  behavior === b.key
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
        {HUMAN_PAIRS.map((pair) => (
          <HumanPairTile
            key={pair.title}
            pair={pair}
            behavior={behavior}
            mirrored={mirrored}
            frame={frame}
            backdrop={backdrop}
            assetsByName={assetsByName}
          />
        ))}
      </div>
    </div>
  );
};
