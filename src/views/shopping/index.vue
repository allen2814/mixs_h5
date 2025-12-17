<script lang="ts" setup>
  import { useRouter } from 'vue-router';

  const router = useRouter();

  const handleClickMyOrder = () => {
    router.push('/shopping/myorder');
  };
  const handleClickCustomer = () => {
    router.push('/shopping/customer');
  };
  const handleClickDetail = () => {
    router.push('/shopping/detail');
  };
</script>

<template>
  <div class="shopping-page">
    <img class="bg" src="/assets/images/shopping/home.png" alt="" />
    <div class="customer-box" @click="handleClickCustomer">
      <img class="customer" src="/assets/images/shopping/customericon.png" alt="" />
      <div class="customer-text">客服</div>
    </div>
    <div class="content-top" @click="handleClickMyOrder"></div>
    <div class="content-left" @click="handleClickDetail"></div>
    <div class="content-right" @click="handleClickDetail"></div>
  </div>
</template>
<style lang="scss" scoped>
  .shopping-page {
    position: relative;

    .bg {
      width: 100%;
    }

    .customer-box {
      display: flex;
      position: absolute;
      top: 2%;
      right: 6%;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 5px;

      .customer {
        width: 20px;
      }

      .customer-text {
        color: #2c2c3c;
        font-size: 12px;
      }
    }

    .content-top {
      position: absolute;
      top: 2%;
      right: 22%;
      width: 30%;
      height: 10%;
    }

    .content-left {
      position: absolute;
      top: 43%;
      left: 0%;
      width: 50%;
      height: 60%;
      // background-color: rgba(0, 0, 0, 0.5);
      border-radius: 10px;
    }

    .content-right {
      position: absolute;
      top: 25%;
      left: 50%;
      width: 50%;
      height: 72%;
      // background-color: rgba(0, 0, 0, 0.5);
      border-radius: 10px;
    }
  }
</style>
