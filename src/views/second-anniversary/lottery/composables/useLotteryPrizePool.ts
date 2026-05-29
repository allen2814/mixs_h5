import { onMounted, ref } from 'vue';
import { showToast } from 'vant';
import { getAnniversaryLotteryPrizeList } from '@/api/second-anniversary';
import type { LotteryPrizeItem } from '../constants/prizes';
import { resolveLotteryPrizePool } from '../utils/lottery-prize-list';

export function useLotteryPrizePool() {
  const prizePool = ref<LotteryPrizeItem[]>([]);
  const remainDrawCount = ref(0);
  const activityStartTime = ref(0);
  const activityEndTime = ref(0);
  const prizePoolLoading = ref(false);
  const prizePoolLoaded = ref(false);

  const fetchPrizePool = async () => {
    if (prizePoolLoading.value) return;
    prizePoolLoading.value = true;
    try {
      const res = await getAnniversaryLotteryPrizeList();
      const resolved = resolveLotteryPrizePool(res?.data);
      prizePool.value = resolved.prizePool;
      remainDrawCount.value = resolved.remainTimes;
      activityStartTime.value = resolved.activityStartTime;
      activityEndTime.value = resolved.activityEndTime;
    } catch {
      const fallback = resolveLotteryPrizePool(null);
      prizePool.value = fallback.prizePool;
      remainDrawCount.value = fallback.remainTimes;
      showToast('奖池加载失败，请稍后重试');
    } finally {
      prizePoolLoading.value = false;
      prizePoolLoaded.value = true;
    }
  };

  onMounted(() => {
    void fetchPrizePool();
  });

  return {
    prizePool,
    remainDrawCount,
    activityStartTime,
    activityEndTime,
    prizePoolLoading,
    prizePoolLoaded,
    fetchPrizePool,
  };
}
