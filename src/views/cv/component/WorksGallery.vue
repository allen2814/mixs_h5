<script lang="ts" setup>
  import { goToApp } from '@/utils/toApp';

  export interface WorkItem {
    id: number;
    title: string;
    image?: string;
    role?: string;
    intro?: string;
    date?: string;
    last_sound?: string;
    url?: string;
  }

  defineProps<{
    works: WorkItem[];
  }>();

  const handleItemClick = (work: WorkItem) => {
    if (work.url) {
      goToApp(work.url, false);
    }
  };
</script>

<template>
  <div class="works-gallery">
    <div v-for="work in works" :key="work.id" @click="handleItemClick(work)" class="work-wrapper">
      <img :src="work.image" alt="work-image" class="work-item" />
      <div class="work-title">{{ work.title }}</div>
      <div class="work-title">{{ work.role }}</div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .works-gallery {
    display: flex;
    width: 100%;
    margin-top: 25px;
    overflow-x: auto;
    gap: 20px;
    scrollbar-width: none;
    -ms-overflow-style: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .work-wrapper {
    cursor: pointer;
  }

  .work-item {
    width: 80px;
    height: 80px;
  }

  .work-title {
    max-width: 80px;
    margin-top: 5px;
    overflow: hidden;
    color: #424242;
    font-family: Inter;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    letter-spacing: 1px;
    line-height: normal;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
