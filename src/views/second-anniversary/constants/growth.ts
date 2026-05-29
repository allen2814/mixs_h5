import type { GrowthStage } from '../types';

export const MAX_TOTAL_EXP = 2200;

export const GROWTH_STAGES: readonly GrowthStage[] = [
  {
    threshold: 10,
    label: '初始播种',
    flower: 'https://oss-api-audio.zuidie.net/h5/anniversary2x/1efe5aa4939f82567c72f614c4dd674a/ef1f114b61ace07991c49952750d95e4.png',
  },
  {
    threshold: 200,
    label: '萌芽生长',
    flower: 'https://oss-api-audio.zuidie.net/h5/anniversary2x/c0d949dcc3bb0e3779c162fd52c81d63/5dd1b49e7b241fe67212ce02956b6266.png',
  },
  {
    threshold: 500,
    label: '枝叶舒展',
    flower: 'https://oss-api-audio.zuidie.net/h5/anniversary2x/356ce8a9966d08a3e77b8dcc91696525/7262db5020e3c5c49909af8719be3ad7.png',
  },
  {
    threshold: 900,
    label: '含苞待放',
    flower: 'https://oss-api-audio.zuidie.net/h5/anniversary2x/356ce8a9966d08a3e77b8dcc91696525/7262db5020e3c5c49909af8719be3ad7.png',
  },
  {
    threshold: 1500,
    label: '繁花盛开',
    flower: 'https://oss-api-audio.zuidie.net/h5/anniversary2x/5bfe91185e2aafac6f35f804ecbdee20/0a753509276c25eb33b273dc345d5538.png',
  },
  {
    threshold: 2200,
    label: '时光收获',
    flower: 'https://oss-api-audio.zuidie.net/h5/anniversary2x/c03220fcdd78c036feb6bc270c7cd169/6314d16dafee9a121fb29c80bbdad23a.png',
  },
] as const;

export const FLOWER_STAGE_ANIM_MS = 1050;

export const EXP_STAR_SIZE_ANCHOR = {
  10: { w: 33.45, h: 36.31 },
  2200: { w: 48, h: 52 },
} as const;

export const MAX_EXP_STARS = 10;
export const GARDEN_BOX_W = 200;
/** 星星定位区高度（距 garden-box 底 20px 的条带内） */
export const GARDEN_STARS_ZONE_H = 64;
export const COLLECT_ANIM_MS = 720;

export const getGrowthStageIndex = (exp: number) => {
  let idx = 0;
  for (let i = 0; i < GROWTH_STAGES.length; i++) {
    if (exp >= GROWTH_STAGES[i].threshold) idx = i;
  }
  return idx;
};

/** 当前等级内进度（每升一级进度条从 0 重新累计） */
export const getLevelProgressPercent = (exp: number): number => {
  const idx = getGrowthStageIndex(exp);
  if (idx >= GROWTH_STAGES.length - 1) return 100;

  const levelStart = idx === 0 ? 0 : GROWTH_STAGES[idx].threshold;
  const levelEnd = GROWTH_STAGES[idx + 1].threshold;
  const span = levelEnd - levelStart;
  if (span <= 0) return 100;

  return Math.min(100, Math.max(0, ((exp - levelStart) / span) * 100));
};
