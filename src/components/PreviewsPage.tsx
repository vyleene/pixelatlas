import React, { useMemo, useState } from 'react';
import { SpriteSectionDef } from '../pixel/worldSuite';
import { ActionBatchPreview } from './ActionBatchPreview';
import { CarryWalkPreview } from './CarryWalkPreview';
import { ChopComparisonStrip } from './ChopComparisonStrip';
import { CivilizationBatchPreview } from './CivilizationBatchPreview';
import { ConstructionBatchPreview } from './ConstructionBatchPreview';
import { HumanComparisonStrip } from './HumanComparisonStrip';
import { HuntCapturePreview } from './HuntCapturePreview';
import { ItemPackPreview } from './ItemPackPreview';
import { JuvenileComparisonStrip } from './JuvenileComparisonStrip';
import { LifecycleBatchPreview } from './LifecycleBatchPreview';
import { SettlementBatchPreview } from './SettlementBatchPreview';
import { SettlementPathPreview } from './SettlementPathPreview';
import { StageBackdrop } from './SpriteCard';
import { TerraceReviewPass } from './TerraceReviewPass';
import { TilledSoilPreview } from './TilledSoilPreview';

type PreviewGroup =
  | 'all'
  | 'humans'
  | 'civilization'
  | 'trees'
  | 'animals'
  | 'terrain';

interface PreviewsPageProps {
  allSections: SpriteSectionDef[];
  frame: number;
  backdrop: StageBackdrop;
}

const PREVIEW_TABS: Array<{ id: PreviewGroup; label: string }> = [
  { id: 'all', label: 'All Previews' },
  { id: 'humans', label: 'Humans & Lifecycle' },
  { id: 'civilization', label: 'Items & Construction' },
  { id: 'trees', label: 'Tree Chop & Fall' },
  { id: 'animals', label: 'Juvenile Animals' },
  { id: 'terrain', label: 'Terrain' },
];

export const PreviewsPage: React.FC<PreviewsPageProps> = ({
  allSections,
  frame,
  backdrop,
}) => {
  const [group, setGroup] = useState<PreviewGroup>('all');

  const { humansSection, livestockSection, wildlifeSection } = useMemo(() => {
    const byId = new Map(allSections.map((s) => [s.id, s]));
    return {
      humansSection: byId.get('sec-humans'),
      livestockSection: byId.get('sec-livestock'),
      wildlifeSection: byId.get('sec-wildlife'),
    };
  }, [allSections]);

  const show = (target: Exclude<PreviewGroup, 'all'>) =>
    group === 'all' || group === target;

  return (
    <div className="space-y-10">
      <div className="bg-[#1b212e] border border-[#2b3347] rounded-lg p-3 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter interactive previews"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#131720] rounded-md border border-[#262e40]"
        >
          {PREVIEW_TABS.map((tab) => {
            const active = group === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setGroup(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#2a3347] text-white'
                    : 'text-[#98a4be] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-[#94a0b8]">
          Interactive native-scale &amp; synchronized sprite previews
        </span>
      </div>

      {show('humans') && (
        <section className="space-y-4">
          <div className="pb-2 border-b border-[#252c3d]">
            <h2 className="text-lg font-semibold text-[#d7e6ff] tracking-tight">
              Human Actions, Carry Walk &amp; Lifecycle Comparisons
            </h2>
            <p className="mt-1 text-xs text-[#98a4be]">
              Craft, forage, stone pickup, 10 FPS carry walk with attached wood
              bundle, child/adult/elder proportions, and hunt capture previews.
            </p>
          </div>
          <ActionBatchPreview backdrop={backdrop} />
          <CarryWalkPreview backdrop={backdrop} />
          <LifecycleBatchPreview frame={frame} backdrop={backdrop} />
          {humansSection && (
            <HumanComparisonStrip
              section={humansSection}
              frame={frame}
              backdrop={backdrop}
            />
          )}
          <HuntCapturePreview globalFrame={frame} backdrop={backdrop} />
        </section>
      )}

      {show('civilization') && (
        <section className="space-y-4">
          <div className="pb-2 border-b border-[#252c3d]">
            <h2 className="text-lg font-semibold text-[#d7e6ff] tracking-tight">
              Civilization, Items &amp; Tiered House &amp; Town Hall Construction
            </h2>
            <p className="mt-1 text-xs text-[#98a4be]">
              Food handoffs, shared stockpile overlays, item pack grips, mallet
              attachment, and 60° top-down Tier 1–3 houses &amp; town halls.
            </p>
          </div>
          <CivilizationBatchPreview frame={frame} backdrop={backdrop} />
          <ItemPackPreview backdrop={backdrop} />
          <ConstructionBatchPreview frame={frame} backdrop={backdrop} />
          <SettlementBatchPreview backdrop={backdrop} />
        </section>
      )}

      {show('trees') && (
        <section className="space-y-4">
          <div className="pb-2 border-b border-[#252c3d]">
            <h2 className="text-lg font-semibold text-[#d7e6ff] tracking-tight">
              Tree Chopping &amp; Fall Sequence
            </h2>
            <p className="mt-1 text-xs text-[#98a4be]">
              Synchronized human axe swing, chop hit reaction, and felling loop across all 17 tree species.
            </p>
          </div>
          <ChopComparisonStrip frame={frame} backdrop={backdrop} />
        </section>
      )}

      {show('animals') && (
        <section className="space-y-4">
          <div className="pb-2 border-b border-[#252c3d]">
            <h2 className="text-lg font-semibold text-[#d7e6ff] tracking-tight">
              Juvenile &amp; Adult Animal Comparisons
            </h2>
            <p className="mt-1 text-xs text-[#98a4be]">
              Side-by-side scale and motion comparisons for livestock calves,
              piglets, chicks, lambs, and wildlife fawns, bunny kits, wolf pups,
              bear cubs, lion cubs, songbird &amp; robin fledglings, ducklings,
              gazelle &amp; camel calves, scorpion nymphs, penguin chicks, and fox kits.
            </p>
          </div>
          {livestockSection && (
            <JuvenileComparisonStrip
              section={livestockSection}
              frame={frame}
              backdrop={backdrop}
            />
          )}
          {wildlifeSection && (
            <JuvenileComparisonStrip
              section={wildlifeSection}
              frame={frame}
              backdrop={backdrop}
            />
          )}
        </section>
      )}

      {show('terrain') && (
        <section className="space-y-4">
          <div className="pb-2 border-b border-[#252c3d]">
            <h2 className="text-lg font-semibold text-[#d7e6ff] tracking-tight">
              Terrain &amp; Terrace Review
            </h2>
            <p className="mt-1 text-xs text-[#98a4be]">
              Autotile and cliff terrace alignment checks.
            </p>
          </div>
          <TerraceReviewPass frame={frame} />
          <SettlementPathPreview frame={frame} />
          <TilledSoilPreview frame={frame} />
        </section>
      )}
    </div>
  );
};
