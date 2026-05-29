import type { LotteryPrizeItem } from '../constants/prizes';
import { LOTTERY_PRIZE_POOL } from '../constants/prizes';
import type { AnniversaryLotteryPrizeListData } from '../types/lottery-prize-list-api';

export interface LotteryPrizeListResolved {
  prizePool: LotteryPrizeItem[];
  remainTimes: number;
  activityStartTime: number;
  activityEndTime: number;
}

const defaultResolved = (): LotteryPrizeListResolved => ({
  prizePool: [...LOTTERY_PRIZE_POOL],
  remainTimes: 0,
  activityStartTime: 0,
  activityEndTime: 0,
});

/** 接口 list 按顺序对齐本地九宫格：文案用接口，图片/尺寸用本地配置 */
export function mapLotteryPrizeListToPool(data: AnniversaryLotteryPrizeListData | null | undefined): LotteryPrizeListResolved {
  if (!data?.list?.length) {
    return defaultResolved();
  }

  const prizePool = data.list.map((item, index) => {
    const local = LOTTERY_PRIZE_POOL[index] ?? LOTTERY_PRIZE_POOL[LOTTERY_PRIZE_POOL.length - 1];
    const label = item.shortName || item.name || local.label;

    return {
      id: local.id,
      prizeId: item.id,
      label,
      image: local.image,
      imageWidth: local.imageWidth,
      imageHeight: local.imageHeight,
      cardBg: local.cardBg,
    };
  });

  return {
    prizePool,
    remainTimes: data.remainTimes ?? 0,
    activityStartTime: data.activityStartTime ?? 0,
    activityEndTime: data.activityEndTime ?? 0,
  };
}

export function resolveLotteryPrizePool(data: AnniversaryLotteryPrizeListData | null | undefined): LotteryPrizeListResolved {
  if (!data?.list?.length) {
    return defaultResolved();
  }
  return mapLotteryPrizeListToPool(data);
}
