<script lang="ts" setup name="HomePage">
  import { codePost, phoneGet } from '@/api';
  import { codeRegex, phoneRegex } from '@/utils/regx';

  const submitData = reactive({
    phone: '',
    code: '',
  });
  const show = ref(false);
  const message = ref<unknown>('');
  const errorToApp = ref<boolean>(false);
  const submit = async () => {
    if (!submitData.phone && !submitData.code) {
      show.value = true;
      message.value = '请输入手机号和兑换码';
      return;
    }
    if (!codeRegex.test(submitData.code)) {
      show.value = true;
      message.value = '请输入有效的兑换码';
      return;
    }
    try {
      const res = await codePost(submitData);
      if (res.code === 200) {
        message.value = '已成功兑换';
        show.value = true;
        return;
      }
    } catch (error: unknown) {
      show.value = true;
      message.value = error;
    }
  };
  const toastClick = () => {
    if (errorToApp.value) {
      goToApp();
    }
    show.value = false;
  };
  const onBlur = async () => {
    if (!phoneRegex.test(submitData.phone)) {
      show.value = true;
      message.value = '请输入有效的手机号';
      return;
    }
    try {
      await phoneGet({ phone: submitData.phone });
    } catch (error) {
      errorToApp.value = true;
      show.value = true;
      message.value = error;
    }
  };
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  const isAndroid = /Android/i.test(navigator.userAgent);

  const goToApp = () => {
    const appIntent = 'bunnyu://h5';
    const appScheme = 'https://apple.zuidie.net/h5';

    if (isIOS) {
      let link = document.createElement('a');
      link.href = appScheme;
      link.click();
      window.location.href = 'https://apps.apple.com/cn/app/%E5%85%94u/id6479624182';
    } else if (isAndroid) {
      let intentUrl = appIntent;
      let iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      iframe.src = intentUrl;
      document.body.appendChild(iframe);
      setTimeout(() => {
        document.body.removeChild(iframe);
        window.location.href = 'https://h5.mixs.cn/download';
      }, 1000);
    }
  };
</script>

<template>
  <div class="code-page">
    <div class="title">兔U.引领广播剧潮流</div>
    <img class="icon" src="@/assets/images/code-logo.png" alt="兔U" />
    <div class="page-title">会员兑换中心</div>
    <div class="input-div">
      <van-field class="input" v-model="submitData.phone" name="phone" placeholder="要兑换的手机号码" @blur="onBlur" />
      <van-field class="input" v-model="submitData.code" name="code" placeholder="请输入您的兑换码" />
      <van-button class="button" block @click="submit">立即兑换</van-button>
    </div>
    <img class="toapp" @click="goToApp" src="@/assets/images/code-toapp.webp" alt="去听剧" />
  </div>
  <van-dialog
    v-model:show="show"
    title=""
    :showConfirmButton="false"
    style="width: 307px; height: 160px; border-radius: 10.34px; opacity: 1; background: rgb(51 51 51 / 100%)"
  >
    <template #default>
      <div class="text-default">
        <div class="text">{{ message }}</div>
        <van-button class="toast-btn" block @click="toastClick">确认</van-button>
      </div>
    </template>
  </van-dialog>
</template>
<style lang="scss" scoped>
  .code-page {
    position: relative;
    height: 100%;
    padding-top: 47px;
    background-image: url('@/assets/images/code-background.png');

    .title {
      display: flex;
      justify-content: center;
      width: 100%;
      height: 15px;
      opacity: 0.5;
      background: linear-gradient(
        90deg,
        rgb(255 240 199 / 100%) 0%,
        rgb(237 196 119 / 100%) 42.05%,
        rgb(255 242 212 / 100%) 71.99%,
        rgb(237 196 119 / 100%) 100%
      );
      background-clip: text;

      /** 文本1 */
      font-size: 10px;
      font-weight: 500;
      letter-spacing: 24px;
      line-height: 14.37px;
      -webkit-text-fill-color: transparent;
    }

    .icon {
      width: 36px;
      height: 26px;
      margin-top: 28px;
      margin-left: 36px;
    }

    .page-title {
      width: 252px;
      height: 61px;
      margin-left: 26px;
      opacity: 1;
      background: linear-gradient(
        90deg,
        rgb(255 240 199 / 100%) 0%,
        rgb(237 196 119 / 100%) 42.05%,
        rgb(255 242 212 / 100%) 71.99%,
        rgb(237 196 119 / 100%) 100%
      );
      background-clip: text;
      font-size: 42px;
      font-weight: 700;
      letter-spacing: 0;
      line-height: 60.35px;
      text-align: left;
      vertical-align: top;
      -webkit-text-fill-color: transparent;
    }

    .input-div {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      height: 186px;
      margin-top: 40px;

      .input {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        width: 335px;
        height: 45px;
        border-radius: 8px;
        opacity: 1;
        background: rgb(51 47 44 / 60%);

        &::after {
          content: none;
        }

        .van-field__control {
          color: rgb(255 255 255 / 100%) !important;
        }
      }

      .button {
        width: 335px;
        height: 45px;
        border: 0;
        border-radius: 120px;
        background: rgb(156 114 72 / 100%);
        color: rgb(255 255 255 / 100%);
      }
    }

    .toapp {
      position: absolute;
      right: 5px;
      bottom: 260px;
      width: 92px;
      height: 80px;
    }
  }

  .text-default {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding-top: 24px;

    .text {
      color: rgb(255 255 255 / 100%);
      font-size: 18px;
      font-weight: 500;
      letter-spacing: 0;
      line-height: 34.75px;
    }
  }

  .toast-btn {
    width: 283px;
    height: 37px;
    margin-top: 32px;
    border: 0;
    border-radius: 36px;
    background: rgb(156 114 72 / 100%);
  }
</style>
