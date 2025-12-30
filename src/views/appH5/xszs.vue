<script lang="ts" setup>
  const handleClick = () => {
    window.navigateToPage('/work_detail', { id: 511 });
  };
</script>

<template>
  <div class="xszs-page">
    <img class="bg" src="/assets/images/appH5/xszs.jpg" alt="兔U" />
    <div class="xszs-content" @click="handleClick"></div>
  </div>
</template>
<style lang="scss" scoped>
  .xszs-page {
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

    .xszs-content {
      position: absolute;
      bottom: 1%;
      left: 10%;
      width: 300px;
      height: 80px;
    }
  }
</style>
