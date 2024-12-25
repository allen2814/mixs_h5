<script lang="ts" setup>
  import { goToApp } from '@/utils/toApp';
</script>

<template>
  <div class="code-page">
    <div class="toapp" @click="goToApp"> </div>
  </div>
</template>
<style lang="scss" scoped>
  .code-page {
    display: flex;
    position: relative;
    justify-content: center;
    width: 100%;
    height: 100%;
    background-image: url('@/assets/images/year2025/background.jpg');
    background-repeat: no-repeat;
    background-size: contain;

    .toapp {
      position: absolute;
      bottom: 2%;
      width: 50%;
      height: 10%;
    }
  }
</style>
