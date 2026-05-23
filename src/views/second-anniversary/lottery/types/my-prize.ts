export interface MyPrizeItem {
  id: string;
  title: string;
  desc: string;
  wonAt: string;
  /**
   * full：整张封面（随机明信片套装）
   * framed：82 框图 + 内嵌礼物图
   */
  coverMode?: 'full' | 'framed';
  /** full 模式封面，或 framed 模式内嵌图 */
  cover?: string;
  prizeImageWidth?: number;
  prizeImageHeight?: number;
}
