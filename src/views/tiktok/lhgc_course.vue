<script lang="ts" setup>
  const handleClick = () => {
    window.location.href = 'https://work.weixin.qq.com/ca/cawcded506f055931a';
  };
</script>

<template>
  <div class="lhgc_tiktok_course-page">
    <img class="bg" src="/assets/images/tiktok/lhgc_course.jpg" alt="兔U" />
    <div class="toClick1" @click="handleClick"></div>
    <div class="toClick2" @click="handleClick"></div>
  </div>
</template>
<style lang="scss" scoped>
  .lhgc_tiktok_course-page {
    position: relative;
    padding-bottom: 30px;

    .bg {
      width: 100%;
    }

    .toClick1 {
      position: absolute;
      top: 16%;
      width: 100%;
      height: 100px;
      cursor: pointer;
    }

    .toClick2 {
      position: absolute;
      top: 76%;
      width: 100%;
      height: 100px;
      cursor: pointer;
    }
  }
</style>
