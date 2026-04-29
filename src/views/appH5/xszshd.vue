<script lang="ts" setup>
  const handleClick = () => {
    window.navigateToPage('/work_detail', { id: 511 });
  };
</script>

<template>
  <div class="xszshd-page">
    <img class="bg" src="/assets/images/appH5/xszshd.jpg" alt="兔U" />
    <div class="xszshd-content" @click="handleClick"></div>
  </div>
</template>
<style lang="scss" scoped>
  .xszshd-page {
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

    .xszshd-content {
      position: absolute;
      bottom: 1%;
      left: 10%;
      width: 300px;
      height: 80px;
    }
  }
</style>
