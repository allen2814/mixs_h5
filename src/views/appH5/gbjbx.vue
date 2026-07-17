<script lang="ts" setup>
  import { computed, onMounted, ref } from 'vue';
  import { useRoute } from 'vue-router';
  import { getDistributionQrcodeDetail } from '@/api';

  const route = useRoute();
  const qrcodeUrl = ref('');

  const randomCode = computed(() => {
    const code = route.query.random_code;
    return code ? String(code) : '0EIgB7PRlT2TKL2IpAukLeMBUuEEkF7v';
  });

  const fetchQrcodeDetail = async () => {
    if (!randomCode.value) return;
    try {
      const res = await getDistributionQrcodeDetail({ random_code: randomCode.value });
      const url = (res as { data?: { qrcode_url?: string } }).data?.qrcode_url;
      if (url) {
        qrcodeUrl.value = url;
      }
    } catch (err) {
      console.error('[qrcode detail]', err);
    }
  };

  onMounted(() => {
    fetchQrcodeDetail();
  });
</script>

<template>
  <div class="gbjbx-page">
    <div class="gbjbx-banner">
      <div class="gbjbx-text">
        <div class="gbjbx-line">
          <p class="gbjbx-title">广播剧变现训练营</p>
          <span class="gbjbx-underline gbjbx-underline--white"></span>
        </div>
        <div class="gbjbx-line gbjbx-line--cta">
          <p class="gbjbx-cta">请扫描二维码添加</p>
          <span class="gbjbx-underline gbjbx-underline--yellow"></span>
        </div>
        <div class="gbjbx-line">
          <p class="gbjbx-subtitle">月入3000很轻松</p>
          <span class="gbjbx-underline gbjbx-underline--white"></span>
        </div>
      </div>
      <div v-if="qrcodeUrl" class="gbjbx-qr">
        <img :src="qrcodeUrl" alt="二维码" />
      </div>
      <div v-else class="gbjbx-qr">
        <img src="https://rabbit-ai-cut.oss-cn-hangzhou.aliyuncs.com/qrcode/cfe0ad94b3901ff469f5b027aa310750.png" alt="二维码" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .gbjbx-page {
    display: flex;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 100vh;
    padding: 24px 16px;
    background: #ac041e;
  }

  .gbjbx-banner {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    max-width: 750px;
    gap: 32px;
  }

  .gbjbx-text {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    gap: 18px;
  }

  .gbjbx-line {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
  }

  .gbjbx-line--cta {
    margin: 4px 0;
  }

  .gbjbx-title,
  .gbjbx-subtitle {
    margin: 0;
    color: #fff;
    font-size: clamp(18px, 5.6vw, 28px);
    font-weight: 700;
    letter-spacing: 1px;
    line-height: 1.3;
    text-align: center;
    white-space: nowrap;
  }

  .gbjbx-cta {
    margin: 0;
    color: #f0a61f;
    font-size: clamp(28px, 9.6vw, 48px);
    font-weight: 700;
    letter-spacing: 1px;
    line-height: 1.2;
    text-align: center;
    white-space: nowrap;
  }

  .gbjbx-underline {
    display: block;
    width: 100%;
    max-width: 280px;
    height: 2px;
    margin-top: 8px;
  }

  .gbjbx-underline--white {
    background: #fff;
  }

  .gbjbx-underline--yellow {
    background: #f0a61f;
  }

  .gbjbx-qr {
    box-sizing: border-box;
    flex-shrink: 0;
    width: clamp(160px, 48vw, 220px);
    height: clamp(160px, 48vw, 220px);
    padding: 10px;
    border-radius: 10px;
    background: #fff;

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }
</style>
