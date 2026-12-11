import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SpriteAssetDef, SpriteSectionDef } from '../pixel/worldSuite';
import { StageBackdrop } from './SpriteCard';

type BehaviorKey = 'idle' | 'roam' | 'graze' | 'rest' | 'flee' | 'drink';

const BEHAVIORS: Array<{ key: BehaviorKey; label: string }> = [
  { key: 'idle', label: 'Idle' },
  { key: 'roam', label: 'Walk / Roam' },
  { key: 'graze', label: 'Graze / Feed' },
  { key: 'rest', label: 'Rest' },
  { key: 'flee', label: 'Flee' },
  { key: 'drink', label: 'Drink' },
];

interface ComparisonPair {
  title: string;
  subtitle: string;
  adultByClip: Partial<Record<BehaviorKey, string>>;
  juvenileByClip: Record<BehaviorKey, string>;
}

const LIVESTOCK_PAIRS: ComparisonPair[] = [
  {
    title: 'Cow & Calf',
    subtitle: '24×24 · Holstein coat, rounder head, soft muzzle, oversized hooves',
    adultByClip: {
      idle: 'livestock_cow_idle_4x4',
      roam: 'livestock_cow_walk_4x4',
      graze: 'livestock_cow_graze_4x4',
      rest: 'animal_cow_rest_4x4',
      flee: 'animal_cow_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_cow_calf_idle_4x4',
      roam: 'animal_cow_calf_walk_4x4',
      graze: 'animal_cow_calf_graze_4x4',
      rest: 'animal_cow_calf_rest_4x4',
      flee: 'animal_cow_calf_flee_4x4',
      drink: 'animal_cow_calf_drink_4x4',
    },
  },
  {
    title: 'Pig & Piglet',
    subtitle: '16×16 · Compact plump body, rounder head, perky ears, button snout',
    adultByClip: {
      idle: 'animal_pig_idle_4x4',
      roam: 'animal_pig_roam_4x4',
      graze: 'animal_pig_graze_4x4',
      rest: 'animal_pig_rest_4x4',
      flee: 'animal_pig_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_pig_piglet_idle_4x4',
      roam: 'animal_pig_piglet_roam_4x4',
      graze: 'animal_pig_piglet_graze_4x4',
      rest: 'animal_pig_piglet_rest_4x4',
      flee: 'animal_pig_piglet_flee_4x4',
      drink: 'animal_pig_piglet_drink_4x4',
    },
  },
  {
    title: 'Chicken & Chick',
    subtitle: '16×16 · Golden-cream down puffball, combless round head, tiny wing buds',
    adultByClip: {
      idle: 'animal_chicken_idle_4x4',
      roam: 'animal_chicken_roam_4x4',
      graze: 'animal_chicken_graze_4x4',
      rest: 'animal_chicken_rest_4x4',
      flee: 'animal_chicken_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_chicken_chick_idle_4x4',
      roam: 'animal_chicken_chick_roam_4x4',
      graze: 'animal_chicken_chick_graze_4x4',
      rest: 'animal_chicken_chick_rest_4x4',
      flee: 'animal_chicken_chick_flee_4x4',
      drink: 'animal_chicken_chick_drink_4x4',
    },
  },
  {
    title: 'Sheep & Lamb',
    subtitle: '16×16 · Slender exposed legs, compact wool fleece, floppy ears, wagging tail',
    adultByClip: {
      idle: 'animal_sheep_idle_4x4',
      roam: 'animal_sheep_roam_4x4',
      graze: 'animal_sheep_graze_4x4',
      rest: 'animal_sheep_rest_4x4',
      flee: 'animal_sheep_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_sheep_lamb_idle_4x4',
      roam: 'animal_sheep_lamb_roam_4x4',
      graze: 'animal_sheep_lamb_graze_4x4',
      rest: 'animal_sheep_lamb_rest_4x4',
      flee: 'animal_sheep_lamb_flee_4x4',
      drink: 'animal_sheep_lamb_drink_4x4',
    },
  },
];

const WILDLIFE_PAIRS: ComparisonPair[] = [
  {
    title: 'Deer Doe & Fawn',
    subtitle: '24×24 · Slim body, long legs, large ears, back spots, antlerless',
    adultByClip: {
      idle: 'animal_deer_doe_idle_4x4',
      roam: 'animal_deer_doe_roam_4x4',
      graze: 'animal_deer_doe_graze_4x4',
      rest: 'animal_deer_doe_rest_4x4',
      flee: 'animal_deer_doe_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_deer_fawn_idle_4x4',
      roam: 'animal_deer_fawn_roam_4x4',
      graze: 'animal_deer_fawn_graze_4x4',
      rest: 'animal_deer_fawn_rest_4x4',
      flee: 'animal_deer_fawn_flee_4x4',
      drink: 'animal_deer_fawn_drink_4x4',
    },
  },
  {
    title: 'Snow Bunny & Kit',
    subtitle: '16×16 · Round puffball, short ears, tiny hops',
    adultByClip: {
      idle: 'animal_bunny_snow_idle_4x4',
      roam: 'animal_bunny_snow_roam_4x4',
      graze: 'animal_bunny_snow_graze_4x4',
      rest: 'animal_bunny_snow_rest_4x4',
      flee: 'animal_bunny_snow_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_bunny_snow_kit_idle_4x4',
      roam: 'animal_bunny_snow_kit_roam_4x4',
      graze: 'animal_bunny_snow_kit_graze_4x4',
      rest: 'animal_bunny_snow_kit_rest_4x4',
      flee: 'animal_bunny_snow_kit_flee_4x4',
      drink: 'animal_bunny_snow_kit_drink_4x4',
    },
  },
  {
    title: 'Meadow Bunny & Kit',
    subtitle: '16×16 · Warm brown coat, cream belly, short ears',
    adultByClip: {
      idle: 'animal_bunny_meadow_idle_4x4',
      roam: 'animal_bunny_meadow_roam_4x4',
      graze: 'animal_bunny_meadow_graze_4x4',
      rest: 'animal_bunny_meadow_rest_4x4',
      flee: 'animal_bunny_meadow_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_bunny_meadow_kit_idle_4x4',
      roam: 'animal_bunny_meadow_kit_roam_4x4',
      graze: 'animal_bunny_meadow_kit_graze_4x4',
      rest: 'animal_bunny_meadow_kit_rest_4x4',
      flee: 'animal_bunny_meadow_kit_flee_4x4',
      drink: 'animal_bunny_meadow_kit_drink_4x4',
    },
  },
  {
    title: 'Sand Bunny & Kit',
    subtitle: '16×16 · Sandy coat, dark ear tips, short ears',
    adultByClip: {
      idle: 'animal_bunny_sand_idle_4x4',
      roam: 'animal_bunny_sand_roam_4x4',
      graze: 'animal_bunny_sand_graze_4x4',
      rest: 'animal_bunny_sand_rest_4x4',
      flee: 'animal_bunny_sand_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_bunny_sand_kit_idle_4x4',
      roam: 'animal_bunny_sand_kit_roam_4x4',
      graze: 'animal_bunny_sand_kit_graze_4x4',
      rest: 'animal_bunny_sand_kit_rest_4x4',
      flee: 'animal_bunny_sand_kit_flee_4x4',
      drink: 'animal_bunny_sand_kit_drink_4x4',
    },
  },
  {
    title: 'Gray Wolf & Pup',
    subtitle: '24×24 · Chubby compact body, rounded puppy head, soft chest tuft, short fluffy tail',
    adultByClip: {
      idle: 'animal_wolf_gray_idle_4x4',
      roam: 'animal_wolf_gray_roam_4x4',
      graze: 'animal_wolf_gray_feed_4x4',
      rest: 'animal_wolf_gray_rest_4x4',
      flee: 'animal_wolf_gray_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_wolf_gray_pup_idle_4x4',
      roam: 'animal_wolf_gray_pup_roam_4x4',
      graze: 'animal_wolf_gray_pup_feed_4x4',
      rest: 'animal_wolf_gray_pup_rest_4x4',
      flee: 'animal_wolf_gray_pup_flee_4x4',
      drink: 'animal_wolf_gray_pup_drink_4x4',
    },
  },
  {
    title: 'Brown Bear & Cub',
    subtitle: '24×24 · Compact barrel (no adult hump), round teddy head, rounded cub ears',
    adultByClip: {
      idle: 'animal_bear_brown_idle_4x4',
      roam: 'animal_bear_brown_roam_4x4',
      graze: 'animal_bear_brown_feed_4x4',
      rest: 'animal_bear_brown_rest_4x4',
      flee: 'animal_bear_brown_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_bear_brown_cub_idle_4x4',
      roam: 'animal_bear_brown_cub_roam_4x4',
      graze: 'animal_bear_brown_cub_feed_4x4',
      rest: 'animal_bear_brown_cub_rest_4x4',
      flee: 'animal_bear_brown_cub_flee_4x4',
      drink: 'animal_bear_brown_cub_drink_4x4',
    },
  },
  {
    title: 'Polar Bear & Cub',
    subtitle: '24×24 · Snowy puff-cub barrel, shorter neck, round head, broad cub paws',
    adultByClip: {
      idle: 'animal_bear_polar_idle_4x4',
      roam: 'animal_bear_polar_roam_4x4',
      graze: 'animal_bear_polar_feed_4x4',
      rest: 'animal_bear_polar_rest_4x4',
      flee: 'animal_bear_polar_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_bear_polar_cub_idle_4x4',
      roam: 'animal_bear_polar_cub_roam_4x4',
      graze: 'animal_bear_polar_cub_feed_4x4',
      rest: 'animal_bear_polar_cub_rest_4x4',
      flee: 'animal_bear_polar_cub_flee_4x4',
      drink: 'animal_bear_polar_cub_drink_4x4',
    },
  },
  {
    title: 'Black Bear & Cub',
    subtitle: '24×24 · Round charcoal cub, tall prominent ears, warm tan muzzle',
    adultByClip: {
      idle: 'animal_bear_black_idle_4x4',
      roam: 'animal_bear_black_roam_4x4',
      graze: 'animal_bear_black_feed_4x4',
      rest: 'animal_bear_black_rest_4x4',
      flee: 'animal_bear_black_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_bear_black_cub_idle_4x4',
      roam: 'animal_bear_black_cub_roam_4x4',
      graze: 'animal_bear_black_cub_feed_4x4',
      rest: 'animal_bear_black_cub_rest_4x4',
      flee: 'animal_bear_black_cub_flee_4x4',
      drink: 'animal_bear_black_cub_drink_4x4',
    },
  },
  {
    title: 'Savannah Lion & Cub',
    subtitle: '24×24 · Maneless rounded cub head, faint coat spots, round ears, chubby paws',
    adultByClip: {
      idle: 'animal_lion_savannah_idle_4x4',
      roam: 'animal_lion_savannah_roam_4x4',
      graze: 'animal_lion_savannah_feed_4x4',
      rest: 'animal_lion_savannah_rest_4x4',
      flee: 'animal_lion_savannah_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_lion_savannah_cub_idle_4x4',
      roam: 'animal_lion_savannah_cub_roam_4x4',
      graze: 'animal_lion_savannah_cub_feed_4x4',
      rest: 'animal_lion_savannah_cub_rest_4x4',
      flee: 'animal_lion_savannah_cub_flee_4x4',
      drink: 'animal_lion_savannah_cub_drink_4x4',
    },
  },
  {
    title: 'Songbird & Fledgling',
    subtitle: '16×16 · Puffball body, larger round head, stubby 1px tail, compact wingbeats',
    adultByClip: {
      idle: 'animal_songbird_idle_4x4',
      roam: 'animal_songbird_fly_4x4',
      graze: 'animal_songbird_feed_4x4',
      rest: 'animal_songbird_rest_4x4',
      flee: 'animal_songbird_takeoff_4x4',
    },
    juvenileByClip: {
      idle: 'animal_songbird_fledgling_idle_4x4',
      roam: 'animal_songbird_fledgling_fly_4x4',
      graze: 'animal_songbird_fledgling_feed_4x4',
      rest: 'animal_songbird_fledgling_rest_4x4',
      flee: 'animal_songbird_fledgling_takeoff_4x4',
      drink: 'animal_songbird_fledgling_drink_4x4',
    },
  },
  {
    title: 'Robin & Fledgling',
    subtitle: '16×16 · Mottled spotted juvenile breast, rounded puffball proportions, stubby tail',
    adultByClip: {
      idle: 'animal_robin_idle_4x4',
      roam: 'animal_robin_fly_4x4',
      graze: 'animal_robin_feed_4x4',
      rest: 'animal_robin_rest_4x4',
      flee: 'animal_robin_takeoff_4x4',
    },
    juvenileByClip: {
      idle: 'animal_robin_fledgling_idle_4x4',
      roam: 'animal_robin_fledgling_fly_4x4',
      graze: 'animal_robin_fledgling_feed_4x4',
      rest: 'animal_robin_fledgling_rest_4x4',
      flee: 'animal_robin_fledgling_takeoff_4x4',
      drink: 'animal_robin_fledgling_drink_4x4',
    },
  },
  {
    title: 'Mallard Duck & Duckling',
    subtitle: '16×16 · Golden-yellow & warm brown down, large round head, no drake green or ring',
    adultByClip: {
      idle: 'animal_duck_mallard_idle_4x4',
      roam: 'animal_duck_mallard_walk_4x4',
      graze: 'animal_duck_mallard_feed_4x4',
      rest: 'animal_duck_mallard_rest_4x4',
      flee: 'animal_duck_mallard_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_duck_mallard_duckling_idle_4x4',
      roam: 'animal_duck_mallard_duckling_walk_4x4',
      graze: 'animal_duck_mallard_duckling_feed_4x4',
      rest: 'animal_duck_mallard_duckling_rest_4x4',
      flee: 'animal_duck_mallard_duckling_flee_4x4',
      drink: 'animal_duck_mallard_duckling_drink_4x4',
    },
  },
  {
    title: 'White Duck & Duckling',
    subtitle: '16×16 · Soft buttercream-yellow Pekin down, orange bill & feet, tiny round rump',
    adultByClip: {
      idle: 'animal_duck_white_idle_4x4',
      roam: 'animal_duck_white_walk_4x4',
      graze: 'animal_duck_white_feed_4x4',
      rest: 'animal_duck_white_rest_4x4',
      flee: 'animal_duck_white_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_duck_white_duckling_idle_4x4',
      roam: 'animal_duck_white_duckling_walk_4x4',
      graze: 'animal_duck_white_duckling_feed_4x4',
      rest: 'animal_duck_white_duckling_rest_4x4',
      flee: 'animal_duck_white_duckling_flee_4x4',
      drink: 'animal_duck_white_duckling_drink_4x4',
    },
  },
  {
    title: 'Gazelle & Calf',
    subtitle: '24×24 · Hornless rounded head, tall sensitive ears, shorter lanky torso, soft stripe',
    adultByClip: {
      idle: 'animal_gazelle_idle_4x4',
      roam: 'animal_gazelle_roam_4x4',
      graze: 'animal_gazelle_graze_4x4',
      rest: 'animal_gazelle_rest_4x4',
      flee: 'animal_gazelle_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_gazelle_calf_idle_4x4',
      roam: 'animal_gazelle_calf_roam_4x4',
      graze: 'animal_gazelle_calf_graze_4x4',
      rest: 'animal_gazelle_calf_rest_4x4',
      flee: 'animal_gazelle_calf_flee_4x4',
      drink: 'animal_gazelle_calf_drink_4x4',
    },
  },
  {
    title: 'Arabian Camel & Calf',
    subtitle: '24×24 · Gangly tall calf legs, tiny woolly dromedary hump, shorter neck & muzzle',
    adultByClip: {
      idle: 'animal_camel_arabian_idle_4x4',
      roam: 'animal_camel_arabian_roam_4x4',
      graze: 'animal_camel_arabian_graze_4x4',
      rest: 'animal_camel_arabian_rest_4x4',
      flee: 'animal_camel_arabian_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_camel_arabian_calf_idle_4x4',
      roam: 'animal_camel_arabian_calf_roam_4x4',
      graze: 'animal_camel_arabian_calf_graze_4x4',
      rest: 'animal_camel_arabian_calf_rest_4x4',
      flee: 'animal_camel_arabian_calf_flee_4x4',
      drink: 'animal_camel_arabian_calf_drink_4x4',
    },
  },
  {
    title: 'Bactrian Camel & Calf',
    subtitle: '24×24 · Two separated woolly mini-humps, light juvenile chest coat, stocky calf legs',
    adultByClip: {
      idle: 'animal_camel_bactrian_idle_4x4',
      roam: 'animal_camel_bactrian_roam_4x4',
      graze: 'animal_camel_bactrian_graze_4x4',
      rest: 'animal_camel_bactrian_rest_4x4',
      flee: 'animal_camel_bactrian_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_camel_bactrian_calf_idle_4x4',
      roam: 'animal_camel_bactrian_calf_roam_4x4',
      graze: 'animal_camel_bactrian_calf_graze_4x4',
      rest: 'animal_camel_bactrian_calf_rest_4x4',
      flee: 'animal_camel_bactrian_calf_flee_4x4',
      drink: 'animal_camel_bactrian_calf_drink_4x4',
    },
  },
  {
    title: 'Scorpion & Nymph',
    subtitle: '16×16 · Paler amber carapace, stubby pincers, compact oval body & tight tail curl',
    adultByClip: {
      idle: 'animal_scorpion_idle_4x4',
      roam: 'animal_scorpion_roam_4x4',
      graze: 'animal_scorpion_feed_4x4',
      rest: 'animal_scorpion_rest_4x4',
      flee: 'animal_scorpion_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_scorpion_nymph_idle_4x4',
      roam: 'animal_scorpion_nymph_roam_4x4',
      graze: 'animal_scorpion_nymph_feed_4x4',
      rest: 'animal_scorpion_nymph_rest_4x4',
      flee: 'animal_scorpion_nymph_flee_4x4',
      drink: 'animal_scorpion_nymph_drink_4x4',
    },
  },
  {
    title: 'Penguin & Chick',
    subtitle: '16×16 · Fluffy gray-silver down puffball, pale face patch, stubby wing buds',
    adultByClip: {
      idle: 'animal_penguin_idle_4x4',
      roam: 'animal_penguin_roam_4x4',
      graze: 'animal_penguin_feed_4x4',
      rest: 'animal_penguin_rest_4x4',
      flee: 'animal_penguin_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_penguin_chick_idle_4x4',
      roam: 'animal_penguin_chick_roam_4x4',
      graze: 'animal_penguin_chick_feed_4x4',
      rest: 'animal_penguin_chick_rest_4x4',
      flee: 'animal_penguin_chick_flee_4x4',
      drink: 'animal_penguin_chick_drink_4x4',
    },
  },
  {
    title: 'Snow Fox & Kit',
    subtitle: '16×16 · Soft blue-gray down coat, rounder kit head, shorter muzzle & tail',
    adultByClip: {
      idle: 'animal_fox_snow_idle_4x4',
      roam: 'animal_fox_snow_roam_4x4',
      graze: 'animal_fox_snow_feed_4x4',
      rest: 'animal_fox_snow_rest_4x4',
      flee: 'animal_fox_snow_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_fox_snow_kit_idle_4x4',
      roam: 'animal_fox_snow_kit_roam_4x4',
      graze: 'animal_fox_snow_kit_feed_4x4',
      rest: 'animal_fox_snow_kit_rest_4x4',
      flee: 'animal_fox_snow_kit_flee_4x4',
      drink: 'animal_fox_snow_kit_drink_4x4',
    },
  },
  {
    title: 'Red Fox & Kit',
    subtitle: '16×16 · Compact puppy proportions, stubby muzzle, dark ears & socks, white-tipped tail',
    adultByClip: {
      idle: 'animal_fox_red_idle_4x4',
      roam: 'animal_fox_red_roam_4x4',
      graze: 'animal_fox_red_feed_4x4',
      rest: 'animal_fox_red_rest_4x4',
      flee: 'animal_fox_red_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_fox_red_kit_idle_4x4',
      roam: 'animal_fox_red_kit_roam_4x4',
      graze: 'animal_fox_red_kit_feed_4x4',
      rest: 'animal_fox_red_kit_rest_4x4',
      flee: 'animal_fox_red_kit_flee_4x4',
      drink: 'animal_fox_red_kit_drink_4x4',
    },
  },
  {
    title: 'Fennec Fox & Kit',
    subtitle: '16×16 · Tiny desert body, rounder head, button nose, prominent flared Fennec ears',
    adultByClip: {
      idle: 'animal_fox_fennec_idle_4x4',
      roam: 'animal_fox_fennec_roam_4x4',
      graze: 'animal_fox_fennec_feed_4x4',
      rest: 'animal_fox_fennec_rest_4x4',
      flee: 'animal_fox_fennec_flee_4x4',
    },
    juvenileByClip: {
      idle: 'animal_fox_fennec_kit_idle_4x4',
      roam: 'animal_fox_fennec_kit_roam_4x4',
      graze: 'animal_fox_fennec_kit_feed_4x4',
      rest: 'animal_fox_fennec_kit_rest_4x4',
      flee: 'animal_fox_fennec_kit_flee_4x4',
      drink: 'animal_fox_fennec_kit_drink_4x4',
    },
  },
];

interface PairCanvasTileProps {
  pair: ComparisonPair;
  behavior: BehaviorKey;
  frame: number;
  backdrop: StageBackdrop;
  assetsByName: Map<string, SpriteAssetDef>;
}

const PairCanvasTile: React.FC<PairCanvasTileProps> = ({
  pair,
  behavior,
  frame,
  backdrop,
  assetsByName,
}) => {
  const nativeRef = useRef<HTMLCanvasElement | null>(null);
  const zoomedRef = useRef<HTMLCanvasElement | null>(null);

  const adultName = pair.adultByClip[behavior] ?? pair.adultByClip.idle;
  const adultDef = adultName ? assetsByName.get(adultName) : undefined;
  const juvDef = assetsByName.get(pair.juvenileByClip[behavior]);

  const cellW = juvDef?.cellW ?? 24;
  const cellH = juvDef?.cellH ?? 24;
  const stageW = cellW * 2 + 4;
  const stageH = cellH;
  const zoomScale = cellW <= 16 ? 4 : 3;

  useEffect(() => {
    const col = frame % 4;
    const row = Math.floor(frame / 4) % 4;
    const adultCanvas = adultDef?.fn(frame, row, col);
    const juvCanvas = juvDef?.fn(frame, row, col);

    for (const target of [nativeRef.current, zoomedRef.current]) {
      if (!target) continue;
      const ctx = target.getContext('2d');
      if (!ctx) continue;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, stageW, stageH);
      if (adultCanvas) ctx.drawImage(adultCanvas, 0, 0);
      if (juvCanvas) ctx.drawImage(juvCanvas, cellW + 4, 0);
    }
  }, [adultDef, juvDef, frame, cellW, stageW, stageH]);

  const stageClass =
    backdrop === 'grass'
      ? 'grass-stage'
      : backdrop === 'sand'
      ? 'sand-stage'
      : backdrop === 'snow'
      ? 'snow-stage'
      : 'checker-stage';

  return (
    <div className="bg-[#131720] border border-[#262e40] rounded-lg p-3 flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-semibold text-[#edf1fa]">
          {pair.title}
        </span>
        <span className="text-[10px] font-mono-tabular text-[#8f9bb5]">
          Adult · Juvenile
        </span>
      </div>

      <div
        className={`${stageClass} rounded border border-[#283044] px-3 py-2.5 flex items-end justify-between gap-4`}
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
            1× native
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
            {zoomScale}× crisp
          </span>
        </div>
      </div>

      <p className="text-[11px] text-[#94a0b8] leading-snug">{pair.subtitle}</p>
    </div>
  );
};

interface JuvenileComparisonStripProps {
  section: SpriteSectionDef;
  frame: number;
  backdrop: StageBackdrop;
}

export const JuvenileComparisonStrip: React.FC<JuvenileComparisonStripProps> = ({
  section,
  frame,
  backdrop,
}) => {
  const [behavior, setBehavior] = useState<BehaviorKey>('idle');

  const pairs =
    section.id === 'sec-livestock'
      ? LIVESTOCK_PAIRS
      : section.id === 'sec-wildlife'
      ? WILDLIFE_PAIRS
      : [];

  const assetsByName = useMemo(() => {
    const map = new Map<string, SpriteAssetDef>();
    for (const item of section.items) {
      map.set(item.name, item);
    }
    return map;
  }, [section.items]);

  if (pairs.length === 0) return null;

  return (
    <div className="mb-6 bg-[#181e2b] border border-[#2b3347] rounded-lg p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <h3 className="text-sm font-semibold text-[#e6ebf5]">
            Adult vs. Juvenile Scale &amp; Silhouette Preview
          </h3>
          <p className="text-xs text-[#94a0b8]">
            Side-by-side native 1× and enlarged nearest-neighbor comparison on
            matching ground anchors.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 bg-[#131720] p-1 rounded-md border border-[#262e40]">
          {BEHAVIORS.map((b) => (
            <button
              key={b.key}
              type="button"
              onClick={() => setBehavior(b.key)}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                behavior === b.key
                  ? 'bg-[#2a3347] text-white'
                  : 'text-[#98a4be] hover:text-white'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`grid grid-cols-1 ${
          pairs.length > 1 ? 'md:grid-cols-2' : 'max-w-lg'
        } gap-3`}
      >
        {pairs.map((pair) => (
          <PairCanvasTile
            key={pair.title}
            pair={pair}
            behavior={behavior}
            frame={frame}
            backdrop={backdrop}
            assetsByName={assetsByName}
          />
        ))}
      </div>
    </div>
  );
};
