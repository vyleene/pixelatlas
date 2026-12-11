import React, { useEffect, useRef, useState } from 'react';
import { AdultSex, drawAdultHumanFrame } from '../pixel/humans';
import { WORLD_SECTIONS } from '../pixel/worldSuite';
import { StageBackdrop } from './SpriteCard';

type StockpileState = 'empty' | 'food' | 'wood' | 'both';

interface CivilizationBatchPreviewProps {
  frame: number;
  backdrop: StageBackdrop;
}

const STOCKPILE_STATES: { id: StockpileState; label: string }[] = [
  { id: 'empty', label: 'Empty' },
  { id: 'food', label: 'Food Only' },
  { id: 'wood', label: 'Wood Only' },
  { id: 'both', label: 'Both' },
];

export const CivilizationBatchPreview: React.FC<CivilizationBatchPreviewProps> = ({
  frame,
  backdrop,
}) => {
  const [giverSex, setGiverSex] = useState<AdultSex>('male');
  const [receiverSex, setReceiverSex] = useState<AdultSex>('female');
  const [userSex, setUserSex] = useState<AdultSex>('female');
  const [stockpileState, setStockpileState] = useState<StockpileState>('both');

  const handoffNativeRef = useRef<HTMLCanvasElement | null>(null);
  const handoffZoomRef = useRef<HTMLCanvasElement | null>(null);

  const useNativeRef = useRef<HTMLCanvasElement | null>(null);
  const useZoomRef = useRef<HTMLCanvasElement | null>(null);

  const stateRefs = useRef<Record<string, HTMLCanvasElement | null>>({});

  // Stage dimensions:
  // Handoff (39x24): Giver at x=0 (hand tip x=19, y=13..14) meets mirrored Receiver at dx=15 (38 - 19 = 19)
  const handoffW = 39;
  const handoffH = 24;
  // Stockpile use (39x24): User at x=0 (hand end x=18..19, y=18..19) reaches to stockpile placed at x=15
  const useW = 39;
  const useH = 24;
  const zoomScale = 3;

  useEffect(() => {
    const giverCanvas = drawAdultHumanFrame(giverSex, 'give', frame);
    const recvCanvas = drawAdultHumanFrame(receiverSex, 'receive', frame);

    for (const target of [handoffNativeRef.current, handoffZoomRef.current]) {
      if (!target) continue;
      const ctx = target.getContext('2d');
      if (!ctx) continue;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, handoffW, handoffH);

      // Draw mirrored receiver at x = 15..38 (worldX = 38 - localX)
      ctx.save();
      ctx.translate(handoffW, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(recvCanvas, 0, 0);
      ctx.restore();

      // Draw right-facing giver at x = 0..23
      ctx.drawImage(giverCanvas, 0, 0);
    }
  }, [giverSex, receiverSex, frame]);

  useEffect(() => {
    const resSection = WORLD_SECTIONS.find((s) => s.id === 'sec-resources');
    const baseAsset = resSection?.items.find((i) => i.name === 'stockpile_base');
    const foodAsset = resSection?.items.find(
      (i) => i.name === 'stockpile_food_overlay'
    );
    const woodAsset = resSection?.items.find(
      (i) => i.name === 'stockpile_wood_overlay'
    );

    const baseCanvas = baseAsset?.fn(0, 0, 0);
    const foodCanvas = foodAsset?.fn(0, 0, 0);
    const woodCanvas = woodAsset?.fn(0, 0, 0);
    const userCanvas = drawAdultHumanFrame(userSex, 'stockpile_use', frame);

    const drawCompositeStockpile = (
      ctx: CanvasRenderingContext2D,
      dx: number,
      state: StockpileState
    ) => {
      if (baseCanvas) ctx.drawImage(baseCanvas, dx, 0);
      if ((state === 'food' || state === 'both') && foodCanvas) {
        ctx.drawImage(foodCanvas, dx, 0);
      }
      if ((state === 'wood' || state === 'both') && woodCanvas) {
        ctx.drawImage(woodCanvas, dx, 0);
      }
    };

    for (const target of [useNativeRef.current, useZoomRef.current]) {
      if (!target) continue;
      const ctx = target.getContext('2d');
      if (!ctx) continue;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, useW, useH);
      drawCompositeStockpile(ctx, 15, stockpileState);
      ctx.drawImage(userCanvas, 0, 0);
    }

    for (const st of STOCKPILE_STATES) {
      for (const suffix of ['1x', '3x']) {
        const el = stateRefs.current[`${st.id}-${suffix}`];
        if (!el) continue;
        const ctx = el.getContext('2d');
        if (!ctx) continue;
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, 24, 24);
        drawCompositeStockpile(ctx, 0, st.id);
      }
    }
  }, [userSex, stockpileState, frame]);

  const stageClass =
    backdrop === 'grass'
      ? 'grass-stage'
      : backdrop === 'sand'
      ? 'sand-stage'
      : backdrop === 'snow'
      ? 'snow-stage'
      : 'checker-stage';

  const isContactFrame = frame === 8;

  return (
    <div className="mb-6 grid grid-cols-1 xl:grid-cols-2 gap-4">
      {/* 1. Food Sharing Handoff Preview */}
      <div className="bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#e6ebf5]">
              Handoff Preview — Give &amp; Mirrored Receive
            </h3>
            <p className="text-xs text-[#94a0b8]">
              Prepare (F01–04), reach (F05–08), handoff contact at{' '}
              <span className="font-mono-tabular text-[#d7e6ff]">
                x=19, y=13–14
              </span>{' '}
              (F09), recover (F10–16).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
              <span className="text-[10px] text-[#7e8ba6] px-1.5">Give</span>
              {(['male', 'female'] as AdultSex[]).map((s) => (
                <button
                  key={`give-${s}`}
                  type="button"
                  onClick={() => setGiverSex(s)}
                  className={`px-2 py-0.5 text-xs font-medium rounded capitalize transition-colors cursor-pointer whitespace-nowrap ${
                    giverSex === s
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
              <span className="text-[10px] text-[#7e8ba6] px-1.5">Recv</span>
              {(['male', 'female'] as AdultSex[]).map((s) => (
                <button
                  key={`recv-${s}`}
                  type="button"
                  onClick={() => setReceiverSex(s)}
                  className={`px-2 py-0.5 text-xs font-medium rounded capitalize transition-colors cursor-pointer whitespace-nowrap ${
                    receiverSex === s
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`${stageClass} rounded border border-[#283044] px-4 py-3 flex flex-wrap items-end justify-between gap-6`}
        >
          <div className="flex flex-col items-center gap-1">
            <canvas
              ref={handoffNativeRef}
              width={handoffW}
              height={handoffH}
              style={{ width: handoffW, height: handoffH }}
              className="pixel-canvas block"
            />
            <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
              1× native
            </span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <canvas
              ref={handoffZoomRef}
              width={handoffW}
              height={handoffH}
              style={{
                width: handoffW * zoomScale,
                height: handoffH * zoomScale,
              }}
              className="pixel-canvas block"
            />
            <span
              className={`text-[10px] font-mono-tabular px-1.5 rounded ${
                isContactFrame
                  ? 'bg-[#24422a] text-[#8ee69c]'
                  : 'bg-[#131720]/75 text-[#9aa6be]'
              }`}
            >
              {zoomScale}× crisp · F{String(frame + 1).padStart(2, '0')}/16
              {isContactFrame ? ' · CONTACT (19, 13–14)' : ''}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Stockpile States & Stockpile-Use Preview */}
      <div className="bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#e6ebf5]">
              Shared Stockpile &amp; Use Preview (4 States)
            </h3>
            <p className="text-xs text-[#94a0b8]">
              Disjoint Food (left bay) &amp; Wood (right bay) overlays aligned to{' '}
              <span className="font-mono-tabular text-[#d7e6ff]">
                stockpile_base
              </span>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
              {(['male', 'female'] as AdultSex[]).map((s) => (
                <button
                  key={`use-${s}`}
                  type="button"
                  onClick={() => setUserSex(s)}
                  className={`px-2 py-0.5 text-xs font-medium rounded capitalize transition-colors cursor-pointer whitespace-nowrap ${
                    userSex === s
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
              {STOCKPILE_STATES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStockpileState(st.id)}
                  className={`px-2 py-0.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    stockpileState === st.id
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`${stageClass} rounded border border-[#283044] px-4 py-3 flex flex-wrap items-end justify-between gap-4`}
        >
          <div className="flex items-end gap-4">
            <div className="flex flex-col items-center gap-1">
              <canvas
                ref={useNativeRef}
                width={useW}
                height={useH}
                style={{ width: useW, height: useH }}
                className="pixel-canvas block"
              />
              <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
                1×
              </span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <canvas
                ref={useZoomRef}
                width={useW}
                height={useH}
                style={{
                  width: useW * zoomScale,
                  height: useH * zoomScale,
                }}
                className="pixel-canvas block"
              />
              <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
                {zoomScale}× · F{String(frame + 1).padStart(2, '0')}/16
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-3">
            {STOCKPILE_STATES.map((st) => (
              <div key={st.id} className="flex flex-col items-center gap-1">
                <div className="flex items-end gap-1.5">
                  <canvas
                    ref={(el) => {
                      stateRefs.current[`${st.id}-1x`] = el;
                    }}
                    width={24}
                    height={24}
                    style={{ width: 24, height: 24 }}
                    className="pixel-canvas block"
                  />
                  <canvas
                    ref={(el) => {
                      stateRefs.current[`${st.id}-3x`] = el;
                    }}
                    width={24}
                    height={24}
                    style={{ width: 48, height: 48 }}
                    className="pixel-canvas block"
                  />
                </div>
                <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
                  {st.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
