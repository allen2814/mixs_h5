import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { showToast } from 'vant';
import { useAnniversaryStore } from '@/store/modules/anniversary';
import { QUICK_ACTIONS } from '../constants/quick-actions';
import { TOTAL_EXP_STORAGE_KEY } from '../constants/storage-keys';
import { useAnniversaryGrowth } from './useAnniversaryGrowth';
import { useAnniversaryTasks } from './useAnniversaryTasks';
import { useExpStars } from './useExpStars';
import { useLevelReward } from './useLevelReward';

export function useSecondAnniversary() {
  const router = useRouter();
  const anniversaryStore = useAnniversaryStore();
  const refreshing = ref(false);
  const showRulesPopup = ref(false);
  const showLevelRewardPopup = ref(false);
  const totalExp = ref(0);

  const growth = useAnniversaryGrowth(totalExp);
  const { syncExpStars, ...expStars } = useExpStars(totalExp);
  const tasks = useAnniversaryTasks(syncExpStars);
  const {
    levelRewardList,
    levelRewardLevel,
    levelRewardIsMaxLevel,
    levelRewardExpToNextLevel,
    prizeUserLoading,
    claimLoading,
    handleClaimLevelReward,
  } = useLevelReward(totalExp, showLevelRewardPopup);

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

  const applyAnniversaryInfo = () => {
    if (!anniversaryStore.info) return;
    totalExp.value = anniversaryStore.experience;
    localStorage.setItem(TOTAL_EXP_STORAGE_KEY, String(anniversaryStore.experience));
  };

  const fetchAnniversaryUserInfo = async (force = false) => {
    await anniversaryStore.fetchInfo(force);
    applyAnniversaryInfo();
  };

  const loadPageData = async () => {
    tasks.initTaskState();
    if (!anniversaryStore.info) {
      totalExp.value = Number(localStorage.getItem(TOTAL_EXP_STORAGE_KEY) || 0) || 0;
    }
  };

  const onRefresh = async () => {
    try {
      await fetchAnniversaryUserInfo(true);
      await loadPageData();
    } catch {
      showToast('刷新失败，请稍后重试');
    } finally {
      refreshing.value = false;
    }
  };

  onMounted(async () => {
    try {
      await fetchAnniversaryUserInfo();
    } catch {
      showToast(anniversaryStore.error || '获取活动信息失败');
    }
    await loadPageData();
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
    claimLoading,
    handleClaimLevelReward,
    anniversaryStore,
    ...growth,
    ...expStars,
    ...tasks,
  };
}
