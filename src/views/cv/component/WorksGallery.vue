<script lang="ts" setup>
  export interface WorkItem {
    album_id: number;
    title: string;
    image?: string;
    role?: string;
    intro?: string;
    date?: string;
    last_sound?: string;
    url?: string;
    sound_id?: number;
    description?: string;
  }

  defineProps<{
    works: WorkItem[];
  }>();

  const handleItemClick = (work: WorkItem) => {
    if (work.url) {
      window.navigateToPage('/work_detail', { id: work.album_id });
    }
  };
</script>

<template>
  <div class="works-gallery">
    <div v-for="work in works" :key="work.album_id" @click="handleItemClick(work)" class="work-wrapper">
      <img :src="work.image" alt="work-image" class="work-item" />
      <div class="work-title">{{ work.title }}</div>
      <div class="work-role">{{ work.role }}</div>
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
    border-radius: 8px;
  }

  .work-title,
  .work-role {
    max-width: 80px;
    overflow: hidden;
    font-family: Inter;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    letter-spacing: 1px;
    line-height: normal;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .work-title {
    margin-top: 5px;
    color: #424242;
    font-weight: bold;
  }

  .work-role {
    margin-top: 6px;
    color: #949494;
  }
</style>
