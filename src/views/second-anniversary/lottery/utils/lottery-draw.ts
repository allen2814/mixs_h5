import { drawAnniversaryLottery } from '@/api/second-anniversary';

export interface LotteryDrawResult {
  /** 中奖格子序号 1–9（横向从左到右） */
  prizeNo: number;
}

const isValidPrizeNo = (value: unknown): value is number => {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= 9;
};

/** 解析抽奖接口返回的中奖序号 */
export const parseLotteryDrawPrizeNo = (payload: unknown): number | null => {
  if (payload == null) return null;

  if (typeof payload === 'number' || typeof payload === 'string') {
    const n = Number(payload);
    return isValidPrizeNo(n) ? n : null;
  }

  if (typeof payload === 'object') {
    const obj = payload as Record<string, unknown>;
    const candidates = [obj.prizeNo, obj.prizeIndex, obj.index, obj.slot, obj.id, obj.prizeId];

    for (const raw of candidates) {
      const n = Number(raw);
      if (isValidPrizeNo(n)) return n;
    }
  }

  return null;
};

/** 抽奖：返回中奖序号 1–9 */
export const fetchLotteryDrawResult = async (): Promise<LotteryDrawResult> => {
  try {
    const res = await drawAnniversaryLottery();
    const prizeNo = parseLotteryDrawPrizeNo(res?.data ?? res);

    if (prizeNo != null) {
      return { prizeNo };
    }
  } catch {
    // 接口未就绪时使用 mock
  }

  await new Promise((resolve) => setTimeout(resolve, 280));
  return { prizeNo: Math.floor(Math.random() * 9) + 1 };
};
