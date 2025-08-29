<script setup name="RechargehgPage" lang="tsx">
  import { ref, onMounted, onUnmounted } from 'vue';
  import { useRoute } from 'vue-router';
  import { showToast } from 'vant';
  import { PaymentService, type PaymentOrderData } from '@/utils/payment';
  import { getLogData } from '@/api';

  const route = useRoute();

  const isShowButton = ref(false);
  const showPaymentModal = ref(false);
  const showLogModal = ref(false);
  const paying = ref(false);
  const selectedMethod = ref('wechat');
  const wechatId = ref('');

  const orderInfo = ref({
    productId: 'gift_box_2025',
    productName: '纪念礼盒',
    productDesc: '赠送SVIP会员 + 金萝卜',
    price: 2025,
    orderNo: 'ORDER123456789',
  });

  // 日志数据
  const logData = ref([]);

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
    {
      id: 'other',
      name: '其他支付方式',
      desc: '暂不支持',
      icon: 'O',
      selected: false,
      disabled: true,
    },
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
    logData.value = res.data;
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
        PaymentService.showPaymentResult(result);
        // 如果有订单ID，开始轮询支付状态
        // if (result.outTradeNo) {
        //   PaymentService.startPaymentStatusPolling(result.outTradeNo, {
        //     onSuccess: (orderId) => {
        //       showPaymentModal.value = false;
        //       // 可以在这里添加支付成功后的业务逻辑
        //       console.log('支付成功，订单ID:', orderId);
        //     },
        //     onFailed: (orderId, reason) => {
        //       console.log('支付失败，订单ID:', orderId, '原因:', reason);
        //     },
        //     onTimeout: (orderId) => {
        //       console.log('支付超时，订单ID:', orderId);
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
    console.log(wechatId.value, 'wechatId');
  };
</script>

<template>
  <div class="rechargehg-container">
    <img class="bg" src="@/assets/images/rechargehg/bg@2x.png" alt="" />
    <img class="button" src="@/assets/images/rechargehg/button@2x.png" alt="" v-if="isShowButton" @click="handleClick" />
    <img class="log" src="@/assets/images/rechargehg/log@2x.png" alt="" @click="handleLog" />
    <div class="button-container" @click="handleClick"> </div>

    <!-- 支付选择弹窗 -->
    <van-popup v-model:show="showPaymentModal" position="bottom" round :style="{ height: '80%' }">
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
          <div v-for="(log, index) in logData" :key="index" class="log-item">
            <div class="log-item-header">
              <div class="log-uid">UID: {{ log?.uid }}</div>
              <div class="log-order">订单号: {{ log?.orderNo }}</div>
            </div>
            <div class="log-item-body">
              <div class="log-date">{{ log?.date }}</div>
              <div class="log-amount">¥{{ log?.amount }}</div>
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
  </div>
</template>

<style lang="scss" scoped>
  .rechargehg-container {
    width: 100%;
    padding-bottom: 10px;
    position: relative;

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
      width: 90%;
      position: fixed;
      bottom: 10px;
      left: 50%;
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
    padding: 0;
    height: 100%;
    overflow-y: auto;
    background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  }

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 24px;
    background-image: linear-gradient(60deg, #64b3f4 0%, #c2e59c 100%);
    color: white;
    border-radius: 16px 16px 0 0;
    box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);

    .page-title {
      font-size: 20px;
      font-weight: 600;
      letter-spacing: 0.5px;
    }

    .close-btn {
      font-size: 20px;
      cursor: pointer;
      color: rgba(255, 255, 255, 0.9);
      transition: all 0.3s ease;

      &:hover {
        color: white;
        transform: scale(1.1);
      }
    }
  }

  .content-card {
    background: white;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
    overflow: hidden;
  }

  .product-info {
    display: flex;
    align-items: center;
    padding: 24px 24px 16px 24px;
    background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);

    .product-image {
      width: 72px;
      height: 72px;
      border-radius: 16px;
      margin-right: 16px;
      background-image: linear-gradient(60deg, #64b3f4 0%, #c2e59c 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      box-shadow: 0 4px 16px rgba(255, 107, 107, 0.3);
    }

    .product-details {
      flex: 1;

      .product-title {
        font-size: 18px;
        font-weight: 600;
        margin-bottom: 6px;
        color: #2c3e50;
      }

      .product-desc {
        font-size: 14px;
        color: #7f8c8d;
        line-height: 1.4;
      }
    }

    .quantity {
      font-size: 16px;
      font-weight: 500;
      color: #7f8c8d;
      margin-left: 12px;
    }
  }

  .price-row {
    display: flex;
    justify-content: flex-end;
    padding: 0 24px 24px 24px;
    background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);

    .price {
      font-size: 24px;
      font-weight: 700;
      color: #e74c3c;
      text-shadow: 0 2px 4px rgba(231, 76, 60, 0.1);
    }
  }

  .divider {
    height: 1px;
    background: linear-gradient(90deg, transparent 0%, #e0e6ed 50%, transparent 100%);
    margin: 0 24px;
  }

  .payment-section {
    padding: 24px;

    .payment-title {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 20px;
      color: #2c3e50;
      position: relative;

      &::after {
        content: '';
        position: absolute;
        bottom: -8px;
        left: 0;
        width: 40px;
        height: 3px;
        background-image: linear-gradient(60deg, #64b3f4 0%, #c2e59c 100%);
        border-radius: 2px;
      }
    }

    .payment-method {
      display: flex;
      align-items: center;
      padding: 16px 0;
      border-bottom: 1px solid #f1f3f4;
      cursor: pointer;
      transition: all 0.3s ease;

      &:last-child {
        border-bottom: none;
      }

      &:hover:not(.disabled) {
        background: rgba(102, 126, 234, 0.05);
        border-radius: 12px;
        padding: 16px;
        margin: 0 -16px;
      }

      &.disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }

      .payment-icon {
        width: 48px;
        height: 48px;
        border-radius: 12px;
        margin-right: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        font-weight: 600;
        color: white;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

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
            color: rgba(255, 255, 255, 0.6);
          }
        }
      }

      .payment-info {
        flex: 1;

        .payment-name {
          font-size: 16px;
          font-weight: 500;
          margin-bottom: 4px;
          color: #2c3e50;

          &.disabled {
            color: #95a5a6;
          }
        }

        .payment-desc {
          font-size: 13px;
          color: #7f8c8d;
          line-height: 1.3;

          &.disabled {
            color: #bdc3c7;
          }
        }
      }

      .selected-indicator {
        color: #07c160;
        font-size: 20px;
        animation: fadeIn 0.3s ease;
      }
    }
  }

  .footer {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 20px 24px;
    background: white;
    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
    border-radius: 16px 16px 0 0;

    .van-button {
      height: 56px;
      font-size: 18px;
      font-weight: 600;
      background-image: linear-gradient(60deg, #64b3f4 0%, #c2e59c 100%);
      border: none;
      box-shadow: 0 8px 24px rgba(102, 126, 234, 0.3);
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 12px 32px rgba(102, 126, 234, 0.4);
      }
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: scale(0.8);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  // 日志弹窗样式
  .log-container {
    height: 100%;
    display: flex;
    flex-direction: column;
    background: #f5f5f5;
  }

  .log-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 24px;
    background: white;
    border-radius: 16px 16px 0 0;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

    .log-title {
      font-size: 18px;
      font-weight: 600;
      color: #333;
    }

    .close-btn {
      font-size: 20px;
      cursor: pointer;
      color: #999;
      transition: all 0.3s ease;

      &:hover {
        color: #333;
        transform: scale(1.1);
      }
    }
  }

  .log-content {
    flex: 1;
    padding: 16px;
    overflow-y: auto;
  }

  .log-item {
    background: white;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
    }

    .log-item-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;

      .log-uid {
        font-size: 14px;
        color: #666;
        font-weight: 500;
      }

      .log-order {
        font-size: 14px;
        color: #666;
        font-weight: 500;
      }
    }

    .log-item-body {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;

      .log-date {
        font-size: 14px;
        color: #999;
      }

      .log-amount {
        font-size: 16px;
        font-weight: 600;
        color: #e74c3c;
      }
    }

    .log-item-footer {
      .add-service-btn {
        width: 100%;
        height: 40px;
        background: #07be86;
        border: none;
        font-size: 14px;
        font-weight: 500;
        color: white;
        border-radius: 20px;
        transition: all 0.3s ease;

        &:hover {
          background: #06ad56;
          transform: translateY(-1px);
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
        font-size: 16px;
        color: #999;
        margin-top: 12px;
      }
    }
  }
</style>
