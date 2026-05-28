import type { AnniversaryDailyTaskListData, AnniversaryTaskDetailItem } from '../types/daily-task';

export function getDailyTaskDetailsFromResponse(data: AnniversaryDailyTaskListData | null | undefined): AnniversaryTaskDetailItem[] {
  if (!data) return [];
  if (Array.isArray(data.dailyTaskDetails)) return data.dailyTaskDetails;
  return [];
}

export function getGlobalTaskDetailsFromResponse(data: AnniversaryDailyTaskListData | null | undefined): AnniversaryTaskDetailItem[] {
  if (!data) return [];
  if (Array.isArray(data.globalTaskDetails)) return data.globalTaskDetails;
  return [];
}
