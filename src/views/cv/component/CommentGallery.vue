<script lang="ts" setup>
  import logo from '@/assets/logo.png';

  export interface CommentItem {
    user_id: number;
    nickname: string;
    avatar?: string;
    content?: string;
  }

  defineProps<{
    comments: CommentItem[];
  }>();
</script>

<template>
  <div class="works-gallery">
    <div v-for="item in comments" :key="item.user_id" class="comment-item">
      <img :src="item.avatar || logo" alt="work-image" class="item-avatar" />
      <div class="item-content">
        <div class="item-name">{{ item.nickname }}</div>
        <div class="item-comment">{{ item.content }}</div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .works-gallery {
    padding: 0 20px;

    .comment-item {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;

      .item-avatar {
        width: 30px;
        height: 30px;
        border-radius: 50%;
      }

      .item-content {
        display: flex;
        flex-direction: column;
        color: #424242;
        font-size: 12px;
        font-weight: 400;
        letter-spacing: 1px;
        line-height: 1.5;
        gap: 10px;

        .item-name {
          font-weight: 600;
        }
      }
    }
  }
</style>
