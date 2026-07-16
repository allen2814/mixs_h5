<script lang="ts" setup>
  import { computed, ref } from 'vue';

  const phone = ref('');
  const phoneCount = computed(() => `${phone.value.length}/11`);

  const onPhoneInput = (e: Event) => {
    const target = e.target as HTMLInputElement;
    phone.value = target.value.replace(/\D/g, '').slice(0, 11);
  };
  const handleClick = () => {};
</script>

<template>
  <div class="memberQy-page">
    <img
      class="bg"
      src="https://oss-api-audio.zuidie.net/h5/appH5/89d2cfb79254cf18bdf7b75ac5633cce/2154305218d2eee7571d3196b27297f1.png"
      alt="兔U"
    />
    <img
      class="finger"
      src="http://oss-api-audio.zuidie.net/h5/appH5/ba387366514b6e8db2240aa4f299b2b9/3e059819977762d35d1cfbf060f6e8b9.png"
      alt="手指"
    />
    <img
      class="btn-gif"
      src="http://oss-api-audio.zuidie.net/h5/appH5/1b2ebd50ba8ab05f8d582513a5ed339c/ffdc947410958f7f6a49f12fd85b9e10.gif"
      alt="按钮"
    />
    <div class="phone-input-wrap">
      <input class="phone-input" type="tel" maxlength="11" :value="phone" placeholder="请输入你的手机号" @input="onPhoneInput" />
      <span class="phone-count">{{ phoneCount }}</span>
    </div>
    <div class="memberQy-content" @click="handleClick"></div>
  </div>
</template>

<style lang="scss" scoped>
  .memberQy-page {
    display: flex;
    position: relative;
    align-items: flex-end;
    justify-content: center;
    width: 100%;
    min-height: 100vh;

    .bg {
      width: 100%;
      height: auto;
      min-height: 100vh;
      object-fit: cover;
    }

    .finger {
      position: absolute;
      z-index: 10;
      top: 20%;
      left: 9%;
      width: 30px;
      height: 30px;
      transform: rotate(180deg);
    }

    .btn-gif {
      position: absolute;
      z-index: 10;
      top: 26%;
      right: 20%;
      width: 60px;
    }

    .phone-input-wrap {
      position: absolute;
      z-index: 1;
      top: 23%;
      left: 50%;
      width: 312px;
      height: 51px;
      transform: translate(-50%, -50%);
    }

    .phone-input {
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      padding: 0 48px 0 26px;
      border: none;
      border-radius: 26px;
      outline: none;
      background: #fff;
      color: #333;
      font-size: 19px;
      font-weight: 500;

      &::placeholder {
        color: #cacaca;
        font-size: 19px;
        font-weight: 500;
      }
    }

    .phone-count {
      position: absolute;
      top: 50%;
      right: 26px;
      transform: translateY(-50%);
      color: #656565;
      font-size: 8px;
      font-weight: 400;
      line-height: 1;
      pointer-events: none;
    }

    .memberQy-content {
      position: absolute;
      z-index: 10;
      top: 24.7%;
      width: 375px;
      height: 80px;
    }
  }
</style>
