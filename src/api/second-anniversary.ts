import { http } from '@/utils/request';
import type { AnniversaryInfoData } from '@/views/second-anniversary/types/anniversary-info';
import type { LaborDayPrizeUserData } from '@/views/second-anniversary/types/prize-user';

/** 二周年活动用户信息 */
export function getAnniversaryInfo() {
  return http.get<{ code: number; data: AnniversaryInfoData; msg?: string }>('/second-anniversary/v1/anniversary/info');
}

/** 等级奖励弹窗：用户奖品/等级权益 */
export function getLaborDayPrizeUser() {
  return http.get<{ code: number; data: LaborDayPrizeUserData; msg?: string }>('/second-anniversary/v1/anniversary/level/list');
}

/** 抽奖：返回中奖格子序号 1–9（字段名以后端为准，前端在 parseLotteryDrawPrizeNo 兼容） */
export function drawAnniversaryLottery() {
  return http.post<{ code: number; data?: unknown; msg?: string }>('/second-anniversary/v1/anniversary/lottery/draw');
}

/** 等级奖励手动领取 */
export function claimAnniversaryLevelReward(data?: { levelId?: number }) {
  return http.post<{ code: number; data?: unknown; msg?: string }>('/second-anniversary/v1/anniversary/level/claim', data ?? {});
}
