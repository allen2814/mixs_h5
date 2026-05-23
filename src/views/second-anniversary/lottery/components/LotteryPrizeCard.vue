<script setup lang="ts">
  import { computed } from 'vue';
  import { IMG_PRIZE_CARD_BG } from '../constants/images';

  const props = defineProps<{
    label: string;
    image: string;
    imageWidth: number;
    imageHeight: number;
    cardBg?: string;
  }>();

  const cardBgUrl = computed(() => props.cardBg ?? IMG_PRIZE_CARD_BG);

  /** 专用框图已含展示区，不再叠绿色底 */
  const isAltCardFrame = computed(() => Boolean(props.cardBg));

  const imageStyle = computed(() => ({
    width: `${props.imageWidth}px`,
    height: `${props.imageHeight}px`,
  }));
</script>

<template>
  <div class="lottery-prize-card" :style="{ backgroundImage: `url(${cardBgUrl})` }">
    <div class="lottery-prize-card__display" :class="{ 'lottery-prize-card__display--alt': isAltCardFrame }">
      <img class="lottery-prize-card__img" :src="image" :style="imageStyle" alt="" />
    </div>
    <p class="lottery-prize-card__label">{{ label }}</p>
  </div>
</template>

<style lang="scss" scoped>
  .lottery-prize-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100px;
    height: 120px;
    background-repeat: no-repeat;
    background-position: center;
    background-size: 100% 100%;
  }

  .lottery-prize-card__display {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 94px;
    height: 96px;
    margin-top: 3px;
    border-radius: 9px;
    background: #dfe174;

    &--alt {
      margin-top: 4px;
      border-radius: 0;
      background: transparent;
    }
  }

  .lottery-prize-card__img {
    display: block;
    flex-shrink: 0;
    object-fit: contain;
  }

  .lottery-prize-card__label {
    width: 94px;
    margin: 4px 0 0;
    padding: 0;
    color: #1b3712;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: 11.8px;
    text-align: center;
  }
</style>
