<script lang="ts" setup>
  import { goToApp } from '@/utils/toApp';
</script>

<template>
  <div class="year2025-page">
    <img class="bg" src="@/assets/images/year2025/background.jpg" alt="兔U" />
    <div class="toapp" @click="goToApp()"> </div>
  </div>
</template>
<style lang="scss" scoped>
  .year2025-page {
    display: flex;
    position: relative;
    align-items: flex-end;
    justify-content: center;
    width: 100%;
    height: 100%;

    .bg {
      width: 100%;
      height: 100%;
    }

    .toapp {
      position: absolute;
      bottom: 2%;
      width: 50%;
      height: 10%;
    }
  }
</style>
