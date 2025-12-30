<script lang="ts" setup>
  import { ref } from 'vue';
  import { showToast, showLoadingToast, closeToast } from 'vant';
  import { aiPlayApplyWxpay, aiPlayApplyAlipay, aiPlayApplyQuery } from '@/api';
  import { useRoute } from 'vue-router';

  const route = useRoute();

  const showPaymentModal = ref(false);
  const selectedPayment = ref('alipay'); // 默认选中支付宝
  const paying = ref(false);

  const handleClick = () => {
    showPaymentModal.value = true;
  };

  const selectPayment = (method: string) => {
    selectedPayment.value = method;
  };

  const confirmPayment = async () => {
    if (paying.value) return;

    paying.value = true;
    showLoadingToast({
      message: '处理中...',
      forbidClick: true,
    });

    try {
      let url = '';
      let redi = '';
      let query = '';
      if (selectedPayment.value === 'wechat') {
        // 微信支付
        const response = await aiPlayApplyWxpay();
        url = response.data?.unifiedOrder?.mweb_url;
        redi = 'redirect_url=';
        query = `outTradeNo=${response.data?.outTradeNo}`;
      } else {
        // 支付宝支付
        const response = await aiPlayApplyAlipay();
        url = response.data?.aliPayUrl;
        redi = 'return_url=';
        query = `outTradeNo=${response.data?.outTradeNo}`;
      }
      closeToast();
      showPaymentModal.value = false;
      const baseUrl = 'https://bunnyu.mixs.cn/aialbum';
      const redirectUrl = `${baseUrl}?${query}`;
      const redirect = url + '&' + redi + encodeURIComponent(redirectUrl);
      window.location.href = redirect;
    } catch (error: any) {
      closeToast();
      showToast(error.message || '支付失败，请重试');
      console.error('支付失败', error);
    } finally {
      paying.value = false;
    }
  };

  const checkPayment = async (outTradeNo: string) => {
    const response = await aiPlayApplyQuery({ outTradeNo: outTradeNo });
    if (response.data?.payStatus === 1) {
      window.location.href = 'https://work.weixin.qq.com/ca/cawcde51d3b4dad91a';
    } else {
      throw new Error('支付失败');
    }
  };

  const closeModal = () => {
    showPaymentModal.value = false;
  };

  onMounted(() => {
    const urlParams = route.query;
    if (urlParams.outTradeNo) {
      checkPayment(urlParams.outTradeNo as string);
    }
  });
</script>

<template>
  <div class="ai-album-page">
    <img class="bg" src="/assets/images/aiAlbum/bg.png" alt="兔U" />
    <img class="album-button" src="/assets/images/aiAlbum/button.png" alt="兔U" @click="handleClick()" />

    <!-- 支付弹窗 -->
    <van-popup
      v-model:show="showPaymentModal"
      position="bottom"
      round
      :style="{ paddingBottom: 'env(safe-area-inset-bottom)' }"
      :close-on-click-overlay="true"
      @update:show="closeModal"
    >
      <div class="payment-modal">
        <div class="payment-header">
          <div class="payment-title">立即支付</div>
        </div>
        <div class="payment-price">¥1</div>
        <div class="payment-methods">
          <div class="payment-method-item" :class="{ selected: selectedPayment === 'alipay' }" @click="selectPayment('alipay')">
            <div class="method-icon alipay-icon">
              <van-icon name="alipay" size="24" />
            </div>
            <div class="method-text">支付宝支付</div>
            <div class="method-check">
              <van-icon v-if="selectedPayment === 'alipay'" name="success" color="#FF4444" size="20" />
              <div v-else class="check-circle"></div>
            </div>
          </div>
          <div class="payment-method-item" :class="{ selected: selectedPayment === 'wechat' }" @click="selectPayment('wechat')">
            <div class="method-icon wechat-icon">
              <van-icon name="wechat" size="24" />
            </div>
            <div class="method-text">微信支付</div>
            <div class="method-check">
              <van-icon v-if="selectedPayment === 'wechat'" name="success" color="#FF4444" size="20" />
              <div v-else class="check-circle"></div>
            </div>
          </div>
        </div>
        <div class="payment-footer">
          <van-button round block type="primary" class="confirm-btn" :loading="paying" @click="confirmPayment">确认支付</van-button>
        </div>
      </div>
    </van-popup>
  </div>
</template>
<style lang="scss" scoped>
  .ai-album-page {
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
    .album-button {
      position: fixed;
      bottom: 10px;
      left: 50%;
      transform: translateX(-50%);
      width: 175px;
      height: auto;
      object-fit: cover;
    }
  }

  .payment-modal {
    padding: 0;
    background: #fff;
    border-radius: 16px 16px 0 0;

    .payment-header {
      padding: 20px 20px 12px;
      text-align: center;

      .payment-title {
        color: #333;
        font-size: 18px;
        font-weight: 600;
      }
    }

    .payment-price {
      padding: 0 20px 20px;
      color: #ff4444;
      font-size: 40px;
      font-weight: 700;
      text-align: center;
      letter-spacing: 0;
      line-height: 1.2;
    }

    .payment-methods {
      padding: 0 20px 20px;

      .payment-method-item {
        display: flex;
        align-items: center;
        margin-bottom: 12px;
        padding: 14px 16px;
        transition: all 0.2s ease;
        border: 2px solid #e5e5e5;
        border-radius: 8px;
        background: #fff;
        cursor: pointer;

        &:last-child {
          margin-bottom: 0;
        }

        &:active {
          transform: scale(0.98);
        }

        &.selected {
          border-color: #ff4444;
          background: #fff;
        }

        .method-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          margin-right: 12px;

          &.alipay-icon {
            color: #1677ff;
          }

          &.wechat-icon {
            color: #07c160;
          }
        }

        .method-text {
          flex: 1;
          color: #333;
          font-size: 16px;
          font-weight: 500;
        }

        .method-check {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          flex-shrink: 0;

          .check-circle {
            width: 20px;
            height: 20px;
            border: 2px solid #d9d9d9;
            border-radius: 50%;
            background: #fff;
          }
        }
      }
    }

    .payment-footer {
      padding: 20px;
      border-top: 1px solid #f0f0f0;
      background: #fff;

      .confirm-btn {
        height: 48px;
        border: none;
        background: linear-gradient(135deg, #ff8c42 0%, #ff6b35 100%);
        box-shadow: 0 2px 8px rgba(255, 107, 53, 0.25);
        color: #fff;
        font-size: 17px;
        font-weight: 600;
        letter-spacing: 0.5px;

        &:active {
          opacity: 0.85;
          transform: scale(0.98);
        }
      }
    }
  }
</style>
