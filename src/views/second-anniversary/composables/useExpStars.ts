import { computed, ref, type Ref } from 'vue';
import {
  COLLECT_ANIM_MS,
  EXP_STAR_SIZE_ANCHOR,
  GARDEN_BOX_W,
  GARDEN_STARS_ZONE_H,
  GROWTH_STAGES,
  MAX_EXP_STARS,
  MAX_TOTAL_EXP,
} from '../constants/growth';
import {
  FIRST_ENTRY_STAR_COLLECTED_KEY,
  SIGNIN_STAR_COLLECTED_KEY,
  SIGNIN_STAR_PENDING_KEY,
  TOTAL_EXP_STORAGE_KEY,
} from '../constants/storage-keys';
import type { ExpStarItem, PendingExpReward } from '../types';
import { getTodayDateKey, pxToVw } from '../utils/design';

/** 临时：首页展示各等级经验星星效果，上线前改为 false */
const ENABLE_PREVIEW_LEVEL_STARS = false;

/** 底部条带内居中，微弧 + 交错偏移，避免排成一条线 */
const STAGGER_OFFSETS = [
  { dx: 0, dy: 0 },
  { dx: 9, dy: -7 },
  { dx: -7, dy: 5 },
  { dx: 11, dy: -4 },
  { dx: -9, dy: 8 },
  { dx: 6, dy: -9 },
  { dx: -11, dy: 3 },
  { dx: 8, dy: -6 },
  { dx: -6, dy: 7 },
  { dx: 10, dy: -5 },
];

const getBottomStarPositions = (count: number) => {
  const cx = GARDEN_BOX_W / 2;
  const cy = GARDEN_STARS_ZONE_H - 10;
  const radius = Math.min(88, 44 + count * 7);
  return Array.from({ length: count }, (_, i) => {
    const angle = -Math.PI + (i * Math.PI) / Math.max(count - 1, 1);
    const { dx, dy } = STAGGER_OFFSETS[i % STAGGER_OFFSETS.length];
    return {
      left: Math.round((cx + radius * Math.cos(angle) + dx) * 10) / 10,
      top: Math.round((cy + radius * Math.sin(angle) + dy) * 10) / 10,
    };
  });
};

const createExpStars = (rewards: PendingExpReward[]) => {
  const count = Math.min(rewards.length, MAX_EXP_STARS);
  const positions = getBottomStarPositions(count);
  return rewards.slice(0, count).map((reward, i) => ({
    id: reward.id,
    exp: reward.exp,
    left: positions[i].left,
    top: positions[i].top,
    floatDelay: Number(((i * 0.22) % 1.8).toFixed(2)),
    collected: false,
    collecting: false,
  }));
};

const getPreviewLevelStarRewards = (): PendingExpReward[] =>
  GROWTH_STAGES.map((stage) => ({
    id: `preview-${stage.threshold}`,
    exp: stage.threshold,
  }));

const getPendingExpRewards = (): PendingExpReward[] => {
  if (ENABLE_PREVIEW_LEVEL_STARS) {
    return getPreviewLevelStarRewards();
  }

  const pending: PendingExpReward[] = [];
  const today = getTodayDateKey();

  if (localStorage.getItem(FIRST_ENTRY_STAR_COLLECTED_KEY) !== '1') {
    pending.push({ id: 'first-entry', exp: 50 });
  }

  if (localStorage.getItem(SIGNIN_STAR_PENDING_KEY) === today && localStorage.getItem(SIGNIN_STAR_COLLECTED_KEY) !== today) {
    pending.push({ id: 'login-signin', exp: 20 });
  }

  return pending;
};

const isPreviewStar = (id: string) => id.startsWith('preview-');

export function useExpStars(totalExp: Ref<number>) {
  const expStars = ref<ExpStarItem[]>(createExpStars(getPendingExpRewards()));

  const syncExpStars = () => {
    expStars.value = createExpStars(getPendingExpRewards());
  };

  const visibleExpStars = computed(() => expStars.value.filter((s) => !s.collected));

  const getExpStarSize = (exp: number) => {
    const anchor = EXP_STAR_SIZE_ANCHOR as Record<number, { w: number; h: number }>;
    if (anchor[exp]) return anchor[exp];
    const t = Math.min(1, Math.max(0, (exp - 10) / (MAX_TOTAL_EXP - 10)));
    return {
      w: EXP_STAR_SIZE_ANCHOR[10].w + t * (EXP_STAR_SIZE_ANCHOR[2200].w - EXP_STAR_SIZE_ANCHOR[10].w),
      h: EXP_STAR_SIZE_ANCHOR[10].h + t * (EXP_STAR_SIZE_ANCHOR[2200].h - EXP_STAR_SIZE_ANCHOR[10].h),
    };
  };

  const getExpStarStyle = (star: ExpStarItem) => {
    const size = getExpStarSize(star.exp);
    return {
      left: `${(star.left / GARDEN_BOX_W) * 100}%`,
      top: `${(star.top / GARDEN_STARS_ZONE_H) * 100}%`,
      '--star-w': pxToVw(size.w),
      '--star-h': pxToVw(size.h),
      '--float-delay': `${star.floatDelay}s`,
    };
  };

  const collectExpStar = (star: ExpStarItem) => {
    if (star.collected || star.collecting) return;
    star.collecting = true;
    window.setTimeout(() => {
      star.collected = true;
      star.collecting = false;
      totalExp.value = Math.min(MAX_TOTAL_EXP, totalExp.value + star.exp);
      if (star.id === 'first-entry') {
        localStorage.setItem(FIRST_ENTRY_STAR_COLLECTED_KEY, '1');
      }
      if (star.id === 'login-signin') {
        localStorage.setItem(SIGNIN_STAR_COLLECTED_KEY, getTodayDateKey());
      }
      localStorage.setItem(TOTAL_EXP_STORAGE_KEY, String(totalExp.value));
      if (!isPreviewStar(star.id)) {
        syncExpStars();
      }
    }, COLLECT_ANIM_MS);
  };

  return {
    expStars,
    visibleExpStars,
    syncExpStars,
    getExpStarStyle,
    collectExpStar,
  };
}
