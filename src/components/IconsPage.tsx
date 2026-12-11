import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Palette, Search, X } from 'lucide-react';
import { downloadCanvas } from '../pixel/core';
import { ICON_SECTIONS, TOTAL_ICON_COUNT } from '../pixel/icons';
import { SvgExportResult, canvasToSvg, downloadSvg } from '../pixel/svgExport';
import { SpriteAssetDef, SpriteSectionDef } from '../pixel/worldSuite';
import {
  downloadSectionsAsPngZip,
  downloadSectionsAsSvgZip,
} from '../pixel/zipExport';
import { StageBackdrop } from './SpriteCard';

type IconZoom = 2 | 3 | 4;

interface IconsPageProps {
  backdrop: StageBackdrop;
  onInspectSvg: (payload: {
    item: SpriteAssetDef;
    sheetCanvas: HTMLCanvasElement;
    svgData: SvgExportResult;
  }) => void;
}

interface IconTileProps {
  item: SpriteAssetDef;
  backdrop: StageBackdrop;
  zoom: IconZoom;
  onInspectSvg: IconsPageProps['onInspectSvg'];
  onReady: (name: string, canvas: HTMLCanvasElement, svgText: string) => void;
}

const IconTile: React.FC<IconTileProps> = ({
  item,
  backdrop,
  zoom,
  onInspectSvg,
  onReady,
}) => {
  const previewRef = useRef<HTMLCanvasElement | null>(null);
  const nativeRef = useRef<HTMLCanvasElement | null>(null);

  const canvas = useMemo(() => item.fn(0, 0, 0), [item]);
  const svgData = useMemo(
    () => canvasToSvg(canvas, item.name),
    [canvas, item.name]
  );

  useEffect(() => {
    onReady(item.name, canvas, svgData.svgText);
  }, [item.name, canvas, svgData.svgText, onReady]);

  useEffect(() => {
    for (const target of [previewRef.current, nativeRef.current]) {
      if (!target) continue;
      const ctx = target.getContext('2d');
      if (!ctx) continue;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(canvas, 0, 0);
    }
  }, [canvas]);

  const stageClass =
    backdrop === 'grass'
      ? 'grass-stage'
      : backdrop === 'sand'
      ? 'sand-stage'
      : backdrop === 'snow'
      ? 'snow-stage'
      : 'checker-stage';

  const scaledPx = canvas.width * zoom;

  return (
    <article className="bg-[#1b212e] border border-[#2b3347] rounded-lg p-3 flex flex-col gap-2.5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3
            className="text-xs font-semibold text-[#edf1fa] tracking-tight truncate"
            title={item.label}
          >
            {item.label}
          </h3>
          <div className="text-[11px] text-[#8d99b3] font-mono-tabular truncate">
            {item.name}
          </div>
        </div>
        <span className="text-[10px] text-[#8d99b3] font-mono-tabular whitespace-nowrap shrink-0">
          {svgData.variables.length} colors
        </span>
      </div>

      <div
        className={`${stageClass} rounded-md border border-[#283044] px-3 py-3 flex items-center justify-center gap-4 min-h-[88px]`}
      >
        <div className="flex flex-col items-center gap-1">
          <canvas
            ref={previewRef}
            width={canvas.width}
            height={canvas.height}
            style={{ width: scaledPx, height: scaledPx }}
            className="pixel-canvas block"
          />
          <span className="text-[10px] text-[#9aa6be] font-mono-tabular">
            {zoom}×
          </span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <canvas
            ref={nativeRef}
            width={canvas.width}
            height={canvas.height}
            style={{ width: canvas.width, height: canvas.height }}
            className="pixel-canvas block"
          />
          <span className="text-[10px] text-[#9aa6be] font-mono-tabular">
            1×
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 pt-0.5">
        <button
          type="button"
          onClick={() => downloadSvg(svgData.svgText, `${item.name}.svg`)}
          className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded text-[11px] font-medium bg-[#252d3e] hover:bg-[#2f394e] text-[#e6ebf5] border border-[#343f57] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3 h-3 text-[#68c958]" aria-hidden="true" />
          SVG
        </button>
        <button
          type="button"
          onClick={() =>
            onInspectSvg({ item, sheetCanvas: canvas, svgData })
          }
          title="Inspect SVG & palette"
          aria-label={`Inspect ${item.label} SVG`}
          className="inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded text-[11px] font-medium bg-[#252d3e] hover:bg-[#2f394e] text-[#e6ebf5] border border-[#343f57] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Palette className="w-3 h-3 text-[#4ba3e3]" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => downloadCanvas(canvas, `${item.name}.png`, 4)}
          title="Download 4× PNG (64×64)"
          className="inline-flex items-center justify-center px-2 py-1.5 rounded text-[11px] font-medium bg-[#1d2433] hover:bg-[#283145] text-[#98a4be] hover:text-white border border-[#2d374d] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          PNG
        </button>
      </div>
    </article>
  );
};

export const IconsPage: React.FC<IconsPageProps> = ({
  backdrop,
  onInspectSvg,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [zoom, setZoom] = useState<IconZoom>(3);
  const [zipBusyKey, setZipBusyKey] = useState<string | null>(null);

  const iconRegistryRef = useRef<
    Map<string, { canvas: HTMLCanvasElement; svgText: string }>
  >(new Map());

  const registerIcon = useCallback(
    (name: string, canvas: HTMLCanvasElement, svgText: string) => {
      iconRegistryRef.current.set(name, { canvas, svgText });
    },
    []
  );

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ICON_SECTIONS.filter(
      (sec) => activeCategory === 'all' || sec.id === activeCategory
    )
      .map((sec) => {
        if (!q) return sec;
        const items = sec.items.filter(
          (item) =>
            item.label.toLowerCase().includes(q) ||
            item.name.toLowerCase().includes(q) ||
            sec.short.toLowerCase().includes(q) ||
            sec.title.toLowerCase().includes(q)
        );
        return { ...sec, items };
      })
      .filter((sec) => sec.items.length > 0);
  }, [activeCategory, searchQuery]);

  const visibleCount = useMemo(
    () => filteredSections.reduce((sum, s) => sum + s.items.length, 0),
    [filteredSections]
  );

  const handleDownloadVisibleSvgs = useCallback(async () => {
    if (zipBusyKey !== null || filteredSections.length === 0) return;
    setZipBusyKey('icons-svg');
    try {
      const slug =
        activeCategory === 'all'
          ? 'all'
          : (filteredSections[0]?.short ?? 'selected')
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-');
      await downloadSectionsAsSvgZip(filteredSections, {
        filename: `pixelatlas-icons-${slug}-svgs.zip`,
        getCached: (name) => iconRegistryRef.current.get(name),
      });
    } finally {
      setZipBusyKey(null);
    }
  }, [activeCategory, filteredSections, zipBusyKey]);

  const handleDownloadVisiblePngs = useCallback(async () => {
    if (zipBusyKey !== null || filteredSections.length === 0) return;
    setZipBusyKey('icons-png');
    try {
      const slug =
        activeCategory === 'all'
          ? 'all'
          : (filteredSections[0]?.short ?? 'selected')
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-');
      await downloadSectionsAsPngZip(filteredSections, {
        filename: `pixelatlas-icons-${slug}-pngs-4x.zip`,
        scale: 4,
        getCached: (name) => iconRegistryRef.current.get(name),
      });
    } finally {
      setZipBusyKey(null);
    }
  }, [activeCategory, filteredSections, zipBusyKey]);

  const handleDownloadSectionSvgs = useCallback(
    async (section: SpriteSectionDef) => {
      if (zipBusyKey !== null) return;
      setZipBusyKey(`sec-${section.id}`);
      try {
        const slug = section.short.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        await downloadSectionsAsSvgZip([section], {
          filename: `pixelatlas-icons-${slug}-svgs.zip`,
          getCached: (name) => iconRegistryRef.current.get(name),
        });
      } finally {
        setZipBusyKey(null);
      }
    },
    [zipBusyKey]
  );

  return (
    <div className="space-y-8">
      {/* Filter, Search, Zoom & Batch Export Toolbar */}
      <div className="bg-[#1b212e] border border-[#2b3347] rounded-lg p-3 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter icon categories"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#131720] rounded-md border border-[#262e40]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#2a3347] text-white'
                  : 'text-[#98a4be] hover:text-white'
              }`}
            >
              All ({TOTAL_ICON_COUNT})
            </button>
            {ICON_SECTIONS.map((sec) => {
              const active = activeCategory === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(sec.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  {sec.short} ({sec.items.length})
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1 p-1 bg-[#131720] border border-[#262e40] rounded-md">
              {([2, 3, 4] as IconZoom[]).map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => setZoom(z)}
                  className={`px-2 py-1 text-xs font-mono-tabular rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    zoom === z
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  {z}×
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={zipBusyKey !== null || visibleCount === 0}
              onClick={handleDownloadVisibleSvgs}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold bg-[#68c958] hover:bg-[#77d667] text-[#0e1a0c] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              {zipBusyKey === 'icons-svg'
                ? 'Zipping SVGs...'
                : 'Download Icons SVGs (.zip)'}
            </button>

            <button
              type="button"
              disabled={zipBusyKey !== null || visibleCount === 0}
              onClick={handleDownloadVisiblePngs}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold bg-[#4ba3e3] hover:bg-[#5eb3f0] text-[#081724] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              {zipBusyKey === 'icons-png'
                ? 'Zipping PNGs...'
                : 'Download 4× PNGs (.zip)'}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-[#252c3d]">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search
              className="w-3.5 h-3.5 text-[#8d99b3] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search entity icons (e.g. fox, oak, settler, thatch, wheat)..."
              aria-label="Search entity icons"
              className="w-full bg-[#131720] border border-[#262e40] focus:border-[#4ba3e3] rounded-md pl-8 pr-8 py-1.5 text-xs text-[#e6ebf5] placeholder:text-[#79849e] outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-[#8d99b3] hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="text-xs text-[#94a0b8] font-mono-tabular">
            Showing {visibleCount} of {TOTAL_ICON_COUNT} icons · 16×16 UI grid
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredSections.length === 0 ? (
        <div className="bg-[#1b212e] border border-[#2b3347] rounded-lg p-10 text-center space-y-3">
          <p className="text-sm font-medium text-[#edf1fa]">
            No entity icons match &ldquo;{searchQuery.trim()}&rdquo;
          </p>
          <p className="text-xs text-[#94a0b8]">
            Try clearing your search or switching back to All categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-medium bg-[#252d3e] hover:bg-[#313c52] text-white border border-[#343f57] transition-colors cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {filteredSections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-20"
            >
              <div className="pb-3 mb-4 border-b border-[#252c3d] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-[#d7e6ff] tracking-tight">
                    {section.title}
                  </h2>
                  {section.description && (
                    <p className="mt-1 text-xs text-[#98a4be]">
                      {section.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs text-[#94a0b8] font-mono-tabular">
                    {section.items.length} icons
                  </span>
                  <button
                    type="button"
                    disabled={zipBusyKey !== null}
                    onClick={() => handleDownloadSectionSvgs(section)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#1b212e] hover:bg-[#252d3e] text-[#dce7ff] border border-[#2f394f] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                  >
                    <Download
                      className="w-3.5 h-3.5 text-[#68c958]"
                      aria-hidden="true"
                    />
                    {zipBusyKey === `sec-${section.id}`
                      ? 'Zipping...'
                      : `Download ${section.short} (.zip)`}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                {section.items.map((item) => (
                  <IconTile
                    key={item.name}
                    item={item}
                    backdrop={backdrop}
                    zoom={zoom}
                    onInspectSvg={onInspectSvg}
                    onReady={registerIcon}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
