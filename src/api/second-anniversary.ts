import { http } from '@/utils/request';
import type { LaborDayPrizeUserData } from '@/views/second-anniversary/types/prize-user';

/** 等级奖励弹窗：用户奖品/等级权益 */
export function getLaborDayPrizeUser() {
  return http.get<{ code: number; data: LaborDayPrizeUserData; msg?: string }>('/second-anniversary/v1/anniversary/level/list');
}
