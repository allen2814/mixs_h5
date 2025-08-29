<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { showToast } from 'vant';
import { useH5Payment } from '@/utils/payment/h5-payment-example';

interface Props {
  activityId: string;
  paymentMethod?: 'wxpay' | 'alipay' | 'both';
  amount?: number;
}

const props = withDefaults(defineProps<Props>(), {
  paymentMethod: 'both',
  amount: 0,
});

const emit = defineEmits<{
  success: [orderId: string];
  failed: [error: string];
}>();

const loading = ref(false);
const showOptions = ref(false);

const { startWechatPay, startAlipayPay } = useH5Payment();

// 设置支付事件监听器
onMounted(() => {
  // 可以在这里设置支付完成后的回调监听
  // 例如监听来自APP的消息或自定义事件
});

const handleWechatPay = async () => {
  if (loading.value) return;
  
  loading.value = true;
  showOptions.value = false;
  
  try {
    await startWechatPay(props.activityId);
  } catch (error: any) {
    emit('failed', error.message);
  } finally {
    loading.value = false;
  }
};

const handleAlipayPay = async () => {
  if (loading.value) return;
  
  loading.value = true;
  showOptions.value = false;
  
  try {
    await startAlipayPay(props.activityId);
  } catch (error: any) {
    emit('failed', error.message);
  } finally {
    loading.value = false;
  }
};

const showPaymentOptions = () => {
  if (loading.value) return;
  showOptions.value = true;
};
</script>

<template>
  <div class="payment-container">
    <van-button
      v-if="paymentMethod === 'wxpay'"
      type="primary"
      size="large"
      :loading="loading"
      @click="handleWechatPay"
      class="payment-btn wechat-btn"
    >
      <van-icon name="wechat" class="btn-icon" />
      微信支付
    </van-button>

    <van-button
      v-if="paymentMethod === 'alipay'"
      type="primary"
      size="large"
      :loading="loading"
      @click="handleAlipayPay"
      class="payment-btn alipay-btn"
    >
      <van-icon name="gold-coin-o" class="btn-icon" />
      支付宝支付
    </van-button>

    <van-button
      v-if="paymentMethod === 'both'"
      type="primary"
      size="large"
      :loading="loading"
      @click="showPaymentOptions"
      class="payment-btn"
    >
      立即支付
    </van-button>

    <!-- 支付方式选择弹窗 -->
    <van-action-sheet v-model:show="showOptions" title="选择支付方式">
      <div class="payment-options">
        <div class="option-item" @click="handleWechatPay">
          <van-icon name="wechat" class="option-icon wechat-icon" />
          <span>微信支付</span>
        </div>
        <div class="option-item" @click="handleAlipayPay">
          <van-icon name="gold-coin-o" class="option-icon alipay-icon" />
          <span>支付宝支付</span>
        </div>
      </div>
    </van-action-sheet>
  </div>
</template>

<style scoped lang="scss">
.payment-container {
  padding: 16px;
}

.payment-btn {
  width: 100%;
  height: 48px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  
  .btn-icon {
    margin-right: 8px;
    font-size: 18px;
  }
  
  &.wechat-btn {
    background: linear-gradient(135deg, #07c160 0%, #00a854 100%);
    border: none;
  }
  
  &.alipay-btn {
    background: linear-gradient(135deg, #1677ff 0%, #0050d0 100%);
    border: none;
  }
}

.payment-options {
  padding: 16px;
}

.option-item {
  display: flex;
  align-items: center;
  padding: 16px;
  margin-bottom: 12px;
  background: #f8f9fa;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background: #e9ecef;
  }
  
  &:last-child {
    margin-bottom: 0;
  }
  
  .option-icon {
    margin-right: 12px;
    font-size: 20px;
    
    &.wechat-icon {
      color: #07c160;
    }
    
    &.alipay-icon {
      color: #1677ff;
    }
  }
  
  span {
    font-size: 16px;
    font-weight: 500;
  }
}
</style>
