<script lang="ts" setup>
  import { goToApp } from '@/utils/toApp';
</script>

<template>
  <div class="year2025-page">
    <img class="bg" src="@/assets/images/year2025/5_1.png" alt="兔U" />
    <div class="toapp" @click="goToApp()"><div>点击跳转</div></div>
  </div>
</template>
<style lang="scss" scoped>
  .year2025-page {
    position: relative;
    padding-bottom: 30px;

    .bg {
      width: 100%;
      height: 100%;
    }

    .toapp {
      position: absolute;
      top: 40%;
      left: 25%;
      width: 50%;
      height: 40px;
      background-color: red;

      div {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 100%;
      }
    }
  }
</style>
