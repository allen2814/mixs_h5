<script setup name="YsPage" lang="tsx">
  import firstbg from '@/assets/images/ys/firstbg.png';
  import secondbg from '@/assets/images/ys/secondbg.png';
  import ztq from '@/assets/images/ys/ztq.png';
  import yg from '@/assets/images/ys/yg.png';
  import dyj from '@/assets/images/ys/dyj.png';
  import { getDescriptionItems } from '@/api';
  import font from '@/assets/images/ys/font.png';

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

  const fetchDescriptionItems = async () => {
    const res = await getDescriptionItems();
    if (!Array.isArray(res.data)) {
      return;
    }
    const key = ['ztq', 'yg', 'dyj'];
    descriptionItems.value = res.data.map((item, index) => ({
      ...item,
      cover: item.cover || font,
      album_id: item.album_id,
      album_sound_id: item.album_sound_id,
      key: key[index],
      icon: key[index] === 'ztq' ? ztq : key[index] === 'yg' ? yg : dyj,
      background: index === 0 ? firstbg : secondbg,
    }));
  };

  onMounted(() => {
    fetchDescriptionItems();
  });

  const handleClick = (key: string, item?: any) => {
    const params = {
      newAlbumId: item?.album_id || 1,
      newTrackId: item?.album_sound_id || 1,
      position: 0,
    };
    const map = {
      // albuminfo: {
      //   path: '/work_detail',
      //   params: {
      //     id: item.album_id,
      //   },
      // },
      // qiangxian: {
      //   path: '/work_detail',
      //   params: {
      //     id: 1,
      //   },
      // },
      // activity: {
      //   path: '/daily_activities',
      //   params: {},
      // },
      first: {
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
    window.navigateToPage(map[key], map[key].params);
  };
  const handleSlide = (key: string) => {
    // 根据 key 找到对应的元素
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
      default:
        console.warn('未知的 key:', key);
        return;
    }

    if (targetElement) {
      // 使用 scrollIntoView 平滑滚动到目标元素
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
    <img src="@/assets/images/ys/bg.png" alt="报名" />
    <div class="ys-content-buttom">
      <div class="ys-content-item" @click="handleSlide('albuminfo')"></div>
      <div class="ys-content-item" style="margin: 0 10px" @click="handleSlide('qx')"></div>
      <div class="ys-content-item" @click="handleSlide('activity')"></div>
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
          <img :src="item.cover || font" alt="" />
        </div>
        <img :src="item.icon" alt="" />
      </div>
    </div>
    <div class="ys-content-album-info" key="albuminfo"></div>
    <div class="ys-content-qiangxian" key="qiangxian"></div>
    <div class="ys-content-activity" key="activity"></div>
  </div>
</template>

<style lang="scss" scoped>
  .ys-container {
    position: relative;
    width: 100%;
    margin-bottom: 20px;

    .ys-content-album-info {
      position: absolute;
      top: 40%;
      left: 0;
      width: 100%;
      height: 20px;
    }

    .ys-content-qiangxian {
      position: absolute;
      top: 60%;
      left: 0;
      width: 100%;
      height: 20px;
    }

    .ys-content-activity {
      position: absolute;
      top: 75%;
      left: 0;
      width: 100%;
      height: 20px;
    }

    img {
      width: 100%;
    }

    .ys-content-buttom {
      display: flex;
      position: absolute;
      top: 16%;
      left: 0;
      align-items: center;
      justify-content: center;
      width: 100%;

      .ys-content-item {
        width: 30%;
        height: 60px;
        border-radius: 10px;
        opacity: 0.5;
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

      .ys-content-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 24.5%;
        height: 120px;
        padding: 5px 5px 10px;
        background-color: #3d2815;
        gap: 10px;

        img {
          width: 60px;
        }
      }
    }
  }
</style>
