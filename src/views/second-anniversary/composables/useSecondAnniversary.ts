import { computed, onMounted, ref } from 'vue';
import { showToast } from 'vant';
import { QUICK_ACTIONS } from '../constants/quick-actions';
import { TOTAL_EXP_STORAGE_KEY } from '../constants/storage-keys';
import { useAnniversaryGrowth } from './useAnniversaryGrowth';
import { useAnniversaryTasks } from './useAnniversaryTasks';
import { useExpStars } from './useExpStars';
import { useLevelReward } from './useLevelReward';

export function useSecondAnniversary() {
  const refreshing = ref(false);
  const showRulesPopup = ref(false);
  const showLevelRewardPopup = ref(false);
  const totalExp = ref(0);

  const growth = useAnniversaryGrowth(totalExp);
  const { syncExpStars, ...expStars } = useExpStars(totalExp);
  const tasks = useAnniversaryTasks(syncExpStars);
  const { levelRewardList } = useLevelReward();

  const pullRefreshDisabled = computed(() => showRulesPopup.value || showLevelRewardPopup.value);

  const handleQuickAction = (id: string) => {
    if (id === 'level-reward') {
      showLevelRewardPopup.value = true;
      return;
    }
    const item = QUICK_ACTIONS.find((a) => a.id === id);
    showToast(item?.label ?? '');
  };

  const handleClaimLevelReward = () => {
    showToast('领奖成功');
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
    handleClaimLevelReward,
    onRefresh,
    levelRewardList,
    ...growth,
    ...expStars,
    ...tasks,
  };
}
