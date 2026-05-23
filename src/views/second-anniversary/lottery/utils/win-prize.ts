import { getPrizeDisplayCover } from '../constants/prize-display-covers';
import type { LotteryPrizeItem } from '../constants/prizes';
import type { LotteryWinPrize } from '../types/lottery-win';
import { getPrizeDisplayTitle } from './prize-title';

export const isPostcardSetPrize = (prize: LotteryPrizeItem) => prize.id === '5';

export const buildLotteryWinPrize = (prize: LotteryPrizeItem): LotteryWinPrize => ({
  id: prize.id,
  title: getPrizeDisplayTitle(prize),
  cover: getPrizeDisplayCover(prize.id, true),
});
