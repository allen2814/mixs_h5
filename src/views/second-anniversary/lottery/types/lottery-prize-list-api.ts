/** GET /api/v1/anniversary/prize_list 单条奖品 */
export interface AnniversaryLotteryPrizeListItem {
  id: number;
  name: string;
  shortName: string;
  icon: string;
}

/** GET /api/v1/anniversary/prize_list 返回 data */
export interface AnniversaryLotteryPrizeListData {
  activityStartTime: number;
  activityEndTime: number;
  remainTimes: number;
  list: AnniversaryLotteryPrizeListItem[];
}
