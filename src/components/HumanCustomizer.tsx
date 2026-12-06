import React from 'react';
import { RotateCcw } from 'lucide-react';
import {
  DEFAULT_HUMAN_APPEARANCE,
  HAIR_COLORS,
  HumanAppearance,
  OUTFIT_PRESETS,
  SKIN_TONES,
} from '../pixel/humans';

interface HumanCustomizerProps {
  appearance: HumanAppearance;
  onChange: (next: HumanAppearance) => void;
}

export const HumanCustomizer: React.FC<HumanCustomizerProps> = ({
  appearance,
  onChange,
}) => {
  return (
    <div className="bg-[#1b212e] border border-[#2b3347] rounded-lg p-4 mb-5 flex flex-wrap items-center justify-between gap-5">
      <div className="flex flex-wrap items-center gap-6">
        {/* Outfit Preset Selector */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-[#98a4be]">
            Outfit Style
          </span>
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#131720] rounded-md border border-[#262e40]">
            {OUTFIT_PRESETS.map((preset) => {
              const active = appearance.outfitId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    onChange({ ...appearance, outfitId: preset.id })
                  }
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#68c958] ${
                    active
                      ? 'bg-[#2a3347] text-white'
                      : 'text-[#98a4be] hover:text-white'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-xs shrink-0 border border-black/30"
                    style={{ backgroundColor: preset.swatch }}
                    aria-hidden="true"
                  />
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skin Tone Selector */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-[#98a4be]">Skin Tone</span>
          <div className="flex items-center gap-2">
            {SKIN_TONES.map((tone) => {
              const active = appearance.skinId === tone.id;
              return (
                <button
                  key={tone.id}
                  type="button"
                  onClick={() => onChange({ ...appearance, skinId: tone.id })}
                  title={tone.label}
                  aria-label={`Skin tone: ${tone.label}`}
                  aria-pressed={active}
                  className={`w-7 h-7 rounded-md transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#68c958] ${
                    active
                      ? 'ring-2 ring-[#68c958] ring-offset-2 ring-offset-[#1b212e] scale-105'
                      : 'border border-white/15 hover:scale-105'
                  }`}
                  style={{ backgroundColor: tone.swatch }}
                />
              );
            })}
          </div>
        </div>

        {/* Hair Color Selector */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-[#98a4be]">Hair Color</span>
          <div className="flex items-center gap-2">
            {HAIR_COLORS.map((hair) => {
              const active = appearance.hairId === hair.id;
              return (
                <button
                  key={hair.id}
                  type="button"
                  onClick={() => onChange({ ...appearance, hairId: hair.id })}
                  title={hair.label}
                  aria-label={`Hair color: ${hair.label}`}
                  aria-pressed={active}
                  className={`w-7 h-7 rounded-md transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#68c958] ${
                    active
                      ? 'ring-2 ring-[#68c958] ring-offset-2 ring-offset-[#1b212e] scale-105'
                      : 'border border-white/15 hover:scale-105'
                  }`}
                  style={{ backgroundColor: hair.swatch }}
                />
              );
            })}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onChange(DEFAULT_HUMAN_APPEARANCE)}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium bg-[#252d3e] hover:bg-[#2f394e] text-[#c9d2e3] border border-[#343f57] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#68c958]"
      >
        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
        Reset Look
      </button>
    </div>
  );
};
