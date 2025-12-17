<script lang="ts" setup>
  import { useRouter } from 'vue-router';
  import { ref } from 'vue';

  const router = useRouter();
  const showModal = ref(true);

  const handleClickBack = () => {
    router.push('/');
  };
  const handleClickButton = () => {
    showModal.value = false;
  };
  const handleClickClose = () => {
    showModal.value = true;
  };
  const handleClickModalButton = () => {
    router.push('/shopping/order');
    showModal.value = true;
  };
</script>

<template>
  <div class="shopping-detail-page">
    <div class="content-top" @click="handleClickBack"></div>
    <div class="content-close" @click="handleClickClose"></div>
    <div class="content-modal" v-if="showModal">
      <img class="bg" src="/assets/images/shopping/detail.png" alt="" />
      <div class="content-button" @click="handleClickButton"></div>
    </div>
    <div class="content-modal" v-else>
      <img class="bg" src="/assets/images/shopping/detailmodal.png" alt="" />
      <div class="content-button" @click="handleClickModalButton"></div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
  .shopping-detail-page {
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

    .content-close {
      position: absolute;
      top: 40%;
      right: 0%;
      width: 20%;
      height: 10%;
    }

    .content-button {
      position: absolute;
      right: 0%;
      bottom: 2%;
      width: 100%;
      height: 10%;
    }
  }
</style>
