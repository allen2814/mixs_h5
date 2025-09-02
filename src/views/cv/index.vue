<script lang="ts" setup>
  import albumImgMain from '/assets/images/cv/album_main.png';
  import albumImgCoop from '/assets/images/cv/album_coop.png';
  import WorksGallery from './component/WorksGallery.vue';
  import NewsGallery from './component/NewsGallery.vue';
  import CommentGallery from './component/CommentGallery.vue';
  import type { WorkItem } from './component/WorksGallery.vue';
  import { getCVList } from '@/api';
  import logo from '/assets/logo.png';

  // 添加CommentItem类型定义
  interface CommentItem {
    nickname: string;
    avatar: string;
    content: string;
    user_id: number;
  }

  // 定义CV数据接口
  interface CVData {
    cv_name: string;
    lead_album_data: any[];
    support_album_data: any[];
    hot_album_data: any[];
    hot_comment_data: any[];
  }

  const cvData = ref<CVData>({
    cv_name: '',
    lead_album_data: [],
    support_album_data: [],
    hot_album_data: [],
    hot_comment_data: [],
  });

  const name = computed(() => cvData.value.cv_name);

  // 将API数据转换为组件所需格式，确保保留url属性
  const transformLeadAlbumData = (data: any[]): WorkItem[] => {
    return data.map((item) => ({
      ...item,
      title: item.name || '',
      image: item.cover || logo,
      role: item.cv || '',
      url: item.url || '',
      date: item.last_sound || '',
      description: item.intro || '',
    }));
  };

  const transformHotCommentData = (data: any[]): CommentItem[] => {
    return data.map((item) => ({
      user_id: item.user_id,
      nickname: item.nickname || '',
      avatar: item.avatar || logo,
      content: item.content || '',
    }));
  };

  // 定义响应式的组件配置
  const sections = computed(() => [
    {
      type: 'album',
      title: null,
      hasHooks: true,
      doubleLayer: true,
      imgMain: albumImgMain,
      imgCoop: albumImgCoop,
      lead_album_data: transformLeadAlbumData(cvData.value.lead_album_data || []),
      support_album_data: transformLeadAlbumData(cvData.value.support_album_data || []),
    },
    {
      type: 'news',
      title: '正在热播：记者奈斯兔为您获取一线资讯！',
      hasHooks: true,
      doubleLayer: true,
      hot_album_data: transformLeadAlbumData(cvData.value.hot_album_data || []).map((item) => ({
        ...item,
        description: item.description || '',
        role: item.role || '',
        image: item.image || logo,
      })),
    },
    {
      type: 'comment',
      title: '精选评论',
      hasHooks: false,
      doubleLayer: false,
      content: '',
      hot_comment_data: transformHotCommentData(cvData.value.hot_comment_data || []),
    },
  ]);

  const fetchCVList = async () => {
    try {
      const res = await getCVList();
      if (res && res.data) {
        cvData.value = res.data;
      }
    } catch (error) {
      console.error('获取CV数据失败:', error);
    }
  };

  onMounted(() => {
    fetchCVList();
  });
</script>

<template>
  <div class="cv-page-container">
    <div class="name-title">CV{{ name }}专场</div>
    <!-- 动态渲染各部分 -->
    <template v-for="(section, _i) in sections" :key="_i">
      <div :class="section.type">
        <!-- 第一层 -->
        <div v-if="section.type === 'album'" class="section-first">
          <div class="section-img section-first-img" :style="{ backgroundImage: `url(${section.imgMain})` }">
            <WorksGallery v-if="section.lead_album_data && section.lead_album_data.length > 0" :works="section.lead_album_data" />
          </div>
          <div class="section-album-title">作品一览</div>
          <img v-if="section.hasHooks" class="hook-left" src="/assets/images/cv/left.png" alt="hook-left" />
          <img v-if="section.hasHooks" class="hook-right" src="/assets/images/cv/right.png" alt="hook-right" />
        </div>
        <div v-else class="section-first section-with-title">
          <div v-if="section.title" class="section-title">
            <span class="section-title-text">{{ section.title }}</span>
          </div>
          <!-- 在标题框下方，但在hooks上方添加NewsGallery -->
          <div v-if="section.type === 'news' && section.hot_album_data && section.hot_album_data.length > 0" class="title-section-content">
            <NewsGallery :item="section.hot_album_data[0]" />
          </div>
          <div v-else-if="section.type === 'comment'" class="section-second">
            <CommentGallery :comments="section.hot_comment_data || []" />
          </div>
          <!-- 只有当新闻数据大于1条时才显示hooks -->
          <img
            v-if="section.hasHooks && section.type === 'news' && section.hot_album_data && section.hot_album_data.length > 1"
            class="hook-left"
                          src="/assets/images/cv/left.png"
            alt="hook-left"
          />
          <img
            v-if="section.hasHooks && section.type === 'news' && section.hot_album_data && section.hot_album_data.length > 1"
            class="hook-right"
                          src="/assets/images/cv/right.png"
            alt="hook-right"
          />
        </div>
        <!-- 第二层（如果需要） -->
        <template v-if="section.doubleLayer">
          <div
            v-if="section.type === 'album'"
            class="section-img section-second-img"
            :style="{ backgroundImage: `url(${section.imgCoop})` }"
          >
            <WorksGallery v-if="section.support_album_data && section.support_album_data.length > 0" :works="section.support_album_data" />
          </div>
          <!-- 只有当新闻数据大于1条时才渲染第二层 -->
          <template v-else-if="section.type === 'news' && section.hot_album_data && section.hot_album_data.length > 1">
            <div v-for="(item, index) in section.hot_album_data.slice(1)" :key="item.album_id" class="news-item-container">
              <div class="section-second news-item">
                <NewsGallery :item="item" />
              </div>
              <!-- 不在循环内添加连接器，而是在每个新闻项目下方单独添加 -->
              <div v-if="index < section.hot_album_data.length - 2" class="news-hooks">
                <img class="news-hook-left" src="/assets/images/cv/left.png" alt="hook-left" />
                                  <img class="news-hook-right" src="/assets/images/cv/right.png" alt="hook-right" />
              </div>
            </div>
          </template>
        </template>
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
  // 定义共用的变量和混合
  $primary-color: #6dc075;
  $background-color: #fdf9d1;
  $border-color: #737373;
  $title-bg-color: #fff240;
  $common-width: 335px;
  $album-width: 338px;

  @font-face {
    font-family: qiantuhouheiti;
    font-style: normal;
    font-weight: normal;
          src: url('/assets/font/qiantuhouheiti.ttf') format('truetype');
    font-display: swap;
  }

  @mixin flex-center {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  @mixin section-base {
    position: relative;
    color: $primary-color;
  }

  @mixin section-container {
    width: $common-width;
    margin-top: 20px;
    border: 1px solid $border-color;
    border-radius: 16px;
    background: $background-color;
  }

  @mixin section-title {
    @include flex-center;

    flex-shrink: 0;
    width: $common-width - 2px;
    height: 37px;
    border-radius: 15px 15px 0 0;
    background: $title-bg-color;

    &-text {
      color: $primary-color;
      font-family: Inter;
      font-size: 16px;
      font-style: normal;
      font-weight: 700;
      line-height: normal;
    }
  }

  @mixin hook-position($position) {
    position: absolute;
    z-index: 10;
    bottom: -32px;
    width: 13px;
    height: 43px;
    #{$position}: 11px;
  }

  .cv-page-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    min-width: 100%;
    height: auto;
    min-height: 150%;
    padding-bottom: 12px;
    overflow-x: hidden;
          background-image: url('/assets/images/cv/background.png');
    background-repeat: repeat-y;
    background-size: 100% auto;

    // 标题
    .name-title {
      width: 319px;
      height: auto;
      min-height: 58px;
      padding-top: 40px;
      color: $primary-color;
      font-family: qiantuhouheiti, sans-serif;
      font-size: 48px;
      font-style: normal;
      font-weight: 400;
      line-height: 1.2;
      text-align: center;
      word-break: break-word;
      overflow-wrap: break-word;
    }

    // 通用样式
    .section-first {
      @include section-base;

      height: auto;
      min-height: 182px;

      &.section-with-title {
        @include section-container;

        position: relative;
        height: auto;
        min-height: 185px;
      }
    }

    .section-img {
      position: relative;
      width: $album-width;
      height: 182px;
      margin: 0 auto;
    }

    .section-first-img,
    .section-second-img {
      @include flex-center;

      box-sizing: border-box;
      padding: 0 25px;
      background-repeat: no-repeat;
      background-position: center;
      background-size: cover;
    }

    .section-second {
      height: auto;
      padding-top: 17px;
      padding-bottom: 20px;
    }

    .section-second-img {
      width: $album-width;
      height: 182px;
      margin-top: 17px;
      padding-top: 0;
    }

    .section-title {
      @include section-title;

      position: relative;

      .title-news-gallery {
        position: absolute;
        z-index: 5;
        top: 37px;
        left: 0;
        width: 100%;
      }
    }

    .section-with-title {
      @include section-container;

      height: auto;
      min-height: 185px;

      .title-section-content {
        display: flex;
        justify-content: center;
        margin-top: 5px;
        padding: 10px;
      }
    }

    // 挂钩
    .hook-left {
      @include hook-position(left);
    }

    .hook-right {
      @include hook-position(right);
    }

    // 作品一览
    .album {
      .section-first {
        position: relative;
        width: $album-width;
        margin-top: 20px;
        padding-top: 40px;

        .hook-left,
        .hook-right {
          bottom: -31px;
        }

        .section-album-title {
          // 文字样式
          display: flex;
          position: absolute;
          z-index: 10;
          top: 20px;
          left: 50%;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          width: 132px;
          height: 49px;
          transform: translateX(-50%);
          border-radius: 24.5px;
          background: #fff240;
          color: $primary-color;
          font-family: Inter, sans-serif;
          font-size: 20px;
          font-style: normal;
          font-weight: 700;
          line-height: normal;
        }
      }
    }
    // 资讯
    .news {
      .news-item-container {
        position: relative;
      }

      .section-second {
        @include section-container;

        height: 147px;
      }

      .news-item {
        @include section-container;

        display: flex;
        align-items: center;
        justify-content: center;
        height: 147px;
        margin-top: 23px;
      }

      // 新增单独的新闻挂钩样式
      .news-hooks {
        position: absolute;
        z-index: 20;
        bottom: -32px;
        left: 0;
        width: 100%;
        height: 0;
      }

      .news-hook-left {
        position: absolute;
        z-index: 20;
        bottom: 0;
        left: 11px;
        width: 13px;
        height: 43px;
      }

      .news-hook-right {
        position: absolute;
        z-index: 20;
        right: 11px;
        bottom: 0;
        width: 13px;
        height: 43px;
      }
    }

    // 评论部分
    .comment {
      .section-first {
        height: auto;
        min-height: 182px;
        padding-bottom: 20px;
      }

      .section-second {
        height: auto;
        padding-bottom: 20px;
      }
    }
  }
</style>
