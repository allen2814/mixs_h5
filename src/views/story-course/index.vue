<script setup name="CopyrightPage" lang="tsx">
  import { getStoryCourse } from '@/api';
  import { toApp } from '@/utils/toApp';

  const route = useRoute();
  const id = route.query.id;
  const data = ref();
  onMounted(async () => {
    const res = await getStoryCourse(id);
    data.value = res?.data;
  });
</script>
<template>
  <div class="story-course-container">
    <h1>{{ data?.title }}</h1>
    <div class="story-course-author">{{ data?.author_name }}·{{ data?.sort_name }}·{{ data?.words }}万字</div>
    <div class="story-course-content">
      <div class="story-course-content-desc">
        <img src="@/assets/images/story-course/icon.png" alt="story-course-desc" />
        <div class="story-course-content-desc-text">
          {{ data?.summary }}
        </div>
      </div>
      <div class="story-course-content-text">
        {{ data?.content }}
      </div>
    </div>
    <div class="story-course-footer">
      <div class="story-course-footer-shadow"></div>
      <div class="story-course-footer-title"> -- 剩余内容为APP专享，下载APP后阅读全文 -- </div>
      <van-button round type="success" @click="toApp(data?.url)">立即下载</van-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .story-course-container {
    min-height: 100%;
    padding: 62px 16px;
    padding-bottom: 82px;
    background: #f6f6f6;
    font-weight: 400;

    .story-course-author {
      margin: 20px 0;
      color: #8c8c8c;
      font-size: 10px;
    }

    .story-course-content {
      background-color: #f5f5f5;
      color: #8c8c8c;

      .story-course-content-desc {
        margin-bottom: 20px;
        padding: 27px;
        border-left: 2px solid #ff3835;
        opacity: 1;
        background: #fff;
        font-size: 14px;
        line-height: 25px;

        .story-course-content-desc-text {
          margin-bottom: 10px;
        }
      }

      .story-course-content-text {
        font-size: 16px;
        letter-spacing: 1px;
        line-height: 1.8;
        white-space: pre-wrap;
        word-spacing: 2px;
      }
    }

    .story-course-footer {
      display: flex;
      position: relative;
      flex-direction: column;
      align-items: center;
      justify-content: center;

      .story-course-footer-shadow {
        position: absolute;
        top: -40px;
        left: 0;
        width: 100%;
        height: 40px;
        background: linear-gradient(to bottom, transparent, rgb(246 246 246 / 40%), #f6f6f6);
        pointer-events: none;
      }

      .story-course-footer-title {
        margin: 20px 0 10px;
        color: #ff5730;
        font-size: 12px;
        font-weight: 400;
      }

      .van-button {
        width: 100%;
        height: 40px;
        border: none;
        background: #ff5730;
        color: #fff;
      }
    }
  }
</style>
