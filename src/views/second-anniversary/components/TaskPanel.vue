<script setup lang="ts">
  import type { TaskActionType, TaskItem } from '../types';

  defineProps<{
    activeTaskTab: 'daily' | 'global';
    taskCardBg: string;
    currentTasks: TaskItem[];
    isTaskBtnDisabled: (action: TaskActionType) => boolean;
    getTaskBtnImg: (action: TaskActionType) => string;
  }>();

  const emit = defineEmits<{
    'update:activeTaskTab': [tab: 'daily' | 'global'];
    taskClick: [task: TaskItem];
  }>();
</script>

<template>
  <section
    class="task-panel"
    :class="{ 'task-panel--global': activeTaskTab === 'global' }"
    :style="{ backgroundImage: `url(${taskCardBg})` }"
  >
    <div class="task-panel__tabs">
      <button type="button" class="task-panel__tab 每日任务" @click="emit('update:activeTaskTab', 'daily')">每日任务</button>
      <button type="button" class="task-panel__tab 全局任务" @click="emit('update:activeTaskTab', 'global')">全局任务</button>
    </div>

    <ul v-if="currentTasks.length" class="task-list">
      <li v-for="task in currentTasks" :key="task.id" class="task-item">
        <img class="task-item__icon" :src="task.icon" alt="" />
        <div class="task-item__body">
          <p class="task-item__title">{{ task.title }}</p>
          <p class="task-item__reward">
            <span class="经验">经验 </span>
            <span class="reward-num">+{{ task.exp }}</span>
            <span class="抽奖券"> 抽奖券 </span>
            <span class="reward-num">+{{ task.ticket }}</span>
          </p>
        </div>
        <button
          type="button"
          class="task-item__btn"
          :class="{ 'task-item__btn--disabled': isTaskBtnDisabled(task.action) }"
          :disabled="isTaskBtnDisabled(task.action)"
          @click="emit('taskClick', task)"
        >
          <img class="task-item__btn-img" :src="getTaskBtnImg(task.action)" alt="" />
        </button>
      </li>
    </ul>
    <p v-else class="task-list__empty">暂无任务</p>
  </section>
</template>
