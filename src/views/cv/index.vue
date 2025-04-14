<script lang="ts" setup>
  import albumImg from '@/assets/images/cv/album.png';

  // 定义可复用的组件配置
  const sections = [
    {
      type: 'album',
      title: null,
      hasHooks: true,
      doubleLayer: true,
      img: albumImg,
    },
    {
      type: 'news',
      title: '正在热播：记者奈斯兔为您获取一线资讯！',
      hasHooks: true,
      doubleLayer: true,
      items: [
        { content: '新闻内容1', id: 1 },
        { content: '新闻内容2', id: 2 },
        { content: '新闻内容3', id: 3 },
      ],
    },
    {
      type: 'comment',
      title: '精选评论',
      hasHooks: false,
      doubleLayer: false,
      content: '',
    },
  ];
</script>

<template>
  <div class="cv-page-container">
    <div class="title">CV马正阳专场</div>

    <!-- 动态渲染各部分 -->
    <template v-for="(section, _i) in sections" :key="_i">
      <div :class="section.type">
        <!-- 第一层 -->
        <div v-if="section.type === 'album'" class="section-first">
          <img class="section-img" :src="section.img" :alt="section.type" />
          <img v-if="section.hasHooks" class="hook-left" src="@/assets/images/cv/left.png" alt="hook-left" />
          <img v-if="section.hasHooks" class="hook-right" src="@/assets/images/cv/right.png" alt="hook-right" />
        </div>
        <div v-else class="section-first section-with-title">
          <div v-if="section.title" class="section-title">
            <span class="section-title-text">{{ section.title }}</span>
          </div>
          <img
            v-if="section.hasHooks && section.items && section.items.length > 1"
            class="hook-left"
            src="@/assets/images/cv/left.png"
            alt="hook-left"
          />
          <img
            v-if="section.hasHooks && section.items && section.items.length > 1"
            class="hook-right"
            src="@/assets/images/cv/right.png"
            alt="hook-right"
          />
        </div>
        <!-- 第二层（如果需要） -->
        <template v-if="section.doubleLayer">
          <img v-if="section.type === 'album'" class="section-img section-second" :src="section.img" :alt="section.type" />
          <template v-else-if="section.type === 'news' && section.items && section.items.length > 0">
            <div v-for="(item, index) in section.items" :key="item.id" class="news-item-container">
              <div class="section-second news-item">
                {{ item.content }}
              </div>
              <!-- 不在循环内添加连接器，而是在每个新闻项目下方单独添加 -->
              <div v-if="index < section.items.length - 1" class="news-hooks">
                <img class="news-hook-left" src="@/assets/images/cv/left.png" alt="hook-left" />
                <img class="news-hook-right" src="@/assets/images/cv/right.png" alt="hook-right" />
              </div>
            </div>
          </template>
          <div v-else class="section-second"></div>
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
  $common-shadow: 3px 4px 4px #00000026;
  $common-width: 335px;
  $album-width: 338px;

  @font-face {
    font-family: qiantuhouheiti;
    font-style: normal;
    font-weight: normal;
    src: url('@/assets/font/qiantuhouheiti.ttf') format('truetype');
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
    text-shadow: $common-shadow;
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
    width: auto;
    min-width: 100%;
    height: auto;
    min-height: 150%;
    padding-bottom: 12px;
    background-image: url('@/assets/images/cv/background.png');
    background-repeat: repeat-y;

    // 标题
    .title {
      width: 319px;
      height: 58px;
      padding-top: 40px;
      color: $primary-color;
      font-family: qiantuhouheiti, sans-serif;
      font-size: 48px;
      font-style: normal;
      font-weight: 400;
      line-height: normal;
      text-shadow: $common-shadow;
    }

    // 通用样式
    .section-first {
      @include section-base;

      height: 182px;

      &.section-with-title {
        @include section-container;

        position: relative;
        height: 185px;
      }
    }

    .section-img {
      width: $album-width;
      height: 182px;
    }

    .section-second {
      padding-top: 17px;
    }

    .section-title {
      @include section-title;
    }

    .section-with-title {
      @include section-container;

      height: 185px;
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
        width: $album-width;
        padding-top: 40px;

        .hook-left,
        .hook-right {
          bottom: -31px;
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
  }
</style>
