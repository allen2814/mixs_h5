<script setup lang="ts">
  import { IMG_RULES_ENTRY } from '../constants/images';
  import type { ExpStarItem, QuickActionItem, TaskActionType, TaskItem } from '../types';
  import GardenBox from './GardenBox.vue';
  import ProgressSection from './ProgressSection.vue';
  import TaskPanel from './TaskPanel.vue';

  defineProps<{
    activeTaskTab: 'daily' | 'global';
    pageBg: string;
    level: number;
    levelLabel: string;
    progressPercent: number;
    visibleExpStars: ExpStarItem[];
    flowerImgPrev: string | null;
    flowerImgCurrent: string;
    isFlowerStageAnimating: boolean;
    getExpStarStyle: (star: ExpStarItem) => Record<string, string>;
    quickActions: readonly QuickActionItem[];
    taskCardBg: string;
    currentTasks: TaskItem[];
    tasksLoading: boolean;
    isTaskBtnDisabled: (action: TaskActionType) => boolean;
    getTaskBtnImg: (action: TaskActionType) => string;
  }>();

  const emit = defineEmits<{
    'update:activeTaskTab': [tab: 'daily' | 'global'];
    openRules: [];
    collectStar: [star: ExpStarItem];
    quickAction: [id: string];
    taskClick: [task: TaskItem];
  }>();
</script>

<template>
  <div
    class="anniversary-page"
    :class="activeTaskTab === 'daily' ? 'anniversary-page--daily' : 'anniversary-page--global'"
    :style="{ backgroundImage: `url(${pageBg})` }"
  >
    <button type="button" class="rules-entry" aria-label="活动规则" @click="emit('openRules')">
      <img class="rules-entry__img" :src="IMG_RULES_ENTRY" alt="" />
    </button>

    <ProgressSection :level="level" :level-label="levelLabel" :progress-percent="progressPercent" />

    <GardenBox
      :visible-exp-stars="visibleExpStars"
      :flower-img-prev="flowerImgPrev"
      :flower-img-current="flowerImgCurrent"
      :is-flower-stage-animating="isFlowerStageAnimating"
      :get-exp-star-style="getExpStarStyle"
      @collect-star="emit('collectStar', $event)"
    />

    <div class="quick-actions">
      <button
        v-for="action in quickActions"
        :key="action.id"
        type="button"
        class="quick-actions__item"
        :aria-label="action.label"
        @click="emit('quickAction', action.id)"
      >
        <img class="quick-actions__icon" :src="action.icon" :alt="action.label" />
      </button>
    </div>

    <TaskPanel
      :active-task-tab="activeTaskTab"
      :task-card-bg="taskCardBg"
      :current-tasks="currentTasks"
      :tasks-loading="tasksLoading"
      :is-task-btn-disabled="isTaskBtnDisabled"
      :get-task-btn-img="getTaskBtnImg"
      @update:active-task-tab="emit('update:activeTaskTab', $event)"
      @task-click="emit('taskClick', $event)"
    />
  </div>
</template>
