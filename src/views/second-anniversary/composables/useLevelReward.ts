import { computed } from 'vue';
import { GROWTH_STAGES } from '../constants/growth';
import { LEVEL_REWARD_ICONS } from '../constants/images';
import { LEVEL_REWARD_DESC } from '../constants/level-reward';

export function useLevelReward() {
  const levelRewardList = computed(() =>
    GROWTH_STAGES.map((stage, i) => ({
      level: i + 1,
      label: stage.label,
      icon: LEVEL_REWARD_ICONS[i],
      desc: LEVEL_REWARD_DESC[i],
    })),
  );

  return { levelRewardList };
}
