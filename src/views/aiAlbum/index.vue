<script lang="ts" setup>
  import { ref, onMounted, computed } from 'vue';
  import { showToast, showLoadingToast, closeToast } from 'vant';
  import { aiPlayApplyWxpay, aiPlayApplyAlipay, aiPlayApplyQuery, aiPlayApplyWechatGetCode, aiPlayApplyWxjsapipay } from '@/api';
  import { useRoute, useRouter } from 'vue-router';

  const route = useRoute();
  const router = useRouter();

  // 根据 query 参数判断显示的公司信息
  const companyInfo = computed(() => {
    const type = route.query.type;
    if (type === '1') {
      return {
        name: '兔悠科技（杭州）有限公司',
        address: '浙江省杭州市西湖区蒋村街道西溪壹号创意商务中心22幢102室',
        phone: '18301255595',
      };
    } else if (type === '2') {
      return {
        name: '兔悠控股（杭州）有限公司',
        address: '浙江省杭州市西湖区蒋村街道西溪壹号创意商务中心22幢',
        phone: '18301255595',
      };
    } else if (type === '3') {
      return {
        name: '杭州醉蝶文化创意有限公司',
        address: '浙江省杭州市西湖区龙章路159号5楼5278室',
        phone: '18301255595',
      };
    }
    return null;
  });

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
      const baseUrl = companyInfo.value ? 'https://m1.zuidie.net/aialbum' : 'https://pay.mixs.cn/aialbum';
      if (selectedPayment.value === 'wechat') {
        // 微信支付
        // 判断是否在微信环境下，如果是则使用JSAPI支付
        if (isWechatBrowser()) {
          closeToast();
          showPaymentModal.value = false;
          // 使用JSAPI支付流程
          await handleWechatJsapiPay();
          return;
        }

        // 非微信环境，使用H5支付
        const response = await aiPlayApplyWxpay();
        const url = response.data?.unifiedOrder?.mweb_url;
        const redi = 'redirect_url=';
        const query = `outTradeNo=${response.data?.outTradeNo}`;
        const redirectUrl = `${baseUrl}?${query}`;
        const redirect = url + '&' + redi + encodeURIComponent(redirectUrl);
        closeToast();
        showPaymentModal.value = false;
        window.location.href = redirect;
      } else {
        // 支付宝支付
        const response = await aiPlayApplyAlipay();
        const url = response.data?.aliPayUrl;
        const redi = 'return_url=';
        const query = `outTradeNo=${response.data?.outTradeNo}`;
        const redirectUrl = `${baseUrl}?${query}`;
        const redirect = url + '&' + redi + encodeURIComponent(redirectUrl);
        closeToast();
        showPaymentModal.value = false;
        window.location.href = redirect;
      }
    } catch (error: any) {
      closeToast();
      showToast(error.message || '支付失败，请重试');
      console.error('支付失败', error);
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

  /**
   * 检测是否在微信环境中
   */
  const isWechatBrowser = (): boolean => {
    const ua = navigator.userAgent.toLowerCase();
    return ua.includes('micromessenger');
  };

  /**
   * 处理微信JSAPI支付
   */
  const handleWechatJsapiPay = async () => {
    try {
      // 1. 获取授权URL
      const codeResponse = await aiPlayApplyWechatGetCode();
      const authUrl = codeResponse.data?.url;

      if (!authUrl) {
        throw new Error('获取授权地址失败');
      }

      // 2. 跳转到授权地址进行静默登录
      window.location.href = authUrl;
    } catch (error: any) {
      closeToast();
      showToast(error.message || '获取授权失败，请重试');
      console.error('获取授权失败', error);
      paying.value = false;
    }
  };

  /**
   * 使用code进行JSAPI支付
   */
  const processJsapiPay = async (code: string) => {
    try {
      showLoadingToast({
        message: '处理中...',
        forbidClick: true,
      });

      // 调用JSAPI支付接口
      const response = await aiPlayApplyWxjsapipay({ code });

      // 如果返回了支付结果，检查支付状态
      if (response.data?.outTradeNo) {
        // 等待一下再查询支付状态
        setTimeout(async () => {
          try {
            await checkPayment(response.data.outTradeNo);
          } catch (error) {
            console.error('支付状态查询失败', error);
          }
        }, 1000);
      } else {
        closeToast();
        showToast('支付处理中，请稍候...');
      }
    } catch (error: any) {
      closeToast();
      showToast(error.message || '支付失败，请重试');
      console.error('JSAPI支付失败', error);
    } finally {
      paying.value = false;
    }
  };

  onMounted(() => {
    const urlParams = route.query;

    // 处理支付回调
    if (urlParams.outTradeNo) {
      checkPayment(urlParams.outTradeNo as string);
      return;
    }

    // 处理微信授权回调的code参数
    if (urlParams.code) {
      const code = urlParams.code as string;
      // 清除URL中的code参数，避免重复处理
      const { code: _, ...restQuery } = route.query;
      router.replace({
        path: route.path,
        query: restQuery,
      });
      // 使用code进行JSAPI支付
      processJsapiPay(code);
    }
  });
</script>

<template>
  <div class="ai-album-page">
    <img class="bg" src="/assets/images/aiAlbum/bg1.jpg" alt="兔U" />
    <img class="bg" src="/assets/images/aiAlbum/bg2.jpg" alt="兔U" />
    <img class="bg" src="/assets/images/aiAlbum/bg3.jpg" alt="兔U" />
    <img class="bg" src="/assets/images/aiAlbum/bg4.jpg" alt="兔U" />
    <img class="bg" src="/assets/images/aiAlbum/bg5.jpg" alt="兔U" />
    <img class="album-button" src="/assets/images/aiAlbum/button.png" alt="兔U" @click="handleClick()" />

    <!-- 底部公司信息 -->
    <div v-if="companyInfo" class="company-info">
      <div class="company-name">{{ companyInfo.name }}</div>
      <div class="company-address">地址：{{ companyInfo.address }}</div>
      <div class="company-phone">电话：{{ companyInfo.phone }}</div>
    </div>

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
    position: relative;
    width: 100%;
    min-height: 110vh;
    padding-bottom: 100px;
    background: #f4e2c0;

    .bg {
      width: 100%;
      height: auto;
      object-fit: cover;
    }

    .album-button {
      position: fixed;
      z-index: 10;
      bottom: 20px;
      left: 50%;
      width: 175px;
      height: auto;
      transform: translateX(-50%);
      object-fit: cover;
    }

    .company-info {
      z-index: 5;
      padding: 20px;
      padding-bottom: 0;
      background: rgb(244 226 192 / 95%);
      color: #080808;
      font-size: 14px;
      text-align: center;
      backdrop-filter: blur(10px);

      .company-name {
        margin-bottom: 8px;
        font-weight: 600;
      }

      .company-address {
        margin-bottom: 4px;
        line-height: 1.5;
      }

      .company-phone {
        line-height: 1.5;
      }
    }
  }

  .payment-modal {
    padding: 0;
    border-radius: 16px 16px 0 0;
    background: #fff;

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
      color: #f44;
      font-size: 40px;
      font-weight: 700;
      letter-spacing: 0;
      line-height: 1.2;
      text-align: center;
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
          border-color: #f44;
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
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;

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
        box-shadow: 0 2px 8px rgb(255 107 53 / 25%);
        color: #fff;
        font-size: 17px;
        font-weight: 600;
        letter-spacing: 0.5px;

        &:active {
          transform: scale(0.98);
          opacity: 0.85;
        }
      }
    }
  }
</style>
