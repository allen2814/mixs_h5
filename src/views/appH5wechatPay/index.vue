<script setup lang="ts">
  import { onMounted, onUnmounted, ref } from 'vue';
  import { newYearPackageWxpay } from '@/api';
  // import { showToast } from 'vant';

  const isProcessing = ref(false);

  // 从 URL query 参数获取数据
  const getDataFromQuery = () => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      console.log('urlParams', urlParams);

      // 如果存在 data 参数（JSON 字符串格式），优先使用
      const dataStr = urlParams.get('data');
      if (dataStr) {
        return JSON.parse(decodeURIComponent(dataStr));
      }

      // 否则直接从所有 query 参数构建对象
      const params: Record<string, any> = {};
      urlParams.forEach((value, key) => {
        params[key] = value;
      });

      // 如果有参数，返回参数对象
      if (Object.keys(params).length > 0) {
        return params;
      }
    } catch (error) {
      console.error('获取 URL query 参数失败:', error);
    }
    return null;
  };

  // 从 localStorage 获取数据（作为备用方案，跨域情况下可能无法访问）
  // const getDataFromLocalStorage = () => {
  //   try {
  //     const dataStr = localStorage.getItem('orderParams');
  //     if (dataStr) {
  //       return JSON.parse(dataStr);
  //     }
  //   } catch (error) {
  //     // 静默处理错误
  //   }
  //   return null;
  // };

  // 处理支付请求
  const handlePayment = async (data: Record<string, any>, token: string, _redirect_url: string) => {
    if (isProcessing.value) return;
    isProcessing.value = true;

    try {
      const response = await newYearPackageWxpay(data, token);
      if (response.code === 200) {
        window.location.href = response.data?.unifiedOrder?.mweb_url;
      } else {
        // showToast(response.message);
        isProcessing.value = false;
      }
    } catch (error) {
      // showToast('支付请求失败，请重试');
      isProcessing.value = false;
    }
  };

  // 监听来自父页面的 postMessage
  const handleMessage = (event: MessageEvent) => {
    // 处理父页面发送的订单参数
    if (event.data && event.data.type === 'ORDER_PARAMS' && event.data.data) {
      const orderData = event.data.data;
      const { token, payType: _payType, currentPageUrl = '', currentRoute = '', ...rest } = orderData;
      const redirect_url = `${currentPageUrl}${currentRoute}`;
      if (token) {
        handlePayment(rest, token, redirect_url);
      } else {
        // showToast('缺少必要的支付参数');
      }
    }
  };

  onMounted(() => {
    // 先注册事件监听器（无论是否在 iframe 中，都先注册）
    // window.addEventListener('message', handleMessage);

    // // 检查是否在 iframe 中
    // if (window.parent && window.parent !== window) {
    //   // 主动向父页面发送请求消息，通知父页面 iframe 已准备好
    //   // 使用 setTimeout 确保在下一个事件循环中发送，给父页面时间注册监听器
    //   setTimeout(() => {
    //     try {
    //       window.parent.postMessage(
    //         {
    //           type: 'IFRAME_READY',
    //           source: 'wechatPayIframe',
    //         },
    //         '*', // 开发环境使用 *，生产环境建议指定具体域名
    //       );
    //     } catch (error) {
    //       // 静默处理错误
    //     }
    //   }, 100);
    // }

    // 优先从 URL query 参数获取数据
    const queryData = getDataFromQuery();
    if (queryData) {
      const { token, payType: _payType, currentPageUrl = '', currentRoute = '', ...rest } = queryData;
      // URLSearchParams 会自动解码，但为了确保正确，再次解码
      const decodedPageUrl = currentPageUrl ? decodeURIComponent(currentPageUrl) : '';
      const decodedRoute = currentRoute ? decodeURIComponent(currentRoute) : '';
      const redirect_url = `${decodedPageUrl}${decodedRoute}`;
      if (token) {
        handlePayment(rest, token, redirect_url);
        // 注意：即使有 query 数据，也保留事件监听器，以防需要重新接收消息
        return;
      } else {
        // showToast('缺少必要的支付参数 token');
      }
    } else {
      // showToast('无法获取支付参数，请重试');
    }

    // 如果 URL query 没有数据，尝试从 localStorage 获取（同域名情况下）
    // const storedData = getDataFromLocalStorage();
    // if (storedData) {
    //   const { token, payType: _payType, currentPageUrl = '', currentRoute = '', ...rest } = storedData;
    //   const redirect_url = `${currentPageUrl}${currentRoute}`;
    //   if (token) {
    //     handlePayment(rest, token, redirect_url);
    //     // 注意：即使有 localStorage 数据，也保留事件监听器，以防需要重新接收消息
    //   }
    // } else {
    //   // 如果不是在 iframe 中，且 localStorage 也没有数据，显示提示
    //   if (!(window.parent && window.parent !== window)) {
    //     showToast('无法获取支付参数，请重试');
    //   }
    // }
  });

  onUnmounted(() => {
    // 清理事件监听器
    window.removeEventListener('message', handleMessage);
  });
</script>

<template>
  <div class="wechat-pay-page">
    <div class="content">
      <!-- 微信图标 -->
      <div class="icon-wrapper">
        <div class="wechat-icon">
          <van-icon name="wechat" size="80" />
        </div>
      </div>

      <!-- 标题 -->
      <h1 class="title">微信支付</h1>
      <p class="subtitle">正在处理支付请求...</p>

      <!-- 加载动画 -->
      <div class="loading-wrapper">
        <div class="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>

    <!-- 背景装饰 -->
    <div class="bg-decoration">
      <div class="circle circle-1"></div>
      <div class="circle circle-2"></div>
      <div class="circle circle-3"></div>
    </div>
  </div>
</template>

<style scoped lang="scss">
  .wechat-pay-page {
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    box-sizing: border-box;
    position: relative;
    overflow: hidden;
  }

  .content {
    position: relative;
    z-index: 2;
    text-align: center;
    color: #fff;
  }

  .icon-wrapper {
    margin-bottom: 32px;
    animation: fadeInDown 0.6s ease-out;
  }

  .wechat-icon {
    width: 120px;
    height: 120px;
    margin: 0 auto;
    background: rgba(255, 255, 255, 0.15);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    backdrop-filter: blur(10px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    color: #07c160;
  }

  .title {
    font-size: 36px;
    font-weight: 700;
    margin: 0 0 12px 0;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    animation: fadeInUp 0.6s ease-out 0.2s both;
  }

  .subtitle {
    font-size: 16px;
    opacity: 0.9;
    margin: 0 0 48px 0;
    animation: fadeInUp 0.6s ease-out 0.3s both;
  }

  .loading-wrapper {
    margin: 48px 0;
    animation: fadeInUp 0.6s ease-out 0.4s both;
  }

  .loading-dots {
    display: flex;
    justify-content: center;
    gap: 12px;

    span {
      width: 12px;
      height: 12px;
      background: rgba(255, 255, 255, 0.9);
      border-radius: 50%;
      animation: bounce 1.4s infinite ease-in-out both;

      &:nth-child(1) {
        animation-delay: -0.32s;
      }

      &:nth-child(2) {
        animation-delay: -0.16s;
      }

      &:nth-child(3) {
        animation-delay: 0;
      }
    }
  }

  .tips {
    margin-top: 48px;
    animation: fadeInUp 0.6s ease-out 0.5s both;
  }

  .tip-text {
    font-size: 14px;
    opacity: 0.8;
    margin: 0;
  }

  .bg-decoration {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
    overflow: hidden;
  }

  .circle {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    animation: float 20s infinite ease-in-out;

    &.circle-1 {
      width: 300px;
      height: 300px;
      top: -150px;
      right: -150px;
      animation-delay: 0s;
    }

    &.circle-2 {
      width: 200px;
      height: 200px;
      bottom: -100px;
      left: -100px;
      animation-delay: -5s;
    }

    &.circle-3 {
      width: 150px;
      height: 150px;
      top: 50%;
      left: 10%;
      animation-delay: -10s;
    }
  }

  @keyframes fadeInDown {
    from {
      opacity: 0;
      transform: translateY(-30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes bounce {
    0%,
    80%,
    100% {
      transform: scale(0);
      opacity: 0.5;
    }
    40% {
      transform: scale(1);
      opacity: 1;
    }
  }

  @keyframes float {
    0%,
    100% {
      transform: translate(0, 0) rotate(0deg);
    }
    33% {
      transform: translate(30px, -30px) rotate(120deg);
    }
    66% {
      transform: translate(-20px, 20px) rotate(240deg);
    }
  }
</style>
