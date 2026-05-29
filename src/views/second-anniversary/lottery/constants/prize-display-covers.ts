/** 我的奖品 / 中奖弹层：正方形整图封面（非图套图） */
export const PRIZE_DISPLAY_COVER_BY_ID: Record<string, string> = {
  '1': 'https://oss-api-audio.zuidie.net/h5/anniversary2x/f551c0d0b4f26297b0879a85fe55e4bd/da01f8ef66d08d0acdf63eff6d37216a.png',
  '2': 'https://oss-api-audio.zuidie.net/h5/anniversary2x/15843158835d8dcf3e5cbbe7e8311508/e87b8dbf024acbe8ed5f0f49353b599a.png',
  '3': 'https://oss-api-audio.zuidie.net/h5/anniversary2x/73815cc8c4eeb19500409d8e72c110a6/5de1e4343c4949d1180ba65d61b0e7f9.png',
  '4': 'https://oss-api-audio.zuidie.net/h5/anniversary2x/98b6a453e3cdd013ec0f4d1b68601a7f/8a78be154add00c2bcbd994c582ae143.png',
  '5': 'https://oss-api-audio.zuidie.net/h5/anniversary2x/adf448be67ddeb441c5ad4ba31dccd0b/27a4a25970aac34436c42f2233ab1d0b.png',
  '6': 'https://oss-api-audio.zuidie.net/h5/anniversary2x/d35fa63a266de39c848963d8865ac3d3/d78efb2473234dfc7876ee137b99e66b.png',
  '7': 'https://oss-api-audio.zuidie.net/h5/anniversary2x/7d2ae21a4dd1fa03c5801803ab9ad93e/3c9f0b694b65044ca4916b90dde3d72b.png',
  '8': 'https://oss-api-audio.zuidie.net/h5/anniversary2x/d9676337b958e036e76d8303aa3f0f23/4dbb2b8ca2d9f040fad9efae5a5c35c6.png',
  '9': 'https://oss-api-audio.zuidie.net/h5/anniversary2x/d3118c6f4898133e0695a5d80e56aa21/23a8539d15be6a52d9b1cad8161c421c.png',
};

/** 中奖弹层：随机明信片套装专用图 */
export const IMG_LOTTERY_WIN_POSTCARD_SET =
  'https://oss-api-audio.zuidie.net/h5/anniversary2x/a9c09bc47c5f75890f91c0a59a7bebe1/819a0eb0142f30ba6f2dc69d126980cc.png';

export const getPrizeDisplayCover = (prizeId: string, forWinPopup = false): string => {
  if (forWinPopup && prizeId === '5') {
    return IMG_LOTTERY_WIN_POSTCARD_SET;
  }
  return PRIZE_DISPLAY_COVER_BY_ID[prizeId] ?? '';
};
