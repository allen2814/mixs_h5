/** 接口 GET /v1/anniversary/info 返回 data */
export interface AnniversaryInfoData {
  /** 金萝卜数量 */
  golden_turnip: number;
  /** 抽奖券数量 */
  ticketCount: number;
  /** 经验值 */
  experience: number;
  /** 等级 */
  level: number;
  /** 等级名称 */
  levelTitle: string;
  /** 当前折扣（如 95 表示 9.5 折） */
  currentDiscount: number;
  /** 剩余折扣可购买次数 */
  purchaseRemain: number;
  /** 下一等级所需经验 */
  nextLevelExp: number;
  /** 是否开启双倍经验 */
  isDoubleExp: boolean;
  /** 活动固定基础折扣（恒为 95） */
  fixedDiscount: number;
}
