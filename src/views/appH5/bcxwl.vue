<script lang="ts" setup>
  import { ref, onMounted, onUnmounted } from 'vue';
  import { showToast } from 'vant';
  import { getAlbumBuyoutStatus, postAlbumBuyoutClaim } from '@/api';

  const ALBUM_ID = 519;

  interface AlbumBuyoutStatusData {
    activity_status?: number;
    is_buyout?: number;
    claim_status?: number;
    start_time?: string;
    end_time?: string;
    vip_days?: number;
    egold?: number;
  }

  const videoRef = ref<HTMLVideoElement | null>(null);
  const isPlaying = ref(false);
  const claiming = ref(false);
  const buyoutStatus = ref<AlbumBuyoutStatusData | null>(null);
  let previewTimer: ReturnType<typeof setTimeout> | null = null;
  let previewDone = false;

  const handleClick = (id: number, path = '/work_detail') => {
    let params = {};
    if (path === '/player3') {
      params = {
        newAlbumId: ALBUM_ID,
        newTrackId: id,
        position: 0,
      };
    } else {
      params = {
        id,
      };
    }
    (window as any).navigateToPage(path, params);
  };

  const fetchClaimStatus = async () => {
    try {
      const res = await getAlbumBuyoutStatus(ALBUM_ID);
      buyoutStatus.value = (res as { data?: AlbumBuyoutStatusData }).data ?? null;
    } catch (err) {
      console.error('[album_buyout status]', err);
    }
  };

  const handleClickItem = async () => {
    if (!buyoutStatus.value) {
      await fetchClaimStatus();
    }

    const status = buyoutStatus.value;
    if (!status) return;

    const isBuyout = Number(status.is_buyout);
    const claimStatusVal = Number(status.claim_status);

    if (isBuyout === 0) {
      showToast({
        message: '暂未购买本剧',
        onClose: () => handleClick(ALBUM_ID),
      });
      return;
    }

    if (isBuyout !== 1) return;

    if (claimStatusVal === 0) {
      showToast('暂不可领取');
      return;
    }

    if (claimStatusVal === 2) {
      showToast('已领取');
      return;
    }

    if (claimStatusVal !== 1 || claiming.value) return;

    claiming.value = true;
    try {
      await postAlbumBuyoutClaim(ALBUM_ID);
      await fetchClaimStatus();
    } catch (err) {
      console.error('[album_buyout claim]', err);
    } finally {
      claiming.value = false;
    }
  };

  const syncPlayingState = () => {
    const video = videoRef.value;
    isPlaying.value = video ? !video.paused : false;
  };

  const playPreviewFrame = async () => {
    const video = videoRef.value;
    if (!video || previewDone) return;
    previewDone = true;
    try {
      video.currentTime = 0;
      await video.play();
      previewTimer = setTimeout(() => {
        video.pause();
        syncPlayingState();
      }, 1000);
    } catch {
      previewDone = false;
    }
  };

  const togglePlay = () => {
    const video = videoRef.value;
    if (!video) return;
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  };

  onMounted(() => {
    fetchClaimStatus();

    const video = videoRef.value;
    if (!video) return;
    video.addEventListener('play', syncPlayingState);
    video.addEventListener('pause', syncPlayingState);

    const startPreview = () => playPreviewFrame();
    video.addEventListener('loadeddata', startPreview);
    if (video.readyState >= 2) startPreview();
  });

  onUnmounted(() => {
    if (previewTimer) clearTimeout(previewTimer);
    const video = videoRef.value;
    if (!video) return;
    video.removeEventListener('play', syncPlayingState);
    video.removeEventListener('pause', syncPlayingState);
  });
</script>

<template>
  <div class="bcxwl-page">
    <img
      class="bg"
      src="https://oss-api-audio.zuidie.net/h5/app/1dac510b1122cbbab6a2e015d0267a8d/db455d1aad64c26fd593a577a5846af1.png"
      alt="兔U"
    />
    <div class="bcxwl-video-wrap">
      <video
        ref="videoRef"
        class="bcxwl-video"
        src="https://media.mixs.cn/manage/album/sound/video_url/f9ee90bafe32232e3538a57a49bb2eb8/02d179950045967215e8b038d3ddd331.mp4"
        muted
        loop
        playsinline
        preload="auto"
      ></video>
      <button type="button" class="bcxwl-video-btn" aria-label="播放或暂停" @click="togglePlay">
        <span v-if="!isPlaying" class="bcxwl-icon bcxwl-icon-play"></span>
        <span v-else class="bcxwl-icon bcxwl-icon-pause"></span>
      </button>
    </div>
    <div class="bcxwl-content1" @click="handleClick(11771, '/player3')"></div>
    <div class="bcxwl-content2" @click="handleClick(11405, '/player3')"></div>
    <div class="bcxwl-content">
      <div class="bcxwl-content-item1" @click="handleClick(519)"></div>
      <div class="bcxwl-content-item2" @click="handleClickItem"></div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
  .bcxwl-page {
    display: flex;
    position: relative;
    align-items: flex-end;
    justify-content: center;
    width: 100%;
    min-height: 100vh;

    .bg {
      width: 100%;
      height: auto;
      min-height: 100vh;
      object-fit: cover;
    }

    .bcxwl-video-wrap {
      position: absolute;
      top: 25.5%;
      left: 50%;
      width: 300px;
      height: 162px;
      overflow: hidden;
      transform: translate(-50%, -50%);
      border-radius: 16px;
    }

    .bcxwl-video {
      display: block;
      width: 100%;
      height: 100%;
      background: #000;
      object-fit: cover;
    }

    .bcxwl-video-btn {
      display: flex;
      position: absolute;
      top: 50%;
      left: 50%;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      padding: 0;
      transform: translate(-50%, -50%);
      border: none;
      border-radius: 50%;
      background: rgb(0 0 0 / 45%);
      cursor: pointer;
    }

    .bcxwl-icon {
      display: block;
    }

    .bcxwl-icon-play {
      width: 0;
      height: 0;
      margin-left: 4px;
      border-top: 10px solid transparent;
      border-bottom: 10px solid transparent;
      border-left: 16px solid #fff;
    }

    .bcxwl-icon-pause {
      position: relative;
      width: 16px;
      height: 16px;

      &::before,
      &::after {
        content: '';
        position: absolute;
        top: 0;
        width: 5px;
        height: 16px;
        border-radius: 1px;
        background: #fff;
      }

      &::before {
        left: 2px;
      }

      &::after {
        right: 2px;
      }
    }

    .bcxwl-content1 {
      position: absolute;
      top: 30.5%;
      right: 24%;
      width: 40px;
      height: 40px;
      border-radius: 50%;
    }

    .bcxwl-content2 {
      position: absolute;
      top: 34.4%;
      left: 16%;
      width: 40px;
      height: 40px;
      border-radius: 50%;
    }

    .bcxwl-content {
      display: flex;
      position: absolute;
      top: 50%;
      left: 50%;
      align-items: center;
      justify-content: space-between;
      width: 80%;
      height: 80px;
      transform: translate(-50%, -50%);

      .bcxwl-content-item1 {
        width: 50%;
        height: 100%;
      }

      .bcxwl-content-item2 {
        width: 50%;
        height: 100%;
      }
    }
  }
</style>
