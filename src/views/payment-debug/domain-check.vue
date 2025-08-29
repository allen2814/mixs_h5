<template>
  <div class="domain-check-container">
    <van-nav-bar
      title="域名配置检查"
      left-arrow
      @click-left="$router.back()"
    />
    
    <div class="content">
      <van-card class="status-card">
        <template #title>
          <div class="status-header">
            <van-icon 
              :name="domainCheck.isValid ? 'success' : 'warning-o'" 
              :color="domainCheck.isValid ? '#07c160' : '#ff976a'"
              size="24"
            />
            <span class="status-text">
              {{ domainCheck.isValid ? '配置正常' : '需要配置' }}
            </span>
          </div>
        </template>
        
        <template #desc>
          <div class="domain-info">
            <p><strong>当前域名：</strong>{{ domainCheck.currentDomain }}</p>
            <p><strong>完整URL：</strong>{{ domainCheck.currentUrl }}</p>
          </div>
        </template>
      </van-card>

      <van-card v-if="envCheck.isWechat" class="env-card">
        <template #title>
          <div class="env-header">
            <van-icon name="wechat" color="#07c160" size="20" />
            <span>微信环境检测</span>
          </div>
        </template>
        <template #desc>
          <p>✅ 当前在微信环境中运行</p>
        </template>
      </van-card>

      <van-card v-else class="env-card">
        <template #title>
          <div class="env-header">
            <van-icon name="warning-o" color="#ff976a" size="20" />
            <span>环境检测</span>
          </div>
        </template>
        <template #desc>
          <p>⚠️ 当前不在微信环境中，请在微信中打开此页面</p>
        </template>
      </van-card>

      <van-card v-if="domainCheck.issues.length > 0" class="issues-card">
        <template #title>
          <div class="issues-header">
            <van-icon name="warning-o" color="#ee0a24" size="20" />
            <span>发现的问题</span>
          </div>
        </template>
        <template #desc>
          <div class="issues-list">
            <p v-for="issue in domainCheck.issues" :key="issue" class="issue-item">
              ❌ {{ issue }}
            </p>
          </div>
        </template>
      </van-card>

      <van-card v-if="domainCheck.suggestions.length > 0" class="suggestions-card">
        <template #title>
          <div class="suggestions-header">
            <van-icon name="guide-o" color="#1989fa" size="20" />
            <span>配置建议</span>
          </div>
        </template>
        <template #desc>
          <div class="suggestions-list">
            <p v-for="suggestion in domainCheck.suggestions" :key="suggestion" class="suggestion-item">
              💡 {{ suggestion }}
            </p>
          </div>
        </template>
      </van-card>

      <van-card class="guide-card">
        <template #title>
          <div class="guide-header">
            <van-icon name="setting-o" color="#1989fa" size="20" />
            <span>配置步骤</span>
          </div>
        </template>
        <template #desc>
          <div class="guide-steps">
            <p v-for="(step, index) in configGuide.steps" :key="index" class="step-item">
              {{ step }}
            </p>
          </div>
        </template>
      </van-card>

      <van-card class="links-card">
        <template #title>
          <div class="links-header">
            <van-icon name="link-o" color="#1989fa" size="20" />
            <span>相关链接</span>
          </div>
        </template>
        <template #desc>
          <div class="links-list">
            <van-button 
              v-for="url in configGuide.urls" 
              :key="url.name"
              type="primary" 
              size="small" 
              plain
              @click="openUrl(url.url)"
              class="link-button"
            >
              {{ url.name }}
            </van-button>
          </div>
        </template>
      </van-card>

      <van-button 
        type="primary" 
        block 
        @click="generateReport"
        class="report-button"
      >
        生成详细报告
      </van-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { showToast, showDialog } from 'vant'
import { WechatDomainChecker } from '@/utils/payment/domain-checker'

const domainCheck = ref(WechatDomainChecker.checkDomainConfig())
const envCheck = ref(WechatDomainChecker.checkPaymentEnvironment())
const configGuide = ref(WechatDomainChecker.getConfigGuide())

const openUrl = (url: string) => {
  window.open(url, '_blank')
}

const generateReport = () => {
  const report = WechatDomainChecker.generateReport()
  showDialog({
    title: '详细检查报告',
    message: report,
    confirmButtonText: '复制报告',
    cancelButtonText: '关闭',
  }).then(() => {
    navigator.clipboard.writeText(report).then(() => {
      showToast('报告已复制到剪贴板')
    })
  })
}

onMounted(() => {
  // 页面加载时自动检查
  domainCheck.value = WechatDomainChecker.checkDomainConfig()
  envCheck.value = WechatDomainChecker.checkPaymentEnvironment()
})
</script>

<style scoped lang="scss">
.domain-check-container {
  min-height: 100vh;
  background-color: #f7f8fa;
}

.content {
  padding: 16px;
}

.status-card,
.env-card,
.issues-card,
.suggestions-card,
.guide-card,
.links-card {
  margin-bottom: 16px;
  border-radius: 8px;
}

.status-header,
.env-header,
.issues-header,
.suggestions-header,
.guide-header,
.links-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}

.status-text {
  font-size: 16px;
  font-weight: 600;
}

.domain-info {
  p {
    margin: 4px 0;
    word-break: break-all;
  }
}

.issues-list,
.suggestions-list {
  .issue-item,
  .suggestion-item {
    margin: 8px 0;
    line-height: 1.5;
  }
}

.guide-steps {
  .step-item {
    margin: 8px 0;
    line-height: 1.5;
    font-size: 14px;
  }
}

.links-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  
  .link-button {
    margin: 4px 0;
  }
}

.report-button {
  margin-top: 24px;
}
</style>
