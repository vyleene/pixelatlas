import React, { useEffect, useRef, useState } from 'react';
import {
  AdultAction,
  AdultSex,
  ChildAction,
  ChildType,
  ElderAction,
  drawAdultHumanFrame,
  drawChildHumanFrame,
  drawElderHumanFrame,
} from '../pixel/humans';
import { StageBackdrop } from './SpriteCard';

type LifecycleAction =
  | 'idle'
  | 'roam'
  | 'rest'
  | 'flee'
  | 'receive'
  | 'eat'
  | 'drink';

const LIFECYCLE_ACTIONS: Array<{
  key: LifecycleAction;
  label: string;
  adultAction: AdultAction;
  childAction: ChildAction;
  elderAction: ElderAction;
}> = [
  { key: 'idle', label: 'Idle', adultAction: 'idle', childAction: 'idle', elderAction: 'idle' },
  { key: 'roam', label: 'Roam', adultAction: 'walk', childAction: 'roam', elderAction: 'roam' },
  { key: 'rest', label: 'Rest', adultAction: 'rest', childAction: 'rest', elderAction: 'rest' },
  { key: 'flee', label: 'Flee', adultAction: 'run', childAction: 'flee', elderAction: 'flee' },
  {
    key: 'receive',
    label: 'Receive',
    adultAction: 'receive',
    childAction: 'receive',
    elderAction: 'receive',
  },
  { key: 'eat', label: 'Eat', adultAction: 'eat', childAction: 'eat', elderAction: 'eat' },
  { key: 'drink', label: 'Drink', adultAction: 'drink', childAction: 'drink', elderAction: 'drink' },
];

type ReceiverChoice =
  | { kind: 'child'; id: ChildType; label: string }
  | { kind: 'elder'; id: AdultSex; label: string };

const RECEIVER_CHOICES: Array<{ key: string; choice: ReceiverChoice }> = [
  { key: 'boy', choice: { kind: 'child', id: 'boy', label: 'Child Boy' } },
  { key: 'girl', choice: { kind: 'child', id: 'girl', label: 'Child Girl' } },
  { key: 'elder_male', choice: { kind: 'elder', id: 'male', label: 'Elder M' } },
  { key: 'elder_female', choice: { kind: 'elder', id: 'female', label: 'Elder F' } },
];

interface LineageLineSpec {
  key: 'male' | 'female';
  title: string;
  subtitle: string;
  child: ChildType;
  adult: AdultSex;
  elder: AdultSex;
}

const LINEAGES: LineageLineSpec[] = [
  {
    key: 'male',
    title: 'Boy · Adult Male · Elder Male',
    subtitle:
      'Child (~4px shorter, ochre smock), Adult (full stature, mossy coat), Elder (silver hair/beard, gentle stoop).',
    child: 'boy',
    adult: 'male',
    elder: 'male',
  },
  {
    key: 'female',
    title: 'Girl · Adult Female · Elder Female',
    subtitle:
      'Child (~4px shorter, sage pinafore & berry ribbon), Adult (auburn bun & apron), Elder (silver-auburn hair, preserved green ribbon).',
    child: 'girl',
    adult: 'female',
    elder: 'female',
  },
];

interface LineageTileProps {
  spec: LineageLineSpec;
  actionSpec: (typeof LIFECYCLE_ACTIONS)[number];
  mirrored: boolean;
  frame: number;
  backdropClass: string;
}

const LineageTile: React.FC<LineageTileProps> = ({
  spec,
  actionSpec,
  mirrored,
  frame,
  backdropClass,
}) => {
  const nativeRef = useRef<HTMLCanvasElement | null>(null);
  const zoomedRef = useRef<HTMLCanvasElement | null>(null);

  const cellW = 24;
  const cellH = 24;
  const gap = 4;
  const stageW = cellW * 3 + gap * 2; // 80px
  const stageH = cellH; // 24px
  const zoomScale = 3;

  useEffect(() => {
    const childCanvas = drawChildHumanFrame(spec.child, actionSpec.childAction, frame);
    const adultCanvas = drawAdultHumanFrame(spec.adult, actionSpec.adultAction, frame);
    const elderCanvas = drawElderHumanFrame(spec.elder, actionSpec.elderAction, frame);

    for (const target of [nativeRef.current, zoomedRef.current]) {
      if (!target) continue;
      const ctx = target.getContext('2d');
      if (!ctx) continue;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, stageW, stageH);

      const drawCell = (src: HTMLCanvasElement, dx: number) => {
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

      drawCell(childCanvas, 0);
      drawCell(adultCanvas, cellW + gap);
      drawCell(elderCanvas, (cellW + gap) * 2);
    }
  }, [spec, actionSpec, mirrored, frame, stageW, stageH]);

  return (
    <div className="bg-[#131720] border border-[#262e40] rounded-lg p-3 flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-semibold text-[#edf1fa]">{spec.title}</span>
        <span className="text-[10px] font-mono-tabular text-[#8f9bb5]">
          {mirrored ? 'Mirrored ←' : 'Facing →'}
        </span>
      </div>

      <div
        className={`${backdropClass} rounded border border-[#283044] px-3 py-2.5 flex flex-wrap items-end justify-between gap-4`}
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
            1× native (80×24)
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
            {zoomScale}× crisp · Child · Adult · Elder
          </span>
        </div>
      </div>

      <p className="text-[11px] text-[#94a0b8] leading-snug">{spec.subtitle}</p>
    </div>
  );
};

interface LifecycleBatchPreviewProps {
  frame: number;
  backdrop: StageBackdrop;
}

export const LifecycleBatchPreview: React.FC<LifecycleBatchPreviewProps> = ({
  frame,
  backdrop,
}) => {
  const [selectedAction, setSelectedAction] = useState<LifecycleAction>('idle');
  const [mirrored, setMirrored] = useState<boolean>(false);

  const [giverSex, setGiverSex] = useState<AdultSex>('female');
  const [receiverKey, setReceiverKey] = useState<string>('boy');
  const [holdContact, setHoldContact] = useState<boolean>(false);

  const handoffNativeRef = useRef<HTMLCanvasElement | null>(null);
  const handoffZoomRef = useRef<HTMLCanvasElement | null>(null);

  const handoffW = 39;
  const handoffH = 24;
  const handoffZoom = 3;

  const activeActionSpec =
    LIFECYCLE_ACTIONS.find((a) => a.key === selectedAction) ?? LIFECYCLE_ACTIONS[0];
  const activeReceiver =
    RECEIVER_CHOICES.find((r) => r.key === receiverKey)?.choice ??
    RECEIVER_CHOICES[0].choice;
  const handoffFrame = holdContact ? 8 : frame;
  const isContactFrame = handoffFrame === 8;

  useEffect(() => {
    const giverCanvas = drawAdultHumanFrame(giverSex, 'give', handoffFrame);
    const recvCanvas =
      activeReceiver.kind === 'child'
        ? drawChildHumanFrame(activeReceiver.id, 'receive', handoffFrame)
        : drawElderHumanFrame(activeReceiver.id, 'receive', handoffFrame);

    for (const target of [handoffNativeRef.current, handoffZoomRef.current]) {
      if (!target) continue;
      const ctx = target.getContext('2d');
      if (!ctx) continue;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, handoffW, handoffH);

      // Draw mirrored receiver at x = 15..38 (worldX = 38 - localX; hand at x=19..20 meets giver palm at x=19)
      ctx.save();
      ctx.translate(handoffW, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(recvCanvas, 0, 0);
      ctx.restore();

      // Draw right-facing adult giver at x = 0..23
      ctx.drawImage(giverCanvas, 0, 0);
    }
  }, [giverSex, activeReceiver, handoffFrame]);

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
      {/* 1. Child · Adult · Elder Side-by-Side Comparison */}
      <div className="bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#e6ebf5]">
              Lifecycle Comparison — Child, Adult &amp; Elder Side-by-Side
            </h3>
            <p className="text-xs text-[#94a0b8]">
              Native 1× (24×24 cells) and 3× crisp preview across all seven
              shared lifecycle clips with shared ground alignment.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
              {LIFECYCLE_ACTIONS.map((a) => (
                <button
                  key={a.key}
                  type="button"
                  onClick={() => setSelectedAction(a.key)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedAction === a.key
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  {a.label}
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

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
          {LINEAGES.map((spec) => (
            <LineageTile
              key={spec.key}
              spec={spec}
              actionSpec={activeActionSpec}
              mirrored={mirrored}
              frame={frame}
              backdropClass={stageClass}
            />
          ))}
        </div>
      </div>

      {/* 2. Synchronized Adult-to-Child (& Elder) Handoff Preview */}
      <div className="bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#e6ebf5]">
              Synchronized Adult-to-Child Handoff Preview (Frame 9 Alignment)
            </h3>
            <p className="text-xs text-[#94a0b8]">
              Adult <span className="font-mono-tabular text-[#d7e6ff]">give</span>{' '}
              meets mirrored recipient{' '}
              <span className="font-mono-tabular text-[#d7e6ff]">receive</span>{' '}
              on frame 9 (<span className="font-mono-tabular text-[#d7e6ff]">x=19, y=13–14</span>).
              Transferred food is rendered separately by the game.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
              <span className="text-[10px] text-[#7e8ba6] px-1.5">Give</span>
              {(['male', 'female'] as AdultSex[]).map((s) => (
                <button
                  key={`lifecycle-give-${s}`}
                  type="button"
                  onClick={() => setGiverSex(s)}
                  className={`px-2 py-0.5 text-xs font-medium rounded capitalize transition-colors cursor-pointer whitespace-nowrap ${
                    giverSex === s
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  Adult {s === 'male' ? 'M' : 'F'}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
              <span className="text-[10px] text-[#7e8ba6] px-1.5">Recv</span>
              {RECEIVER_CHOICES.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => setReceiverKey(r.key)}
                  className={`px-2 py-0.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    receiverKey === r.key
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  {r.choice.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-pressed={holdContact}
              onClick={() => setHoldContact((h) => !h)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                holdContact
                  ? 'bg-[#24422a] text-[#8ee69c] border-[#3d6e47]'
                  : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
              }`}
            >
              {holdContact ? 'Locked: Frame 09' : 'Hold Frame 09'}
            </button>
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
              1× native (39×24)
            </span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <canvas
              ref={handoffZoomRef}
              width={handoffW}
              height={handoffH}
              style={{
                width: handoffW * handoffZoom,
                height: handoffH * handoffZoom,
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
              {handoffZoom}× crisp · F{String(handoffFrame + 1).padStart(2, '0')}/16
              {isContactFrame ? ' · CONTACT (19, 13–14)' : ''}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
