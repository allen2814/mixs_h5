<script lang="ts" setup>
  interface NewsItem {
    album_id?: number;
    image?: string;
    title?: string;
    description?: string;
    role?: string;
    date?: string;
    url?: string;
    sound_id?: number;
  }

  const props = defineProps<{
    item: NewsItem;
  }>();

  const handleItemClick = () => {
    if (props.item.url) {
      window.navigateToPage('/work_detail', { id: props.item.album_id });
    }
  };
</script>

<template>
  <div class="image-card" @click="handleItemClick">
    <img class="image-card-img" :src="item.image" />
    <div class="image-card-content">
      <div class="image-card-title">{{ item.title }}</div>
      <div class="image-card-role">角色：{{ item.role }}</div>
      <div class="image-card-date">更新至：{{ item.date }}</div>
    </div>
  </div>
</template>

<style scoped>
  .image-card {
    display: flex;
    align-items: center;
    width: 307px;
    height: 127px;
    cursor: pointer;

    .image-card-img {
      width: 102px;
      height: 102px;
      margin-right: 20px;
      border-radius: 8px;
    }

    .image-card-content {
      display: flex;
      flex-direction: column;
      justify-content: center;
      max-width: 195px;
      height: 127px;

      /* 所有文本内容的共同样式 */
      .image-card-title,
      .image-card-role,
      .image-card-date {
        overflow: hidden;
        font-family: Inter;
        letter-spacing: 1px;
        line-height: 1.5;
        text-overflow: ellipsis;
      }

      .image-card-title {
        margin-bottom: 10px;
        color: #424242;
        font-size: 14px;
        font-weight: bold;
        white-space: nowrap;
      }

      .image-card-role,
      .image-card-date {
        margin-bottom: 10px;
        color: #949494;
        font-size: 12px;
        font-weight: 400;
      }

      .image-card-role {
        margin-bottom: 40px;
        white-space: nowrap;
      }

      .image-card-date {
        margin-bottom: 0;
        white-space: nowrap;
      }
    }
  }
</style>
