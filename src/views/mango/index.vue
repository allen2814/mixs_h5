<script lang="ts" setup>
  import { ref } from 'vue';
  import { Popup, showToast } from 'vant';
  import 'vant/es/popup/style/index';
  import 'vant/es/field/style/index';
  import { phoneRegex } from '@/utils/regx';
  import { MANGO_CONTENT_MEMBER, MANGO_CONTENT_RENEWAL, MANGO_CONTENT_PRODUCT } from './const';
  import { getPermissionInfo, getPermissionInfoStatus } from '@/api';
  import { useRoute, useRouter } from 'vue-router';

  const phone = ref('');
  const agreed = ref(true);
  const showAgreementModal = ref(false);
  const currentAgreement = ref<'service' | 'renewal' | 'product' | null>(null);
  const route = useRoute();
  const router = useRouter();

  // 协议内容
  const agreementContent = {
    service: MANGO_CONTENT_MEMBER,
    renewal: MANGO_CONTENT_RENEWAL,
    product: MANGO_CONTENT_PRODUCT,
  };

  const openAgreement = (type: 'service' | 'renewal' | 'product') => {
    currentAgreement.value = type;
    showAgreementModal.value = true;
  };

  const closeAgreement = () => {
    showAgreementModal.value = false;
    currentAgreement.value = null;
  };

  const handleLogin = async () => {
    if (!phone.value) {
      showToast('请输入手机号');
      return;
    }
    if (!phoneRegex.test(phone.value)) {
      showToast('请输入正确的手机号');
      return;
    }
    if (!agreed.value) {
      showToast('请同意协议');
      return;
    }
    const code = await getPermissionInfoStatus({ spid: '391' });
    const landingPage = window.location.origin + route.fullPath;
    const res = await getPermissionInfo({ mobile: phone.value, landingPage, optype: 'vcode', ...code.data });
    if (res.code === '00') {
      window.location.href = res.url;
    } else {
      showToast(res.msg);
    }
  };
</script>

<template>
  <div class="mango-page">
    <img class="bg1" src="/assets/images/mango/first.png" alt="mango" />
    <div class="content">
      <div class="login-form">
        <van-field v-model="phone" class="phone-input" type="tel" placeholder="请输入您的手机号码" maxlength="11" />
        <div class="agreement-section">
          <div class="checkbox-wrapper" @click="agreed = !agreed">
            <div class="checkbox" :class="{ checked: agreed }">
              <span v-if="agreed" class="checkmark">✓</span>
            </div>
          </div>
          <span class="agreement-text">我已阅读并同意</span>
          <span class="agreement-link" @click="openAgreement('service')">《会员服务协议》</span>
          <span class="agreement-link" @click="openAgreement('renewal')">《自动续费协议》</span>
          <span class="agreement-link" @click="openAgreement('product')">《产品说明》</span>
        </div>
        <img src="/assets/images/mango/step1.gif" alt="" style="position: absolute; top: -40px; left: 0; width: 200px" />
        <div class="login-button" @click="handleLogin">
          <img src="/assets/images/mango/button.gif" alt="立即登录" />
        </div>
      </div>
    </div>
    <img class="bg2" src="/assets/images/mango/third.png" alt="mango" />
    <img class="bg3" src="/assets/images/mango/last.png" alt="mango" />

    <!-- 协议弹窗 -->
    <Popup
      v-model:show="showAgreementModal"
      teleport="body"
      :style="`overflow-y: auto;`"
      :close-on-click-overlay="true"
      class="agreement-popup"
    >
      <div class="agreement-modal">
        <div class="agreement-close" @click="closeAgreement">×</div>
        <!-- eslint-disable-next-line vue/no-v-html -->
        <div class="agreement-content" v-html="currentAgreement ? agreementContent[currentAgreement] : ''"></div>
      </div>
    </Popup>
  </div>
</template>
<style lang="scss" scoped>
  .mango-page {
    position: relative;
    width: 100%;
    min-height: 100vh;

    .bg1 {
      width: 100%;
      height: 456px;
      object-fit: cover;
    }

    .bg2 {
      width: 100%;
      height: 118px;
      object-fit: cover;
    }

    .bg3 {
      width: 100%;
      height: 86px;
      object-fit: cover;
    }

    .content {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px 10px;
      background-color: #a4f3c8;
    }

    .login-form {
      display: flex;
      position: relative;
      flex-direction: column;
      width: 100%;
      max-width: 600px;
      gap: 30px;

      .phone-input {
        padding: 10px;
        border-radius: 12px;
        background: #fff;
        font-size: 14px;

        :deep(.van-field__control) {
          color: #333;
          font-size: 14px;
        }

        :deep(.van-field__control::placeholder) {
          color: #999;
        }
      }

      .agreement-section {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        color: #666;
        font-size: 12px;
        gap: 2px;

        .checkbox-wrapper {
          display: flex;
          align-items: center;
          cursor: pointer;
        }

        .checkbox {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 12px;
          height: 12px;
          margin-right: 8px;
          border: 2px solid #ddd;
          border-radius: 4px;
          background: #fff;

          &.checked {
            border-color: #ff9800;
            background: #ff9800;

            .checkmark {
              color: #fff;
              font-size: 12px;
              font-weight: bold;
            }
          }
        }

        .agreement-text {
          color: #666;
        }

        .agreement-link {
          color: #ff9800;
          text-decoration: underline;
          cursor: pointer;
        }
      }

      .login-button {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        cursor: pointer;

        img {
          display: block;
          width: 70%;
          height: auto;
        }
      }
    }
  }

  :deep(.agreement-popup) {
    .van-popup {
      background: transparent;
    }
  }

  .agreement-modal {
    position: relative;
    width: 90%;
    max-width: 650px;
    max-height: 60vh;
    margin: 0 auto;
    padding: 20px 10px 50px;
    overflow-y: auto;
    border-radius: 20px;
    background: #fff;

    .agreement-close {
      display: flex;
      position: absolute;
      z-index: 10;
      top: 10px;
      right: 20px;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: rgb(0 0 0 / 10%);
      color: #333;
      font-size: 20px;
      cursor: pointer;

      &:hover {
        background: rgb(0 0 0 / 20%);
      }
    }

    .agreement-content {
      color: #333;
      font-size: 13px;
      line-height: 1.8;

      h3 {
        margin: 30px 0 20px;
        color: #000;
        font-size: 16px;
        font-weight: bold;
      }

      h4 {
        margin: 20px 0 15px;
        color: #333;
        font-size: 14px;
        font-weight: bold;
      }

      p {
        margin: 15px 0;
        text-align: justify;
      }

      ul {
        margin: 15px 0;
        padding-left: 40px;

        li {
          margin: 10px 0;
        }
      }
    }
  }
</style>
