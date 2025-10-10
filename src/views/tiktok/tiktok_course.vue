<script lang="ts" setup>
  const handleClick = () => {
    window.location.href = 'https://work.weixin.qq.com/ca/cawcde9f4464f37952';
  };
</script>

<template>
  <div class="tiktok_course-page">
    <img class="bg" src="/assets/images/tiktok/tiktok_course.jpg" alt="兔U" />
    <div class="toClick1" @click="handleClick"></div>
    <div class="toClick2" @click="handleClick"></div>
  </div>
</template>
<style lang="scss" scoped>
  .tiktok_course-page {
    position: relative;
    padding-bottom: 30px;

    .bg {
      width: 100%;
    }

    .toClick1 {
      position: absolute;
      top: 14%;
      width: 100%;
      height: 100px;
      cursor: pointer;
    }

    .toClick2 {
      position: absolute;
      top: 82%;
      width: 100%;
      height: 100px;
      cursor: pointer;
    }
  }
</style>
