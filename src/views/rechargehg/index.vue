<script setup name="RechargehgPage" lang="tsx">
  import { ref, onMounted, onUnmounted } from 'vue';
  import { useRoute } from 'vue-router';
  import { showToast } from 'vant';
  import { PaymentService, type PaymentOrderData } from '@/utils/payment';
  import { getLogData } from '@/api';
  import { formatPayTime } from '@/utils/format';

  const route = useRoute();

  const isShowButton = ref(false);
  const showPaymentModal = ref(false);
  const showLogModal = ref(false);
  const showServiceModal = ref(false);
  const paying = ref(false);
  const selectedMethod = ref('wechat');
  const wechatId = ref('');

  const orderInfo = ref({
    productId: 'gift_box_2025',
    productName: '纪念礼盒',
    productDesc: '赠送SVIP会员*365天 + 金萝卜*20250个',
    price: 2025,
  });

  // 日志数据
  const logData = ref<any[]>([]);

  const paymentMethods = ref([
    {
      id: 'wechat',
      name: '微信支付',
      desc: '推荐微信用户使用',
      icon: 'W',
      selected: true,
      disabled: false,
    },
    {
      id: 'alipay',
      name: '支付宝',
      desc: '推荐支付宝用户使用',
      icon: 'A',
      selected: false,
      disabled: false,
    },
    // {
    //   id: 'other',
    //   name: '其他支付方式',
    //   desc: '暂不支持',
    //   icon: 'O',
    //   selected: false,
    //   disabled: true,
    // },
  ]);

  const handleScroll = () => {
    const mainPage = document.querySelector('.main-page');
    if (mainPage) {
      const scrollTop = mainPage.scrollTop;
      if (scrollTop >= 1040) {
        isShowButton.value = true;
      } else if (scrollTop <= 970) {
        isShowButton.value = false;
      }
    }
  };

  const fetchLogData = async () => {
    const activityId = route.query.activityId as string;
    const res = await getLogData({ activityId: activityId });
    wechatId.value = res.data.wechatId;
    logData.value = res.data?.data;
  };

  onMounted(() => {
    const mainPage = document.querySelector('.main-page');
    if (mainPage) {
      mainPage.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();
    }
  });

  onUnmounted(() => {
    const mainPage = document.querySelector('.main-page');
    if (mainPage) {
      mainPage.removeEventListener('scroll', handleScroll);
    }
  });

  const handleClick = () => {
    showPaymentModal.value = true;
  };

  const selectMethod = (methodId: string) => {
    const method = paymentMethods.value.find((m) => m.id === methodId);
    if (method && !method.disabled) {
      selectedMethod.value = methodId;
      paymentMethods.value.forEach((method) => {
        method.selected = method.id === methodId;
      });
    }
  };

  const handlePayment = async () => {
    paying.value = true;

    try {
      // 支付方式映射
      const paymentMethodMap: Record<string, 'wxpay' | 'alipay'> = {
        wechat: 'wxpay',
        alipay: 'alipay',
      };

      const paymentMethod = paymentMethodMap[selectedMethod.value] || 'wxpay';

      // 检查支付环境兼容性
      const envCheck = PaymentService.checkPaymentEnvironment(paymentMethod);

      if (!envCheck.compatible) {
        showToast(envCheck.message);
        paying.value = false;
        return;
      }

      // 显示环境提示
      if (envCheck.message !== '微信内支付' && envCheck.message !== '支付宝内支付') {
        showToast(envCheck.message);
      }

      // 获取activityId
      const activityId = route.query.activityId as string;
      if (!activityId) {
        showToast('缺少活动ID参数');
        paying.value = false;
        return;
      }

      // 构建支付数据
      const paymentData: PaymentOrderData = {
        activityId: activityId,
        paymentMethod: paymentMethod,
      };

      // 调试FormData格式
      const formData = new FormData();
      formData.append('activityId', activityId);
      // 调用支付服务
      const result = await PaymentService.processPayment(paymentData);
      if (result.success) {
        // 显示支付结果
        showToast(result.message);

        // 如果是微信内支付成功，关闭弹窗
        if (envCheck.message === '微信内支付') {
          showPaymentModal.value = false;
        } else {
          PaymentService.showPaymentResult(result);
        }

        // 如果有订单ID，开始轮询支付状态
        // if (result.outTradeNo) {
        //   PaymentService.startPaymentStatusPolling(result.outTradeNo, {
        //     onSuccess: (orderId) => {
        //       showPaymentModal.value = false;
        //       showToast('支付成功！');
        //       // 可以在这里添加支付成功后的业务逻辑
        //       console.log('支付成功，订单ID:', orderId);
        //     },
        //     onFailed: (orderId, reason) => {
        //       console.log('支付失败，订单ID:', orderId, '原因:', reason);
        //       showToast('支付失败，请重试');
        //     },
        //     onTimeout: (orderId) => {
        //       console.log('支付超时，订单ID:', orderId);
        //       showToast('支付超时，请检查支付状态');
        //     },
        //   });
        // } else if (result.paymentUrl) {
        //   // 如果跳转到外部支付页面，显示提示
        //   console.log('跳转到支付页面:', result.paymentUrl);
        //   showToast('请在支付页面完成支付');
        //   showPaymentModal.value = false;
        // } else {
        //   console.log('支付成功但无订单ID和支付URL');
        // }
      } else {
        console.log('支付失败:', result.message);
        showToast(result.message);
      }
    } catch (error: any) {
      console.error('支付失败:', error);
      showToast(error.message || '支付失败，请重试');
    } finally {
      paying.value = false;
    }
  };

  const formatPrice = (price: number) => {
    return '¥' + price.toFixed(2);
  };

  const closeModal = () => {
    showPaymentModal.value = false;
  };

  const handleLog = () => {
    fetchLogData();
    showLogModal.value = true;
  };

  const handleAddService = () => {
    showServiceModal.value = true;
  };

  const copyWechatId = async () => {
    if (!wechatId.value) {
      showToast('暂无客服信息');
      return;
    }
    try {
      await navigator.clipboard.writeText(wechatId.value);
      showToast('微信号已复制到剪贴板');
    } catch (error) {
      // 降级方案：使用传统方法复制
      const textArea = document.createElement('textarea');
      textArea.value = wechatId.value;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      showToast('微信号已复制到剪贴板');
    }
  };
</script>

<template>
  <div class="rechargehg-container">
    <img class="bg" src="@/assets/images/rechargehg/bg@2x.png" alt="" />
    <img class="button" src="@/assets/images/rechargehg/button@2x.png" alt="" v-if="isShowButton" @click="handleClick" />
    <img class="log" src="@/assets/images/rechargehg/log@2x.png" alt="" @click="handleLog" />
    <div class="button-container" @click="handleClick"> </div>

    <!-- 支付选择弹窗 -->
    <van-popup v-model:show="showPaymentModal" position="bottom" round :style="{ height: '90%' }">
      <div class="payment-container">
        <div class="header">
          <div class="page-title">支付订单</div>
          <div class="close-btn" @click="closeModal">
            <van-icon name="cross" />
          </div>
        </div>

        <div class="content-card">
          <div class="product-info">
            <div class="product-image">
              <van-icon name="gift-o" size="32" />
            </div>
            <div class="product-details">
              <div class="product-title">{{ orderInfo.productName }}</div>
              <div class="product-desc">{{ orderInfo.productDesc }}</div>
            </div>
            <div class="quantity">x1</div>
          </div>
          <div class="price-row">
            <div class="price">{{ formatPrice(orderInfo.price) }}</div>
          </div>

          <div class="divider"></div>

          <div class="payment-section">
            <div class="payment-title">选择支付方式</div>

            <div
              v-for="method in paymentMethods"
              :key="method.id"
              class="payment-method"
              :class="{ disabled: method.disabled }"
              @click="selectMethod(method.id)"
            >
              <div :class="['payment-icon', method.id, { disabled: method.disabled }]">
                <van-icon v-if="method.id === 'wechat'" name="wechat" size="24" />
                <van-icon v-else-if="method.id === 'alipay'" name="alipay" size="24" />
                <span v-else>{{ method.icon }}</span>
              </div>
              <div class="payment-info">
                <div class="payment-name" :class="{ disabled: method.disabled }">{{ method.name }}</div>
                <div class="payment-desc" :class="{ disabled: method.disabled }">{{ method.desc }}</div>
              </div>
              <div class="selected-indicator">
                <van-icon v-if="method.selected" name="success" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="footer">
        <van-button round block type="primary" :loading="paying" loading-text="支付中..." @click="handlePayment">
          立即支付 {{ formatPrice(orderInfo.price) }}
        </van-button>
      </div>
    </van-popup>

    <!-- 日志弹窗 -->
    <van-popup v-model:show="showLogModal" position="bottom" round :style="{ height: '50%' }">
      <div class="log-container">
        <div class="log-header">
          <div class="log-title">购买记录</div>
          <div class="close-btn" @click="showLogModal = false">
            <van-icon name="cross" />
          </div>
        </div>

        <div class="log-content" v-if="logData.length > 0">
          <div v-for="log in logData" :key="log?.sn" class="log-item">
            <div class="log-item-header">
              <div class="log-uid">UID: {{ log?.uid }}</div>
              <div class="log-order">订单号: {{ log?.sn }}</div>
            </div>
            <div class="log-item-body">
              <div class="log-date">{{ formatPayTime(log?.pay_time) }}</div>
              <div class="log-amount">¥{{ log?.pay_money }}</div>
            </div>
            <div class="log-item-footer">
              <van-button type="primary" size="small" round class="add-service-btn" @click="handleAddService">添加客服</van-button>
            </div>
          </div>
        </div>
        <div v-else class="empty-log">
          <van-empty image="search" description="暂无购买记录" class="empty-content" />
        </div>
      </div>
    </van-popup>

    <!-- 客服弹窗 -->
    <van-popup v-model:show="showServiceModal" round :style="{ width: '85%', maxWidth: '300px' }">
      <div class="service-container">
        <div class="service-header">
          <div class="service-icon">
            <van-icon name="service-o" size="24" />
          </div>
          <div class="service-title">专属客服</div>
        </div>

        <div class="service-content">
          <div class="wechat-section">
            <div class="wechat-id">{{ wechatId || '暂无客服信息' }}</div>
            <div class="copy-btn" @click="copyWechatId">
              <van-icon name="copy-o" size="14" />
              <span>复制微信号</span>
            </div>
          </div>

          <div class="service-tips">
            <div class="tip-item">
              <van-icon name="success" size="12" color="#07c160" />
              <span>7×24小时在线服务</span>
            </div>
          </div>
        </div>

        <div class="service-footer">
          <van-button round block type="primary" @click="showServiceModal = false">我知道了</van-button>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<style lang="scss" scoped>
  @keyframes fadeIn {
    from {
      transform: scale(0.8);
      opacity: 0;
    }

    to {
      transform: scale(1);
      opacity: 1;
    }
  }

  @keyframes float {
    0%,
    100% {
      transform: translateY(0) rotate(0deg);
    }

    50% {
      transform: translateY(-20px) rotate(180deg);
    }
  }

  .rechargehg-container {
    position: relative;
    width: 100%;
    padding-bottom: 10px;

    .bg {
      width: 100%;
    }

    .log {
      position: absolute;
      top: 14.5%;
      right: 0;
      width: 72px;
    }

    .button {
      position: fixed;
      bottom: 10px;
      left: 50%;
      width: 90%;
      transform: translateX(-50%);
    }

    .button-container {
      position: absolute;
      top: 20.5%;
      width: 100%;
      height: 80px;
    }
  }

  // 支付弹窗样式 - 高端设计
  .payment-container {
    height: 100%;
    padding: 0;
    overflow-y: auto;
    background: linear-gradient(135deg, #f8f9fa 0%, #fff 100%);
  }

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 24px;
    border-radius: 16px 16px 0 0;
    background-image: linear-gradient(60deg, #64b3f4 0%, #c2e59c 100%);
    box-shadow: 0 4px 20px rgb(102 126 234 / 30%);
    color: white;

    .page-title {
      font-size: 20px;
      font-weight: 600;
      letter-spacing: 0.5px;
    }

    .close-btn {
      transition: all 0.3s ease;
      color: rgb(255 255 255 / 90%);
      font-size: 20px;
      cursor: pointer;

      &:hover {
        transform: scale(1.1);
        color: white;
      }
    }
  }

  .content-card {
    overflow: hidden;
    background: white;
    box-shadow: 0 8px 32px rgb(0 0 0 / 8%);
  }

  .product-info {
    display: flex;
    align-items: center;
    padding: 24px 24px 16px;
    background: linear-gradient(135deg, #f8f9fa 0%, #fff 100%);

    .product-image {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 72px;
      height: 72px;
      margin-right: 16px;
      border-radius: 16px;
      background-image: linear-gradient(60deg, #64b3f4 0%, #c2e59c 100%);
      box-shadow: 0 4px 16px rgb(255 107 107 / 30%);
      color: white;
    }

    .product-details {
      flex: 1;

      .product-title {
        margin-bottom: 6px;
        color: #2c3e50;
        font-size: 18px;
        font-weight: 600;
      }

      .product-desc {
        color: #7f8c8d;
        font-size: 14px;
        line-height: 1.4;
      }
    }

    .quantity {
      margin-left: 12px;
      color: #7f8c8d;
      font-size: 16px;
      font-weight: 500;
    }
  }

  .price-row {
    display: flex;
    justify-content: flex-end;
    padding: 0 24px 24px;
    background: linear-gradient(135deg, #f8f9fa 0%, #fff 100%);

    .price {
      color: #e74c3c;
      font-size: 24px;
      font-weight: 700;
      text-shadow: 0 2px 4px rgb(231 76 60 / 10%);
    }
  }

  .divider {
    height: 1px;
    margin: 0 24px;
    background: linear-gradient(90deg, transparent 0%, #e0e6ed 50%, transparent 100%);
  }

  .payment-section {
    padding: 0px 24px 200px 24px;

    .payment-title {
      position: relative;
      margin-bottom: 20px;
      color: #2c3e50;
      font-size: 16px;
      font-weight: 600;

      &::after {
        content: '';
        position: absolute;
        bottom: -8px;
        left: 0;
        width: 40px;
        height: 3px;
        border-radius: 2px;
        background-image: linear-gradient(60deg, #64b3f4 0%, #c2e59c 100%);
      }
    }

    .payment-method {
      display: flex;
      align-items: center;
      padding: 16px 0;
      transition: all 0.3s ease;
      border-bottom: 1px solid #f1f3f4;
      cursor: pointer;

      &:last-child {
        border-bottom: none;
      }

      &:hover:not(.disabled) {
        margin: 0 -16px;
        padding: 16px;
        border-radius: 12px;
        background: rgb(102 126 234 / 5%);
      }

      &.disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .payment-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        margin-right: 16px;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgb(0 0 0 / 15%);
        color: white;
        font-size: 20px;
        font-weight: 600;

        &.wechat {
          background: linear-gradient(135deg, #07c160 0%, #00d4aa 100%);

          .van-icon {
            color: white;
          }
        }

        &.alipay {
          background: linear-gradient(135deg, #1677ff 0%, #4096ff 100%);

          .van-icon {
            color: white;
          }
        }

        &.other {
          background: linear-gradient(135deg, #ff976a 0%, #ff6b6b 100%);
        }

        &.disabled {
          background: linear-gradient(135deg, #c8c9cc 0%, #a0a0a0 100%);

          .van-icon {
            color: rgb(255 255 255 / 60%);
          }
        }
      }

      .payment-info {
        flex: 1;

        .payment-name {
          margin-bottom: 4px;
          color: #2c3e50;
          font-size: 16px;
          font-weight: 500;

          &.disabled {
            color: #95a5a6;
          }
        }

        .payment-desc {
          color: #7f8c8d;
          font-size: 13px;
          line-height: 1.3;

          &.disabled {
            color: #bdc3c7;
          }
        }
      }

      .selected-indicator {
        animation: fadeIn 0.3s ease;
        color: #07c160;
        font-size: 20px;
      }
    }
  }

  .footer {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    padding: 20px 24px;
    border-radius: 16px 16px 0 0;
    background: white;
    box-shadow: 0 -4px 20px rgb(0 0 0 / 10%);

    .van-button {
      height: 56px;
      transition: all 0.3s ease;
      border: none;
      background-image: linear-gradient(60deg, #64b3f4 0%, #c2e59c 100%);
      box-shadow: 0 8px 24px rgb(102 126 234 / 30%);
      font-size: 18px;
      font-weight: 600;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 12px 32px rgb(102 126 234 / 40%);
      }
    }
  }

  // 日志弹窗样式
  .log-container {
    display: flex;
    flex-direction: column;
    height: 100%;
    background: #f5f5f5;
  }

  .log-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 24px;
    border-radius: 16px 16px 0 0;
    background: white;
    box-shadow: 0 2px 8px rgb(0 0 0 / 10%);

    .log-title {
      color: #333;
      font-size: 18px;
      font-weight: 600;
    }

    .close-btn {
      transition: all 0.3s ease;
      color: #999;
      font-size: 20px;
      cursor: pointer;

      &:hover {
        transform: scale(1.1);
        color: #333;
      }
    }
  }

  .log-content {
    flex: 1;
    padding: 16px;
    overflow-y: auto;
  }

  .log-item {
    margin-bottom: 12px;
    padding: 16px;
    transition: all 0.3s ease;
    border-radius: 12px;
    background: white;
    box-shadow: 0 2px 8px rgb(0 0 0 / 8%);

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 16px rgb(0 0 0 / 12%);
    }

    .log-item-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
      white-space: nowrap;
      overflow: hidden;

      .log-uid {
        color: #666;
        font-size: 12px;
        font-weight: 500;
        flex-shrink: 0;
        margin-right: 8px;
      }

      .log-order {
        color: #666;
        font-size: 12px;
        font-weight: 500;
        flex-shrink: 0;
        text-overflow: ellipsis;
        overflow: hidden;
      }
    }

    .log-item-body {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;

      .log-date {
        color: #999;
        font-size: 14px;
      }

      .log-amount {
        color: #e74c3c;
        font-size: 16px;
        font-weight: 600;
      }
    }

    .log-item-footer {
      .add-service-btn {
        width: 100%;
        height: 40px;
        transition: all 0.3s ease;
        border: none;
        border-radius: 20px;
        background: #07be86;
        color: white;
        font-size: 14px;
        font-weight: 500;

        &:hover {
          transform: translateY(-1px);
          background: #06ad56;
        }
      }
    }
  }

  .empty-log {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 200px;
    padding: 40px 20px;

    .empty-content {
      text-align: center;

      :deep(.van-empty__image) {
        width: 120px;
        height: 120px;
        margin-bottom: 16px;
      }

      :deep(.van-empty__description) {
        margin-top: 12px;
        color: #999;
        font-size: 16px;
      }
    }
  }

  // 客服弹窗样式 - 高端优雅设计
  .service-container {
    padding: 0;
    overflow: hidden;
    border-radius: 20px;
    background: linear-gradient(135deg, #fff 0%, #f8f9fa 100%);
    box-shadow: 0 20px 60px rgb(0 0 0 / 15%);
  }

  .service-header {
    position: relative;
    padding: 20px 24px;
    overflow: hidden;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    text-align: center;

    &::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      animation: float 6s ease-in-out infinite;
      background: radial-gradient(circle, rgb(255 255 255 / 10%) 0%, transparent 70%);
    }

    .service-icon {
      display: flex;
      position: relative;
      z-index: 1;
      align-items: center;
      justify-content: center;
      width: 50px;
      height: 50px;
      margin: 0 auto 12px;
      border: 2px solid rgb(255 255 255 / 30%);
      border-radius: 50%;
      background: rgb(255 255 255 / 20%);
      backdrop-filter: blur(10px);
    }

    .service-title {
      position: relative;
      z-index: 1;
      font-size: 18px;
      font-weight: 700;
      text-shadow: 0 2px 4px rgb(0 0 0 / 10%);
    }
  }

  .service-content {
    padding: 16px 20px;
  }

  .wechat-section {
    position: relative;
    margin-bottom: 12px;
    padding: 16px;
    overflow: hidden;
    border: 1px solid #e9ecef;
    border-radius: 12px;
    background: linear-gradient(135deg, #f8f9fa 0%, #fff 100%);

    &::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      left: 0;
      height: 3px;
      background: linear-gradient(90deg, #07c160 0%, #00d4aa 100%);
    }

    .wechat-id {
      position: relative;
      margin-bottom: 12px;
      padding: 10px 12px;
      border: 2px dashed rgb(7 193 96 / 30%);
      border-radius: 8px;
      background: rgb(7 193 96 / 10%);
      color: #07c160;
      font-size: 16px;
      font-weight: 700;
      text-align: center;

      &::before {
        content: '微信号';
        position: absolute;
        top: -6px;
        left: 50%;
        padding: 0 6px;
        transform: translateX(-50%);
        background: white;
        color: #07c160;
        font-size: 10px;
        font-weight: 500;
      }
    }

    .copy-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 8px 16px;
      transition: all 0.3s ease;
      border-radius: 20px;
      background: linear-gradient(135deg, #07c160 0%, #00d4aa 100%);
      box-shadow: 0 2px 8px rgb(7 193 96 / 30%);
      color: white;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      gap: 4px;

      &:hover {
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgb(7 193 96 / 40%);
      }

      &:active {
        transform: translateY(0);
      }
    }
  }

  .service-tips {
    .tip-item {
      display: flex;
      align-items: center;
      padding: 8px 12px;
      border-left: 3px solid #07c160;
      border-radius: 8px;
      background: rgb(7 193 96 / 5%);
      gap: 8px;

      span {
        color: #2c3e50;
        font-size: 12px;
        line-height: 1.3;
      }
    }
  }

  .service-footer {
    padding: 12px 20px 16px;
    background: linear-gradient(135deg, #f8f9fa 0%, #fff 100%);

    .van-button {
      height: 40px;
      transition: all 0.3s ease;
      border: none;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      box-shadow: 0 4px 12px rgb(102 126 234 / 30%);
      font-size: 14px;
      font-weight: 600;

      &:hover {
        transform: translateY(-1px);
        box-shadow: 0 6px 16px rgb(102 126 234 / 40%);
      }
    }
  }
</style>
