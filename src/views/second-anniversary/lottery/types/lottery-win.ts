export interface LotteryWinPrize {
  id: string;
  title: string;
  coverMode: 'full' | 'framed';
  cover: string;
  prizeImageWidth?: number;
  prizeImageHeight?: number;
}
