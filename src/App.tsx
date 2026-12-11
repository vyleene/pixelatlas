import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Grid2X2,
  Layers,
  LayoutGrid,
  Monitor,
  Pause,
  Play,
} from 'lucide-react';
import { BackgroundsPage } from './components/BackgroundsPage';
import { IconsPage } from './components/IconsPage';
import { PreviewsPage } from './components/PreviewsPage';
import { SpriteCard, StageBackdrop } from './components/SpriteCard';
import { SvgInspectorModal } from './components/SvgInspectorModal';
import { HUMAN_SECTION } from './pixel/humans';
import { ICON_SECTIONS, TOTAL_ICON_COUNT } from './pixel/icons';
import { SvgExportResult } from './pixel/svgExport';
import { TOPDOWN_TEST_SECTION } from './pixel/topDownTest';
import {
  SpriteAssetDef,
  SpriteSectionDef,
  WORLD_SECTIONS,
} from './pixel/worldSuite';
import {
  downloadSectionsAsPngZip,
  downloadSectionsAsSvgZip,
} from './pixel/zipExport';

type AppPage = 'sheets' | 'previews' | 'icons' | 'backgrounds';

type CategoryFilter =
  | 'all'
  | 'sec-topdown-test'
  | 'sec-humans'
  | 'sec-terrain'
  | 'sec-vegetation'
  | 'sec-crops'
  | 'sec-resources'
  | 'sec-food'
  | 'sec-livestock'
  | 'sec-wildlife'
  | 'sec-buildings'
  | 'sec-fences-campfires';

interface InspectedAsset {
  item: SpriteAssetDef;
  sheetCanvas: HTMLCanvasElement;
  svgData: SvgExportResult;
}

function getInitialPage(): AppPage {
  if (typeof window !== 'undefined') {
    if (window.location.hash === '#previews') return 'previews';
    if (window.location.hash === '#icons') return 'icons';
    if (window.location.hash === '#backgrounds') return 'backgrounds';
  }
  return 'sheets';
}

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>(getInitialPage);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [fps, setFps] = useState<number>(12);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [frame, setFrame] = useState<number>(0);
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [backdrop, setBackdrop] = useState<StageBackdrop>('checker');
  const [inspected, setInspected] = useState<InspectedAsset | null>(null);
  const [zipBusyKey, setZipBusyKey] = useState<string | null>(null);

  const sheetRegistryRef = useRef<
    Map<string, { canvas: HTMLCanvasElement; svgText: string }>
  >(new Map());

  const registerSheet = useCallback(
    (name: string, canvas: HTMLCanvasElement, svgText: string) => {
      sheetRegistryRef.current.set(name, { canvas, svgText });
    },
    []
  );

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#previews') {
        setActivePage('previews');
      } else if (window.location.hash === '#icons') {
        setActivePage('icons');
      } else if (window.location.hash === '#backgrounds') {
        setActivePage('backgrounds');
      } else if (window.location.hash === '#sheets' || window.location.hash === '') {
        setActivePage('sheets');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const switchPage = useCallback((page: AppPage) => {
    setActivePage(page);
    if (typeof window !== 'undefined') {
      const targetHash =
        page === 'previews'
          ? '#previews'
          : page === 'icons'
          ? '#icons'
          : page === 'backgrounds'
          ? '#backgrounds'
          : '#sheets';
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const allSections = useMemo(
    () => [TOPDOWN_TEST_SECTION, HUMAN_SECTION, ...WORLD_SECTIONS],
    []
  );

  const visibleSections = useMemo(() => {
    if (activeCategory === 'all') return allSections;
    return allSections.filter((s) => s.id === activeCategory);
  }, [allSections, activeCategory]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const interval = 1000 / fps;

    const tick = (ts: number) => {
      if (ts - lastTs >= interval) {
        lastTs = ts;
        setFrame((prev) => (prev + 1) % 16);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, fps]);

  const handleSelectFrame = useCallback((nextFrame: number) => {
    setIsPlaying(false);
    setFrame(nextFrame);
  }, []);

  const handleDownloadAllSvgs = useCallback(async () => {
    if (zipBusyKey !== null) return;
    setZipBusyKey('all-svg');
    try {
      if (activePage === 'icons') {
        await downloadSectionsAsSvgZip(ICON_SECTIONS, {
          filename: 'pixelatlas-icons-all-svgs.zip',
          getCached: (name) => sheetRegistryRef.current.get(name),
        });
        return;
      }
      const scopeSlug =
        activeCategory === 'all'
          ? 'all'
          : (visibleSections[0]?.short ?? 'selected')
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-');
      await downloadSectionsAsSvgZip(visibleSections, {
        filename: `pixelatlas-${scopeSlug}-svgs.zip`,
        getCached: (name) => sheetRegistryRef.current.get(name),
      });
    } finally {
      setZipBusyKey(null);
    }
  }, [activePage, activeCategory, visibleSections, zipBusyKey]);

  const handleDownloadCategorySvgs = useCallback(
    async (section: SpriteSectionDef) => {
      if (zipBusyKey !== null) return;
      setZipBusyKey(`cat-${section.id}`);
      try {
        const slug = section.short.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        await downloadSectionsAsSvgZip([section], {
          filename: `pixelatlas-${slug}-svgs.zip`,
          getCached: (name) => sheetRegistryRef.current.get(name),
        });
      } finally {
        setZipBusyKey(null);
      }
    },
    [zipBusyKey]
  );

  const handleDownloadAllPngs = useCallback(
    async (scale: number) => {
      if (zipBusyKey !== null) return;
      setZipBusyKey('all-png');
      try {
        const scopeSlug =
          activeCategory === 'all'
            ? 'all'
            : (visibleSections[0]?.short ?? 'selected')
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-');
        await downloadSectionsAsPngZip(visibleSections, {
          filename: `pixelatlas-${scopeSlug}-pngs-${scale}x.zip`,
          scale,
          getCached: (name) => sheetRegistryRef.current.get(name),
        });
      } finally {
        setZipBusyKey(null);
      }
    },
    [activeCategory, visibleSections, zipBusyKey]
  );

  const totalSheetsCount = useMemo(
    () => allSections.reduce((acc, s) => acc + s.items.length, 0),
    [allSections]
  );

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: CategoryFilter
  ) => {
    e.preventDefault();
    setActivePage('sheets');
    setActiveCategory('all');
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${sectionId}`);
    }
    requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <div className="min-h-screen bg-[#131720] text-[#e6ebf5] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#131720]/95 backdrop-blur-sm border-b border-[#242b3d]">
        <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-5 shrink-0">
            <a
              href="#sheets"
              onClick={(e) => {
                e.preventDefault();
                setActiveCategory('all');
                switchPage('sheets');
              }}
              className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
            >
              PixelAtlas
            </a>

            {/* Page Switcher: Sprite Sheets vs Previews */}
            <div
              role="navigation"
              aria-label="Primary pages"
              className="flex items-center gap-1 p-1 bg-[#1b212e] border border-[#2b3347] rounded-md"
            >
              <button
                type="button"
                aria-current={activePage === 'sheets' ? 'page' : undefined}
                onClick={() => switchPage('sheets')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activePage === 'sheets'
                    ? 'bg-[#2a3347] text-white'
                    : 'text-[#98a4be] hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                Sprite Sheets
              </button>
              <button
                type="button"
                aria-current={activePage === 'previews' ? 'page' : undefined}
                onClick={() => switchPage('previews')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activePage === 'previews'
                    ? 'bg-[#2a3347] text-white'
                    : 'text-[#98a4be] hover:text-white'
                }`}
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                Previews
              </button>
              <button
                type="button"
                aria-current={activePage === 'icons' ? 'page' : undefined}
                onClick={() => switchPage('icons')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activePage === 'icons'
                    ? 'bg-[#2a3347] text-white'
                    : 'text-[#98a4be] hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                Icons
              </button>
              <button
                type="button"
                aria-current={activePage === 'backgrounds' ? 'page' : undefined}
                onClick={() => switchPage('backgrounds')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activePage === 'backgrounds'
                    ? 'bg-[#2a3347] text-white'
                    : 'text-[#98a4be] hover:text-white'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                Backgrounds
              </button>
            </div>
          </div>

          {activePage === 'sheets' && (
            <nav
              aria-label="Sprite categories"
              className="hidden xl:flex items-center gap-3.5 text-xs xl:text-[13px] font-medium text-[#98a4be]"
            >
              {allSections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={(e) => handleNavClick(e, sec.id as CategoryFilter)}
                  className="hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  {sec.short}
                </a>
              ))}
            </nav>
          )}

          {activePage !== 'backgrounds' && (
            <div className="shrink-0">
              <button
                type="button"
                disabled={zipBusyKey !== null}
                onClick={handleDownloadAllSvgs}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold bg-[#68c958] hover:bg-[#77d667] text-[#0e1a0c] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-wait focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#68c958]"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                {zipBusyKey === 'all-svg'
                  ? 'Zipping SVGs...'
                  : 'Download All SVGs (.zip)'}
              </button>
            </div>
          )}
        </div>
      </header>

      <main id="top" className="max-w-[1440px] w-full mx-auto px-6 py-8 flex-1">
        {/* Intro & Workspace Controls */}
        <section className="mb-8">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
                {activePage === 'previews'
                  ? 'Kinfield Interactive Sprite Previews & Comparisons'
                  : activePage === 'icons'
                  ? 'Kinfield 16×16 Entity & Inventory Icons'
                  : activePage === 'backgrounds'
                  ? 'Animated 1920×1080 Pixel-Art Coastal Background'
                  : 'WorldBox-Inspired 2D Pixel Art & 4×4 SVG Sprite Suite'}
              </h1>
              <p className="mt-2 text-sm text-[#98a4be] max-w-2xl leading-relaxed">
                {activePage === 'previews'
                  ? 'Side-by-side native scale, handoff alignment, tool grip, carry-walk, and one-shot action previews separated from the sprite sheet catalog.'
                  : activePage === 'icons'
                  ? 'Crisp 16×16 entity-spawn UI icons featuring character and animal head icons for settlers, livestock, and wildlife alongside trees, crops, resources, structures, and biomes.'
                  : activePage === 'backgrounds'
                  ? '16:9 coastal peninsula backdrop at native 1920×1080 resolution with rolling ocean swells, lapping cove surf, sea-stack foam rings, swaying coastal trees, drifting leaves, wind streaks, cloud shadows, and soaring seabirds.'
                  : 'Crisp pixel-art 4×4 sprite sheets exported as palette-driven SVG files with embedded CSS custom properties and multi-color theme classes inside a single file.'}
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#98a4be] font-mono-tabular">
              <span>
                {activePage === 'icons'
                  ? `${TOTAL_ICON_COUNT} entity icons`
                  : activePage === 'backgrounds'
                  ? '1920×1080 (16:9)'
                  : `${totalSheetsCount} sprite sheets`}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {activePage === 'backgrounds' ? '480×270 @ 4× crisp pixel' : 'CSS-variable SVGs'}
              </span>
            </div>
          </div>

          {/* Interactive Workspace Toolbar */}
          {activePage !== 'backgrounds' && (
          <div className="bg-[#1b212e] border border-[#2b3347] rounded-lg p-3 flex flex-wrap items-center justify-between gap-4">
            {activePage === 'sheets' ? (
              <div
                role="tablist"
                aria-label="Filter sprite sections"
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
                  All ({totalSheetsCount})
                </button>
                {allSections.map((sec) => {
                  const active = activeCategory === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(sec.id as CategoryFilter)}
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
            ) : activePage === 'icons' ? (
              <div className="text-xs text-[#98a4be] px-1">
                Stage backdrop preview for 16×16 entity &amp; UI icons
              </div>
            ) : (
              <div className="text-xs text-[#98a4be] px-1">
                Synchronized timeline &amp; stage backdrop controls for preview
                panels
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              {activePage !== 'icons' && (
                <>
                  <div className="flex items-center gap-1 bg-[#131720] border border-[#262e40] rounded-md p-1">
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setFrame((f) => (f + 15) % 16);
                      }}
                      title="Previous frame"
                      aria-label="Previous frame"
                      className="p-1.5 rounded text-[#98a4be] hover:text-white hover:bg-[#252d3e] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium text-white bg-[#252d3e] hover:bg-[#313c52] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setFrame((f) => (f + 1) % 16);
                      }}
                      title="Next frame"
                      aria-label="Next frame"
                      className="p-1.5 rounded text-[#98a4be] hover:text-white hover:bg-[#252d3e] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-2 text-xs font-mono-tabular text-[#98a4be]">
                      {String(frame + 1).padStart(2, '0')}/16
                    </span>
                  </div>

                  <label className="flex items-center gap-2 bg-[#131720] border border-[#262e40] rounded-md px-3 py-1.5 text-xs text-[#98a4be]">
                    <span className="whitespace-nowrap">FPS</span>
                    <input
                      type="range"
                      min={4}
                      max={20}
                      value={fps}
                      onChange={(e) => setFps(Number(e.target.value))}
                      className="w-20 accent-[#4ba3e3] cursor-pointer"
                    />
                    <span className="font-mono-tabular text-white w-5 text-right">
                      {fps}
                    </span>
                  </label>
                </>
              )}

              {activePage === 'sheets' && (
                <button
                  type="button"
                  aria-pressed={showGrid}
                  onClick={() => setShowGrid((g) => !g)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    showGrid
                      ? 'bg-[#252d3e] text-white border-[#3e4b66]'
                      : 'bg-[#131720] text-[#98a4be] border-[#262e40] hover:text-white'
                  }`}
                >
                  <Grid2X2 className="w-3.5 h-3.5" aria-hidden="true" />
                  4×4 Grid
                </button>
              )}

              <div className="flex items-center gap-1 p-1 bg-[#131720] border border-[#262e40] rounded-md">
                {(['checker', 'grass', 'sand', 'snow'] as StageBackdrop[]).map(
                  (bg) => (
                    <button
                      key={bg}
                      type="button"
                      onClick={() => setBackdrop(bg)}
                      className={`px-2.5 py-1 text-xs font-medium rounded capitalize transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        backdrop === bg
                          ? 'bg-[#2a3347] text-white'
                          : 'text-[#98a4be] hover:text-white'
                      }`}
                    >
                      {bg}
                    </button>
                  )
                )}
              </div>

              {activePage === 'sheets' && (
                <button
                  type="button"
                  disabled={zipBusyKey !== null}
                  onClick={() => handleDownloadAllPngs(4)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold bg-[#4ba3e3] hover:bg-[#5eb3f0] text-[#081724] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  {zipBusyKey === 'all-png'
                    ? 'Zipping PNGs...'
                    : 'Download All 4× PNGs (.zip)'}
                </button>
              )}
            </div>
          </div>
          )}
        </section>

        {activePage === 'previews' ? (
          <PreviewsPage
            allSections={allSections}
            frame={frame}
            backdrop={backdrop}
          />
        ) : activePage === 'icons' ? (
          <IconsPage backdrop={backdrop} onInspectSvg={setInspected} />
        ) : activePage === 'backgrounds' ? (
          <BackgroundsPage />
        ) : (
          /* Sprite Sheets Catalog */
          <div className="space-y-12">
            {visibleSections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-20"
              >
                <div className="pb-3 mb-5 border-b border-[#252c3d] flex flex-wrap items-center justify-between gap-3">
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
                      {section.items.length} sheets
                    </span>
                    <button
                      type="button"
                      disabled={zipBusyKey !== null}
                      onClick={() => handleDownloadCategorySvgs(section)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#1b212e] hover:bg-[#252d3e] text-[#dce7ff] border border-[#2f394f] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 disabled:cursor-wait"
                    >
                      <Download
                        className="w-3.5 h-3.5 text-[#68c958]"
                        aria-hidden="true"
                      />
                      {zipBusyKey === `cat-${section.id}`
                        ? 'Zipping...'
                        : `Download All ${section.short} (.zip)`}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {section.items.map((item) => (
                    <SpriteCard
                      key={item.name}
                      item={item}
                      sheetKey="static"
                      frame={frame}
                      showGrid={showGrid}
                      backdrop={backdrop}
                      onSelectFrame={handleSelectFrame}
                      onInspectSvg={setInspected}
                      onSheetReady={registerSheet}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      {inspected && (
        <SvgInspectorModal
          item={inspected.item}
          sheetCanvas={inspected.sheetCanvas}
          svgData={inspected.svgData}
          frame={frame}
          backdrop={backdrop}
          onClose={() => setInspected(null)}
        />
      )}
    </div>
  );
}
