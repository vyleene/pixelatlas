import React, { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { AdultSex, drawAdultHumanFrame } from '../pixel/humans';
import { StageBackdrop } from './SpriteCard';

interface HuntCapturePreviewProps {
  globalFrame: number;
  backdrop: StageBackdrop;
}

const ADULTS: { sex: AdultSex; title: string; sheet: string }[] = [
  {
    sex: 'male',
    title: 'Adult Male — Hunt Capture',
    sheet: 'human_male_hunt_capture_4x4.svg',
  },
  {
    sex: 'female',
    title: 'Adult Female — Hunt Capture',
    sheet: 'human_female_hunt_capture_4x4.svg',
  },
];

export const HuntCapturePreview: React.FC<HuntCapturePreviewProps> = ({
  globalFrame,
  backdrop,
}) => {
  const [oneShotFrame, setOneShotFrame] = useState<number>(0);
  const [isPlayingOneShot, setIsPlayingOneShot] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });
  const [syncGlobal, setSyncGlobal] = useState<boolean>(false);
  const [mirrored, setMirrored] = useState<boolean>(false);

  const canvasRefs = useRef<Record<string, HTMLCanvasElement | null>>({});

  const activeFrame = syncGlobal ? globalFrame : oneShotFrame;

  // Dedicated 12 FPS one-shot timer (F01 -> F16 then stops on neutral F16)
  useEffect(() => {
    if (syncGlobal || !isPlayingOneShot) return;

    let rafId = 0;
    let lastTs = performance.now();
    const intervalMs = 1000 / 12;

    const tick = (ts: number) => {
      if (ts - lastTs >= intervalMs) {
        lastTs = ts;
        setOneShotFrame((prev) => {
          if (prev >= 15) {
            setIsPlayingOneShot(false);
            return 15;
          }
          return prev + 1;
        });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlayingOneShot, syncGlobal]);

  const handleReplayOneShot = () => {
    setSyncGlobal(false);
    setOneShotFrame(0);
    setIsPlayingOneShot(true);
  };

  const handleJumpContact = () => {
    setSyncGlobal(false);
    setIsPlayingOneShot(false);
    setOneShotFrame(8);
  };

  useEffect(() => {
    const cellW = 24;
    const cellH = 24;

    for (const { sex } of ADULTS) {
      const frameCanvas = drawAdultHumanFrame(sex, 'hunt_capture', activeFrame);
      for (const suffix of ['1x', '3x']) {
        const el = canvasRefs.current[`${sex}-${suffix}`];
        if (!el) continue;
        const ctx = el.getContext('2d');
        if (!ctx) continue;
        ctx.imageSmoothingEnabled = false;
        ctx.clearRect(0, 0, cellW, cellH);

        if (!mirrored) {
          ctx.drawImage(frameCanvas, 0, 0);
        } else {
          ctx.save();
          ctx.translate(cellW, 0);
          ctx.scale(-1, 1);
          ctx.drawImage(frameCanvas, 0, 0);
          ctx.restore();
        }
      }
    }
  }, [activeFrame, mirrored]);

  const stageClass =
    backdrop === 'grass'
      ? 'grass-stage'
      : backdrop === 'sand'
      ? 'sand-stage'
      : backdrop === 'snow'
      ? 'snow-stage'
      : 'checker-stage';

  const isContactFrame = activeFrame === 8;

  const phaseLabel =
    activeFrame <= 3
      ? 'Ready Crouch (F01–04)'
      : activeFrame <= 7
      ? 'Forward Reach (F05–08)'
      : activeFrame === 8
      ? 'CONTACT POSE (F09)'
      : activeFrame <= 11
      ? 'Pull Back & Balance (F10–12)'
      : 'Return to Neutral (F13–16)';

  return (
    <div className="mb-6 bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <h3 className="text-sm font-semibold text-[#e6ebf5]">
            Hunt Capture One-Shot Preview (12 FPS)
          </h3>
          <p className="text-xs text-[#94a0b8]">
            Adult capture attempt:{' '}
            <span className="text-[#cbd5e1]">{phaseLabel}</span> · Ground
            anchor at <span className="font-mono-tabular text-[#d7e6ff]">y=21</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleReplayOneShot}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-[#68c958] hover:bg-[#77d667] text-[#0e1a0c] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isPlayingOneShot ? (
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            Play One-Shot (12 FPS)
          </button>

          <button
            type="button"
            onClick={handleJumpContact}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isContactFrame && !syncGlobal
                ? 'bg-[#24422a] text-[#8ee69c] border-[#3c7046]'
                : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
            }`}
          >
            Inspect F09 (Contact)
          </button>

          <button
            type="button"
            aria-pressed={syncGlobal}
            onClick={() => {
              setIsPlayingOneShot(false);
              setSyncGlobal((s) => !s);
            }}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              syncGlobal
                ? 'bg-[#2a3347] text-white border-[#3e4b66]'
                : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
            }`}
          >
            {syncGlobal ? 'Sync: Global' : 'Sync Global'}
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

      {/* Scrub bar for inspecting individual frames 1..16 */}
      <div className="mb-3 flex flex-wrap items-center gap-1">
        {Array.from({ length: 16 }, (_, idx) => {
          const selected = activeFrame === idx;
          const isF9 = idx === 8;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setSyncGlobal(false);
                setIsPlayingOneShot(false);
                setOneShotFrame(idx);
              }}
              className={`px-2 py-1 rounded text-[11px] font-mono-tabular transition-colors cursor-pointer ${
                selected
                  ? isF9
                    ? 'bg-[#68c958] text-[#0e1a0c] font-bold'
                    : 'bg-[#4ba3e3] text-[#081724] font-semibold'
                  : isF9
                  ? 'bg-[#1d2d22] text-[#8ee69c] border border-[#355a3e] hover:bg-[#253c2c]'
                  : 'bg-[#131720] text-[#8f9bb5] hover:text-white hover:bg-[#252d3e]'
              }`}
              title={isF9 ? 'Frame 09 — Contact check frame' : `Frame ${idx + 1}`}
            >
              {String(idx + 1).padStart(2, '0')}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {ADULTS.map(({ sex, title, sheet }) => (
          <div
            key={sex}
            className="bg-[#131720] border border-[#262e40] rounded-lg p-3 flex flex-col gap-2"
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-[#edf1fa]">
                {title}
              </span>
              <span className="text-[10px] font-mono-tabular text-[#8f9bb5]">
                {sheet}
              </span>
            </div>

            <div
              className={`${stageClass} rounded border border-[#283044] px-4 py-3 flex items-end justify-between gap-6`}
            >
              <div className="flex flex-col items-center gap-1">
                <canvas
                  ref={(el) => {
                    canvasRefs.current[`${sex}-1x`] = el;
                  }}
                  width={24}
                  height={24}
                  style={{ width: 24, height: 24 }}
                  className="pixel-canvas block"
                />
                <span className="text-[10px] font-mono-tabular text-[#9aa6be] bg-[#131720]/75 px-1.5 rounded">
                  1× native (24×24)
                </span>
              </div>

              <div className="flex flex-col items-center gap-1">
                <canvas
                  ref={(el) => {
                    canvasRefs.current[`${sex}-3x`] = el;
                  }}
                  width={24}
                  height={24}
                  style={{ width: 72, height: 72 }}
                  className="pixel-canvas block"
                />
                <span
                  className={`text-[10px] font-mono-tabular px-1.5 rounded ${
                    isContactFrame
                      ? 'bg-[#24422a] text-[#8ee69c]'
                      : 'bg-[#131720]/75 text-[#9aa6be]'
                  }`}
                >
                  3× crisp · F{String(activeFrame + 1).padStart(2, '0')}/16
                  {isContactFrame ? ' · CONTACT' : ''}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
