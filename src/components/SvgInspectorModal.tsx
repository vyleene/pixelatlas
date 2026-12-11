import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, RotateCcw, X } from 'lucide-react';
import { downloadCanvas } from '../pixel/core';
import {
  SvgExportResult,
  applyOverridesToSvgText,
  downloadSvg,
} from '../pixel/svgExport';
import { SpriteAssetDef } from '../pixel/worldSuite';
import { StageBackdrop } from './SpriteCard';

interface SvgInspectorModalProps {
  item: SpriteAssetDef;
  sheetCanvas: HTMLCanvasElement;
  svgData: SvgExportResult;
  frame: number;
  backdrop: StageBackdrop;
  onClose: () => void;
}

export const SvgInspectorModal: React.FC<SvgInspectorModalProps> = ({
  item,
  sheetCanvas,
  svgData,
  frame,
  backdrop,
  onClose,
}) => {
  const [overrides, setOverrides] = useState<Record<string, string>>({});
  const [activeClasses, setActiveClasses] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const customizedSvgText = useMemo(() => {
    return applyOverridesToSvgText(svgData.svgText, overrides, activeClasses);
  }, [svgData.svgText, overrides, activeClasses]);

  const sheetBlobUrl = useMemo(() => {
    const blob = new Blob([customizedSvgText], {
      type: 'image/svg+xml;charset=utf-8',
    });
    return URL.createObjectURL(blob);
  }, [customizedSvgText]);

  useEffect(() => {
    return () => URL.revokeObjectURL(sheetBlobUrl);
  }, [sheetBlobUrl]);

  // Single-frame SVG crop for live animated vector preview
  const animFrameBlobUrl = useMemo(() => {
    if (!item.animated) return '';
    const cols = item.cols ?? 4;
    const rows = item.rows ?? 4;
    const activeFrame = frame % (cols * rows);
    const col = activeFrame % cols;
    const row = Math.floor(activeFrame / cols) % rows;
    const vx = col * item.cellW;
    const vy = row * item.cellH;
    const cropped = customizedSvgText.replace(
      /viewBox="[^"]+" width="\d+" height="\d+"/,
      `viewBox="${vx} ${vy} ${item.cellW} ${item.cellH}" width="${item.cellW}" height="${item.cellH}"`
    );
    const blob = new Blob([cropped], {
      type: 'image/svg+xml;charset=utf-8',
    });
    return URL.createObjectURL(blob);
  }, [customizedSvgText, frame, item.animated, item.cellW, item.cellH, item.cols, item.rows]);

  useEffect(() => {
    if (!animFrameBlobUrl) return;
    return () => URL.revokeObjectURL(animFrameBlobUrl);
  }, [animFrameBlobUrl]);

  const handleApplyVariation = (
    className: string,
    varOverrides: Record<string, string>
  ) => {
    // Replace same-prefix variation class (e.g. outfit-*, skin-*, hair-*, season-*, pine-*, biome-*)
    const prefix = className.split('-')[0] + '-';
    setActiveClasses((prev) => [
      ...prev.filter((c) => !c.startsWith(prefix)),
      className,
    ]);
    setOverrides((prev) => ({ ...prev, ...varOverrides }));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(customizedSvgText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const stageClass =
    backdrop === 'grass'
      ? 'grass-stage'
      : backdrop === 'sand'
      ? 'sand-stage'
      : backdrop === 'snow'
      ? 'snow-stage'
      : 'checker-stage';

  const sheetPreviewSize = Math.min(280, Math.max(192, svgData.width * 2.5));
  const animPreviewSize = item.cellW <= 16 ? 88 : item.cellW <= 24 ? 96 : 104;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="svg-inspector-title"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-[#181d29] border border-[#2f384f] rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#272f42] flex items-center justify-between gap-4">
          <div>
            <h2
              id="svg-inspector-title"
              className="text-base font-semibold text-white tracking-tight"
            >
              {item.label}
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#98a4be] font-mono-tabular">
              <span>{item.name}.svg</span>
              <span aria-hidden="true">·</span>
              <span>
                {svgData.width}×{svgData.height} viewBox
              </span>
              <span aria-hidden="true">·</span>
              <span>{svgData.rectCount} merged rects</span>
              <span aria-hidden="true">·</span>
              <span>{svgData.variables.length} CSS palette tokens</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close SVG inspector"
            className="p-2 rounded-md text-[#98a4be] hover:text-white hover:bg-[#252d3e] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Vector Stage & Code Preview */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div
              className={`${stageClass} rounded-lg border border-[#2a3247] p-5 flex flex-wrap items-center justify-around gap-6`}
            >
              <div className="flex flex-col items-center gap-2">
                <img
                  src={sheetBlobUrl}
                  alt={`${item.label} 4x4 SVG sprite sheet`}
                  style={{ width: sheetPreviewSize, height: sheetPreviewSize }}
                  className="pixel-canvas block"
                />
                <span className="text-[11px] font-mono-tabular text-[#98a4be] bg-[#131720]/80 px-2 py-0.5 rounded">
                  {item.singleSprite ? 'Single Vector Sprite' : '4×4 Vector Sheet'}
                </span>
              </div>

              {item.animated && animFrameBlobUrl && (
                <div className="flex flex-col items-center gap-2">
                  <img
                    src={animFrameBlobUrl}
                    alt={`${item.label} animated frame`}
                    style={{ width: animPreviewSize, height: animPreviewSize }}
                    className="pixel-canvas block"
                  />
                  <span className="text-[11px] font-mono-tabular text-[#98a4be] bg-[#131720]/80 px-2 py-0.5 rounded">
                    Live SVG Frame {String(frame + 1).padStart(2, '0')}/16
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#98a4be]">
                  SVG Source (CSS Variables &amp; Multi-Palette Classes)
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium bg-[#252d3e] hover:bg-[#313b52] text-[#e6ebf5] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#68c958]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy SVG
                    </>
                  )}
                </button>
              </div>
              <pre className="bg-[#11151d] border border-[#252c3d] rounded-md p-3 text-[11px] leading-relaxed font-mono-tabular text-[#b7c3d9] max-h-52 overflow-auto">
                <code>{customizedSvgText}</code>
              </pre>
            </div>
          </div>

          {/* Right: Embedded Color Variations & Custom Palette Tokens */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {svgData.variations.length > 0 && (
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#d7e6ff]">
                    Built-In Variations (1 SVG File)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setOverrides({});
                      setActiveClasses([]);
                    }}
                    className="inline-flex items-center gap-1 text-xs text-[#98a4be] hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                </div>
                <p className="text-xs text-[#8f9bb5] leading-relaxed">
                  Click any palette preset to test color variations already
                  embedded inside this single SVG file.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {svgData.variations.map((vp) => {
                    const isActive = activeClasses.includes(vp.className);
                    return (
                      <button
                        key={vp.id}
                        type="button"
                        onClick={() =>
                          handleApplyVariation(vp.className, vp.overrides)
                        }
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-[#2a3347] border-[#68c958] text-white'
                            : 'bg-[#131720] border-[#272f42] text-[#b7c3d9] hover:text-white hover:border-[#3c4863]'
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-xs border border-black/30 shrink-0"
                          style={{ backgroundColor: vp.previewHex }}
                          aria-hidden="true"
                        />
                        {vp.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#d7e6ff]">
                  CSS Palette Tokens
                </span>
                {svgData.variations.length === 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setOverrides({});
                      setActiveClasses([]);
                    }}
                    className="inline-flex items-center gap-1 text-xs text-[#98a4be] hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 max-h-64 overflow-y-auto pr-1">
                {svgData.variables.map((v) => {
                  const currentHex = overrides[v.name] ?? v.hex;
                  return (
                    <label
                      key={v.name}
                      className="flex items-center justify-between gap-3 bg-[#131720] border border-[#262e40] rounded-md px-3 py-1.5 cursor-pointer hover:border-[#394561]"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[#e6ebf5] truncate">
                          {v.label}
                        </div>
                        <div className="text-[11px] font-mono-tabular text-[#8f9bb5]">
                          {v.name}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[11px] font-mono-tabular text-[#c9d2e3]">
                          {currentHex}
                        </span>
                        <input
                          type="color"
                          value={currentHex}
                          onChange={(e) =>
                            setOverrides((prev) => ({
                              ...prev,
                              [v.name]: e.target.value,
                            }))
                          }
                          className="w-6 h-6 rounded border-0 bg-transparent cursor-pointer p-0"
                        />
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-[#272f42] bg-[#141924] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[#8f9bb5]">
            Active default colors in :root update automatically when exported.
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => downloadCanvas(sheetCanvas, `${item.name}.png`, 1)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium bg-[#252d3e] hover:bg-[#313b52] text-[#e6ebf5] border border-[#343f57] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              PNG (1×)
            </button>
            <button
              type="button"
              onClick={() => downloadSvg(customizedSvgText, `${item.name}.svg`)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold bg-[#68c958] hover:bg-[#77d667] text-[#0e1a0c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download SVG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
