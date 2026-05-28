import { http } from '@/utils/request';
import type { AnniversaryInfoData } from '@/views/second-anniversary/types/anniversary-info';
import type { AnniversaryDailyTaskListData } from '@/views/second-anniversary/types/daily-task';
import type { LaborDayPrizeUserData } from '@/views/second-anniversary/types/prize-user';
import type { AnniversaryTaskRewardData } from '@/views/second-anniversary/types/task-reward';
import type { AnniversaryUserEntryData } from '@/views/second-anniversary/types/user-entry';

/** 二周年活动用户信息 */
export function getAnniversaryInfo() {
  return http.get<{ code: number; data: AnniversaryInfoData; msg?: string }>('/api/v1/anniversary/info');
}

/** 等级奖励弹窗：用户奖品/等级权益 */
export function getLaborDayPrizeUser() {
  return http.get<{ code: number; data: LaborDayPrizeUserData; msg?: string }>('/api/v1/anniversary/level/list');
}

/** 抽奖：返回中奖格子序号 1–9（字段名以后端为准，前端在 parseLotteryDrawPrizeNo 兼容） */
export function drawAnniversaryLottery() {
  return http.post<{ code: number; data?: unknown; msg?: string }>('/api/v1/anniversary/lottery/draw');
}

/** 检测全局任务完成情况（拉取任务列表前调用；data.status 为 true 时首次进入任务展示已完成） */
export function postAnniversaryUserEntry(data?: Record<string, unknown>) {
  return http.post<{ code: number; data: AnniversaryUserEntryData; msg?: string }>('/api/v1/anniversary/user_entry', data ?? {});
}

/** 登录兔U 每日签到（用户点击「签到」时调用） */
export function clockinAnniversaryDailyTask(data?: Record<string, unknown>) {
  return http.post<{ code: number; data?: unknown; msg?: string }>('/api/v1/anniversary/dailytask/clockin', data ?? {});
}

/** 点击经验星星领取任务奖励（参数 taskId） */
export function getAnniversaryDailyTaskReward(taskId: number) {
  return http.get<{ code: number; data?: AnniversaryTaskRewardData; msg?: string }>('/api/v1/anniversary/dailytask/reward', {
    params: { taskId },
  });
}

/** 每日任务 + 全局任务列表 */
export function getAnniversaryDailyTaskList() {
  return http.get<{ code: number; data: AnniversaryDailyTaskListData; msg?: string }>('/api/v1/anniversary/dailytask');
}
