import { IMG_PRIZE_CARD_BG_POSTCARD } from './images';

export interface LotteryPrizeItem {
  /** 本地资源序号 1–9（图片、弹层封面映射） */
  id: string;
  /** 接口奖品 id */
  prizeId?: number;
  label: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  /** 自定义奖品框背景，默认使用标准框图 */
  cardBg?: string;
}

export const LOTTERY_PRIZE_POOL: readonly LotteryPrizeItem[] = [
  {
    id: '1',
    label: '随机亲签明信片',
    image: 'https://oss-api-audio.zuidie.net/h5/anniversary2x/e1ab2df3bd9a4dec4d06ab2ea1e5e608/9e8a7e0d101d38cfb0fee826def15021.png',
    imageWidth: 80,
    imageHeight: 70,
  },
  {
    id: '2',
    label: '二周年实体周边',
    image: 'https://oss-api-audio.zuidie.net/h5/anniversary2x/23bd2d19888b2ff8bd08e47401b5daa9/7896e65878a06a0095b17caa2735b146.png',
    imageWidth: 80,
    imageHeight: 51,
  },
  {
    id: '3',
    label: '苜蓿草*20个',
    image: 'https://oss-api-audio.zuidie.net/h5/anniversary2x/bf03ada7d62be707b3a273a233b89617/21630e01f7f2629f5672917aa6e6dd73.png',
    imageWidth: 50,
    imageHeight: 58,
  },
  {
    id: '4',
    label: '金萝卜*2个',
    image: 'https://oss-api-audio.zuidie.net/h5/anniversary2x/1fcd53f90e2b0a21b413b6c99d4e66a8/0c258fd1c777a316cddcf7816ff44ca6.png',
    imageWidth: 63,
    imageHeight: 63,
  },
  {
    id: '5',
    label: '随机明信片套装',
    image: 'https://oss-api-audio.zuidie.net/h5/anniversary2x/3c177c7a0cd3da2cb48fa28b40586199/811e8e1c7b7de395fbb0be9db75cec17.png',
    imageWidth: 80,
    imageHeight: 72,
    cardBg: IMG_PRIZE_CARD_BG_POSTCARD,
  },
  {
    id: '6',
    label: 'VIP*2天',
    image: 'https://oss-api-audio.zuidie.net/h5/anniversary2x/799f4dabfb5e7369c83a9dc5a3af53a2/f84e94b871ab0f751152ab00bc61c6a0.png',
    imageWidth: 70,
    imageHeight: 21,
  },
  {
    id: '7',
    label: 'SVIP*2天',
    image: 'https://oss-api-audio.zuidie.net/h5/anniversary2x/e56a621fd8f9a850152e7cb4834a4d2d/f7eb9deeb81ab8ebe32f5df7eaf7aa0c.png',
    imageWidth: 70,
    imageHeight: 23,
  },
  {
    id: '8',
    label: '随机剧集周边盲袋',
    image: 'https://oss-api-audio.zuidie.net/h5/anniversary2x/1c8cf37d05952f7ca8dd7653f0acc0bf/b2f72c5a93dc493171a9bdf41595ce41.png',
    imageWidth: 64,
    imageHeight: 77,
  },
  {
    id: '9',
    label: '热播剧集实体书',
    image: 'https://oss-api-audio.zuidie.net/h5/anniversary2x/9c7da70bc9df746d623e3a0dc73fb811/c6f530c366515734da086a4dcbb215d4.png',
    imageWidth: 77,
    imageHeight: 72,
  },
];
