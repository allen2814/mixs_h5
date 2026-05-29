<script setup lang="ts">
  import { computed } from 'vue';
  import type { TaskActionType, TaskItem } from '../types';

  const props = defineProps<{
    activeTaskTab: 'daily' | 'global';
    taskCardBg: string;
    currentTasks: TaskItem[];
    tasksLoading: boolean;
    isTaskBtnDisabled: (action: TaskActionType) => boolean;
    getTaskBtnImg: (action: TaskActionType) => string;
  }>();

  const skeletonCount = computed(() => (props.activeTaskTab === 'daily' ? 8 : 5));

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

    <ul v-if="tasksLoading" class="task-list task-skeleton-list" aria-busy="true" aria-label="任务加载中">
      <li v-for="n in skeletonCount" :key="n" class="task-skeleton-item">
        <div class="task-skeleton-item__icon"></div>
        <div class="task-skeleton-item__body">
          <div class="task-skeleton-item__line task-skeleton-item__line--title"></div>
          <div class="task-skeleton-item__line task-skeleton-item__line--reward"></div>
        </div>
        <div class="task-skeleton-item__btn"></div>
      </li>
    </ul>
    <ul v-else-if="currentTasks.length" class="task-list">
      <li v-for="task in currentTasks" :key="task.id" class="task-item">
        <img class="task-item__icon" :src="task.icon" alt="" />
        <div class="task-item__body">
          <p class="task-item__title">{{ task.title }}</p>
          <p class="task-item__reward">
            <span class="task-item__reward-group">
              <span class="经验">经验</span>
              <span class="reward-num">+{{ task.exp }}</span>
            </span>
            <span v-if="task.ticket > 0" class="task-item__reward-group">
              <span class="抽奖券">抽奖券</span>
              <span class="reward-num">+{{ task.ticket }}</span>
            </span>
          </p>
        </div>
        <button
          type="button"
          class="task-item__btn"
          :class="{
            'task-item__btn--disabled': isTaskBtnDisabled(task.action),
            'task-item__btn--claim': task.action === 'claim',
          }"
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
