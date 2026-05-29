/** POST /api/v1/anniversary/draw 返回 data（中奖奖品） */
export interface AnniversaryLotteryDrawData {
  id: number;
  name: string;
  shortName: string;
  icon: string;
  desc: string;
  giveExp: number;
}
