<template>
  <div class="wechat-auth-container">
    <!-- 背景装饰 -->
    <div class="bg-decoration">
      <div class="circle circle-1"></div>
      <div class="circle circle-2"></div>
      <div class="circle circle-3"></div>
    </div>

    <!-- 主要内容区域 -->
    <div class="auth-content">
      <!-- 授权成功状态 -->
      <div v-if="authStatus === 'success'" class="auth-success">
        <div class="success-icon">
          <div class="checkmark">
            <div class="checkmark-circle"></div>
            <div class="checkmark-text">✓</div>
          </div>
        </div>

        <h1 class="success-title">授权成功</h1>
        <p class="success-subtitle">欢迎关注公众号</p>

        <div class="success-info">
          <div class="info-item">
            <i class="iconfont icon-user"></i>
            <span>用户信息已获取</span>
          </div>
          <div class="info-item">
            <i class="iconfont icon-shield"></i>
            <span>权限验证通过</span>
          </div>
          <div class="info-item">
            <i class="iconfont icon-link"></i>
            <span>账号绑定完成</span>
          </div>
        </div>
      </div>

      <!-- 授权失败状态 -->
      <div v-else-if="authStatus === 'failed'" class="auth-failed">
        <div class="failed-icon">
          <div class="error-mark">
            <div class="error-circle"></div>
            <div class="error-line error-line-1"></div>
            <div class="error-line error-line-2"></div>
          </div>
        </div>

        <h1 class="failed-title">授权失败</h1>
        <p class="failed-subtitle">很抱歉，授权过程中出现了问题</p>

        <div class="error-details">
          <div class="error-item">
            <i class="iconfont icon-warning"></i>
            <span>{{ errorMessage || '网络连接异常，请检查网络后重试' }}</span>
          </div>
        </div>

        <div class="failed-actions">
          <button class="btn-retry" @click="handleAuth" :disabled="isLoading">
            <i class="iconfont icon-refresh"></i>
            {{ isLoading ? '重试中...' : '重新授权' }}
          </button>
          <button class="btn-contact" @click="showContactModal">
            <i class="iconfont icon-service"></i>
            联系客服
          </button>
        </div>
      </div>

      <!-- 加载状态 -->
      <div v-else class="auth-loading">
        <div class="loading-spinner">
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
        </div>
        <h1 class="loading-title">正在授权中...</h1>
        <p class="loading-subtitle">请稍候，我们正在为您处理授权请求</p>
      </div>
    </div>

    <!-- 底部装饰 -->
    <div class="footer-decoration">
      <div class="wave wave-1"></div>
      <div class="wave wave-2"></div>
    </div>

    <!-- 客服弹窗 -->
    <div v-if="showModal" class="contact-modal-overlay" @click="closeContactModal">
      <div class="contact-modal" @click.stop>
        <div class="modal-header">
          <h3>联系客服</h3>
          <button class="modal-close" @click="closeContactModal">
            <i class="iconfont icon-close"></i>
          </button>
        </div>

        <div class="modal-content">
          <div class="contact-info">
            <div class="qr-section">
              <div class="qr-code">
                <div class="qr-placeholder">
                  <i class="iconfont icon-qrcode"></i>
                  <p>客服二维码</p>
                </div>
              </div>
              <p class="qr-tip">扫描二维码添加客服微信</p>
            </div>

            <div class="wechat-info">
              <div class="wechat-item">
                <i class="iconfont icon-wechat"></i>
                <span>微信号：</span>
                <span class="wechat-number">kefu_service_001</span>
                <button class="copy-btn" @click="copyWechatNumber">复制</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { showToast } from 'vant';
  import { ref, onMounted } from 'vue';
  // import { getWeChatAuthInfo } from '@/api';
  // 响应式数据
  const authStatus = ref<'loading' | 'success' | 'failed'>('loading');
  const errorMessage = ref('');
  const showModal = ref(false);
  const isLoading = ref(false);

  // 授权处理逻辑
  const handleAuth = async () => {
    if (isLoading.value) return;
    await new Promise((resolve) => setTimeout(resolve, 1500));
    authStatus.value = 'loading';
    isLoading.value = true;
    authStatus.value = 'success';
    showToast('授权成功！');
    // try {
    //   // const res = await getWeChatAuthInfo();

    //   // 根据接口返回结果判断授权状态
    //   if (res.code === 0 || res.msg === '授权成功' || res.success === true) {
    //     authStatus.value = 'success';
    //     showToast('授权成功！');
    //   } else {
    //     authStatus.value = 'failed';
    //     errorMessage.value = res.msg || res.message || '授权过程中发生未知错误';
    //     showToast('授权失败，请重试');
    //   }
    // } catch (error) {
    //   // 接口调用失败，显示失败状态
    //   authStatus.value = 'failed';
    //   errorMessage.value = '网络连接异常，请检查网络后重试';
    //   showToast('网络异常，请检查网络连接');
    //   console.error('授权接口调用失败:', error);
    // } finally {
    //   // 无论成功失败，都要重置 loading 状态
    //   isLoading.value = false;
    // }
  };

  const showContactModal = () => {
    showModal.value = true;
  };

  const closeContactModal = () => {
    showModal.value = false;
  };

  const copyWechatNumber = async () => {
    const wechatNumber = 'kefu_service_001';
    try {
      await navigator.clipboard.writeText(wechatNumber);
      showToast('微信号已复制到剪贴板');
    } catch (err) {
      // 降级处理：创建临时输入框复制
      const textArea = document.createElement('textarea');
      textArea.value = wechatNumber;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
  };

  // 组件挂载时处理授权
  onMounted(() => {
    handleAuth();
  });
</script>

<style lang="scss" scoped>
  .wechat-auth-container {
    min-height: 100vh;
    background: linear-gradient(270deg, #ffedf7 0%, #fff8ef 100%), #fff;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }

  // 背景装饰
  .bg-decoration {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1;
  }

  .circle {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    animation: float 6s ease-in-out infinite;

    &.circle-1 {
      width: 200px;
      height: 200px;
      top: 10%;
      left: -50px;
      animation-delay: 0s;
    }

    &.circle-2 {
      width: 150px;
      height: 150px;
      top: 60%;
      right: -30px;
      animation-delay: 2s;
    }

    &.circle-3 {
      width: 100px;
      height: 100px;
      top: 30%;
      right: 20%;
      animation-delay: 4s;
    }
  }

  @keyframes float {
    0%,
    100% {
      transform: translateY(0px) rotate(0deg);
    }
    50% {
      transform: translateY(-20px) rotate(180deg);
    }
  }

  // 主要内容区域
  .auth-content {
    position: relative;
    z-index: 2;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 24px;
    padding: 40px 30px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    backdrop-filter: blur(10px);
    max-width: 400px;
    width: 100%;
    text-align: center;
    animation: slideUp 0.8s ease-out;
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(50px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  // 成功状态样式
  .auth-success {
    .success-icon {
      margin-bottom: 30px;
    }

    .checkmark {
      width: 80px;
      height: 80px;
      margin: 0 auto;
      position: relative;

      .checkmark-circle {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        background: linear-gradient(135deg, #4caf50, #45a049);
        position: relative;
        animation: checkmark-circle 0.6s ease-in-out;
      }

      .checkmark-text {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        font-size: 24px;
        color: white;
        font-weight: bold;
        opacity: 0;
        animation: checkmark-fade-in 0.6s ease-in-out 0.6s both;
      }
    }

    .success-title {
      font-size: 28px;
      font-weight: 700;
      color: #2c3e50;
      margin-bottom: 10px;
      background: linear-gradient(135deg, #4caf50, #45a049);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .success-subtitle {
      font-size: 16px;
      color: #7f8c8d;
      margin-bottom: 30px;
    }

    .success-info {
      margin-bottom: 30px;

      .info-item {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 15px;
        padding: 12px;
        background: rgba(76, 175, 80, 0.1);
        border-radius: 12px;
        color: #4caf50;
        font-size: 14px;

        i {
          margin-right: 10px;
          font-size: 16px;
        }
      }
    }
  }

  // 失败状态样式
  .auth-failed {
    .failed-icon {
      margin-bottom: 30px;
    }

    .error-mark {
      width: 80px;
      height: 80px;
      margin: 0 auto;
      position: relative;

      .error-circle {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        background: linear-gradient(135deg, #f44336, #d32f2f);
        position: relative;
        animation: error-circle 0.6s ease-in-out;
      }

      .error-line {
        position: absolute;
        width: 4px;
        height: 30px;
        background: white;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        animation: error-line 0.3s ease-in-out 0.6s both;

        &.error-line-1 {
          transform: translate(-50%, -50%) rotate(45deg);
        }

        &.error-line-2 {
          transform: translate(-50%, -50%) rotate(-45deg);
        }
      }
    }

    .failed-title {
      font-size: 28px;
      font-weight: 700;
      color: #2c3e50;
      margin-bottom: 10px;
      background: linear-gradient(135deg, #f44336, #d32f2f);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .failed-subtitle {
      font-size: 16px;
      color: #7f8c8d;
      margin-bottom: 30px;
    }

    .error-details {
      margin-bottom: 30px;

      .error-item {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 12px;
        background: rgba(244, 67, 54, 0.1);
        border-radius: 12px;
        color: #f44336;
        font-size: 14px;

        i {
          margin-right: 10px;
          font-size: 16px;
        }
      }
    }

    // 失败状态按钮
    .failed-actions {
      display: flex;
      justify-content: center;
      gap: 12px;
      margin-top: 20px;
      flex-wrap: wrap;
    }

    .btn-retry {
      padding: 12px 24px;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 600;
      border: none;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      background: linear-gradient(135deg, #2196f3, #1976d2);
      color: white;

      i {
        font-size: 18px;
      }

      &:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(33, 150, 243, 0.3);
      }

      &:active:not(:disabled) {
        transform: translateY(0);
      }

      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }
    }

    .btn-contact {
      padding: 12px 24px;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 600;
      border: none;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      background: linear-gradient(135deg, #f44336, #d32f2f);
      color: white;

      i {
        font-size: 18px;
      }

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(244, 67, 54, 0.3);
      }

      &:active {
        transform: translateY(0);
      }
    }
  }

  // 加载状态样式
  .auth-loading {
    .loading-spinner {
      width: 80px;
      height: 80px;
      margin: 0 auto 30px;
      position: relative;

      .spinner-ring {
        position: absolute;
        width: 100%;
        height: 100%;
        border: 4px solid transparent;
        border-top: 4px solid #667eea;
        border-radius: 50%;
        animation: spin 1s linear infinite;

        &:nth-child(2) {
          width: 60px;
          height: 60px;
          top: 10px;
          left: 10px;
          border-top-color: #764ba2;
          animation-duration: 1.5s;
          animation-direction: reverse;
        }

        &:nth-child(3) {
          width: 40px;
          height: 40px;
          top: 20px;
          left: 20px;
          border-top-color: #667eea;
          animation-duration: 2s;
        }
      }
    }

    .loading-title {
      font-size: 24px;
      font-weight: 600;
      color: #2c3e50;
      margin-bottom: 10px;
    }

    .loading-subtitle {
      font-size: 14px;
      color: #7f8c8d;
    }
  }

  // 动画定义
  @keyframes checkmark-circle {
    0% {
      transform: scale(0);
    }
    50% {
      transform: scale(1.1);
    }
    100% {
      transform: scale(1);
    }
  }

  @keyframes checkmark-fade-in {
    0% {
      opacity: 0;
      transform: translate(-50%, -50%) scale(0.3);
    }
    50% {
      opacity: 0.8;
      transform: translate(-50%, -50%) scale(1.2);
    }
    100% {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }
  }

  @keyframes error-circle {
    0% {
      transform: scale(0);
    }
    50% {
      transform: scale(1.1);
    }
    100% {
      transform: scale(1);
    }
  }

  @keyframes error-line {
    0% {
      height: 0;
    }
    100% {
      height: 30px;
    }
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  // 底部装饰
  .footer-decoration {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100px;
    pointer-events: none;
    z-index: 1;
  }

  .wave {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 50px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50% 50% 0 0;
    animation: wave 4s ease-in-out infinite;

    &.wave-1 {
      animation-delay: 0s;
    }

    &.wave-2 {
      height: 30px;
      animation-delay: 2s;
      animation-direction: reverse;
    }
  }

  @keyframes wave {
    0%,
    100% {
      transform: translateX(0) scaleX(1);
    }
    50% {
      transform: translateX(-10px) scaleX(1.1);
    }
  }

  // 客服弹窗样式
  .contact-modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    animation: modal-fade-in 0.4s ease-out;
  }

  .contact-modal {
    background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
    border-radius: 24px;
    max-width: 420px;
    width: 90%;
    max-height: 85vh;
    overflow: hidden;
    box-shadow:
      0 25px 50px rgba(0, 0, 0, 0.15),
      0 0 0 1px rgba(255, 255, 255, 0.1);
    animation: modal-slide-up 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    position: relative;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(235, 215, 255, 0.5), transparent);
    }
  }

  .modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 24px 28px 20px;
    background: linear-gradient(135deg, #ebd7ff 0%, #d4b5ff 100%);
    position: relative;

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
    }

    h3 {
      font-size: 22px;
      font-weight: 700;
      color: #4a2c7a;
      margin: 0;
      text-shadow: 0 1px 2px rgba(255, 255, 255, 0.3);
    }

    .modal-close {
      width: 36px;
      height: 36px;
      border: none;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
      backdrop-filter: blur(10px);

      i {
        font-size: 18px;
        color: #4a2c7a;
      }

      &:hover {
        background: rgba(255, 255, 255, 0.3);
        transform: scale(1.1) rotate(90deg);
      }
    }
  }

  .modal-content {
    padding: 28px;
    background: linear-gradient(135deg, #fafbff 0%, #f0f2ff 100%);
  }

  .contact-info {
    text-align: center;
  }

  .qr-section {
    margin-bottom: 28px;

    .qr-code {
      width: 180px;
      height: 180px;
      margin: 0 auto 20px;
      border: 3px solid transparent;
      border-radius: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
      box-shadow:
        0 8px 25px rgba(235, 215, 255, 0.3),
        inset 0 1px 0 rgba(255, 255, 255, 0.8);
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: -2px;
        left: -2px;
        right: -2px;
        bottom: -2px;
        background: linear-gradient(135deg, #ebd7ff, #d4b5ff, #c19aff);
        border-radius: 22px;
        z-index: -1;
      }

      .qr-placeholder {
        text-align: center;
        color: #8b5cf6;

        i {
          font-size: 56px;
          margin-bottom: 12px;
          display: block;
          background: linear-gradient(135deg, #ebd7ff, #8b5cf6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        p {
          font-size: 16px;
          margin: 0;
          font-weight: 600;
          color: #6b46c1;
        }
      }
    }

    .qr-tip {
      font-size: 15px;
      color: #7c3aed;
      margin: 0;
      font-weight: 500;
      background: linear-gradient(135deg, #ebd7ff, #d4b5ff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  }

  .wechat-info {
    .wechat-item {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 20px 24px;
      background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
      border-radius: 16px;
      font-size: 16px;
      box-shadow: 0 4px 15px rgba(235, 215, 255, 0.2);
      border: 1px solid rgba(235, 215, 255, 0.3);
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(235, 215, 255, 0.5), transparent);
      }

      i {
        font-size: 24px;
        background: linear-gradient(135deg, #ebd7ff, #8b5cf6);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .wechat-number {
        font-weight: 700;
        color: #4a2c7a;
        font-family: 'SF Mono', 'Monaco', 'Inconsolata', 'Roboto Mono', monospace;
        font-size: 16px;
        letter-spacing: 0.5px;
      }

      .copy-btn {
        padding: 8px 16px;
        background: linear-gradient(135deg, #ebd7ff 0%, #d4b5ff 100%);
        color: #4a2c7a;
        border: none;
        border-radius: 8px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 2px 8px rgba(235, 215, 255, 0.4);

        &:hover {
          background: linear-gradient(135deg, #d4b5ff 0%, #c19aff 100%);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(235, 215, 255, 0.6);
        }

        &:active {
          transform: translateY(0);
          box-shadow: 0 2px 6px rgba(235, 215, 255, 0.4);
        }
      }
    }
  }

  @keyframes modal-fade-in {
    from {
      opacity: 0;
      backdrop-filter: blur(0px);
    }
    to {
      opacity: 1;
      backdrop-filter: blur(8px);
    }
  }

  @keyframes modal-slide-up {
    from {
      opacity: 0;
      transform: translateY(60px) scale(0.85) rotateX(10deg);
    }
    50% {
      opacity: 0.8;
      transform: translateY(-10px) scale(1.02) rotateX(-2deg);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1) rotateX(0deg);
    }
  }

  // 响应式设计
  @media (max-width: 480px) {
    .auth-content {
      padding: 30px 20px;
      margin: 0 10px;
    }

    .success-title,
    .failed-title {
      font-size: 24px;
    }

    .contact-modal {
      width: 95%;
      margin: 0 10px;
      max-width: 380px;
    }

    .modal-header {
      padding: 20px 24px 16px;

      h3 {
        font-size: 20px;
      }
    }

    .modal-content {
      padding: 24px 20px;
    }

    .qr-section .qr-code {
      width: 160px;
      height: 160px;

      .qr-placeholder i {
        font-size: 48px;
      }
    }

    .wechat-info .wechat-item {
      padding: 16px 20px;
      font-size: 15px;
      flex-wrap: wrap;
      gap: 8px;

      .wechat-number {
        font-size: 15px;
      }

      .copy-btn {
        padding: 6px 12px;
        font-size: 12px;
      }
    }
  }
</style>
