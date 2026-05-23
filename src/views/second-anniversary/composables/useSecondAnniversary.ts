import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { showToast } from 'vant';
import { QUICK_ACTIONS } from '../constants/quick-actions';
import { TOTAL_EXP_STORAGE_KEY } from '../constants/storage-keys';
import { useAnniversaryGrowth } from './useAnniversaryGrowth';
import { useAnniversaryTasks } from './useAnniversaryTasks';
import { useExpStars } from './useExpStars';
import { useLevelReward } from './useLevelReward';

export function useSecondAnniversary() {
  const router = useRouter();
  const refreshing = ref(false);
  const showRulesPopup = ref(false);
  const showLevelRewardPopup = ref(false);
  const totalExp = ref(0);

  const growth = useAnniversaryGrowth(totalExp);
  const { syncExpStars, ...expStars } = useExpStars(totalExp);
  const tasks = useAnniversaryTasks(syncExpStars);
  const { levelRewardList, levelRewardLevel, levelRewardIsMaxLevel, levelRewardExpToNextLevel, prizeUserLoading } = useLevelReward(
    totalExp,
    showLevelRewardPopup,
  );

  const pullRefreshDisabled = computed(() => showRulesPopup.value || showLevelRewardPopup.value);

  const handleQuickAction = (id: string) => {
    if (id === 'level-reward') {
      showLevelRewardPopup.value = true;
      return;
    }
    if (id === 'discount-mall') {
      router.push('/second-anniversary/discount-mall');
      return;
    }
    if (id === 'lottery') {
      router.push('/second-anniversary/lottery');
      return;
    }
    const item = QUICK_ACTIONS.find((a) => a.id === id);
    showToast(item?.label ?? '');
  };

  const loadPageData = async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    totalExp.value = Number(localStorage.getItem(TOTAL_EXP_STORAGE_KEY) || 0) || 0;
    tasks.initTaskState();
  };

  const onRefresh = async () => {
    try {
      await loadPageData();
    } catch {
      showToast('刷新失败，请稍后重试');
    } finally {
      refreshing.value = false;
    }
  };

  onMounted(() => {
    loadPageData();
  });

  return {
    refreshing,
    showRulesPopup,
    showLevelRewardPopup,
    pullRefreshDisabled,
    totalExp,
    quickActions: QUICK_ACTIONS,
    handleQuickAction,
    onRefresh,
    levelRewardList,
    levelRewardLevel,
    levelRewardIsMaxLevel,
    levelRewardExpToNextLevel,
    prizeUserLoading,
    ...growth,
    ...expStars,
    ...tasks,
  };
}
