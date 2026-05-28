import { computed, ref, watch, type Ref } from 'vue';
import { showToast } from 'vant';
import { getLaborDayPrizeUser } from '@/api/second-anniversary';
import { LEVEL_REWARD_ICONS } from '../constants/images';
import type { LaborDayPrizeLevelItem, LaborDayPrizeUserData } from '../types/prize-user';
import type { LevelRewardItem } from '../types';
import { parseRewardDesc } from '../utils/reward-desc';

const mapLevelItem = (item: LaborDayPrizeLevelItem): Omit<LevelRewardItem, 'isCurrent' | 'isCurrentMax' | 'isLocked'> => ({
  level: item.levelId,
  label: item.title,
  icon: LEVEL_REWARD_ICONS[item.levelId - 1] ?? LEVEL_REWARD_ICONS[0],
  desc: parseRewardDesc(item.rewardDesc),
  reached: item.reached,
  expRequired: item.expRequired,
});

export function useLevelReward(totalExp: Ref<number>, showPopup: Ref<boolean>) {
  const prizeUserData = ref<LaborDayPrizeUserData | null>(null);
  const prizeUserLoading = ref(false);

  const currentLevel = computed(() => {
    const list = prizeUserData.value?.list ?? [];
    const reached = list.filter((i) => i.reached);
    if (!reached.length) return 1;
    return Math.max(...reached.map((i) => i.levelId));
  });

  const isMaxLevel = computed(() => {
    const list = prizeUserData.value?.list ?? [];
    if (!list.length) return false;
    return list.every((i) => i.reached);
  });

  const expToNextLevel = computed(() => {
    const list = prizeUserData.value?.list ?? [];
    const next = list.find((i) => !i.reached);
    if (!next) return 0;
    return Math.max(0, next.expRequired - totalExp.value);
  });

  const levelRewardList = computed<LevelRewardItem[]>(() => {
    const list = prizeUserData.value?.list ?? [];
    const cur = currentLevel.value;
    const max = isMaxLevel.value;

    return list.map((item) => {
      const base = mapLevelItem(item);
      const isCurrent = base.level === cur && !max;
      const isCurrentMax = base.level === cur && max;
      return {
        ...base,
        isCurrent,
        isCurrentMax,
        isLocked: !item.reached,
      };
    });
  });

  const fetchPrizeUser = async () => {
    if (prizeUserLoading.value) return;
    prizeUserLoading.value = true;
    try {
      const res = await getLaborDayPrizeUser();
      if (res?.data?.list?.length) {
        prizeUserData.value = res.data;
      } else {
        prizeUserData.value = null;
      }
    } catch {
      prizeUserData.value = null;
      showToast('等级奖励加载失败，请稍后重试');
    } finally {
      prizeUserLoading.value = false;
    }
  };

  watch(showPopup, (show) => {
    if (show) fetchPrizeUser();
  });

  return {
    levelRewardList,
    levelRewardLevel: currentLevel,
    levelRewardIsMaxLevel: isMaxLevel,
    levelRewardExpToNextLevel: expToNextLevel,
    prizeUserLoading,
  };
}
