<script lang="ts" setup>
  import { useRouter } from 'vue-router';

  const router = useRouter();

  const handleClickMyOrder = () => {
    router.push('/shopping/myorder');
  };
  const handleClick = () => {
    router.push('/shopping/order');
  };
</script>

<template>
  <div class="shopping-page">
    <img class="bg" src="/assets/images/shopping/home.png" alt="" />
    <div class="content-top" @click="handleClickMyOrder"></div>
    <div class="content-left" @click="handleClick"></div>
    <div class="content-right" @click="handleClick"></div>
  </div>
</template>
<style lang="scss" scoped>
  .shopping-page {
    position: relative;
    .bg {
      width: 100%;
    }
    .content-top {
      width: 30%;
      height: 10%;
      position: absolute;
      top: 2%;
      right: 22%;
    }
    .content-left {
      width: 50%;
      height: 60%;
      position: absolute;
      top: 43%;
      left: 0%;
      // background-color: rgba(0, 0, 0, 0.5);
      border-radius: 10px;
    }
    .content-right {
      width: 50%;
      height: 72%;
      position: absolute;
      top: 25%;
      left: 50%;
      // background-color: rgba(0, 0, 0, 0.5);
      border-radius: 10px;
    }
  }
</style>
