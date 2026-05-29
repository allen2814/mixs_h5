import type { AnniversaryTaskStatus } from './daily-task';

export type TaskActionType = 'signin' | 'go' | 'done' | 'tomorrow' | 'claim';

export interface TaskItem {
  id: string;
  /** 与接口 taskId 对应 */
  taskId: number;
  icon: string;
  title: string;
  exp: number;
  ticket: number;
  action: TaskActionType;
  taskStatus?: AnniversaryTaskStatus;
}

export interface ExpStarItem {
  /** 与任务 taskId 一一对应 */
  taskId: number;
  id: string;
  exp: number;
  /** 历史字段，随机落点后不再使用固定槽位 */
  slotIndex: number;
  left: number;
  top: number;
  floatDelay: number;
  collected: boolean;
  collecting: boolean;
}

export interface PendingExpReward {
  taskId: number;
  exp: number;
}

export interface GrowthStage {
  threshold: number;
  label: string;
  flower: string;
}

export interface LevelRewardDesc {
  highlight: string;
  suffix: string;
}

export interface LevelRewardItem {
  level: number;
  label: string;
  icon: string;
  desc: LevelRewardDesc;
  reached: boolean;
  expRequired: number;
  isCurrent: boolean;
  isCurrentMax: boolean;
  isLocked: boolean;
}

export interface QuickActionItem {
  id: string;
  icon: string;
  label: string;
}
