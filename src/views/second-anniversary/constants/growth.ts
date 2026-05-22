import type { GrowthStage } from '../types';

export const MAX_TOTAL_EXP = 2200;

export const GROWTH_STAGES: readonly GrowthStage[] = [
  {
    threshold: 10,
    label: '初始播种',
    flower: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/76967bb342e1ea6f6d4a44d62518f3ca/f87ac1ae639ccbbbf33abca50d4bf262.png',
  },
  {
    threshold: 200,
    label: '萌芽生长',
    flower: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/bec629ee5cefc02bc7efaea6abacf405/74c54cf41619cd0dffd33c3adea6c207.png',
  },
  {
    threshold: 500,
    label: '枝叶舒展',
    flower: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/4b55a23a2e47cf2fc602f70d9b54617c/9bb5bedafddde39a81e4fd56d8d95f0e.png',
  },
  {
    threshold: 900,
    label: '含苞待放',
    flower: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/40a7d70598f028e9da0677bd5e6418d1/2f962b159ce28914c420ac105cbb597b.png',
  },
  {
    threshold: 1500,
    label: '繁花盛开',
    flower: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/56fb369b3bcf05194576cc720298dd68/60323ce002a75ec8e796cde2b19ee6a5.png',
  },
  {
    threshold: 2200,
    label: '时光收获',
    flower: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/c03220fcdd78c036feb6bc270c7cd169/6314d16dafee9a121fb29c80bbdad23a.png',
  },
] as const;

export const FLOWER_STAGE_ANIM_MS = 1050;

export const EXP_STAR_SIZE_ANCHOR = {
  10: { w: 33.45, h: 36.31 },
  2200: { w: 48, h: 52 },
} as const;

export const MAX_EXP_STARS = 10;
export const GARDEN_BOX_W = 200;
export const GARDEN_STARS_ZONE_H = (170 * 2) / 3;
export const COLLECT_ANIM_MS = 1200;

export const getGrowthStageIndex = (exp: number) => {
  let idx = 0;
  for (let i = 0; i < GROWTH_STAGES.length; i++) {
    if (exp >= GROWTH_STAGES[i].threshold) idx = i;
  }
  return idx;
};
