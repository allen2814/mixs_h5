<script lang="ts" setup>
  import { computed, onMounted, onUnmounted, ref } from 'vue';
  import { useRoute } from 'vue-router';
  import { postClaimHongbao, postDrawHongbao } from '@/api';

  const route = useRoute();
  const groupId = computed(() => {
    const id = route.query.groupId;
    return id ? String(id) : '';
  });

  const IMG_ENVELOPE_BG =
    'https://oss-api-audio.zuidie.net/h5/acitve_26/xs/a63f68cdc777741482347c52d93b737d/5d0c8b1c115d24cdcc0cda5c249663da.png';
  const IMG_AMOUNT_BG =
    'https://oss-api-audio.zuidie.net/h5/acitve_26/xs/96921e7c790d5481d84675153c2724e4/c10e4ad4753181cd1128b2e31a6be67b.png';
  const IMG_ENVELOPE_COVER =
    'https://oss-api-audio.zuidie.net/h5/acitve_26/xs/cf2b9f7a2f1744e57078a3cc9021460d/3e711c316f896d7bc9ca5cdd4dc9f469.png';
  const IMG_SUCCESS = 'https://oss-api-audio.zuidie.net/d1de2e546353e5358d21a16b30075e79/6a573ecbe5cd61dc9b720f462488fb4a.png';
  const IMG_CLOSE =
    'https://oss-api-audio.zuidie.net/h5/acitve_26/xs/b9389ffe00d4418c8b7793fa817149a1/4ca29bc2c2f87eb9dac3a8b2f0976174.png';

  const visible = ref(true);
  const claimed = ref(false);
  const amount = ref<number | null>(null);
  const claiming = ref(false);

  const fetchHongbaoAmount = async () => {
    try {
      const res = await postDrawHongbao(groupId.value);
      const val = res.data?.amount ?? res.amount;
      if (val != null) {
        amount.value = val;
      }
    } catch {
      // 错误提示由请求拦截器处理
    }
  };

  const handleClaim = async () => {
    if (claiming.value) return;
    claiming.value = true;
    try {
      await postClaimHongbao(groupId.value);
      claimed.value = true;
    } catch {
      // 错误提示由请求拦截器处理
    } finally {
      claiming.value = false;
    }
  };

  const setPageTransparent = (transparent: boolean) => {
    const bg = transparent ? 'transparent' : '';
    document.documentElement.style.backgroundColor = bg;
    document.body.style.backgroundColor = bg;

    const app = document.getElementById('app');
    if (app) {
      app.style.backgroundColor = bg;
    }

    document.querySelectorAll('.app-router-view, .app-route-shell').forEach((el) => {
      (el as HTMLElement).style.backgroundColor = bg;
    });
  };

  const handleClose = () => {
    visible.value = false;
  };

  const handleGoPromo = () => {
    const navigateToPage = (window as Window & { navigateToPage?: (route: string, params?: Record<string, unknown>) => void })
      .navigateToPage;
    navigateToPage?.('/h5toDistribution');
  };

  onMounted(() => {
    setPageTransparent(true);
    fetchHongbaoAmount();
  });

  onUnmounted(() => {
    setPageTransparent(false);
  });
</script>

<template>
  <div v-if="visible" class="envelope-page">
    <div class="envelope-mask"></div>

    <div class="envelope-modal">
      <button type="button" class="envelope-close" aria-label="关闭" @click="handleClose">
        <img class="envelope-close-img" :src="IMG_CLOSE" alt="" />
      </button>

      <div v-if="!claimed" class="envelope-claim">
        <div class="envelope-wrap envelope-shake">
          <div class="envelope-body">
            <img class="envelope-bg" :src="IMG_ENVELOPE_BG" alt="红包" />
            <div class="envelope-amount-slide">
              <img class="envelope-amount-bg" :src="IMG_AMOUNT_BG" alt="" />
              <div class="envelope-amount">
                <span v-if="amount != null" class="amount-num">{{ amount }}</span>
                <span class="amount-unit">元</span>
              </div>
            </div>
          </div>
          <img class="envelope-cover" :src="IMG_ENVELOPE_COVER" alt="领取" @click="handleClaim" />
        </div>
      </div>

      <div v-else class="envelope-success-wrap">
        <img class="envelope-success" :src="IMG_SUCCESS" alt="红包领取成功" />
        <div class="envelope-success-actions">
          <button type="button" class="success-btn success-btn--know" @click="handleClose">我知道了</button>
          <button type="button" class="success-btn success-btn--promo" @click="handleGoPromo">去推广中心</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .envelope-page {
    display: flex;
    position: fixed;
    z-index: 1000;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    padding: 20px 16px;
    background: transparent;
    inset: 0;
  }

  .envelope-mask {
    position: absolute;
    inset: 0;
    background: rgb(0 0 0 / 60%);
    pointer-events: auto;
  }

  .envelope-modal {
    position: relative;
    z-index: 1;
  }

  .envelope-close {
    position: absolute;
    z-index: 10;
    top: -12px;
    right: 0;
    width: 32px;
    height: 32px;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;

    &:active {
      opacity: 0.88;
    }
  }

  .envelope-close-img {
    display: block;
    width: 32px;
    height: 32px;
    object-fit: contain;
  }

  .envelope-claim {
    position: relative;
  }

  .envelope-success-wrap {
    position: relative;
    width: 311px;
  }

  .envelope-wrap {
    position: relative;
    width: 344px;
    height: 394px;
    transform-origin: center center;
  }

  .envelope-shake {
    animation: envelope-shake 0.65s ease-in-out;
  }

  @keyframes envelope-shake {
    0%,
    100% {
      transform: rotate(0deg) scale(1);
    }

    8% {
      transform: rotate(-4deg) scale(1.02);
    }

    16% {
      transform: rotate(4deg) scale(1.02);
    }

    24% {
      transform: rotate(-4deg) scale(1.01);
    }

    32% {
      transform: rotate(4deg) scale(1.01);
    }

    40% {
      transform: rotate(-3deg) scale(1);
    }

    48% {
      transform: rotate(3deg) scale(1);
    }

    56% {
      transform: rotate(-2deg);
    }

    64% {
      transform: rotate(2deg);
    }

    72% {
      transform: rotate(-1deg);
    }

    80% {
      transform: rotate(1deg);
    }

    88% {
      transform: rotate(0deg);
    }
  }

  .envelope-body {
    position: relative;
    width: 298px;
    height: 294px;
    margin: 0 auto;
    overflow: hidden;
  }

  .envelope-bg {
    display: block;
    width: 298px;
    height: 394px;
  }

  .envelope-amount-slide {
    position: absolute;
    z-index: 1;
    top: 123px;
    left: 50%;
    width: 217px;
    height: 227px;
    transform: translateX(-50%) translateY(160px);
    animation: amount-slide-up 1s cubic-bezier(0.33, 0, 0.15, 1) 0.65s forwards;
    opacity: 0;
  }

  @keyframes amount-slide-up {
    0% {
      transform: translateX(-50%) translateY(160px);
      opacity: 0;
    }

    25% {
      opacity: 0.3;
    }

    100% {
      transform: translateX(-50%) translateY(0);
      opacity: 1;
    }
  }

  .envelope-amount-bg {
    display: block;
    width: 217px;
    height: 227px;
  }

  .envelope-amount {
    display: flex;
    position: absolute;
    align-items: baseline;
    justify-content: center;
    padding-top: 12px;
    padding-bottom: 24px;
    inset: 0;
  }

  .amount-num {
    color: #b31801;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 67.45px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }

  .amount-unit {
    color: #b31801;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 41px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }

  .envelope-cover {
    position: absolute;
    z-index: 2;
    bottom: 0;
    left: 0;
    width: 344px;
    height: auto;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  .envelope-success {
    display: block;
    width: 311px;
    height: auto;
  }

  .envelope-success-actions {
    display: flex;
    position: absolute;
    right: 0;
    bottom: 22px;
    left: 0;
    box-sizing: border-box;
    align-items: center;
    justify-content: space-between;
    padding: 0 30px;
  }

  .success-btn {
    flex-shrink: 0;
    width: 106px;
    height: 36px;
    padding: 0;
    border: none;
    border-radius: 25px;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 13px;
    font-style: normal;
    line-height: normal;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;

    &:active {
      opacity: 0.88;
    }
  }

  .success-btn--know {
    background: #efefef;
    color: #a6a7af;
    font-weight: 500;
  }

  .success-btn--promo {
    background: #ff5730;
    color: #fff;
    font-weight: 700;
  }
</style>
