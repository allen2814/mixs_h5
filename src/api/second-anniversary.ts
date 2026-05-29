import { http } from '@/utils/request';
import type { AnniversaryInfoData } from '@/views/second-anniversary/types/anniversary-info';
import type { AnniversaryDailyTaskListData } from '@/views/second-anniversary/types/daily-task';
import type { LaborDayPrizeUserData } from '@/views/second-anniversary/types/prize-user';
import type { AnniversaryTaskRewardData } from '@/views/second-anniversary/types/task-reward';
import type { AnniversaryLotteryDrawData } from '@/views/second-anniversary/lottery/types/lottery-draw-api';
import type { AnniversaryLotteryPrizeListData } from '@/views/second-anniversary/lottery/types/lottery-prize-list-api';
import type { AnniversaryLotteryPrizeUserData } from '@/views/second-anniversary/lottery/types/lottery-prize-user-api';

/** 二周年活动用户信息 */
export function getAnniversaryInfo() {
  return http.get<{ code: number; data: AnniversaryInfoData; msg?: string }>('/api/v1/anniversary/info');
}

/** 等级奖励弹窗：用户奖品/等级权益 */
export function getLaborDayPrizeUser() {
  return http.get<{ code: number; data: LaborDayPrizeUserData; msg?: string }>('/api/v1/anniversary/level/list');
}

/** 立即抽奖（返回中奖奖品信息） */
export function drawAnniversaryLottery() {
  return http.post<{ code: number; data: AnniversaryLotteryDrawData; msg?: string }>('/api/v1/anniversary/draw');
}

/** 我的奖品列表 */
export function getAnniversaryLotteryPrizeUser() {
  return http.get<{ code: number; data: AnniversaryLotteryPrizeUserData; msg?: string }>('/api/v1/anniversary/prize_user');
}

/** 抽奖九宫格奖品列表 */
export function getAnniversaryLotteryPrizeList() {
  return http.get<{ code: number; data: AnniversaryLotteryPrizeListData; msg?: string }>('/api/v1/anniversary/prize_list');
}

/** 登录兔U 每日签到（用户点击「签到」时调用） */
export function clockinAnniversaryDailyTask(data?: Record<string, unknown>) {
  return http.post<{ code: number; data?: unknown; msg?: string }>('/api/v1/anniversary/dailytask/clockin', data ?? {});
}

/** 点击经验星星领取任务奖励（POST，query: taskId） */
export function postAnniversaryDailyTaskReward(taskId: number) {
  return http.post<{ code: number; data?: AnniversaryTaskRewardData; msg?: string }>(
    '/api/v1/anniversary/dailytask/reward',
    {},
    { params: { taskId } },
  );
}

/** 首次进入活动页上报（进入首页时先于任务列表调用） */
export function postAnniversaryUserEntry(data?: Record<string, unknown>) {
  return http.post<{ code: number; data?: unknown; msg?: string }>('/api/v1/anniversary/user_entry', data ?? {});
}

/** 每日任务 + 全局任务列表 */
export function getAnniversaryDailyTaskList() {
  return http.get<{ code: number; data: AnniversaryDailyTaskListData; msg?: string }>('/api/v1/anniversary/dailytask');
}
