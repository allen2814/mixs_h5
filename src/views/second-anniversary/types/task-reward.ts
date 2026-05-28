/** GET /api/v1/anniversary/dailytask/reward 返回 data（字段以后端为准） */
export interface AnniversaryTaskRewardData {
  experience?: number;
  ticketCount?: number;
  [key: string]: unknown;
}
