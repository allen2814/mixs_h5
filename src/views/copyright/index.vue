<script setup name="CopyrightPage" lang="tsx">
  import { useRoute } from 'vue-router';
  import { getWeChatEnvironment } from '@/api';

  const route = useRoute();
  onMounted(async () => {
    await getWeChatEnvironment(route.query);
  });
  const handleClick = () => {
    window.location.href = 'https://work.weixin.qq.com/ca/cawcde6b8daf2c9093?customer_channel=8_tfpZYNbC';
  };
</script>
<template>
  <div class="copyright-container">
    <img src="@/assets/images/copyright/copyright.jpg" alt="copyright" @click="handleClick" />
  </div>
</template>

<style lang="scss" scoped>
  .copyright-container {
    width: 100%;
    padding-bottom: 10px;

    img {
      width: 100%;
    }
  }
</style>
