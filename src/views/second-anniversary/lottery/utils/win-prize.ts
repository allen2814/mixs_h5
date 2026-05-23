import { getPrizeDisplayCover } from '../constants/prize-display-covers';
import type { LotteryPrizeItem } from '../constants/prizes';
import type { LotteryWinPrize } from '../types/lottery-win';

export const isPostcardSetPrize = (prize: LotteryPrizeItem) => prize.id === '5';

export const buildLotteryWinPrize = (prize: LotteryPrizeItem): LotteryWinPrize => {
  const isPostcardSet = isPostcardSetPrize(prize);

  return {
    id: prize.id,
    title: isPostcardSet ? `${prize.label} * 1套` : `${prize.label} * 1个`,
    cover: getPrizeDisplayCover(prize.id, true),
  };
};
