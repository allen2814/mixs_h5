import { ref } from 'vue';
import { showToast } from 'vant';
import { getAnniversaryLotteryPrizeUser } from '@/api/second-anniversary';
import type { LotteryPrizeItem } from '../constants/prizes';
import type { MyPrizeItem } from '../types/my-prize';
import { mapLotteryPrizeUserToList } from '../utils/lottery-prize-user';

export function useMyPrizeList(getPrizePool: () => LotteryPrizeItem[]) {
  const myPrizeList = ref<MyPrizeItem[]>([]);
  const myPrizeLoading = ref(false);

  const fetchMyPrizeList = async () => {
    if (myPrizeLoading.value) return;
    myPrizeLoading.value = true;
    try {
      const res = await getAnniversaryLotteryPrizeUser();
      myPrizeList.value = mapLotteryPrizeUserToList(res?.data, getPrizePool());
    } catch {
      myPrizeList.value = [];
      showToast('我的奖品加载失败，请稍后重试');
    } finally {
      myPrizeLoading.value = false;
    }
  };

  return {
    myPrizeList,
    myPrizeLoading,
    fetchMyPrizeList,
  };
}
