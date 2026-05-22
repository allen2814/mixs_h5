import { computed, ref } from 'vue';
import { showToast } from 'vant';
import { IMG_BG, IMG_BG_GLOBAL, IMG_TASK_BTN, IMG_TASK_CARD, IMG_TASK_CARD_GLOBAL } from '../constants/images';
import { FIRST_ENTRY_VISITED_KEY, SIGNIN_STAR_PENDING_KEY, SIGNIN_STORAGE_KEY } from '../constants/storage-keys';
import { createDailyTasks, createGlobalTasks } from '../constants/tasks';
import type { TaskActionType, TaskItem } from '../types';
import { getTodayDateKey } from '../utils/design';

export function useAnniversaryTasks(syncExpStars: () => void) {
  const activeTaskTab = ref<'daily' | 'global'>('daily');
  const dailyTasks = ref<TaskItem[]>(createDailyTasks());
  const globalTasks = ref<TaskItem[]>(createGlobalTasks());

  const applyLoginSigninState = () => {
    const loginTask = dailyTasks.value.find((t) => t.id === 'login');
    if (!loginTask) return;
    const signedToday = localStorage.getItem(SIGNIN_STORAGE_KEY) === getTodayDateKey();
    loginTask.action = signedToday ? 'tomorrow' : 'signin';
  };

  const applyFirstEntryTaskState = () => {
    if (localStorage.getItem(FIRST_ENTRY_VISITED_KEY) !== '1') return;
    const firstEntryTask = globalTasks.value.find((t) => t.id === 'first-entry');
    if (firstEntryTask) firstEntryTask.action = 'done';
  };

  const markFirstEntryVisited = () => {
    if (localStorage.getItem(FIRST_ENTRY_VISITED_KEY) === '1') return;
    localStorage.setItem(FIRST_ENTRY_VISITED_KEY, '1');
    const firstEntryTask = globalTasks.value.find((t) => t.id === 'first-entry');
    if (firstEntryTask) firstEntryTask.action = 'done';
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

    if (task.action === 'signin' && task.id === 'login') {
      try {
        await new Promise((resolve) => setTimeout(resolve, 300));
        const today = getTodayDateKey();
        localStorage.setItem(SIGNIN_STORAGE_KEY, today);
        localStorage.setItem(SIGNIN_STAR_PENDING_KEY, today);
        applyLoginSigninState();
        syncExpStars();
        showToast('签到成功');
      } catch {
        showToast('签到失败，请稍后重试');
      }
      return;
    }

    showToast('去完成');
  };

  const initTaskState = () => {
    applyLoginSigninState();
    markFirstEntryVisited();
    syncExpStars();
    applyFirstEntryTaskState();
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
  };
}
