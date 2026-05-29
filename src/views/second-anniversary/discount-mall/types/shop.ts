/** 折扣商城刷新接口 /anniversary/shop/refresh 返回 data */
export interface AnniversaryShopRefreshData {
  /** 当前礼盒折扣（如 90 表示 9 折） */
  currentDiscount: number;
  /** 抽奖券余额 */
  ticketCount: number;
  /** 剩余可购买次数 */
  purchaseRemain: number;
  code?: number;
  msg?: string;
}
