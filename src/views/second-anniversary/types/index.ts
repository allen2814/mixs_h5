export type TaskActionType = 'signin' | 'go' | 'done' | 'tomorrow';

export interface TaskItem {
  id: string;
  icon: string;
  title: string;
  exp: number;
  ticket: number;
  action: TaskActionType;
}

export interface ExpStarItem {
  id: string;
  exp: number;
  left: number;
  top: number;
  floatDelay: number;
  collected: boolean;
  collecting: boolean;
}

export interface PendingExpReward {
  id: string;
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
  /** 当前档展示手动领奖按钮 */
  canClaim: boolean;
}

export interface QuickActionItem {
  id: string;
  icon: string;
  label: string;
}
