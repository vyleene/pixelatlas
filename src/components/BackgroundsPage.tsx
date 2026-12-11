import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import JSZip from 'jszip';
import {
  Bird,
  Cloud,
  Download,
  Film,
  Image as ImageIcon,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Trees,
  Waves,
  Wind,
} from 'lucide-react';
import {
  COASTAL_EXPORT_H,
  COASTAL_EXPORT_W,
  CoastalAnimationOptions,
  CoastalSceneEngine,
  DEFAULT_COASTAL_OPTIONS,
} from '../pixel/coastalScene';

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
        return;
      }
      try {
        const dataUrl = canvas.toDataURL('image/png');
        const base64 = dataUrl.split(',')[1] ?? '';
        const bin = atob(base64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) {
          bytes[i] = bin.charCodeAt(i);
        }
        resolve(new Blob([bytes], { type: 'image/png' }));
      } catch (err) {
        reject(err);
      }
    }, 'image/png');
  });
}

export const BackgroundsPage: React.FC = () => {
  const engine = useMemo(() => new CoastalSceneEngine(), []);

  const mainCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const theaterCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const timeRef = useRef<number>(0);

  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [fps, setFps] = useState<number>(18);
  const [options, setOptions] = useState<CoastalAnimationOptions>(DEFAULT_COASTAL_OPTIONS);
  const [showReference, setShowReference] = useState<boolean>(false);
  const [theaterMode, setTheaterMode] = useState<boolean>(false);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const paintVisibleCanvases = useCallback(
    (tSec: number) => {
      if (mainCanvasRef.current) {
        engine.drawToCanvas(mainCanvasRef.current, tSec, options);
      }
      if (theaterMode && theaterCanvasRef.current) {
        engine.drawToCanvas(theaterCanvasRef.current, tSec, options);
      }
    },
    [engine, options, theaterMode]
  );

  // Paint initial or paused frame when options or theater mode change
  useEffect(() => {
    paintVisibleCanvases(timeRef.current);
  }, [paintVisibleCanvases]);

  // Animation loop
  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastDraw = performance.now();
    const stepMs = 1000 / fps;

    const tick = (now: number) => {
      const elapsed = now - lastDraw;
      if (elapsed >= stepMs) {
        // Advance time cleanly even if frame dipped slightly
        const dt = Math.min(0.15, elapsed / 1000);
        lastDraw = now - (elapsed % stepMs);
        timeRef.current += dt;
        paintVisibleCanvases(timeRef.current);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, fps, paintVisibleCanvases]);

  // Escape key exits theater mode
  useEffect(() => {
    if (!theaterMode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTheaterMode(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [theaterMode]);

  const handleDownloadPng = useCallback(async () => {
    if (busyAction) return;
    setBusyAction('png');
    setStatusMessage(null);
    try {
      const out = document.createElement('canvas');
      out.width = COASTAL_EXPORT_W;
      out.height = COASTAL_EXPORT_H;
      engine.drawToCanvas(out, timeRef.current, options);
      const blob = await canvasToBlob(out);
      triggerDownload(blob, 'coastal-peninsula-1920x1080.png');
    } finally {
      setBusyAction(null);
    }
  }, [busyAction, engine, options]);

  const handleDownloadFrameZip = useCallback(async () => {
    if (busyAction) return;
    setBusyAction('zip');
    setStatusMessage(null);
    try {
      const zip = new JSZip();
      const folder = zip.folder('coastal-peninsula-1920x1080-frames') ?? zip;
      const out = document.createElement('canvas');
      out.width = COASTAL_EXPORT_W;
      out.height = COASTAL_EXPORT_H;

      const totalFrames = 16;
      const baseTime = timeRef.current;
      for (let i = 0; i < totalFrames; i++) {
        engine.drawToCanvas(out, baseTime + i * 0.25, options);
        const blob = await canvasToBlob(out);
        folder.file(`frame_${String(i + 1).padStart(2, '0')}.png`, blob);
      }

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      triggerDownload(zipBlob, 'coastal-peninsula-1920x1080-frames.zip');
    } finally {
      setBusyAction(null);
    }
  }, [busyAction, engine, options]);

  const handleRecordWebm = useCallback(async () => {
    if (busyAction) return;
    const canvas = mainCanvasRef.current;
    if (!canvas || typeof MediaRecorder === 'undefined' || typeof canvas.captureStream !== 'function') {
      setStatusMessage('Video recording is not supported in this browser; use the PNG Sequence (.zip) export.');
      return;
    }
    const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
      ? 'video/webm;codecs=vp9'
      : MediaRecorder.isTypeSupported('video/webm')
      ? 'video/webm'
      : '';
    if (!mimeType) {
      setStatusMessage('WebM video encoding is unavailable here; use the PNG Sequence (.zip) export.');
      return;
    }

    setBusyAction('webm');
    setStatusMessage('Recording 4-second 1920×1080 loop...');
    const wasPlaying = isPlaying;
    if (!wasPlaying) setIsPlaying(true);

    try {
      const stream = canvas.captureStream(fps);
      const chunks: BlobPart[] = [];
      const recorder = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: 8_000_000,
      });

      const recorded = new Promise<Blob>((resolve, reject) => {
        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) chunks.push(ev.data);
        };
        recorder.onerror = () => reject(new Error('Recording failed'));
        recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }));
      });

      recorder.start();
      await new Promise((r) => setTimeout(r, 4000));
      recorder.stop();
      const blob = await recorded;
      triggerDownload(blob, 'coastal-peninsula-1920x1080.webm');
      setStatusMessage(null);
    } catch {
      setStatusMessage('Could not record WebM in this browser; try the PNG Sequence (.zip) export.');
    } finally {
      if (!wasPlaying) setIsPlaying(false);
      setBusyAction(null);
    }
  }, [busyAction, fps, isPlaying]);

  const toggleOption = (key: keyof CoastalAnimationOptions) => {
    setOptions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="space-y-6">
      {/* Control & Export Toolbar */}
      <div className="bg-[#1b212e] border border-[#2b3347] rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-white bg-[#252d3e] hover:bg-[#313c52] border border-[#3a4661] transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                Play
              </>
            )}
          </button>

          <label className="flex items-center gap-2 bg-[#131720] border border-[#262e40] rounded-md px-3 py-1.5 text-xs text-[#98a4be]">
            <span>FPS</span>
            <input
              type="range"
              min={8}
              max={30}
              step={2}
              value={fps}
              onChange={(e) => setFps(Number(e.target.value))}
              className="w-20 accent-[#4ba3e3] cursor-pointer"
            />
            <span className="font-mono-tabular text-white w-5 text-right">{fps}</span>
          </label>

          <label className="flex items-center gap-2 bg-[#131720] border border-[#262e40] rounded-md px-3 py-1.5 text-xs text-[#98a4be]">
            <Wind className="w-3.5 h-3.5 text-[#7cc6d9]" aria-hidden="true" />
            <span>Wind</span>
            <input
              type="range"
              min={0}
              max={200}
              step={10}
              value={Math.round(options.windStrength * 100)}
              onChange={(e) =>
                setOptions((o) => ({ ...o, windStrength: Number(e.target.value) / 100 }))
              }
              className="w-20 accent-[#7cc6d9] cursor-pointer"
            />
            <span className="font-mono-tabular text-white w-9 text-right">
              {Math.round(options.windStrength * 100)}%
            </span>
          </label>

          <label className="flex items-center gap-2 bg-[#131720] border border-[#262e40] rounded-md px-3 py-1.5 text-xs text-[#98a4be]">
            <Waves className="w-3.5 h-3.5 text-[#43c5d4]" aria-hidden="true" />
            <span>Waves</span>
            <input
              type="range"
              min={0}
              max={200}
              step={10}
              value={Math.round(options.waveIntensity * 100)}
              onChange={(e) =>
                setOptions((o) => ({ ...o, waveIntensity: Number(e.target.value) / 100 }))
              }
              className="w-20 accent-[#43c5d4] cursor-pointer"
            />
            <span className="font-mono-tabular text-white w-9 text-right">
              {Math.round(options.waveIntensity * 100)}%
            </span>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={showReference}
            onClick={() => setShowReference((r) => !r)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
              showReference
                ? 'bg-[#2a3347] text-white border-[#4b5b7d]'
                : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
            {showReference ? 'Hide Reference' : 'Compare Reference'}
          </button>

          <button
            type="button"
            onClick={() => setTheaterMode(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#131720] text-[#dce7ff] border border-[#2b3449] hover:bg-[#252d3e] transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            Fullscreen View
          </button>

          <button
            type="button"
            onClick={() => setOptions(DEFAULT_COASTAL_OPTIONS)}
            title="Reset animation settings"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium bg-[#131720] text-[#98a4be] border border-[#262e40] hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Ambient Layer Toggles & Export Buttons */}
      <div className="bg-[#161b26] border border-[#252d3f] rounded-lg px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] uppercase tracking-wider text-[#7f8ca8] mr-1">Layers</span>
          <button
            type="button"
            aria-pressed={options.showWaves}
            onClick={() => toggleOption('showWaves')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
              options.showWaves
                ? 'bg-[#1d3247] text-[#9ae5f2] border-[#2e5575]'
                : 'bg-[#131720] text-[#7f8ca8] border-[#262e40]'
            }`}
          >
            <Waves className="w-3.5 h-3.5" aria-hidden="true" />
            Waves &amp; Surf
          </button>
          <button
            type="button"
            aria-pressed={options.showTrees}
            onClick={() => toggleOption('showTrees')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
              options.showTrees
                ? 'bg-[#213824] text-[#b4e687] border-[#355c39]'
                : 'bg-[#131720] text-[#7f8ca8] border-[#262e40]'
            }`}
          >
            <Trees className="w-3.5 h-3.5" aria-hidden="true" />
            Swaying Trees
          </button>
          <button
            type="button"
            aria-pressed={options.showWindAndLeaves}
            onClick={() => toggleOption('showWindAndLeaves')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
              options.showWindAndLeaves
                ? 'bg-[#21303f] text-[#b8e2f5] border-[#334b63]'
                : 'bg-[#131720] text-[#7f8ca8] border-[#262e40]'
            }`}
          >
            <Wind className="w-3.5 h-3.5" aria-hidden="true" />
            Wind &amp; Leaves
          </button>
          <button
            type="button"
            aria-pressed={options.showBirds}
            onClick={() => toggleOption('showBirds')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
              options.showBirds
                ? 'bg-[#272f42] text-[#e1ebf7] border-[#3b4866]'
                : 'bg-[#131720] text-[#7f8ca8] border-[#262e40]'
            }`}
          >
            <Bird className="w-3.5 h-3.5" aria-hidden="true" />
            Seabirds
          </button>
          <button
            type="button"
            aria-pressed={options.showCloudShadows}
            onClick={() => toggleOption('showCloudShadows')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
              options.showCloudShadows
                ? 'bg-[#262b3d] text-[#c7d3eb] border-[#3a425e]'
                : 'bg-[#131720] text-[#7f8ca8] border-[#262e40]'
            }`}
          >
            <Cloud className="w-3.5 h-3.5" aria-hidden="true" />
            Cloud Shadows
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={handleDownloadPng}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-[#4ba3e3] hover:bg-[#5eb3f0] text-[#081724] transition-colors cursor-pointer disabled:opacity-60"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            {busyAction === 'png' ? 'Exporting PNG...' : '1920×1080 PNG'}
          </button>
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={handleDownloadFrameZip}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#222a3b] hover:bg-[#2d374d] text-[#e6ebf5] border border-[#354059] transition-colors cursor-pointer disabled:opacity-60"
          >
            <Download className="w-3.5 h-3.5 text-[#68c958]" aria-hidden="true" />
            {busyAction === 'zip' ? 'Rendering 16 Frames...' : '16-Frame Sequence (.zip)'}
          </button>
          <button
            type="button"
            disabled={busyAction !== null}
            onClick={handleRecordWebm}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold bg-[#68c958] hover:bg-[#77d667] text-[#0e1a0c] transition-colors cursor-pointer disabled:opacity-60"
          >
            <Film className="w-3.5 h-3.5" aria-hidden="true" />
            {busyAction === 'webm' ? 'Recording 4s...' : 'Record 1920×1080 WebM'}
          </button>
        </div>
      </div>

      {statusMessage && (
        <div className="bg-[#1b2436] border border-[#2e3c59] rounded-md px-3.5 py-2 text-xs text-[#bcd3f5]">
          {statusMessage}
        </div>
      )}

      {/* Main 16:9 Stage (plus optional side-by-side Reference artwork) */}
      <div className={showReference ? 'grid grid-cols-1 xl:grid-cols-2 gap-4' : ''}>
        <figure className="bg-[#0b111c] border border-[#2b3347] rounded-lg overflow-hidden shadow-lg">
          <div className="px-3.5 py-2 border-b border-[#22293a] flex items-center justify-between text-xs text-[#98a4be]">
            <span className="font-medium text-[#e6ebf5]">
              Coastal Peninsula — Live Animated Pixel Background
            </span>
            <span className="font-mono-tabular">1920×1080 (16:9 · 480×270 @ 4×)</span>
          </div>
          <div className="w-full aspect-video bg-[#082348]">
            <canvas
              ref={mainCanvasRef}
              width={COASTAL_EXPORT_W}
              height={COASTAL_EXPORT_H}
              style={{ imageRendering: 'pixelated' }}
              className="w-full h-full block"
            />
          </div>
        </figure>

        {showReference && (
          <figure className="bg-[#0b111c] border border-[#2b3347] rounded-lg overflow-hidden shadow-lg">
            <div className="px-3.5 py-2 border-b border-[#22293a] flex items-center justify-between text-xs text-[#98a4be]">
              <span className="font-medium text-[#e6ebf5]">Reference Artwork</span>
              <span className="font-mono-tabular">16:9 Source</span>
            </div>
            <div className="w-full aspect-video bg-[#082348]">
              <img
                src="/assets/aistudio/Pixel-Art_Coastal_Peninsula_20b303c9.png"
                alt="Coastal peninsula pixel-art reference"
                className="w-full h-full object-cover block"
              />
            </div>
          </figure>
        )}
      </div>

      {/* Fullscreen 16:9 Theater Overlay */}
      {theaterMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="1920x1080 Coastal Background Preview"
          className="fixed inset-0 z-50 bg-[#060b14] flex flex-col items-center justify-center p-4"
        >
          <div className="w-full max-w-[1920px] aspect-video relative border border-[#243047] rounded-md overflow-hidden shadow-2xl">
            <canvas
              ref={theaterCanvasRef}
              width={COASTAL_EXPORT_W}
              height={COASTAL_EXPORT_H}
              style={{ imageRendering: 'pixelated' }}
              className="w-full h-full block"
            />
            <button
              type="button"
              onClick={() => setTheaterMode(false)}
              className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#0e1522]/85 hover:bg-[#1a253b] text-white border border-[#32415e] backdrop-blur-sm cursor-pointer"
            >
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              Exit Fullscreen (Esc)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
