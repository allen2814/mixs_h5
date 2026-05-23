import type { LotteryPrizeItem } from '../constants/prizes';

/** 弹窗 / 我的奖品：label 已带 * 数量则原样展示，否则补 *1份（套装 *1套） */
export const getPrizeDisplayTitle = (prize: LotteryPrizeItem): string => {
  if (/\*/.test(prize.label)) {
    return prize.label;
  }
  if (prize.id === '5') {
    return `${prize.label}*1套`;
  }
  return `${prize.label}*1份`;
};
