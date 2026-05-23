import { LOTTERY_PRIZE_POOL } from './prizes';
import type { MyPrizeItem } from '../types/my-prize';

export const IMG_MY_PRIZES_PANEL_BG =
  'http://oss-api-audio.zuidie.net/h5/anniversary2x/43e6a6dde00b2b0643c05edf878adc49/694bc8014a8d25ff531e0bd1b98ef000.png';

export const IMG_MY_PRIZE_ITEM_BG =
  'http://oss-api-audio.zuidie.net/h5/anniversary2x/de1446496a66348d18bd9c01376286f6/2af873a4ec159486050cd44d175d5415.png';

/** 随机明信片套装：整张封面 */
export const IMG_MY_PRIZE_COVER_POSTCARD_SET =
  'http://oss-api-audio.zuidie.net/h5/anniversary2x/adf448be67ddeb441c5ad4ba31dccd0b/27a4a25970aac34436c42f2233ab1d0b.png';

/** 其余奖品：82×82 礼物框 */
export const IMG_MY_PRIZE_COVER_FRAME =
  'http://oss-api-audio.zuidie.net/h5/anniversary2x/79fb3bb4890533002eeb47b4fb326b58/5d436fee489b4c19803736b5a383da26.png';

export const IMG_CONTACT_SERVICE_BTN =
  'http://oss-api-audio.zuidie.net/h5/anniversary2x/fce8a2f5bec06599a606aba75ac53e18/4198123825a6c70821fb0d5eb6423139.png';

const MOCK_DESC: Record<string, string> = {
  '1': '随机亲签，实物邮寄',
  '2': '3个周边，实物邮寄',
  '3': '苜蓿草奖励',
  '4': '金萝卜奖励',
  '5': '随机一套，实物邮寄',
  '6': '会员权益',
  '7': '超级会员权益',
  '8': '随机盲袋，实物邮寄',
  '9': '实体书，实物邮寄',
};

/** 预览用：奖池全部奖品（后续接接口替换） */
export const MOCK_MY_PRIZE_LIST: readonly MyPrizeItem[] = LOTTERY_PRIZE_POOL.map((prize) => {
  const isPostcardSet = prize.id === '5';

  if (isPostcardSet) {
    return {
      id: prize.id,
      title: `${prize.label} * 1套`,
      desc: MOCK_DESC[prize.id] ?? '实物邮寄',
      wonAt: '2026/01/01',
      coverMode: 'full' as const,
      cover: IMG_MY_PRIZE_COVER_POSTCARD_SET,
    };
  }

  return {
    id: prize.id,
    title: `${prize.label} * 1个`,
    desc: MOCK_DESC[prize.id] ?? '实物邮寄',
    wonAt: '2026/01/01',
    coverMode: 'framed' as const,
    cover: prize.image,
    prizeImageWidth: prize.imageWidth,
    prizeImageHeight: prize.imageHeight,
  };
});
