import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { showToast } from 'vant';
import { clockinAnniversaryDailyTask, getAnniversaryDailyTaskList, postAnniversaryUserEntry } from '@/api/second-anniversary';
import { IMG_BG, IMG_BG_GLOBAL, IMG_TASK_BTN, IMG_TASK_CARD, IMG_TASK_CARD_GLOBAL } from '../constants/images';
import { createDailyTasks, createGlobalTasks } from '../constants/tasks';
import type { AnniversaryDailyTaskListData, AnniversaryTaskDetailItem } from '../types/daily-task';
import type { PendingExpReward, TaskActionType, TaskItem } from '../types';
import { getDailyTaskDetailsFromResponse, getGlobalTaskDetailsFromResponse } from '../utils/daily-task-list';
import { getClaimedTaskAction, mapTaskStatusToAction } from '../utils/task-status';

type TaskDeps = {
  addTaskExpStar: (reward: PendingExpReward) => void;
};

export function useAnniversaryTasks({ addTaskExpStar }: TaskDeps) {
  const router = useRouter();
  const activeTaskTab = ref<'daily' | 'global'>('daily');
  const dailyTasks = ref<TaskItem[]>(createDailyTasks());
  const globalTasks = ref<TaskItem[]>(createGlobalTasks());
  const taskListData = ref<AnniversaryDailyTaskListData | null>(null);
  const tasksLoading = ref(false);
  const signinLoading = ref(false);
  const claimLoadingTaskId = ref<number | null>(null);
  /** user_entry.status === true 时，首次进入任务永久展示已完成 */
  const userEntryClaimed = ref(false);
  /** 已点领取、待点击经验星：接口仍为 status 1 时保持页面上「已完成」 */
  const pendingRewardTaskIds = ref<Set<number>>(new Set());

  const addPendingRewardTask = (taskId: number) => {
    pendingRewardTaskIds.value = new Set(pendingRewardTaskIds.value).add(taskId);
  };

  const removePendingRewardTask = (taskId: number) => {
    if (!pendingRewardTaskIds.value.has(taskId)) return;
    const next = new Set(pendingRewardTaskIds.value);
    next.delete(taskId);
    pendingRewardTaskIds.value = next;
  };

  const applyFirstEntryOverride = () => {
    const firstEntryTask = globalTasks.value.find((t) => t.id === 'first-entry');
    if (!firstEntryTask || !userEntryClaimed.value) return;
    firstEntryTask.action = 'done';
  };

  const applyTaskStatusToList = (tasks: TaskItem[], apiList: AnniversaryTaskDetailItem[]) => {
    tasks.forEach((task) => {
      const apiItem = apiList.find((item) => item.taskId === task.taskId);
      if (!apiItem) return;
      task.taskStatus = apiItem.taskStatus;
      task.action = mapTaskStatusToAction(task.id, apiItem.taskStatus);

      if (apiItem.taskStatus === 2) {
        removePendingRewardTask(task.taskId);
      } else if (apiItem.taskStatus === 1 && pendingRewardTaskIds.value.has(task.taskId)) {
        task.action = getClaimedTaskAction(task.id);
      }
    });
  };

  const applyTaskListFromApi = (data: AnniversaryDailyTaskListData | null) => {
    if (!data) return;

    const dailyList = getDailyTaskDetailsFromResponse(data);
    const globalList = getGlobalTaskDetailsFromResponse(data);

    if (dailyList.length) {
      applyTaskStatusToList(dailyTasks.value, dailyList);
    }
    if (globalList.length) {
      applyTaskStatusToList(globalTasks.value, globalList);
    }

    applyFirstEntryOverride();
  };

  const refreshTaskList = async () => {
    const res = await getAnniversaryDailyTaskList();
    taskListData.value = res?.data ?? null;
    applyTaskListFromApi(taskListData.value);
  };

  const currentTasks = computed(() => (activeTaskTab.value === 'daily' ? dailyTasks.value : globalTasks.value));
  const pageBg = computed(() => (activeTaskTab.value === 'daily' ? IMG_BG : IMG_BG_GLOBAL));
  const taskCardBg = computed(() => (activeTaskTab.value === 'daily' ? IMG_TASK_CARD : IMG_TASK_CARD_GLOBAL));
  const isTaskBtnDisabled = (action: TaskActionType) => action === 'tomorrow' || action === 'done';
  const getTaskBtnImg = (action: TaskActionType) => IMG_TASK_BTN[action];

  const handleTask = async (task: TaskItem) => {
    if (task.action === 'tomorrow') {
      if (task.id === 'login') showToast('明日再来');
      return;
    }
    if (task.action === 'done') return;

    if (task.action === 'claim') {
      if (claimLoadingTaskId.value != null) return;
      claimLoadingTaskId.value = task.taskId;
      try {
        addPendingRewardTask(task.taskId);
        task.action = getClaimedTaskAction(task.id);
        addTaskExpStar({ taskId: task.taskId, exp: task.exp });
      } finally {
        claimLoadingTaskId.value = null;
      }
      return;
    }

    if (task.action === 'signin' && task.id === 'login') {
      if (signinLoading.value) return;
      signinLoading.value = true;
      try {
        await clockinAnniversaryDailyTask();
        await refreshTaskList();
        showToast('签到成功');
      } catch {
        showToast('签到失败，请稍后重试');
      } finally {
        signinLoading.value = false;
      }
      return;
    }

    if (task.id === 'shop-buy' || task.id === 'refresh-shop') {
      router.push('/second-anniversary/discount-mall');
      return;
    }

    if (task.id === 'lottery-total' || task.id === 'lottery-daily') {
      router.push('/second-anniversary/lottery');
      return;
    }

    showToast('去完成');
  };

  const fetchUserEntryStatus = async () => {
    const res = await postAnniversaryUserEntry();
    userEntryClaimed.value = Boolean(res?.data?.status);
  };

  /** 进入首页：user_entry（首次进入检测）→ 任务列表 */
  const fetchTasksOnEnter = async () => {
    if (tasksLoading.value) return;
    tasksLoading.value = true;
    try {
      await fetchUserEntryStatus();
      await refreshTaskList();
    } finally {
      tasksLoading.value = false;
    }
  };

  const initTaskState = () => {
    applyFirstEntryOverride();
  };

  return {
    activeTaskTab,
    currentTasks,
    pageBg,
    taskCardBg,
    isTaskBtnDisabled,
    getTaskBtnImg,
    handleTask,
    initTaskState,
    fetchTasksOnEnter,
    refreshTaskList,
    taskListData,
    tasksLoading,
    userEntryClaimed,
    signinLoading,
    claimLoadingTaskId,
    activityStartTime: computed(() => taskListData.value?.activityStartTime ?? 0),
    activityEndTime: computed(() => taskListData.value?.activityEndTime ?? 0),
  };
}
