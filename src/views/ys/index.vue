<script setup name="YsPage" lang="tsx">
  import firstbg from '/assets/images/ys/firstbg.png';
  import secondbg from '/assets/images/ys/secondbg.png';
  import ztq from '/assets/images/ys/ztq.png';
  import yg from '/assets/images/ys/yg.png';
  import dyj from '/assets/images/ys/dyj.png';
  import { getDescriptionItems } from '@/api';
  import font from '/assets/images/ys/font.png';

  // 添加loading状态管理
  const isLoading = ref(true);
  const imagesLoaded = ref(0);
  const totalImages = ref(0);

  // 定义描述项数据
  const descriptionItems = ref([
    {
      key: 'ztq',
      background: firstbg,
      icon: ztq,
      cover: font,
    },
    {
      key: 'yg',
      background: secondbg,
      icon: yg,
      cover: font,
    },
    {
      key: 'dyj',
      background: secondbg,
      icon: dyj,
      cover: font,
    },
  ]);

  // 图片加载完成处理
  const handleImageLoad = () => {
    imagesLoaded.value++;
    if (imagesLoaded.value >= totalImages.value) {
      // 所有图片加载完成，但需要等待至少3秒
      setTimeout(
        () => {
          isLoading.value = false;
        },
        Math.max(0, 3000 - (Date.now() - startTime)),
      );
    }
  };

  // 记录开始时间
  let startTime = Date.now();

  const fetchDescriptionItems = async () => {
    const res = await getDescriptionItems();
    if (!Array.isArray(res.data)) {
      return;
    }
    const key = ['ztq', 'yg', 'dyj'];
    const list: any[] = [];
    descriptionItems.value.forEach((it, index) => {
      list.push({
        ...it,
        ...res.data?.[index],
        key: key[index],
      });
    });
    descriptionItems.value = list;
  };

  onMounted(() => {
    // 记录开始时间
    startTime = Date.now();

    // 计算总图片数量（背景图片 + 图标 + 封面图片）
    totalImages.value = 1 + descriptionItems.value.length * 3; // 1个背景图 + 每个item的3个图片

    fetchDescriptionItems();

    // 设置3秒最小加载时间定时器
    setTimeout(() => {
      if (isLoading.value) {
        isLoading.value = false;
      }
    }, 3000);

    // 设置安全区域CSS变量
    const setSafeAreaInsets = () => {
      const root = document.documentElement;
      const safeAreaTop = getComputedStyle(root).getPropertyValue('env(safe-area-inset-top)') || '0px';
      const safeAreaBottom = getComputedStyle(root).getPropertyValue('env(safe-area-inset-bottom)') || '0px';
      const safeAreaLeft = getComputedStyle(root).getPropertyValue('env(safe-area-inset-left)') || '0px';
      const safeAreaRight = getComputedStyle(root).getPropertyValue('env(safe-area-inset-right)') || '0px';

      root.style.setProperty('--safe-area-inset-top', safeAreaTop);
      root.style.setProperty('--safe-area-inset-bottom', safeAreaBottom);
      root.style.setProperty('--safe-area-inset-left', safeAreaLeft);
      root.style.setProperty('--safe-area-inset-right', safeAreaRight);
    };

    setSafeAreaInsets();

    // 监听屏幕方向变化
    window.addEventListener('orientationchange', () => {
      setTimeout(setSafeAreaInsets, 100);
    });

    // 监听窗口大小变化
    window.addEventListener('resize', setSafeAreaInsets);
  });

  const handleClick = (key: string, item?: any) => {
    if (!item?.album_id) return;
    const params = {
      newAlbumId: item?.album_id || 1,
      newTrackId: item?.album_sound_id || 1,
      position: 0,
    };
    const map = {
      ztq: {
        path: '/player3',
        params,
      },
      yg: {
        path: '/player3',
        params,
      },
      dyj: {
        path: '/player3',
        params,
      },
    };
    (window as any).navigateToPage(map[key].path, params);
  };
  const handleSlide = (key: string) => {
    let targetElement: HTMLElement | null = null;

    switch (key) {
      case 'albuminfo':
        targetElement = document.querySelector('.ys-content-album-info');
        break;
      case 'qx':
        targetElement = document.querySelector('.ys-content-qiangxian');
        break;
      case 'activity':
        targetElement = document.querySelector('.ys-content-activity');
        break;
    }

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'nearest',
      });
    }
  };
</script>

<template>
  <div class="ys-container">
    <!-- Loading 遮罩层 -->
    <div v-if="isLoading" class="ys-loading-overlay">
      <div class="ys-loading-content">
        <div class="ys-loading-spinner"></div>
        <div class="ys-loading-text">加载中...</div>
      </div>
    </div>

    <img src="https://rabbit-u.oss-cn-hangzhou.aliyuncs.com/activity/cover/bg1.png" alt="报名" @load="handleImageLoad" />
    <div class="ys-content-buttom">
      <div class="ys-content-button" @click="handleSlide('albuminfo')"></div>
      <div class="ys-content-button" style="margin: 0 10px" @click="handleSlide('qx')"></div>
      <div class="ys-content-button" @click="handleSlide('activity')"></div>
    </div>
    <div class="ys-content-description">
      <div
        v-for="(item, index) in descriptionItems"
        :key="item.key"
        class="ys-content-item"
        :style="index === 1 ? 'margin: 0 10px' : ''"
        @click="handleClick(item.key, item)"
      >
        <div
          :style="{
            backgroundImage: `url(${item.background})`,
            height: '100px',
            width: '100px',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }"
        >
          <img :src="item.cover || font" alt="" style="width: 80px" @load="handleImageLoad" />
        </div>
        <img :src="item.icon" alt="" @load="handleImageLoad" />
      </div>
    </div>
    <div class="ys-content-album-info" key="albuminfo"></div>
    <div class="ys-content-qiangxian" key="qiangxian"></div>
    <div class="ys-content-activity" key="activity"></div>
  </div>
</template>

<style lang="scss" scoped>
  .ys-container {
    @keyframes spin {
      0% {
        transform: rotate(0deg);
      }

      100% {
        transform: rotate(360deg);
      }
    }

    position: relative;
    width: 100%;
    min-height: 100vh;
    margin-bottom: 20px;
    // 添加安全区域支持
    padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);

    // Loading 遮罩层样式
    .ys-loading-overlay {
      display: flex;
      position: fixed;
      z-index: 9999;
      top: 0;
      left: 0;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      background-color: rgb(0 0 0 / 80%);
      backdrop-filter: blur(5px);

      .ys-loading-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 20px;

        .ys-loading-spinner {
          width: 50px;
          height: 50px;
          animation: spin 1s linear infinite;
          border: 4px solid rgb(255 255 255 / 30%);
          border-top: 4px solid #fff;
          border-radius: 50%;
        }

        .ys-loading-text {
          color: #fff;
          font-size: 16px;
          font-weight: 500;
        }
      }
    }

    .ys-content-album-info {
      position: absolute;
      top: 35%;
      left: 0;
      width: 100%;
      height: 20px;
      // 添加滚动锚点
      scroll-margin-top: calc(var(--safe-area-inset-top, 0px) + 20px);
    }

    .ys-content-qiangxian {
      position: absolute;
      top: 65%;
      left: 0;
      width: 100%;
      height: 20px;
      // 添加滚动锚点
      scroll-margin-top: calc(var(--safe-area-inset-top, 0px) + 20px);
    }

    .ys-content-activity {
      position: absolute;
      top: 77%;
      left: 0;
      width: 100%;
      height: 20px;
      // 添加滚动锚点
      scroll-margin-top: calc(var(--safe-area-inset-top, 0px) + 20px);
    }

    img {
      display: block;
      width: 100%;
      // 防止图片被拉伸
      height: auto;
    }

    .ys-content-buttom {
      display: flex;
      position: absolute;
      top: 16%;
      left: 0;
      align-items: center;
      justify-content: center;
      width: 100%;
      touch-action: manipulation;

      .ys-content-button {
        position: relative;
        z-index: 10;
        width: 30%;
        height: 80px;
        transition: opacity 0.2s ease;
        border-radius: 10px;
        opacity: 0.5;
        cursor: pointer;
        pointer-events: auto;

        &:active {
          opacity: 0.7;
        }
      }
    }

    .ys-content-description {
      display: flex;
      position: absolute;
      top: 51.9%;
      left: 0;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 180px;
      touch-action: manipulation;

      .ys-content-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 24.5%;
        height: 120px;
        padding: 5px 5px 10px;
        transition:
          transform 0.2s ease,
          opacity 0.2s ease;
        background-color: #3d2815;
        cursor: pointer;
        gap: 10px;

        &:active {
          transform: scale(0.95);
          opacity: 0.8;
        }

        img {
          width: 60px;
          height: auto;
        }
      }
    }
  }

  @media (width <= 768px) {
    .ys-container {
      .ys-content-buttom .ys-content-button,
      .ys-content-description .ys-content-item {
        min-width: 44px;
        min-height: 44px;
      }
    }
  }

  @media (min-device-pixel-ratio: 2), (resolution >= 192dpi) {
    .ys-container {
      image-rendering: optimize-contrast;
      image-rendering: crisp-edges;
    }
  }
</style>
