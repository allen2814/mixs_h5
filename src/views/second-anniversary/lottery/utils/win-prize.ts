import { IMG_MY_PRIZE_COVER_POSTCARD_SET } from '../constants/my-prizes';
import { WIN_PRIZE_DISPLAY_SIZE } from '../constants/win-popup';
import type { LotteryPrizeItem } from '../constants/prizes';
import type { LotteryWinPrize } from '../types/lottery-win';

const MY_PRIZE_FRAME_SIZE = 82;
const INNER_SCALE_BOOST = 1.12;

export const isPostcardSetPrize = (prize: LotteryPrizeItem) => prize.id === '5';

export const buildLotteryWinPrize = (prize: LotteryPrizeItem): LotteryWinPrize => {
  const isPostcardSet = isPostcardSetPrize(prize);

  if (isPostcardSet) {
    return {
      id: prize.id,
      title: `${prize.label} * 1套`,
      coverMode: 'full',
      cover: IMG_MY_PRIZE_COVER_POSTCARD_SET,
    };
  }

  const { width, height } = scalePrizeImageForWin(prize.imageWidth, prize.imageHeight);

  return {
    id: prize.id,
    title: `${prize.label} * 1个`,
    coverMode: 'framed',
    cover: prize.image,
    prizeImageWidth: width,
    prizeImageHeight: height,
  };
};

/** 219 展示区相对 82 框图等比放大内嵌礼物图 */
export const scalePrizeImageForWin = (imageWidth: number, imageHeight: number) => {
  const ratio = (WIN_PRIZE_DISPLAY_SIZE / MY_PRIZE_FRAME_SIZE) * INNER_SCALE_BOOST;
  const maxSide = WIN_PRIZE_DISPLAY_SIZE * 0.88;
  let width = imageWidth * ratio;
  let height = imageHeight * ratio;
  const max = Math.max(width, height);

  if (max > maxSide) {
    const shrink = maxSide / max;
    width *= shrink;
    height *= shrink;
  }

  return {
    width: Math.round(width),
    height: Math.round(height),
  };
};
