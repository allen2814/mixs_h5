/** GET /api/v1/anniversary/prize_user 单条我的奖品（字段待后端确认后补全） */
export interface AnniversaryLotteryPrizeUserItem {
  id?: number | string;
  prizeId?: number;
  title?: string;
  name?: string;
  shortName?: string;
  desc?: string;
  remark?: string;
  description?: string;
  cover?: string;
  image?: string;
  wonAt?: string | number;
  createTime?: string | number;
  time?: string | number;
  getTime?: string | number;
  [key: string]: unknown;
}

/** GET /api/v1/anniversary/prize_user 返回 data */
export type AnniversaryLotteryPrizeUserData =
  | AnniversaryLotteryPrizeUserItem[]
  | {
      list?: AnniversaryLotteryPrizeUserItem[];
      prizeList?: AnniversaryLotteryPrizeUserItem[];
      [key: string]: unknown;
    };
