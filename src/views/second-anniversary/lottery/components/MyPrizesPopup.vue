<script setup lang="ts">
  import { IMG_MY_PRIZES_PANEL_BG, MOCK_MY_PRIZE_LIST } from '../constants/my-prizes';
  import type { MyPrizeItem } from '../types/my-prize';
  import MyPrizeItemCard from './MyPrizeItemCard.vue';

  defineProps<{
    show: boolean;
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
      <div class="my-prizes-popup__scroll">
        <MyPrizeItemCard v-for="item in prizeList ?? MOCK_MY_PRIZE_LIST" :key="item.id" :item="item" />
      </div>
    </div>
  </van-popup>
</template>

<style lang="scss" scoped>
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
</style>
