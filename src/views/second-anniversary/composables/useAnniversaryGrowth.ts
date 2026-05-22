import { computed, ref, watch, type Ref } from 'vue';
import { FLOWER_STAGE_ANIM_MS, getGrowthStageIndex, GROWTH_STAGES, MAX_TOTAL_EXP } from '../constants/growth';

export function useAnniversaryGrowth(totalExp: Ref<number>) {
  const currentGrowthStage = computed(() => GROWTH_STAGES[getGrowthStageIndex(totalExp.value)]);
  const growthStageIndex = computed(() => getGrowthStageIndex(totalExp.value));
  const level = computed(() => growthStageIndex.value + 1);
  const levelLabel = computed(() => currentGrowthStage.value.label);
  const isMaxLevel = computed(() => growthStageIndex.value >= GROWTH_STAGES.length - 1);
  const expToNextLevel = computed(() => {
    if (isMaxLevel.value) return 0;
    const idx = growthStageIndex.value;
    return Math.max(0, GROWTH_STAGES[idx + 1].threshold - totalExp.value);
  });
  const progressPercent = computed(() => Math.min(100, (totalExp.value / MAX_TOTAL_EXP) * 100));

  const flowerImgCurrent = ref<string>(GROWTH_STAGES[0].flower);
  const flowerImgPrev = ref<string | null>(null);
  const isFlowerStageAnimating = ref(false);

  watch(growthStageIndex, (newIdx, oldIdx) => {
    if (oldIdx === undefined) {
      flowerImgCurrent.value = GROWTH_STAGES[newIdx].flower;
      return;
    }
    if (newIdx === oldIdx) return;

    flowerImgPrev.value = GROWTH_STAGES[oldIdx].flower;
    flowerImgCurrent.value = GROWTH_STAGES[newIdx].flower;
    isFlowerStageAnimating.value = true;

    window.setTimeout(() => {
      flowerImgPrev.value = null;
      isFlowerStageAnimating.value = false;
    }, FLOWER_STAGE_ANIM_MS);
  });

  return {
    currentGrowthStage,
    growthStageIndex,
    level,
    levelLabel,
    isMaxLevel,
    expToNextLevel,
    progressPercent,
    flowerImgCurrent,
    flowerImgPrev,
    isFlowerStageAnimating,
  };
}
