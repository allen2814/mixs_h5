<script lang="ts" setup>
  import { getGoldenRabbitAwardStatus, receiveGoldenRabbitAward } from '@/api';
  import { showNotify } from 'vant';
  import 'vant/es/notify/style';
  import { useRoute } from 'vue-router';
  // 默认未领取
  const isAlready = ref(0);

  const route = useRoute();
  onMounted(async () => {
    const res = await getGoldenRabbitAwardStatus({ userId: route.query?.user_id as string });
    isAlready.value = res.data.code;
  });

  const handleClick = async () => {
    const formData = new FormData();
    formData.append('userId', route.query?.user_id as string);
    if (!isAlready.value) {
      // @ts-ignore
      window.navigateToPage('/recharge', {});
      return;
    }
    const res = await receiveGoldenRabbitAward(formData);
    if (!!res.data.code) {
      isAlready.value = 0;
      showNotify({ type: 'success', message: '领取成功', color: '#fff', background: '#1a1a1a' });
      setTimeout(() => {
        // @ts-ignore
        window.navigateToPage('/recharge', {});
      }, 500);
    }
  };
</script>

<template>
  <div class="gloden-page">
            <img class="bg" src="/assets/images/gloden/bg.png" alt="兔U" />
    <div class="toapp" @click="handleClick">
              <div v-if="!!isAlready"><img src="/assets/images/gloden/toGet.png" alt="兔U" /></div>
              <div v-else><img src="/assets/images/gloden/already.png" alt="兔U" /></div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
  .gloden-page {
    position: relative;
    padding-bottom: 30px;

    .bg {
      width: 100%;
    }

    .toapp {
      position: absolute;
      top: 42%;
      left: 27%;
      width: 50%;
      height: 40px;

      div {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;

        img {
          width: 60%;
        }
      }
    }
  }
</style>
