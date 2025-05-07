<script setup name="CoursePage" lang="tsx">
  import Chat from './component/Chat.vue';
  import { useRoute } from 'vue-router';
  import { getWeChatEnvironment } from '@/api';

  const route = useRoute();
  onMounted(async () => {
    await getWeChatEnvironment(route.query);
  });
</script>

<template>
  <div class="course-container">
    <img src="@/assets/images/course/courseTitle.jpg" alt="course" class="course-title" />
    <Chat />
    <img src="@/assets/images/course/courseContent1.jpg" alt="course" />
    <img src="@/assets/images/course/courseContent2.jpg" alt="course" class="course-content" />
    <img src="@/assets/images/course/courseContent3.jpg" alt="course" class="course-content" />
    <img src="@/assets/images/course/courseContent4.jpg" alt="course" class="course-content" />
    <img src="@/assets/images/course/courseFooter.jpg" alt="course" class="course-footer" />
  </div>
</template>

<style lang="scss" scoped>
  .course-container {
    width: 100%;

    img {
      width: 100%;
    }

    .course-content {
      margin-top: -5px;
    }

    .course-footer {
      margin-top: -5px;
    }
  }
</style>
