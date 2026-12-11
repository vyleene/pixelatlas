import React, { useEffect, useRef, useState } from 'react';
import {
  AdultSex,
  BUILD_WORK_HAND_GRIP_POINTS,
  drawAdultHumanFrame,
} from '../pixel/humans';
import { WORLD_SECTIONS } from '../pixel/worldSuite';
import { StageBackdrop } from './SpriteCard';

interface ConstructionBatchPreviewProps {
  frame: number;
  backdrop: StageBackdrop;
}

const TIER1_HOUSE_STAGES = [
  {
    name: 'house_tier_1_site',
    title: 'Site',
    subtitle: 'Top-down staked footprint, timber poles & bundled golden thatch',
  },
  {
    name: 'house_tier_1_frame',
    title: 'Frame',
    subtitle: 'Front-facing A-frame posts, top-down rafters & open ridge beam',
  },
  {
    name: 'house_tier_1_complete',
    title: 'Complete',
    subtitle: 'Steep top-down golden thatch roof, front gable & timber wall',
  },
] as const;

const TIER2_HOUSE_STAGES = [
  {
    name: 'house_tier_2_site',
    title: 'Site',
    subtitle: 'Top-down staked plot, sawn oak planks, beams & corner stones',
  },
  {
    name: 'house_tier_2_frame',
    title: 'Frame',
    subtitle: 'Stone corner footings, doorway posts & top-down gable trusses',
  },
  {
    name: 'house_tier_2_complete',
    title: 'Complete',
    subtitle: 'Front plank facade, broad cedar roof, cross-gable & chimney',
  },
] as const;

const TIER3_HOUSE_STAGES = [
  {
    name: 'house_tier_3_site',
    title: 'Site',
    subtitle: 'Cut granite blocks, heavy oak beams & blue slate roof tiles',
  },
  {
    name: 'house_tier_3_frame',
    title: 'Frame',
    subtitle: 'Twin-wing stone plinth, half-timber posts & steep roof rafters',
  },
  {
    name: 'house_tier_3_complete',
    title: 'Complete',
    subtitle: 'Stone base, twin front gables, courtyard & steep slate roofs',
  },
] as const;

const TIER1_TOWN_HALL_STAGES = [
  { name: 'town_hall_tier_1_site', title: 'Site' },
  { name: 'town_hall_tier_1_frame', title: 'Frame' },
  { name: 'town_hall_tier_1_complete', title: 'Complete' },
] as const;

const TIER2_TOWN_HALL_STAGES = [
  { name: 'town_hall_tier_2_site', title: 'Site' },
  { name: 'town_hall_tier_2_frame', title: 'Frame' },
  { name: 'town_hall_tier_2_complete', title: 'Complete' },
] as const;

const TIER3_TOWN_HALL_STAGES = [
  { name: 'town_hall_tier_3_site', title: 'Site' },
  { name: 'town_hall_tier_3_frame', title: 'Frame' },
  { name: 'town_hall_tier_3_complete', title: 'Complete' },
] as const;

type AdultScalePose = 'idle' | 'build_work' | 'rest';

export const ConstructionBatchPreview: React.FC<ConstructionBatchPreviewProps> = ({
  frame,
  backdrop,
}) => {
  const [attachMallet, setAttachMallet] = useState<boolean>(false);
  const [mirrored, setMirrored] = useState<boolean>(false);
  const [shelterAdultSex, setShelterAdultSex] = useState<AdultSex>('male');
  const [shelterAdultPose, setShelterAdultPose] =
    useState<AdultScalePose>('idle');

  const workRefs = useRef<Record<string, HTMLCanvasElement | null>>({});
  const shelterStripNativeRef = useRef<HTMLCanvasElement | null>(null);
  const shelterStripZoomRef = useRef<HTMLCanvasElement | null>(null);
  const timberHouseStripNativeRef = useRef<HTMLCanvasElement | null>(null);
  const timberHouseStripZoomRef = useRef<HTMLCanvasElement | null>(null);
  const houseStripNativeRef = useRef<HTMLCanvasElement | null>(null);
  const houseStripZoomRef = useRef<HTMLCanvasElement | null>(null);
  const hall1StripNativeRef = useRef<HTMLCanvasElement | null>(null);
  const hall1StripZoomRef = useRef<HTMLCanvasElement | null>(null);
  const hall2StripNativeRef = useRef<HTMLCanvasElement | null>(null);
  const hall2StripZoomRef = useRef<HTMLCanvasElement | null>(null);
  const hall3StripNativeRef = useRef<HTMLCanvasElement | null>(null);
  const hall3StripZoomRef = useRef<HTMLCanvasElement | null>(null);

  const grip = BUILD_WORK_HAND_GRIP_POINTS[frame % 16];

  // Draw Adult Male & Female build_work previews (24x24)
  useEffect(() => {
    const resSection = WORLD_SECTIONS.find((s) => s.id === 'sec-resources');
    const malletAsset = resSection?.items.find(
      (i) => i.name === 'item_wooden_mallet'
    );
    const malletCanvas = attachMallet ? malletAsset?.fn(0, 0, 0) : undefined;

    for (const sex of ['male', 'female'] as AdultSex[]) {
      const adultCanvas = drawAdultHumanFrame(sex, 'build_work', frame);
      for (const suffix of ['1x', '3x']) {
        const el = workRefs.current[`${sex}-${suffix}`];
        if (!el) continue;
        const ctx = el.getContext('2d');
        if (!ctx) continue;
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, 24, 24);

        const drawFrame = () => {
          ctx.drawImage(adultCanvas, 0, 0);
          if (malletCanvas) {
            // Attach existing item_wooden_mallet (grip 11, 14) to current frame hand grip
            const dx = grip.x - 11;
            const dy = grip.y - 14;
            ctx.drawImage(malletCanvas, dx, dy);
          }
        };

        if (!mirrored) {
          drawFrame();
        } else {
          ctx.save();
          ctx.translate(24, 0);
          ctx.scale(-1, 1);
          drawFrame();
          ctx.restore();
        }
      }
    }
  }, [frame, attachMallet, mirrored, grip.x, grip.y]);

  // Draw all 3 shelter states side-by-side beside existing adult sprite at native scale
  // Canvas width: 3 stages * (32 shelter + 22 adult + 8 gap) = 186px, height: 32px
  const stageW = 178;
  const stageH = 32;
  const hallStageW = 226;
  const hallStageH = 48;
  const zoomScale = 2;

  useEffect(() => {
    const bldSection = WORLD_SECTIONS.find((s) => s.id === 'sec-buildings');
    const adultCanvas = drawAdultHumanFrame(
      shelterAdultSex,
      shelterAdultPose,
      frame
    );

    const shelterCanvases = TIER1_HOUSE_STAGES.map((st) => {
      const item = bldSection?.items.find((i) => i.name === st.name);
      return item?.fn(0, 0, 0);
    });

    for (const target of [
      shelterStripNativeRef.current,
      shelterStripZoomRef.current,
    ]) {
      if (!target) continue;
      const ctx = target.getContext('2d');
      if (!ctx) continue;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, stageW, stageH);

      // House ground outline y=29, adult (24x24) ground outline y=22 -> align at dy=7
      shelterCanvases.forEach((sc, idx) => {
        const slotX = idx * 60;
        if (sc) ctx.drawImage(sc, slotX, 0);
        // Place adult standing beside house at x = slotX + 29
        ctx.save();
        ctx.translate(slotX + 29 + 24, 7);
        ctx.scale(-1, 1);
        ctx.drawImage(adultCanvas, 0, 0);
        ctx.restore();
      });
    }

    const timberHouseCanvases = TIER2_HOUSE_STAGES.map((st) => {
      const item = bldSection?.items.find((i) => i.name === st.name);
      return item?.fn(0, 0, 0);
    });

    for (const target of [
      timberHouseStripNativeRef.current,
      timberHouseStripZoomRef.current,
    ]) {
      if (!target) continue;
      const ctx = target.getContext('2d');
      if (!ctx) continue;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, stageW, stageH);

      // House ground outline y=29, adult (24x24) ground outline y=22 -> align at dy=7
      timberHouseCanvases.forEach((tc, idx) => {
        const slotX = idx * 60;
        if (tc) ctx.drawImage(tc, slotX, 0);
        ctx.save();
        ctx.translate(slotX + 29 + 24, 7);
        ctx.scale(-1, 1);
        ctx.drawImage(adultCanvas, 0, 0);
        ctx.restore();
      });
    }

    const houseCanvases = TIER3_HOUSE_STAGES.map((st) => {
      const item = bldSection?.items.find((i) => i.name === st.name);
      return item?.fn(0, 0, 0);
    });

    for (const target of [
      houseStripNativeRef.current,
      houseStripZoomRef.current,
    ]) {
      if (!target) continue;
      const ctx = target.getContext('2d');
      if (!ctx) continue;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, stageW, stageH);

      // House ground outline y=29, adult (24x24) ground outline y=22 -> align at dy=7
      houseCanvases.forEach((hc, idx) => {
        const slotX = idx * 60;
        if (hc) ctx.drawImage(hc, slotX, 0);
        ctx.save();
        ctx.translate(slotX + 29 + 24, 7);
        ctx.scale(-1, 1);
        ctx.drawImage(adultCanvas, 0, 0);
        ctx.restore();
      });
    }

    const hallGroups = [
      {
        stages: TIER1_TOWN_HALL_STAGES,
        targets: [hall1StripNativeRef.current, hall1StripZoomRef.current],
      },
      {
        stages: TIER2_TOWN_HALL_STAGES,
        targets: [hall2StripNativeRef.current, hall2StripZoomRef.current],
      },
      {
        stages: TIER3_TOWN_HALL_STAGES,
        targets: [hall3StripNativeRef.current, hall3StripZoomRef.current],
      },
    ];

    for (const grp of hallGroups) {
      const canvases = grp.stages.map((st) => {
        const item = bldSection?.items.find((i) => i.name === st.name);
        return item?.fn(0, 0, 0);
      });
      for (const target of grp.targets) {
        if (!target) continue;
        const ctx = target.getContext('2d');
        if (!ctx) continue;
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, hallStageW, hallStageH);
        // Town hall ground outline y=44, adult (24x24) ground outline y=22 -> align at dy=22
        canvases.forEach((hc, idx) => {
          const slotX = idx * 78;
          if (hc) ctx.drawImage(hc, slotX, 0);
          ctx.save();
          ctx.translate(slotX + 45 + 24, 22);
          ctx.scale(-1, 1);
          ctx.drawImage(adultCanvas, 0, 0);
          ctx.restore();
        });
      }
    }
  }, [shelterAdultSex, shelterAdultPose, frame]);

  const stageClass =
    backdrop === 'grass'
      ? 'grass-stage'
      : backdrop === 'sand'
      ? 'sand-stage'
      : backdrop === 'snow'
      ? 'snow-stage'
      : 'checker-stage';

  const isContact = frame === 8;

  return (
    <div className="mb-6 space-y-4">
      {/* 1. Adult Build Work Loop & Per-Frame Grip Coordinate Preview */}
      <div className="bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#e6ebf5]">
              Build Work Loop Preview (12 FPS) &amp; Mallet Grip Attachment
            </h3>
            <p className="text-xs text-[#94a0b8]">
              Brace joint (F01–03), raise working hand (F04–06), tap at waist
              height (<span className="text-[#8ee69c]">F09 contact</span>),
              recover seamlessly to F01. Current grip:{' '}
              <span className="font-mono-tabular text-[#d7e6ff]">
                ({grip.x}, {grip.y})
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={attachMallet}
              onClick={() => setAttachMallet((v) => !v)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                attachMallet
                  ? 'bg-[#24422a] text-[#8ee69c] border-[#3c7046]'
                  : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
              }`}
            >
              {attachMallet ? 'Mallet Attached: On' : 'Preview Attached Mallet'}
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
              { sex: 'male', label: 'Adult Male — Build Work', file: 'human_male_build_work_4x4.svg' },
              { sex: 'female', label: 'Adult Female — Build Work', file: 'human_female_build_work_4x4.svg' },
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
                      workRefs.current[`${sex}-1x`] = el;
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
                      workRefs.current[`${sex}-3x`] = el;
                    }}
                    width={24}
                    height={24}
                    style={{ width: 72, height: 72 }}
                    className="pixel-canvas block"
                  />
                  <span
                    className={`text-[10px] font-mono-tabular px-1.5 rounded ${
                      isContact
                        ? 'bg-[#24422a] text-[#8ee69c]'
                        : 'bg-[#131720]/75 text-[#9aa6be]'
                    }`}
                  >
                    3× · F{String(frame + 1).padStart(2, '0')}/16 · grip (
                    {grip.x}, {grip.y}){isContact ? ' · CONTACT' : ''}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Working-hand grip coordinate strip across all 16 frames */}
        <div className="grid grid-cols-4 sm:grid-cols-8 xl:grid-cols-16 gap-1">
          {BUILD_WORK_HAND_GRIP_POINTS.map((pt, idx) => {
            const active = frame === idx;
            const contact = idx === 8;
            return (
              <div
                key={pt.frame}
                className={`px-1.5 py-1 rounded text-center text-[10px] font-mono-tabular border ${
                  active
                    ? contact
                      ? 'bg-[#24422a] text-[#8ee69c] border-[#4f965c]'
                      : 'bg-[#2a3347] text-white border-[#4b5c80]'
                    : contact
                    ? 'bg-[#17241b] text-[#7cc989] border-[#2d4a35]'
                    : 'bg-[#131720] text-[#8f9bb5] border-[#242c3d]'
                }`}
              >
                <div>F{String(pt.frame).padStart(2, '0')}</div>
                <div>
                  {pt.x},{pt.y}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Native-Size Preview of All Three Shelter States Beside Adult for Scale */}
      <div className="bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#e6ebf5]">
              House Tier 1 (Thatch Hut) Stages — 3/4 Perspective Beside Adult (32×32)
            </h3>
            <p className="text-xs text-[#94a0b8]">
              Shared 3/4 footprint &amp; ground baseline (y=28) across Site, Frame,
              and Complete stages.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
              {(['male', 'female'] as AdultSex[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setShelterAdultSex(s)}
                  className={`px-2 py-0.5 text-xs font-medium rounded capitalize transition-colors cursor-pointer whitespace-nowrap ${
                    shelterAdultSex === s
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
              {(
                [
                  { id: 'idle', label: 'Idle' },
                  { id: 'build_work', label: 'Build' },
                  { id: 'rest', label: 'Rest' },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setShelterAdultPose(p.id)}
                  className={`px-2 py-0.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    shelterAdultPose === p.id
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`${stageClass} rounded border border-[#283044] px-4 py-3 flex flex-wrap items-end justify-between gap-6`}
        >
          <div className="flex flex-col items-start gap-1">
            <canvas
              ref={shelterStripNativeRef}
              width={stageW}
              height={stageH}
              style={{ width: stageW, height: stageH }}
              className="pixel-canvas block"
            />
            <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
              1× native (Site · Frame · Complete beside adult)
            </span>
          </div>

          <div className="flex flex-col items-start gap-1">
            <canvas
              ref={shelterStripZoomRef}
              width={stageW}
              height={stageH}
              style={{
                width: stageW * zoomScale,
                height: stageH * zoomScale,
              }}
              className="pixel-canvas block"
            />
            <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
              {zoomScale}× crisp comparison (32×32 shelters · 24×24 adult)
            </span>
          </div>
        </div>
      </div>

      {/* 3. Native-Size Preview of All Three Timber House States Beside Adult */}
      <div className="bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#e6ebf5]">
              House Tier 2 (Timber Cabin) Stages — 3/4 Perspective Beside Adult (32×32)
            </h3>
            <p className="text-xs text-[#94a0b8]">
              Angled 3/4 plank facade &amp; shaded side wall across Site, Frame,
              and Complete with stone corner footings and cedar shingle roof.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
              {(['male', 'female'] as AdultSex[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setShelterAdultSex(s)}
                  className={`px-2 py-0.5 text-xs font-medium rounded capitalize transition-colors cursor-pointer whitespace-nowrap ${
                    shelterAdultSex === s
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
              {(
                [
                  { id: 'idle', label: 'Idle' },
                  { id: 'build_work', label: 'Build' },
                  { id: 'rest', label: 'Rest' },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setShelterAdultPose(p.id)}
                  className={`px-2 py-0.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    shelterAdultPose === p.id
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`${stageClass} rounded border border-[#283044] px-4 py-3 flex flex-wrap items-end justify-between gap-6`}
        >
          <div className="flex flex-col items-start gap-1">
            <canvas
              ref={timberHouseStripNativeRef}
              width={stageW}
              height={stageH}
              style={{ width: stageW, height: stageH }}
              className="pixel-canvas block"
            />
            <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
              1× native (Site · Frame · Complete beside adult)
            </span>
          </div>

          <div className="flex flex-col items-start gap-1">
            <canvas
              ref={timberHouseStripZoomRef}
              width={stageW}
              height={stageH}
              style={{
                width: stageW * zoomScale,
                height: stageH * zoomScale,
              }}
              className="pixel-canvas block"
            />
            <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
              {zoomScale}× crisp comparison (32×32 timber houses · 24×24 adult)
            </span>
          </div>
        </div>
      </div>

      {/* 4. Native-Size Preview of All Three Stone-Footed Family House States Beside Adult */}
      <div className="bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#e6ebf5]">
              House Tier 3 (Stone &amp; Slate Homestead) Stages — 3/4 Perspective Beside Adult (32×32)
            </h3>
            <p className="text-xs text-[#94a0b8]">
              3/4 two-story stone-based homestead with half-timbered upper gable,
              attached side wing, and slate-blue shingled roofs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
              {(['male', 'female'] as AdultSex[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setShelterAdultSex(s)}
                  className={`px-2 py-0.5 text-xs font-medium rounded capitalize transition-colors cursor-pointer whitespace-nowrap ${
                    shelterAdultSex === s
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
              {(
                [
                  { id: 'idle', label: 'Idle' },
                  { id: 'build_work', label: 'Build' },
                  { id: 'rest', label: 'Rest' },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setShelterAdultPose(p.id)}
                  className={`px-2 py-0.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    shelterAdultPose === p.id
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`${stageClass} rounded border border-[#283044] px-4 py-3 flex flex-wrap items-end justify-between gap-6`}
        >
          <div className="flex flex-col items-start gap-1">
            <canvas
              ref={houseStripNativeRef}
              width={stageW}
              height={stageH}
              style={{ width: stageW, height: stageH }}
              className="pixel-canvas block"
            />
            <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
              1× native (Site · Frame · Complete beside adult)
            </span>
          </div>

          <div className="flex flex-col items-start gap-1">
            <canvas
              ref={houseStripZoomRef}
              width={stageW}
              height={stageH}
              style={{
                width: stageW * zoomScale,
                height: stageH * zoomScale,
              }}
              className="pixel-canvas block"
            />
            <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
              {zoomScale}× crisp comparison (32×32 houses · 24×24 adult)
            </span>
          </div>
        </div>
      </div>

      {/* 5–7. Tier 1–3 Town Halls Beside Adult */}
      {(
        [
          {
            title: 'Town Hall Tier 1 (Chieftain Longhouse) Stages — 60° Perspective Beside Adult (48×48)',
            desc: 'Timber & golden thatch communal longhouse with front gable porch, cobble hearth apron, lanterns, and crossed ridge horns grounded at y=43.',
            nativeRef: hall1StripNativeRef,
            zoomRef: hall1StripZoomRef,
          },
          {
            title: 'Town Hall Tier 2 (Cedar Guildhall) Stages — 60° Perspective Beside Adult (48×48)',
            desc: 'Stone-plinth guildhall with crimson civic banners, cross-gable plaster facade, and central wooden belfry housing a bronze bell.',
            nativeRef: hall2StripNativeRef,
            zoomRef: hall2StripZoomRef,
          },
          {
            title: 'Town Hall Tier 3 (Stone Citadel Hall) Stages — 60° Perspective Beside Adult (48×48)',
            desc: 'Ashlar stone citadel with cobble plaza, royal-blue banners, flanking slate turrets, and central stone clock & bell spire.',
            nativeRef: hall3StripNativeRef,
            zoomRef: hall3StripZoomRef,
          },
        ] as const
      ).map((hall) => (
        <div
          key={hall.title}
          className="bg-[#181e2b] border border-[#2b3347] rounded-lg p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div>
              <h3 className="text-sm font-semibold text-[#e6ebf5]">
                {hall.title}
              </h3>
              <p className="text-xs text-[#94a0b8]">{hall.desc}</p>
            </div>
          </div>

          <div
            className={`${stageClass} rounded border border-[#283044] px-4 py-3 flex flex-wrap items-end justify-between gap-6`}
          >
            <div className="flex flex-col items-start gap-1">
              <canvas
                ref={hall.nativeRef}
                width={hallStageW}
                height={hallStageH}
                style={{ width: hallStageW, height: hallStageH }}
                className="pixel-canvas block"
              />
              <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
                1× native (Site · Frame · Complete beside adult)
              </span>
            </div>

            <div className="flex flex-col items-start gap-1">
              <canvas
                ref={hall.zoomRef}
                width={hallStageW}
                height={hallStageH}
                style={{
                  width: hallStageW * zoomScale,
                  height: hallStageH * zoomScale,
                }}
                className="pixel-canvas block"
              />
              <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
                {zoomScale}× crisp comparison (48×48 town halls · 24×24 adult)
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
