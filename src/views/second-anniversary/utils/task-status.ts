import type { AnniversaryTaskStatus } from '../types/daily-task';
import type { TaskActionType } from '../types';

/** 根据接口 taskStatus 映射按钮态；登录任务已领取(2) 用「明日再来」，其余用「已完成」 */
export function mapTaskStatusToAction(taskId: string, status: AnniversaryTaskStatus): TaskActionType {
  if (status === 1) return 'claim';
  if (status === 2) return getClaimedTaskAction(taskId);
  return taskId === 'login' ? 'signin' : 'go';
}

/** 点击领取后、星星未收前：页面上先展示已领取态 */
export function getClaimedTaskAction(taskId: string): TaskActionType {
  return taskId === 'login' ? 'tomorrow' : 'done';
}
