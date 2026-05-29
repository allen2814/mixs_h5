import { computed, nextTick, ref, type Ref } from 'vue';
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

const STAR_ZONE = {
  cx: GARDEN_BOX_W / 2,
  cy: GARDEN_STARS_ZONE_H - 10,
  radius: Math.min(88, 44 + MAX_EXP_STARS * 7),
  minLeft: 8,
  maxLeft: GARDEN_BOX_W - 8,
  minTop: 8,
  maxTop: GARDEN_STARS_ZONE_H - 4,
};

const clampStarCoord = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** 底部弧形区域内随机落点，尽量与已有太阳保持距离 */
const getRandomStarPosition = (existingStars: ExpStarItem[]) => {
  const minDist = 28;
  const maxAttempts = 16;

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const angle = -Math.PI + Math.random() * Math.PI;
    const jitter = STAGGER_OFFSETS[Math.floor(Math.random() * STAGGER_OFFSETS.length)];
    const left = clampStarCoord(
      Math.round((STAR_ZONE.cx + STAR_ZONE.radius * Math.cos(angle) + jitter.dx) * 10) / 10,
      STAR_ZONE.minLeft,
      STAR_ZONE.maxLeft,
    );
    const top = clampStarCoord(
      Math.round((STAR_ZONE.cy + STAR_ZONE.radius * Math.sin(angle) + jitter.dy) * 10) / 10,
      STAR_ZONE.minTop,
      STAR_ZONE.maxTop,
    );

    const tooClose = existingStars.some((star) => {
      if (star.collected) return false;
      const dx = star.left - left;
      const dy = star.top - top;
      return Math.hypot(dx, dy) < minDist;
    });

    if (!tooClose) {
      return {
        left,
        top,
        floatDelay: Number((Math.random() * 1.8).toFixed(2)),
      };
    }
  }

  const fallbackAngle = -Math.PI + Math.random() * Math.PI;
  return {
    left: clampStarCoord(
      Math.round((STAR_ZONE.cx + STAR_ZONE.radius * Math.cos(fallbackAngle)) * 10) / 10,
      STAR_ZONE.minLeft,
      STAR_ZONE.maxLeft,
    ),
    top: clampStarCoord(
      Math.round((STAR_ZONE.cy + STAR_ZONE.radius * Math.sin(fallbackAngle)) * 10) / 10,
      STAR_ZONE.minTop,
      STAR_ZONE.maxTop,
    ),
    floatDelay: Number((Math.random() * 1.8).toFixed(2)),
  };
};

const toStarId = (taskId: number) => `task-${taskId}`;

const buildExpStar = (reward: PendingExpReward, existingStars: ExpStarItem[]): ExpStarItem => {
  const { left, top, floatDelay } = getRandomStarPosition(existingStars);
  return {
    taskId: reward.taskId,
    id: toStarId(reward.taskId),
    exp: reward.exp,
    slotIndex: -1,
    left,
    top,
    floatDelay,
    collected: false,
    collecting: false,
  };
};
const getPreviewLevelStarRewards = (): PendingExpReward[] =>
  GROWTH_STAGES.map((stage, index) => ({
    taskId: 9000 + index,
    exp: stage.threshold,
  }));

const createPreviewStars = (): ExpStarItem[] => {
  const previewStars: ExpStarItem[] = [];
  getPreviewLevelStarRewards()
    .slice(0, MAX_EXP_STARS)
    .forEach((reward) => {
      previewStars.push(buildExpStar(reward, previewStars));
    });
  return previewStars;
};

type ExpStarsOptions = {
  onCollectTaskReward: (taskId: number) => Promise<void>;
};

export function useExpStars(totalExp: Ref<number>, options: ExpStarsOptions) {
  const revealedTaskStars = ref<PendingExpReward[]>([]);
  const expStars = ref<ExpStarItem[]>(ENABLE_PREVIEW_LEVEL_STARS ? createPreviewStars() : []);

  if (ENABLE_PREVIEW_LEVEL_STARS) {
    revealedTaskStars.value = getPreviewLevelStarRewards();
  }

  const isPreviewStar = (taskId: number) => taskId >= 9000;

  const findExpStar = (taskId: number) => expStars.value.find((item) => item.taskId === taskId);

  const collectExpStar = async (starOrTaskId: ExpStarItem | number) => {
    const taskId = typeof starOrTaskId === 'number' ? starOrTaskId : starOrTaskId.taskId;
    const star = findExpStar(taskId);
    if (!star || star.collected || star.collecting) return;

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

  /** 点击任务「领取」后展示对应 taskId 的经验星；autoCollect 为 true 时自动收星（等同再点太阳） */
  const addTaskExpStar = (reward: PendingExpReward, autoCollect = false) => {
    if (revealedTaskStars.value.some((item) => item.taskId === reward.taskId)) return;
    if (expStars.value.some((item) => item.taskId === reward.taskId)) return;

    revealedTaskStars.value = [...revealedTaskStars.value, reward];
    const star = buildExpStar(reward, expStars.value);
    expStars.value = [...expStars.value, star];

    if (autoCollect) {
      void nextTick(() => {
        void collectExpStar(reward.taskId);
      });
    }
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

  return {
    expStars,
    visibleExpStars,
    addTaskExpStar,
    removeTaskExpStar,
    getExpStarStyle,
    collectExpStar,
  };
}
