<template>
  <div class="payment-debug-container">
    <van-nav-bar
      title="支付调试"
      left-arrow
      @click-left="$router.back()"
    />
    
    <div class="content">
      <van-cell-group>
        <van-cell 
          title="域名配置检查" 
          is-link 
          @click="$router.push('/domain-check')"
          :value="domainCheckStatus"
        >
          <template #icon>
            <van-icon 
              :name="domainCheckStatus === '正常' ? 'success' : 'warning-o'" 
              :color="domainCheckStatus === '正常' ? '#07c160' : '#ff976a'"
            />
          </template>
        </van-cell>
        
        <van-cell 
          title="支付环境检测" 
          :value="paymentEnvStatus"
        >
          <template #icon>
            <van-icon 
              :name="paymentEnvStatus === '正常' ? 'success' : 'warning-o'" 
              :color="paymentEnvStatus === '正常' ? '#07c160' : '#ff976a'"
            />
          </template>
        </van-cell>
        
        <van-cell 
          title="微信SDK状态" 
          :value="wechatSdkStatus"
        >
          <template #icon>
            <van-icon 
              :name="wechatSdkStatus === '已加载' ? 'success' : 'warning-o'" 
              :color="wechatSdkStatus === '已加载' ? '#07c160' : '#ff976a'"
            />
          </template>
        </van-cell>
      </van-cell-group>

      <van-divider>调试工具</van-divider>

      <van-cell-group>
        <van-cell 
          title="测试支付" 
          is-link 
          @click="testPayment"
        >
          <template #icon>
            <van-icon name="cashier-o" color="#1989fa" />
          </template>
        </van-cell>
        
        <van-cell 
          title="检查支付状态" 
          is-link 
          @click="checkPaymentStatus"
        >
          <template #icon>
            <van-icon name="search" color="#1989fa" />
          </template>
        </van-cell>
        
        <van-cell 
          title="清除支付缓存" 
          is-link 
          @click="clearPaymentCache"
        >
          <template #icon>
            <van-icon name="delete-o" color="#ff976a" />
          </template>
        </van-cell>
      </van-cell-group>

      <van-divider>环境信息</van-divider>

      <van-cell-group>
        <van-cell title="当前域名" :value="envInfo.domain" />
        <van-cell title="是否HTTPS" :value="envInfo.isHttps ? '是' : '否'" />
        <van-cell title="是否微信环境" :value="envInfo.isWechat ? '是' : '否'" />
        <van-cell title="是否移动设备" :value="envInfo.isMobile ? '是' : '否'" />
        <van-cell title="User Agent" :value="envInfo.userAgent" />
      </van-cell-group>

      <van-button 
        type="primary" 
        block 
        @click="refreshStatus"
        class="refresh-button"
      >
        刷新状态
      </van-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { showToast, showDialog } from 'vant'
import { WechatDomainChecker } from '@/utils/payment/domain-checker'

const domainCheckStatus = ref('检查中...')
const paymentEnvStatus = ref('检查中...')
const wechatSdkStatus = ref('检查中...')
const envInfo = ref({
  domain: '',
  isHttps: false,
  isWechat: false,
  isMobile: false,
  userAgent: ''
})

const checkDomainStatus = () => {
  const check = WechatDomainChecker.checkDomainConfig()
  domainCheckStatus.value = check.isValid ? '正常' : '需要配置'
}

const checkPaymentEnvironment = () => {
  const env = WechatDomainChecker.checkPaymentEnvironment()
  envInfo.value = env
  
  // 检查支付环境是否正常
  const issues = []
  if (!env.isHttps) issues.push('需要HTTPS')
  if (!env.isWechat) issues.push('需要在微信中打开')
  if (!env.isMobile) issues.push('需要移动设备')
  
  paymentEnvStatus.value = issues.length === 0 ? '正常' : issues.join(', ')
}

const checkWechatSdk = () => {
  // 检查微信SDK是否已加载
  if (typeof window !== 'undefined' && (window as any).WeixinJSBridge) {
    wechatSdkStatus.value = '已加载'
  } else {
    wechatSdkStatus.value = '未加载'
  }
}

const testPayment = () => {
  showDialog({
    title: '测试支付',
    message: '此功能将模拟支付流程，是否继续？',
    confirmButtonText: '继续',
    cancelButtonText: '取消',
  }).then(() => {
    showToast('支付测试功能开发中...')
  })
}

const checkPaymentStatus = () => {
  showDialog({
    title: '检查支付状态',
    message: '正在检查支付状态...',
    confirmButtonText: '确定',
  }).then(() => {
    showToast('支付状态检查功能开发中...')
  })
}

const clearPaymentCache = () => {
  showDialog({
    title: '清除支付缓存',
    message: '确定要清除所有支付相关的缓存数据吗？',
    confirmButtonText: '确定',
    cancelButtonText: '取消',
  }).then(() => {
    // 清除localStorage中的支付相关数据
    const keys = Object.keys(localStorage)
    keys.forEach(key => {
      if (key.includes('payment') || key.includes('pay') || key.includes('wechat')) {
        localStorage.removeItem(key)
      }
    })
    showToast('支付缓存已清除')
  })
}

const refreshStatus = () => {
  checkDomainStatus()
  checkPaymentEnvironment()
  checkWechatSdk()
  showToast('状态已刷新')
}

onMounted(() => {
  refreshStatus()
})
</script>

<style scoped lang="scss">
.payment-debug-container {
  min-height: 100vh;
  background-color: #f7f8fa;
}

.content {
  padding: 16px;
}

.refresh-button {
  margin-top: 24px;
}

.van-cell {
  .van-icon {
    margin-right: 8px;
  }
}
</style>
