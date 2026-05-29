import { drawAnniversaryLottery } from '@/api/second-anniversary';
import type { LotteryPrizeItem } from '../constants/prizes';
import type { AnniversaryLotteryDrawData } from '../types/lottery-draw-api';

export interface LotteryDrawResult {
  /** 九宫格序号 0–8 */
  targetIndex: number;
  /** 接口返回的中奖奖品 */
  drawData: AnniversaryLotteryDrawData;
  /** 与奖池对齐后的展示数据（文案用接口，图片用本地） */
  prize: LotteryPrizeItem;
}

/** 中奖 id 与奖池 prizeId 对齐，合并展示字段 */
export const mergeDrawPrizeWithPool = (
  draw: AnniversaryLotteryDrawData,
  pool: LotteryPrizeItem[],
): { targetIndex: number; prize: LotteryPrizeItem } => {
  const targetIndex = pool.findIndex((p) => p.prizeId === draw.id);
  if (targetIndex < 0) {
    throw new Error('draw prize not in pool');
  }

  const local = pool[targetIndex];
  const label = draw.shortName || draw.name || local.label;

  return {
    targetIndex,
    prize: {
      ...local,
      prizeId: draw.id,
      label,
    },
  };
};

/** 立即抽奖 */
export const fetchLotteryDrawResult = async (pool: LotteryPrizeItem[]): Promise<LotteryDrawResult> => {
  const res = await drawAnniversaryLottery();
  const drawData = res?.data;

  if (!drawData?.id) {
    throw new Error('invalid draw result');
  }

  const { targetIndex, prize } = mergeDrawPrizeWithPool(drawData, pool);

  return {
    targetIndex,
    drawData,
    prize,
  };
};
