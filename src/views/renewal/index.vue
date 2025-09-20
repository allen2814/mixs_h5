<script setup name="RenewalPage" lang="tsx">
  import { useRoute } from 'vue-router';
  import { getRenewalment } from '@/api';
  import { ref } from 'vue';

  const route = useRoute();
  const data = ref<any>({});
  onMounted(async () => {
    const res = await getRenewalment(route.query as { user_id: string });
    data.value = res.data;
  });

  const handleTo = async (value: string) => {
    if (!route.query?.user_id) {
      return;
    }
    switch (value) {
      case 'checkin':
        window.navigateToPage('/welfare', { value });
        break;
      case 'post':
        window.navigateToPage('/explore_list', { value });
        break;
      case 'reward10':
        window.open('https://alidocs.dingtalk.com/notable/share/form/v013BMqYybGX5d3vqwZ_dv19yqvsgs3oebp3pcjys_1qX0QQ0', '_self');
        break;
    }
  };
</script>
<template>
  <div class="renewal-container">
    <img src="/assets/images/renewal/bg@2x.png" alt="bg" style="width: 100%" />
    <div class="number-container-1"> {{ data.checks || '' }} </div>
    <div class="number-container-2"> {{ data.posts || '' }} </div>
    <div class="number-container-3"> {{ data.reward?.stage || '' }} </div>
    <div class="tocheckin-container">
      <img v-if="!data.isCheckin" src="/assets/images/renewal/tocheckin@2x.png" alt="tocheckin" @click="handleTo('checkin')" />
      <img v-else src="/assets/images/renewal/checked@2x.png" alt="checked" />
    </div>
    <div class="tomessage-container">
      <img v-if="!data.isPost" src="/assets/images/renewal/tomessage@2x.png" alt="tomessage" @click="handleTo('post')" />
      <img v-else src="/assets/images/renewal/messaged@2x.png" alt="messaged" />
    </div>
    <div class="incomplete-container-1">
      <img v-if="!data.reward?.reward1" src="/assets/images/renewal/incomplete@2x.png" alt="incomplete" />
      <img v-else src="/assets/images/renewal/finish@2x.png" alt="finish" />
    </div>
    <div class="incomplete-container-2">
      <img v-if="!data.reward?.reward3" src="/assets/images/renewal/incomplete@2x.png" alt="incomplete" />
      <img v-else src="/assets/images/renewal/finish@2x.png" alt="finish" />
    </div>
    <div class="incomplete-container-3">
      <img v-if="!data.reward?.reward7" src="/assets/images/renewal/incomplete@2x.png" alt="incomplete" />
      <img v-else src="/assets/images/renewal/finish@2x.png" alt="finish" />
    </div>
    <div class="receive-container">
      <img v-if="!data.reward?.reward10" src="/assets/images/renewal/incomplete@2x.png" alt="incomplete" />
      <img v-else src="/assets/images/renewal/toreceive@2x.png" alt="toreceive" @click="handleTo('reward10')" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
  @font-face {
    font-family: 'DFPHAIBAOW12-GB';
    src: url('@/assets/font/DFPHAIBAOW12-GB.TTF') format('truetype');
    font-weight: normal;
    font-style: normal;
  }

  .renewal-container {
    position: relative;
    width: 100%;
    padding-bottom: 10px;
    img {
      width: 83px;
    }
    .number-container-1 {
      color: #fff;
      font-family: 'DFPHAIBAOW12-GB';
      position: absolute;
      top: 35.65%;
      left: 31%;
      font-size: 16px;
      -webkit-text-stroke: 1px #ffa500;
      text-stroke: 1px #ffa500;
    }
    .number-container-2 {
      color: #fff;
      font-family: 'DFPHAIBAOW12-GB';
      position: absolute;
      top: 37.5%;
      left: 33%;
      font-size: 16px;
      -webkit-text-stroke: 1px #ffa500;
      text-stroke: 1px #ffa500;
    }
    .number-container-3 {
      color: #fff;
      font-family: 'DFPHAIBAOW12-GB';
      position: absolute;
      top: 39.3%;
      left: 33.5%;
      font-size: 16px;
      -webkit-text-stroke: 1px #ffa500;
      text-stroke: 1px #ffa500;
    }
    .tocheckin-container {
      position: absolute;
      top: 35.3%;
      right: 10%;
    }
    .tomessage-container {
      position: absolute;
      top: 37.1%;
      right: 10%;
    }
    .incomplete-container-1 {
      position: absolute;
      top: 40.8%;
      right: 10%;
    }
    .incomplete-container-2 {
      position: absolute;
      top: 42.8%;
      right: 10%;
    }
    .incomplete-container-3 {
      position: absolute;
      top: 44.8%;
      right: 10%;
    }
    .receive-container {
      position: absolute;
      top: 46.8%;
      right: 10%;
    }
  }
</style>
