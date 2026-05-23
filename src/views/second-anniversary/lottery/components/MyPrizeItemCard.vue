<script setup lang="ts">
  import { computed } from 'vue';
  import { showToast } from 'vant';
  import {
    IMG_CONTACT_SERVICE_BTN,
    IMG_MY_PRIZE_COVER_FRAME,
    IMG_MY_PRIZE_COVER_POSTCARD_SET,
    IMG_MY_PRIZE_ITEM_BG,
  } from '../constants/my-prizes';
  import type { MyPrizeItem } from '../types/my-prize';

  const props = defineProps<{
    item: MyPrizeItem;
  }>();

  const isFullCover = computed(() => props.item.coverMode === 'full' || props.item.title.includes('明信片套装'));

  const fullCoverSrc = computed(() => props.item.cover ?? IMG_MY_PRIZE_COVER_POSTCARD_SET);

  const innerImageStyle = computed(() => ({
    width: `${props.item.prizeImageWidth ?? 64}px`,
    height: `${props.item.prizeImageHeight ?? 64}px`,
  }));

  const handleContact = () => {
    showToast('联系客服待接入');
  };
</script>

<template>
  <article class="my-prize-item" :style="{ backgroundImage: `url(${IMG_MY_PRIZE_ITEM_BG})` }">
    <img v-if="isFullCover" class="my-prize-item__cover my-prize-item__cover--full" :src="fullCoverSrc" alt="" />
    <div v-else class="my-prize-item__cover-frame" :style="{ backgroundImage: `url(${IMG_MY_PRIZE_COVER_FRAME})` }">
      <img v-if="item.cover" class="my-prize-item__cover-inner" :src="item.cover" :style="innerImageStyle" alt="" />
    </div>

    <div class="my-prize-item__body">
      <p class="my-prize-item__title">{{ item.title }}</p>
      <p class="my-prize-item__desc">{{ item.desc }}</p>
      <p class="my-prize-item__time">获得时间：{{ item.wonAt }}</p>
    </div>
    <button
      type="button"
      class="my-prize-item__contact"
      :style="{ backgroundImage: `url(${IMG_CONTACT_SERVICE_BTN})` }"
      aria-label="联系客服"
      @click="handleContact"
    ></button>
  </article>
</template>

<style lang="scss" scoped>
  .my-prize-item {
    display: flex;
    position: relative;
    box-sizing: border-box;
    flex-shrink: 0;
    width: 317px;
    height: 109px;
    padding: 11px 14px 16px 13px;
    background-repeat: no-repeat;
    background-position: center;
    background-size: 100% 100%;
    gap: 11px;
  }

  .my-prize-item__cover--full {
    display: block;
    flex-shrink: 0;
    width: 82px;
    height: 82px;
    object-fit: contain;
  }

  .my-prize-item__cover-frame {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 82px;
    height: 82px;
    background-repeat: no-repeat;
    background-position: center;
    background-size: 100% 100%;
  }

  .my-prize-item__cover-inner {
    display: block;
    flex-shrink: 0;
    object-fit: contain;
  }

  .my-prize-item__body {
    display: flex;
    flex: 1;
    flex-direction: column;
    min-width: 0;
    height: 82px;
  }

  .my-prize-item__title {
    margin: 0;
    color: #454545;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 15px;
    font-style: normal;
    font-weight: 700;
    letter-spacing: -0.3px;
    line-height: normal;
    white-space: nowrap;
  }

  .my-prize-item__desc {
    margin: 4px 0 0;
    color: #565656;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    letter-spacing: -0.26px;
    line-height: normal;
  }

  .my-prize-item__time {
    margin: 11px 0 0;
    color: #8c8c8c;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 11px;
    font-style: normal;
    font-weight: 400;
    letter-spacing: -0.22px;
    line-height: normal;
  }

  .my-prize-item__contact {
    position: absolute;
    z-index: 1;
    right: 14px;
    bottom: 17px;
    width: 72px;
    height: 27px;
    padding: 0;
    border: none;
    background-color: transparent;
    background-repeat: no-repeat;
    background-position: center;
    background-size: 100% 100%;
    cursor: pointer;

    &:active {
      opacity: 0.9;
    }
  }
</style>
