<script setup lang="ts">
  import { IMG_MY_PRIZES_PANEL_BG } from '../constants/my-prizes';
  import type { MyPrizeItem } from '../types/my-prize';
  import MyPrizeItemCard from './MyPrizeItemCard.vue';

  defineProps<{
    show: boolean;
    loading?: boolean;
    prizeList?: readonly MyPrizeItem[];
  }>();

  const emit = defineEmits<{
    'update:show': [value: boolean];
  }>();
</script>

<template>
  <van-popup
    :show="show"
    position="bottom"
    class="my-prizes-popup-wrap"
    :overlay-style="{ background: 'rgba(0, 0, 0, 0.65)' }"
    :style="{ background: 'transparent', overflow: 'visible' }"
    :close-on-click-overlay="true"
    :lock-scroll="true"
    @update:show="emit('update:show', $event)"
  >
    <div class="my-prizes-popup" :style="{ backgroundImage: `url(${IMG_MY_PRIZES_PANEL_BG})` }">
      <div class="my-prizes-popup__scroll" :aria-busy="loading">
        <template v-if="loading">
          <div v-for="n in 3" :key="n" class="my-prize-skeleton">
            <div class="my-prize-skeleton__cover"></div>
            <div class="my-prize-skeleton__body">
              <div class="my-prize-skeleton__line my-prize-skeleton__line--title"></div>
              <div class="my-prize-skeleton__line my-prize-skeleton__line--desc"></div>
              <div class="my-prize-skeleton__line my-prize-skeleton__line--time"></div>
            </div>
          </div>
        </template>
        <template v-else-if="prizeList?.length">
          <MyPrizeItemCard v-for="item in prizeList" :key="item.id" :item="item" />
        </template>
        <p v-else class="my-prizes-popup__empty">暂无奖品</p>
      </div>
    </div>
  </van-popup>
</template>

<style lang="scss" scoped>
  @import '../../styles/safe-bottom.scss';

  .my-prizes-popup {
    box-sizing: border-box;
    width: 100%;
    height: 489px;
    padding: 116px 29px 35px;
    background-color: transparent;
    background-repeat: no-repeat;
    background-position: center top;
    background-size: 100% 100%;
  }

  .my-prizes-popup__scroll {
    @include anniversary-popup-inner-bottom;

    display: flex;
    flex-direction: column;
    align-items: center;
    max-height: 338px;
    overflow-x: hidden;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    touch-action: pan-y;
    gap: 8px;
  }

  .my-prizes-popup__empty {
    margin: 48px 0 0;
    color: #8c8c8c;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 14px;
    text-align: center;
  }

  @keyframes my-prize-skeleton-shimmer {
    0% {
      opacity: 0.55;
    }

    50% {
      opacity: 0.9;
    }

    100% {
      opacity: 0.55;
    }
  }

  .my-prize-skeleton {
    display: flex;
    flex-shrink: 0;
    width: 317px;
    height: 109px;
    padding: 11px 14px 16px 13px;
    border-radius: 8px;
    background: rgb(255 249 219 / 72%);
    gap: 11px;
  }

  .my-prize-skeleton__cover {
    flex-shrink: 0;
    width: 82px;
    height: 82px;
    animation: my-prize-skeleton-shimmer 1.2s ease-in-out infinite;
    border-radius: 6px;
    background: #ebe3c4;
  }

  .my-prize-skeleton__body {
    flex: 1;
    min-width: 0;
  }

  .my-prize-skeleton__line {
    animation: my-prize-skeleton-shimmer 1.2s ease-in-out infinite;
    border-radius: 4px;
    background: #ebe3c4;

    &--title {
      width: 72%;
      height: 15px;
    }

    &--desc {
      width: 56%;
      height: 13px;
      margin-top: 8px;
    }

    &--time {
      width: 48%;
      height: 11px;
      margin-top: 14px;
    }
  }
</style>
