<script lang="ts" setup>
  const handleClick = () => {
    window.navigateToPage('/work_detail', { id: 1123 });
  };
</script>

<template>
  <div class="ymcg-page">
    <img class="bg" src="/assets/images/appH5/ymcg.jpg" alt="兔U" />
    <div class="ymcg-content" @click="handleClick"></div>
  </div>
</template>
<style lang="scss" scoped>
  .ymcg-page {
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

    .ymcg-content {
      position: absolute;
      bottom: 7%;
      left: 10%;
      width: 300px;
      height: 80px;
    }
  }
</style>
