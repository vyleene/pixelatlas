import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Download, Palette } from 'lucide-react';
import { downloadCanvas, makeSheet } from '../pixel/core';
import { SvgExportResult, canvasToSvg, downloadSvg } from '../pixel/svgExport';
import { SpriteAssetDef } from '../pixel/worldSuite';

export type StageBackdrop = 'checker' | 'grass' | 'sand' | 'snow';

interface SpriteCardProps {
  item: SpriteAssetDef;
  sheetKey: string;
  frame: number;
  showGrid: boolean;
  backdrop: StageBackdrop;
  onSelectFrame: (frameIndex: number) => void;
  onInspectSvg: (payload: {
    item: SpriteAssetDef;
    sheetCanvas: HTMLCanvasElement;
    svgData: SvgExportResult;
  }) => void;
  onSheetReady?: (
    name: string,
    canvas: HTMLCanvasElement,
    svgText: string
  ) => void;
}

export const SpriteCard: React.FC<SpriteCardProps> = ({
  item,
  sheetKey,
  frame,
  showGrid,
  backdrop,
  onSelectFrame,
  onInspectSvg,
  onSheetReady,
}) => {
  const sheetDisplayRef = useRef<HTMLCanvasElement | null>(null);
  const overlayRef = useRef<HTMLCanvasElement | null>(null);
  const animPreviewRef = useRef<HTMLCanvasElement | null>(null);
  const nativePreviewRef = useRef<HTMLCanvasElement | null>(null);
  const [hoveredCell, setHoveredCell] = useState<number | null>(null);

  const cols = item.cols ?? 4;
  const rows = item.rows ?? 4;
  const totalFrames = item.singleSprite ? 1 : cols * rows;
  const activeFrame = frame % totalFrames;

  const sheetCanvas = useMemo(() => {
    if (item.singleSprite) {
      return item.fn(0, 0, 0);
    }
    return makeSheet(item.cellW, item.cellH, item.fn, cols, rows);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.name, item.cellW, item.cellH, item.singleSprite, cols, rows, sheetKey]);

  const svgData = useMemo(() => {
    return canvasToSvg(sheetCanvas, item.name);
  }, [sheetCanvas, item.name]);

  useEffect(() => {
    onSheetReady?.(item.name, sheetCanvas, svgData.svgText);
  }, [item.name, sheetCanvas, svgData.svgText, onSheetReady]);

  const displayScale = item.singleSprite
    ? 4
    : rows === 1 && cols > 4
    ? 1.5
    : item.cellW <= 16
    ? 2.5
    : item.cellW <= 24
    ? 1.85
    : 1.35;
  const dispW = Math.round(sheetCanvas.width * displayScale);
  const dispH = Math.round(sheetCanvas.height * displayScale);

  const previewScale = item.cellW <= 16 ? 4 : item.cellW <= 24 ? 3 : 2.25;
  const prevW = Math.round(item.cellW * previewScale);
  const prevH = Math.round(item.cellH * previewScale);

  useEffect(() => {
    const c = sheetDisplayRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.drawImage(sheetCanvas, 0, 0);
  }, [sheetCanvas]);

  useEffect(() => {
    const ov = overlayRef.current;
    if (!ov) return;
    const ctx = ov.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, dispW, dispH);

    if (!showGrid || item.singleSprite) return;

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    for (let i = 1; i < cols; i++) {
      const x = Math.round((dispW / cols) * i) + 0.5;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, dispH);
      ctx.stroke();
    }
    for (let j = 1; j < rows; j++) {
      const y = Math.round((dispH / rows) * j) + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(dispW, y);
      ctx.stroke();
    }

    if (item.frameLabels && item.frameLabels.length > 0) {
      const cellDispW = dispW / cols;
      const cellDispH = dispH / rows;
      ctx.font = '600 9px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      for (let i = 0; i < totalFrames; i++) {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const cx = Math.round(c * cellDispW);
        const cy = Math.round(r * cellDispH);
        const tag = String(i).padStart(2, '0');
        ctx.fillStyle = 'rgba(12, 16, 24, 0.72)';
        ctx.fillRect(cx + 2, cy + 2, 15, 11);
        ctx.fillStyle = hoveredCell === i ? '#7fd44e' : '#d5e1f7';
        ctx.fillText(tag, cx + 3, cy + 3);
      }
      if (hoveredCell !== null) {
        const c = hoveredCell % cols;
        const r = Math.floor(hoveredCell / cols);
        ctx.strokeStyle = 'rgba(127, 212, 78, 0.9)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(
          Math.round(c * cellDispW) + 1,
          Math.round(r * cellDispH) + 1,
          Math.round(cellDispW) - 2,
          Math.round(cellDispH) - 2
        );
      }
    }

    if (item.animated) {
      const col = activeFrame % cols;
      const row = Math.floor(activeFrame / cols) % rows;
      const cellDispW = dispW / cols;
      const cellDispH = dispH / rows;
      ctx.strokeStyle = 'rgba(104, 201, 88, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(
        Math.round(col * cellDispW) + 1,
        Math.round(row * cellDispH) + 1,
        Math.round(cellDispW) - 2,
        Math.round(cellDispH) - 2
      );
    }
  }, [dispW, dispH, showGrid, activeFrame, cols, rows, totalFrames, item.animated, item.singleSprite, item.frameLabels, hoveredCell]);

  useEffect(() => {
    if (!item.animated) return;
    const col = activeFrame % cols;
    const row = Math.floor(activeFrame / cols) % rows;
    for (const target of [animPreviewRef.current, nativePreviewRef.current]) {
      if (!target) continue;
      const ctx = target.getContext('2d');
      if (!ctx) continue;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, item.cellW, item.cellH);
      ctx.drawImage(
        sheetCanvas,
        col * item.cellW,
        row * item.cellH,
        item.cellW,
        item.cellH,
        0,
        0,
        item.cellW,
        item.cellH
      );
    }
  }, [sheetCanvas, activeFrame, cols, rows, item.animated, item.cellW, item.cellH]);

  const getCellIndexFromPointer = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const col = Math.min(cols - 1, Math.max(0, Math.floor((x / rect.width) * cols)));
    const row = Math.min(rows - 1, Math.max(0, Math.floor((y / rect.height) * rows)));
    return row * cols + col;
  };

  const handleSheetClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const idx = getCellIndexFromPointer(e);
    if (item.animated) {
      onSelectFrame(idx);
    } else if (item.frameLabels) {
      setHoveredCell(idx);
    }
  };

  const handleSheetMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!item.frameLabels) return;
    setHoveredCell(getCellIndexFromPointer(e));
  };

  const stageClass =
    backdrop === 'grass'
      ? 'grass-stage'
      : backdrop === 'sand'
      ? 'sand-stage'
      : backdrop === 'snow'
      ? 'snow-stage'
      : 'checker-stage';

  return (
    <article className="bg-[#1b212e] border border-[#2b3347] rounded-lg p-4 flex flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-sm font-semibold text-[#edf1fa] tracking-tight">
          {item.label}
        </h3>
        <div className="flex items-center gap-1.5 text-xs text-[#94a0b8] font-mono-tabular">
          <span>
            {sheetCanvas.width}×{sheetCanvas.height}
          </span>
          <span aria-hidden="true">·</span>
          <span>{svgData.variables.length} colors</span>
          {svgData.variations.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span>{svgData.variations.length} presets</span>
            </>
          )}
        </div>
      </div>

      <div
        className={`${stageClass} rounded-md border border-[#283044] p-3 flex items-center justify-between gap-4 min-h-[140px]`}
      >
        <div
          className={`relative inline-block shrink-0 ${
            item.animated || item.frameLabels ? 'cursor-pointer' : ''
          }`}
          onClick={handleSheetClick}
          onMouseMove={handleSheetMove}
          onMouseLeave={() => item.frameLabels && setHoveredCell(null)}
          title={
            item.animated
              ? 'Click any cell to inspect that frame'
              : item.frameLabels
              ? 'Hover or click a cell to inspect its frame slot'
              : undefined
          }
        >
          <canvas
            ref={sheetDisplayRef}
            width={sheetCanvas.width}
            height={sheetCanvas.height}
            style={{ width: dispW, height: dispH }}
            className="pixel-canvas block"
          />
          <canvas
            ref={overlayRef}
            width={dispW}
            height={dispH}
            className="absolute inset-0 pointer-events-none"
          />
        </div>

        {item.animated && (
          <div className="flex flex-col items-center justify-center gap-1.5 min-w-[88px] ml-auto">
            <div className="flex items-end gap-2">
              {item.cellW <= 24 && (
                <div className="flex flex-col items-center gap-1">
                  <canvas
                    ref={nativePreviewRef}
                    width={item.cellW}
                    height={item.cellH}
                    style={{ width: item.cellW, height: item.cellH }}
                    className="pixel-canvas block"
                  />
                  <span className="text-[10px] text-[#9aa6be] font-mono-tabular">
                    1×
                  </span>
                </div>
              )}
              <div className="flex flex-col items-center gap-1">
                <canvas
                  ref={animPreviewRef}
                  width={item.cellW}
                  height={item.cellH}
                  style={{ width: prevW, height: prevH }}
                  className="pixel-canvas block"
                />
                {item.cellW <= 24 && (
                  <span className="text-[10px] text-[#9aa6be] font-mono-tabular">
                    {previewScale}×
                  </span>
                )}
              </div>
            </div>
            <span className="text-[11px] text-[#9aa6be] font-mono-tabular bg-[#131720]/75 px-1.5 py-0.5 rounded">
              F{String(activeFrame + 1).padStart(2, '0')}/{String(totalFrames).padStart(2, '0')}
            </span>
          </div>
        )}

        {!item.animated && item.frameLabels && (() => {
          const rowLabels = item.frameRowLabels ?? [
            '00–03 Edges: N, S, W, E',
            '04–07 Outer: NW, NE, SW, SE',
            '08–11 Inner: NW, NE, SW, SE',
            '12–15 Reserved (4 open slots)',
          ];
          return (
            <div className="flex-1 min-w-0 bg-[#131720]/90 border border-[#283044] rounded p-2 text-[11px] font-mono-tabular text-[#c9d4ea] leading-snug">
              <div className="text-[#94a0b8] mb-1">
                {hoveredCell !== null
                  ? `Selected: ${item.frameLabels[hoveredCell] ?? ''}`
                  : 'Frame order (4×4)'}
              </div>
              <div className="grid grid-cols-1 gap-0.5 text-[10px] text-[#98a4be]">
                {rowLabels.map((rowText, rowIdx) => {
                  const rowStart = rowIdx * 4;
                  const rowEnd = rowStart + 3;
                  const isActive =
                    hoveredCell !== null &&
                    hoveredCell >= rowStart &&
                    hoveredCell <= rowEnd;
                  return (
                    <div
                      key={rowText}
                      className={isActive ? 'text-[#edf1fa]' : undefined}
                    >
                      {rowText}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}
      </div>

      <div className="flex items-center gap-2 pt-0.5">
        <button
          type="button"
          onClick={() => downloadSvg(svgData.svgText, `${item.name}.svg`)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium bg-[#252d3e] hover:bg-[#2f394e] text-[#e6ebf5] border border-[#343f57] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#68c958]"
        >
          <Download className="w-3.5 h-3.5 text-[#68c958]" aria-hidden="true" />
          Download SVG
        </button>
        <button
          type="button"
          onClick={() => onInspectSvg({ item, sheetCanvas, svgData })}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium bg-[#252d3e] hover:bg-[#2f394e] text-[#e6ebf5] border border-[#343f57] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ba3e3]"
        >
          <Palette className="w-3.5 h-3.5 text-[#4ba3e3]" aria-hidden="true" />
          Variations
        </button>
        <button
          type="button"
          onClick={() => downloadCanvas(sheetCanvas, `${item.name}.png`, 1)}
          title="Download 1× PNG fallback"
          className="inline-flex items-center justify-center px-2.5 py-2 rounded-md text-xs font-medium bg-[#1d2433] hover:bg-[#283145] text-[#98a4be] hover:text-white border border-[#2d374d] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          PNG
        </button>
      </div>
    </article>
  );
};
