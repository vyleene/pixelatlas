import React, { useEffect, useRef, useState } from 'react';
import { AdultSex, drawAdultHumanFrame } from '../pixel/humans';
import { WORLD_SECTIONS } from '../pixel/worldSuite';
import { StageBackdrop } from './SpriteCard';

type TreeClipMode = 'hit' | 'fall';

interface TreeChopOption {
  id: string;
  label: string;
  hitAsset: string;
  fallAsset: string;
}

const TREE_CHOP_OPTIONS: TreeChopOption[] = [
  {
    id: 'oak',
    label: 'Oak Tree',
    hitAsset: 'veg_trees_oak_chop_hit_4x4',
    fallAsset: 'veg_trees_oak_fall_4x4',
  },
  {
    id: 'oak_ancient',
    label: 'Ancient Gnarled Oak',
    hitAsset: 'veg_trees_oak_ancient_chop_hit_4x4',
    fallAsset: 'veg_trees_oak_ancient_fall_4x4',
  },
  {
    id: 'oak_apple',
    label: 'Apple Oak',
    hitAsset: 'veg_trees_oak_apple_chop_hit_4x4',
    fallAsset: 'veg_trees_oak_apple_fall_4x4',
  },
  {
    id: 'pine',
    label: 'Pine Tree',
    hitAsset: 'veg_trees_pine_chop_hit_4x4',
    fallAsset: 'veg_trees_pine_fall_4x4',
  },
  {
    id: 'pine_snow',
    label: 'Snowy Alpine Pine',
    hitAsset: 'veg_trees_pine_snow_chop_hit_4x4',
    fallAsset: 'veg_trees_pine_snow_fall_4x4',
  },
  {
    id: 'pine_tall',
    label: 'Tall Slender Spruce',
    hitAsset: 'veg_trees_pine_tall_chop_hit_4x4',
    fallAsset: 'veg_trees_pine_tall_fall_4x4',
  },
  {
    id: 'autumn',
    label: 'Autumn Birch',
    hitAsset: 'veg_trees_autumn_chop_hit_4x4',
    fallAsset: 'veg_trees_autumn_fall_4x4',
  },
  {
    id: 'autumn_golden',
    label: 'Golden Aspen Birch',
    hitAsset: 'veg_trees_autumn_golden_chop_hit_4x4',
    fallAsset: 'veg_trees_autumn_golden_fall_4x4',
  },
  {
    id: 'autumn_crimson',
    label: 'Crimson Maple Birch',
    hitAsset: 'veg_trees_autumn_crimson_chop_hit_4x4',
    fallAsset: 'veg_trees_autumn_crimson_fall_4x4',
  },
  {
    id: 'autumn_twin',
    label: 'Twin-Trunk Birch Grove',
    hitAsset: 'veg_trees_autumn_twin_chop_hit_4x4',
    fallAsset: 'veg_trees_autumn_twin_fall_4x4',
  },
  {
    id: 'palm',
    label: 'Palm Tree',
    hitAsset: 'veg_trees_palm_chop_hit_4x4',
    fallAsset: 'veg_trees_palm_fall_4x4',
  },
  {
    id: 'savanna_acacia',
    label: 'Savanna Umbrella Acacia',
    hitAsset: 'veg_trees_savanna_acacia_chop_hit_4x4',
    fallAsset: 'veg_trees_savanna_acacia_fall_4x4',
  },
  {
    id: 'savanna_baobab',
    label: 'Savanna Baobab Tree',
    hitAsset: 'veg_trees_savanna_baobab_chop_hit_4x4',
    fallAsset: 'veg_trees_savanna_baobab_fall_4x4',
  },
  {
    id: 'savanna_thorn',
    label: 'Savanna Fever Thorn Tree',
    hitAsset: 'veg_trees_savanna_thorn_chop_hit_4x4',
    fallAsset: 'veg_trees_savanna_thorn_fall_4x4',
  },
  {
    id: 'desert_date_palm',
    label: 'Desert Date Palm',
    hitAsset: 'veg_trees_desert_date_palm_chop_hit_4x4',
    fallAsset: 'veg_trees_desert_date_palm_fall_4x4',
  },
  {
    id: 'desert_joshua',
    label: 'Desert Joshua Tree',
    hitAsset: 'veg_trees_desert_joshua_chop_hit_4x4',
    fallAsset: 'veg_trees_desert_joshua_fall_4x4',
  },
  {
    id: 'desert_mesquite',
    label: 'Desert Sage Mesquite Tree',
    hitAsset: 'veg_trees_desert_mesquite_chop_hit_4x4',
    fallAsset: 'veg_trees_desert_mesquite_fall_4x4',
  },
];

interface ChopComparisonStripProps {
  frame: number;
  backdrop: StageBackdrop;
}

export const ChopComparisonStrip: React.FC<ChopComparisonStripProps> = ({
  frame,
  backdrop,
}) => {
  const [sex, setSex] = useState<AdultSex>('male');
  const [treeId, setTreeId] = useState<string>('oak');
  const [treeMode, setTreeMode] = useState<TreeClipMode>('hit');

  const nativeRef = useRef<HTMLCanvasElement | null>(null);
  const zoomedRef = useRef<HTMLCanvasElement | null>(null);

  const stageW = treeMode === 'fall' ? 48 : 42;
  const stageH = treeMode === 'fall' ? 32 : 24;
  const zoomScale = 3;

  const selectedTree =
    TREE_CHOP_OPTIONS.find((t) => t.id === treeId) ?? TREE_CHOP_OPTIONS[0];

  useEffect(() => {
    const col = frame % 4;
    const row = Math.floor(frame / 4) % 4;
    const vegSection = WORLD_SECTIONS.find((s) => s.id === 'sec-vegetation');
    const assetName =
      treeMode === 'fall' ? selectedTree.fallAsset : selectedTree.hitAsset;
    const treeAsset = vegSection?.items.find((i) => i.name === assetName);

    const humanCanvas = drawAdultHumanFrame(sex, 'chop', frame);
    const treeCanvas = treeAsset?.fn(frame, row, col);

    // Align human ground (foot outline y=22) with tree trunk-base outline
    // Hit (24x24): trunk center (12, 20) -> place tree at dx=12, dy=2 so trunk outline aligns with y=22
    // Fall (32x32): trunk center (10, 24) -> place human at dy=2 so foot outline aligns with y=24
    const humanX = 0;
    const humanY = treeMode === 'fall' ? 2 : 0;
    const treeX = treeMode === 'fall' ? 14 : 12;
    const treeY = treeMode === 'fall' ? 0 : 2;

    for (const target of [nativeRef.current, zoomedRef.current]) {
      if (!target) continue;
      const ctx = target.getContext('2d');
      if (!ctx) continue;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, stageW, stageH);
      if (treeCanvas) ctx.drawImage(treeCanvas, treeX, treeY);
      ctx.drawImage(humanCanvas, humanX, humanY);
    }
  }, [sex, selectedTree, treeMode, frame, stageW, stageH]);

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
            Coordinated Woodcutting Preview — Human Chop &amp; {selectedTree.label} Sync
          </h3>
          <p className="text-xs text-[#94a0b8]">
            16-frame synchronized preview: wind-up (F01–04), swing (F05–08),
            waist-height impact (F09), follow-through/fall (F10–14), settle/stump
            (F15–16).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor="tree-chop-select">
            Tree species
          </label>
          <select
            id="tree-chop-select"
            value={treeId}
            onChange={(e) => setTreeId(e.target.value)}
            className="bg-[#131720] text-[#e6ebf5] text-xs font-medium px-2.5 py-1.5 rounded-md border border-[#262e40] cursor-pointer focus:outline-none focus:border-[#4b6088]"
          >
            {TREE_CHOP_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
            {(['male', 'female'] as AdultSex[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSex(s)}
                className={`px-2.5 py-1 text-xs font-medium rounded capitalize transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  sex === s
                    ? 'bg-[#2a3347] text-white'
                    : 'text-[#98a4be] hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
            <button
              type="button"
              onClick={() => setTreeMode('hit')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                treeMode === 'hit'
                  ? 'bg-[#2a3347] text-white'
                  : 'text-[#98a4be] hover:text-white'
              }`}
            >
              Normal Hit (24×24)
            </button>
            <button
              type="button"
              onClick={() => setTreeMode('fall')}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                treeMode === 'fall'
                  ? 'bg-[#2a3347] text-white'
                  : 'text-[#98a4be] hover:text-white'
              }`}
            >
              Final Hit &amp; Fall (32×32)
            </button>
          </div>
        </div>
      </div>

      <div
        className={`${stageClass} rounded border border-[#283044] px-4 py-3 flex flex-wrap items-end justify-between gap-6`}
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
            {zoomScale}× crisp · F{String(frame + 1).padStart(2, '0')}/16
          </span>
        </div>
      </div>
    </div>
  );
};
