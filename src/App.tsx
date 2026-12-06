import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Grid2X2,
  Pause,
  Play,
} from 'lucide-react';
import { HumanCustomizer } from './components/HumanCustomizer';
import { SpriteCard, StageBackdrop } from './components/SpriteCard';
import { SvgInspectorModal } from './components/SvgInspectorModal';
import { TerraceReviewPass } from './components/TerraceReviewPass';
import {
  DEFAULT_HUMAN_APPEARANCE,
  HumanAppearance,
  HumanArchetype,
  drawHumanFrame,
} from './pixel/humans';
import { SvgExportResult } from './pixel/svgExport';
import {
  downloadSectionsAsPngZip,
  downloadSectionsAsSvgZip,
} from './pixel/zipExport';
import {
  SpriteAssetDef,
  SpriteSectionDef,
  WORLD_SECTIONS,
} from './pixel/worldSuite';

type CategoryFilter =
  | 'all'
  | 'sec-humans'
  | 'sec-terrain'
  | 'sec-vegetation'
  | 'sec-ambiance'
  | 'sec-weather'
  | 'sec-buildings'
  | 'sec-crops'
  | 'sec-resources'
  | 'sec-food'
  | 'sec-livestock'
  | 'sec-wildlife';

interface InspectedAsset {
  item: SpriteAssetDef;
  sheetCanvas: HTMLCanvasElement;
  svgData: SvgExportResult;
}

export default function App() {
  const [appearance, setAppearance] = useState<HumanAppearance>(
    DEFAULT_HUMAN_APPEARANCE
  );
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [fps, setFps] = useState<number>(10);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });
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

  const humanArchetypeByName: Record<string, HumanArchetype> = useMemo(
    () => ({
      human_male_idle_4x4: 'male',
      human_male_walk_4x4: 'male',
      human_male_run_4x4: 'male',
      human_male_build_4x4: 'male',
      human_male_chop_4x4: 'male',
      human_male_gather_4x4: 'male',
      human_male_rest_4x4: 'male',
      human_male_recover_4x4: 'male',
      human_female_idle_4x4: 'female',
      human_female_walk_4x4: 'female',
      human_female_run_4x4: 'female',
      human_female_build_4x4: 'female',
      human_female_chop_4x4: 'female',
      human_female_gather_4x4: 'female',
      human_female_rest_4x4: 'female',
      human_female_recover_4x4: 'female',
      human_boy_idle_4x4: 'child_male',
      human_boy_walk_4x4: 'child_male',
      human_boy_run_4x4: 'child_male',
      human_boy_rest_4x4: 'child_male',
      human_girl_idle_4x4: 'child_female',
      human_girl_walk_4x4: 'child_female',
      human_girl_run_4x4: 'child_female',
      human_girl_rest_4x4: 'child_female',
      human_elder_male_idle_4x4: 'elder_male',
      human_elder_male_walk_4x4: 'elder_male',
      human_elder_male_run_4x4: 'elder_male',
      human_elder_male_rest_4x4: 'elder_male',
      human_elder_female_idle_4x4: 'elder_female',
      human_elder_female_walk_4x4: 'elder_female',
      human_elder_female_run_4x4: 'elder_female',
      human_elder_female_rest_4x4: 'elder_female',
    }),
    []
  );

  const humanSection: SpriteSectionDef = useMemo(() => {
    return {
      id: 'sec-humans',
      short: 'Humans',
      title: 'Humans — Adults, Children & Elders (Male & Female)',
      description:
        '24×24 Terraria-inspired pixel humans with idle, walk, dust-kicking run, seated resting, plus adult building, synced tree chopping, gathering, and camp recovery animations exported as multi-palette SVG files.',
      items: [
        {
          name: 'human_male_idle_4x4',
          label: 'Adult Male — Idle Cycle (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('male', 'idle', i, appearance),
        },
        {
          name: 'human_male_walk_4x4',
          label: 'Adult Male — Walk Cycle (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('male', 'walk', i, appearance),
        },
        {
          name: 'human_male_run_4x4',
          label: 'Adult Male — Run Cycle (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('male', 'run', i, appearance),
        },
        {
          name: 'human_male_build_4x4',
          label: 'Adult Male — Building / Hammering (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('male', 'build', i, appearance),
        },
        {
          name: 'human_male_chop_4x4',
          label: 'Adult Male — Chopping Tree (Synced 4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('male', 'chop', i, appearance),
        },
        {
          name: 'human_male_gather_4x4',
          label: 'Adult Male — Gathering / Foraging (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('male', 'gather', i, appearance),
        },
        {
          name: 'human_male_rest_4x4',
          label: 'Adult Male — Resting Seated (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('male', 'rest', i, appearance),
        },
        {
          name: 'human_male_recover_4x4',
          label: 'Adult Male — Camp Recovery (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('male', 'recover', i, appearance),
        },
        {
          name: 'human_female_idle_4x4',
          label: 'Adult Female — Idle Cycle (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('female', 'idle', i, appearance),
        },
        {
          name: 'human_female_walk_4x4',
          label: 'Adult Female — Walk Cycle (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('female', 'walk', i, appearance),
        },
        {
          name: 'human_female_run_4x4',
          label: 'Adult Female — Run Cycle (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('female', 'run', i, appearance),
        },
        {
          name: 'human_female_build_4x4',
          label: 'Adult Female — Building / Hammering (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('female', 'build', i, appearance),
        },
        {
          name: 'human_female_chop_4x4',
          label: 'Adult Female — Chopping Tree (Synced 4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('female', 'chop', i, appearance),
        },
        {
          name: 'human_female_gather_4x4',
          label: 'Adult Female — Gathering / Foraging (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('female', 'gather', i, appearance),
        },
        {
          name: 'human_female_rest_4x4',
          label: 'Adult Female — Resting Seated (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('female', 'rest', i, appearance),
        },
        {
          name: 'human_female_recover_4x4',
          label: 'Adult Female — Camp Recovery (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('female', 'recover', i, appearance),
        },
        {
          name: 'human_boy_idle_4x4',
          label: 'Child Boy — Idle Cycle (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('child_male', 'idle', i, appearance),
        },
        {
          name: 'human_boy_walk_4x4',
          label: 'Child Boy — Walk Cycle (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('child_male', 'walk', i, appearance),
        },
        {
          name: 'human_boy_run_4x4',
          label: 'Child Boy — Run Cycle (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('child_male', 'run', i, appearance),
        },
        {
          name: 'human_boy_rest_4x4',
          label: 'Child Boy — Resting Seated (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('child_male', 'rest', i, appearance),
        },
        {
          name: 'human_girl_idle_4x4',
          label: 'Child Girl — Idle Cycle (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('child_female', 'idle', i, appearance),
        },
        {
          name: 'human_girl_walk_4x4',
          label: 'Child Girl — Walk Cycle (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('child_female', 'walk', i, appearance),
        },
        {
          name: 'human_girl_run_4x4',
          label: 'Child Girl — Run Cycle (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('child_female', 'run', i, appearance),
        },
        {
          name: 'human_girl_rest_4x4',
          label: 'Child Girl — Resting Seated (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('child_female', 'rest', i, appearance),
        },
        {
          name: 'human_elder_male_idle_4x4',
          label: 'Elder Male — Idle Cycle (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('elder_male', 'idle', i, appearance),
        },
        {
          name: 'human_elder_male_walk_4x4',
          label: 'Elder Male — Walk Cycle (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('elder_male', 'walk', i, appearance),
        },
        {
          name: 'human_elder_male_run_4x4',
          label: 'Elder Male — Brisk Hurry (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('elder_male', 'run', i, appearance),
        },
        {
          name: 'human_elder_male_rest_4x4',
          label: 'Elder Male — Resting Seated (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('elder_male', 'rest', i, appearance),
        },
        {
          name: 'human_elder_female_idle_4x4',
          label: 'Elder Female — Idle Cycle (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('elder_female', 'idle', i, appearance),
        },
        {
          name: 'human_elder_female_walk_4x4',
          label: 'Elder Female — Walk Cycle (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('elder_female', 'walk', i, appearance),
        },
        {
          name: 'human_elder_female_run_4x4',
          label: 'Elder Female — Brisk Hurry (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('elder_female', 'run', i, appearance),
        },
        {
          name: 'human_elder_female_rest_4x4',
          label: 'Elder Female — Resting Seated (4×4)',
          cellW: 24,
          cellH: 24,
          animated: true,
          fn: (i) => drawHumanFrame('elder_female', 'rest', i, appearance),
        },
      ],
    };
  }, [appearance]);

  const allSections = useMemo(
    () => [humanSection, ...WORLD_SECTIONS],
    [humanSection]
  );

  const visibleSections = useMemo(() => {
    if (activeCategory === 'all') return allSections;
    return allSections.filter((s) => s.id === activeCategory);
  }, [allSections, activeCategory]);

  const humanSheetKey = `${appearance.skinId}-${appearance.hairId}-${appearance.outfitId}`;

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

  const getHumanContextForItem = useCallback(
    (sectionId: string, itemName: string) => {
      if (sectionId !== 'sec-humans') return undefined;
      return {
        archetype: humanArchetypeByName[itemName] ?? 'male',
        appearance,
      };
    },
    [humanArchetypeByName, appearance]
  );

  const handleDownloadAllSvgs = useCallback(async () => {
    if (zipBusyKey !== null) return;
    setZipBusyKey('all-svg');
    try {
      const scopeSlug =
        activeCategory === 'all'
          ? 'all'
          : (visibleSections[0]?.short ?? 'selected')
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-');
      await downloadSectionsAsSvgZip(visibleSections, {
        filename: `pixelatlas-${scopeSlug}-svgs.zip`,
        getCached: (name) => sheetRegistryRef.current.get(name),
        getHumanContext: getHumanContextForItem,
      });
    } finally {
      setZipBusyKey(null);
    }
  }, [activeCategory, getHumanContextForItem, visibleSections, zipBusyKey]);

  const handleDownloadCategorySvgs = useCallback(
    async (section: SpriteSectionDef) => {
      if (zipBusyKey !== null) return;
      setZipBusyKey(`cat-${section.id}`);
      try {
        const slug = section.short.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        await downloadSectionsAsSvgZip([section], {
          filename: `pixelatlas-${slug}-svgs.zip`,
          getCached: (name) => sheetRegistryRef.current.get(name),
          getHumanContext: getHumanContextForItem,
        });
      } finally {
        setZipBusyKey(null);
      }
    },
    [getHumanContextForItem, zipBusyKey]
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
    setActiveCategory('all');
    requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <div className="min-h-screen bg-[#131720] text-[#e6ebf5] flex flex-col">
      {/* Top Bar: 3-zone contract */}
      <header className="sticky top-0 z-30 bg-[#131720]/95 backdrop-blur-sm border-b border-[#242b3d]">
        <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveCategory('all');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            PixelAtlas
          </a>

          <nav
            aria-label="Sprite categories"
            className="hidden xl:flex items-center gap-4 text-xs xl:text-[13px] font-medium text-[#98a4be]"
          >
            <a
              href="#sec-humans"
              onClick={(e) => handleNavClick(e, 'sec-humans')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Humans
            </a>
            <a
              href="#sec-terrain"
              onClick={(e) => handleNavClick(e, 'sec-terrain')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Terrain
            </a>
            <a
              href="#sec-vegetation"
              onClick={(e) => handleNavClick(e, 'sec-vegetation')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Vegetation
            </a>
            <a
              href="#sec-ambiance"
              onClick={(e) => handleNavClick(e, 'sec-ambiance')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Ambiance
            </a>
            <a
              href="#sec-weather"
              onClick={(e) => handleNavClick(e, 'sec-weather')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Weather
            </a>
            <a
              href="#sec-buildings"
              onClick={(e) => handleNavClick(e, 'sec-buildings')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Buildings
            </a>
            <a
              href="#sec-crops"
              onClick={(e) => handleNavClick(e, 'sec-crops')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Crops
            </a>
            <a
              href="#sec-resources"
              onClick={(e) => handleNavClick(e, 'sec-resources')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Resources
            </a>
            <a
              href="#sec-food"
              onClick={(e) => handleNavClick(e, 'sec-food')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Food
            </a>
            <a
              href="#sec-livestock"
              onClick={(e) => handleNavClick(e, 'sec-livestock')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Livestock
            </a>
            <a
              href="#sec-wildlife"
              onClick={(e) => handleNavClick(e, 'sec-wildlife')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Wildlife
            </a>
          </nav>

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
        </div>
      </header>

      <main id="top" className="max-w-[1440px] w-full mx-auto px-6 py-8 flex-1">
        {/* Intro & Workspace Controls */}
        <section className="mb-8">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
                WorldBox-Inspired 2D Pixel Art &amp; 4×4 SVG Sprite Suite
              </h1>
              <p className="mt-2 text-sm text-[#98a4be] max-w-2xl leading-relaxed">
                Crisp pixel-art 4×4 sprite sheets exported as palette-driven SVG
                files with embedded CSS custom properties and multi-color theme
                classes inside a single file.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#98a4be] font-mono-tabular">
              <span>{totalSheetsCount} sprite sheets</span>
              <span aria-hidden="true">·</span>
              <span>CSS-variable SVGs</span>
            </div>
          </div>

          {/* Interactive Workspace Toolbar */}
          <div className="bg-[#1b212e] border border-[#2b3347] rounded-lg p-3 flex flex-wrap items-center justify-between gap-4">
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

            <div className="flex flex-wrap items-center gap-3">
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

              <div className="flex items-center gap-1 p-1 bg-[#131720] border border-[#262e40] rounded-md">
                {(['checker', 'grass', 'sand', 'snow'] as StageBackdrop[]).map((bg) => (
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
                ))}
              </div>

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
            </div>
          </div>
        </section>

        {/* Sprite Sections */}
        <div className="space-y-12">
          {visibleSections.map((section) => {
            const isHumans = section.id === 'sec-humans';
            const isTerrain = section.id === 'sec-terrain';
            return (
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

                {isHumans && (
                  <HumanCustomizer
                    appearance={appearance}
                    onChange={setAppearance}
                  />
                )}

                {isTerrain && <TerraceReviewPass />}

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {section.items.map((item) => (
                    <SpriteCard
                      key={item.name}
                      item={item}
                      sheetKey={isHumans ? humanSheetKey : 'static'}
                      humanContext={
                        isHumans
                          ? {
                              archetype:
                                humanArchetypeByName[item.name] ?? 'male',
                              appearance,
                            }
                          : undefined
                      }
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
            );
          })}
        </div>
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
