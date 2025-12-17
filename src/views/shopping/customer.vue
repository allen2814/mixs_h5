<script lang="ts" setup>
  import { useRouter } from 'vue-router';

  const router = useRouter();

  const handleClickBack = () => {
    router.push('/');
  };
</script>

<template>
  <div class="shopping-customer-page">
    <img class="bg" src="/assets/images/shopping/customer.png" alt="" />
    <div class="content-top" @click="handleClickBack"></div>
  </div>
</template>
<style lang="scss" scoped>
  .shopping-customer-page {
    position: relative;

    .bg {
      width: 100%;
    }

    .content-top {
      position: absolute;
      top: 2%;
      left: 0%;
      width: 30%;
      height: 10%;
    }
  }
</style>
