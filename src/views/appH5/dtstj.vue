<script lang="ts" setup>
  const handleClick = () => {
    (window as any).navigateToPage('/work_detail', { id: 525 });
  };
</script>

<template>
  <div class="dtstj-page">
    <img class="bg" src="https://rabbit-u.oss-cn-hangzhou.aliyuncs.com/h5/bunnyu/7f358231342f008343fa27bfa3a70a71.jpg" alt="兔U" />
    <div class="dtstj-content" @click="handleClick"></div>
  </div>
</template>
<style lang="scss" scoped>
  .dtstj-page {
    display: flex;
    position: relative;
    align-items: flex-end;
    justify-content: center;
    width: 100%;
    min-height: 100vh;

    .bg {
      width: 100%;
      height: auto;
      min-height: 100vh;
      object-fit: cover;
    }

    .dtstj-content {
      position: absolute;
      bottom: 7.5%;
      left: 10%;
      width: 300px;
      height: 80px;
    }
  }
</style>
