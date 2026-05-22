/** 接口 /v1/anniversary/level/list 返回 data */
export interface LaborDayPrizeUserData {
  list: LaborDayPrizeLevelItem[];
}

export interface LaborDayPrizeLevelItem {
  levelId: number;
  expRequired: number;
  title: string;
  rewardDesc: string;
  rewardType: number;
  rewardTickets: number;
  isDoubleExp: boolean;
  reached: boolean;
}
