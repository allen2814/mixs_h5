<script setup name="CoursePage" lang="tsx">
  import Chat from './component/Chat.vue';
</script>

<template>
  <div class="course-container">
    <img src="@/assets/images/course/courseTitle.png" alt="course" class="course-title" />
    <Chat />
    <img src="@/assets/images/course/courseContent.png" alt="course" class="course-content" />
    <img src="@/assets/images/course/courseFooter.png" alt="course" class="course-footer" />
  </div>
</template>

<style lang="scss" scoped>
  .course-container {
    width: 100%;

    img {
      width: 100%;
    }

    .course-footer {
      margin-top: -5px;
    }
  }
</style>
