import { ref } from 'vue';
import type { AnniversaryShopRefreshData } from '../types/shop';

/** 礼盒区：折扣、抽奖券、剩余购买次数（由刷新接口或后续入口接口更新） */
export function useDiscountMallShop() {
  const currentDiscount = ref<number | null>(null);
  const lotteryTickets = ref(0);
  const purchaseRemain = ref(0);

  const applyShopData = (data: AnniversaryShopRefreshData) => {
    currentDiscount.value = data.currentDiscount;
    lotteryTickets.value = data.ticketCount;
    purchaseRemain.value = data.purchaseRemain;
  };

  return {
    currentDiscount,
    lotteryTickets,
    purchaseRemain,
    applyShopData,
  };
}
