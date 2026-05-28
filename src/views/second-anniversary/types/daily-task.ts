/** 任务状态：0 未完成，1 已完成待领取，2 已领取 */
export type AnniversaryTaskStatus = 0 | 1 | 2;

export interface AnniversaryTaskDetailItem {
  taskId: number;
  taskName: string;
  taskStatus: AnniversaryTaskStatus;
}

/** GET /api/v1/anniversary/dailytask 返回 data */
export interface AnniversaryDailyTaskListData {
  activityStartTime: number;
  activityEndTime: number;
  dailyTaskDetails: AnniversaryTaskDetailItem[];
  globalTaskDetails: AnniversaryTaskDetailItem[];
}
