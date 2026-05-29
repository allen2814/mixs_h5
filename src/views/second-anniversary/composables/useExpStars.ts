import { computed, ref, type Ref } from 'vue';
import { showToast } from 'vant';
import {
  COLLECT_ANIM_MS,
  EXP_STAR_SIZE_ANCHOR,
  GARDEN_BOX_W,
  GARDEN_STARS_ZONE_H,
  GROWTH_STAGES,
  MAX_EXP_STARS,
  MAX_TOTAL_EXP,
} from '../constants/growth';
import { TOTAL_EXP_STORAGE_KEY } from '../constants/storage-keys';
import type { ExpStarItem, PendingExpReward } from '../types';
import { pxToVw } from '../utils/design';

/** 临时：首页展示各等级经验星星效果，上线前改为 false */
const ENABLE_PREVIEW_LEVEL_STARS = false;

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

/** 固定槽位坐标，星星领取后其余位置不变 */
const FIXED_STAR_POSITIONS = getBottomStarPositions(MAX_EXP_STARS);

const toStarId = (taskId: number) => `task-${taskId}`;

const getNextAvailableSlot = (stars: ExpStarItem[]) => {
  const used = new Set(stars.map((star) => star.slotIndex));
  for (let i = 0; i < MAX_EXP_STARS; i++) {
    if (!used.has(i)) return i;
  }
  return MAX_EXP_STARS - 1;
};

const buildExpStar = (reward: PendingExpReward, slotIndex: number): ExpStarItem => {
  const pos = FIXED_STAR_POSITIONS[slotIndex];
  return {
    taskId: reward.taskId,
    id: toStarId(reward.taskId),
    exp: reward.exp,
    slotIndex,
    left: pos.left,
    top: pos.top,
    floatDelay: Number(((slotIndex * 0.22) % 1.8).toFixed(2)),
    collected: false,
    collecting: false,
  };
};

const getPreviewLevelStarRewards = (): PendingExpReward[] =>
  GROWTH_STAGES.map((stage, index) => ({
    taskId: 9000 + index,
    exp: stage.threshold,
  }));

type ExpStarsOptions = {
  onCollectTaskReward: (taskId: number) => Promise<void>;
};

export function useExpStars(totalExp: Ref<number>, options: ExpStarsOptions) {
  const revealedTaskStars = ref<PendingExpReward[]>([]);
  const expStars = ref<ExpStarItem[]>(
    ENABLE_PREVIEW_LEVEL_STARS
      ? getPreviewLevelStarRewards()
          .slice(0, MAX_EXP_STARS)
          .map((reward, index) => buildExpStar(reward, index))
      : [],
  );

  if (ENABLE_PREVIEW_LEVEL_STARS) {
    revealedTaskStars.value = getPreviewLevelStarRewards();
  }

  /** 点击任务「领取」后展示对应 taskId 的经验星 */
  const addTaskExpStar = (reward: PendingExpReward) => {
    if (revealedTaskStars.value.some((item) => item.taskId === reward.taskId)) return;
    if (expStars.value.some((item) => item.taskId === reward.taskId)) return;

    revealedTaskStars.value = [...revealedTaskStars.value, reward];
    const slotIndex = getNextAvailableSlot(expStars.value);
    expStars.value = [...expStars.value, buildExpStar(reward, slotIndex)];
  };

  const removeTaskExpStar = (taskId: number) => {
    revealedTaskStars.value = revealedTaskStars.value.filter((item) => item.taskId !== taskId);
    expStars.value = expStars.value.filter((item) => item.taskId !== taskId);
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

  const isPreviewStar = (taskId: number) => taskId >= 9000;

  const collectExpStar = async (star: ExpStarItem) => {
    if (star.collected || star.collecting) return;

    if (isPreviewStar(star.taskId)) {
      star.collecting = true;
      window.setTimeout(() => {
        star.collected = true;
        star.collecting = false;
        totalExp.value = Math.min(MAX_TOTAL_EXP, totalExp.value + star.exp);
        localStorage.setItem(TOTAL_EXP_STORAGE_KEY, String(totalExp.value));
        removeTaskExpStar(star.taskId);
      }, COLLECT_ANIM_MS);
      return;
    }

    star.collecting = true;
    try {
      await options.onCollectTaskReward(star.taskId);
      window.setTimeout(() => {
        star.collected = true;
        star.collecting = false;
        removeTaskExpStar(star.taskId);
      }, COLLECT_ANIM_MS);
    } catch {
      star.collecting = false;
      showToast('领取失败，请稍后重试');
    }
  };

  return {
    expStars,
    visibleExpStars,
    addTaskExpStar,
    removeTaskExpStar,
    getExpStarStyle,
    collectExpStar,
  };
}
