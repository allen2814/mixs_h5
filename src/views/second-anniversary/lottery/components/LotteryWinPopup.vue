<script setup lang="ts">
  import { IMG_RULES_CLOSE } from '../../constants/images';
  import { IMG_MY_PRIZE_COVER_FRAME } from '../constants/my-prizes';
  import { IMG_LOTTERY_WIN_ACCEPT_BTN, IMG_LOTTERY_WIN_PANEL_BG } from '../constants/win-popup';
  import type { LotteryWinPrize } from '../types/lottery-win';

  defineProps<{
    show: boolean;
    prize: LotteryWinPrize | null;
  }>();

  const emit = defineEmits<{
    'update:show': [value: boolean];
    accept: [];
  }>();

  const close = () => {
    emit('update:show', false);
  };

  const handleAccept = () => {
    emit('accept');
    emit('update:show', false);
  };
</script>

<template>
  <van-popup
    :show="show && !!prize"
    position="center"
    class="lottery-win-popup-wrap"
    :overlay-style="{ background: 'rgba(0, 0, 0, 0.65)' }"
    :style="{ background: 'transparent', overflow: 'visible' }"
    :close-on-click-overlay="false"
    :lock-scroll="true"
    @update:show="emit('update:show', $event)"
  >
    <div v-if="prize" class="lottery-win-popup">
      <div class="lottery-win-popup__panel" :style="{ backgroundImage: `url(${IMG_LOTTERY_WIN_PANEL_BG})` }">
        <div class="lottery-win-popup__content">
          <img
            v-if="prize.coverMode === 'full'"
            class="lottery-win-popup__prize lottery-win-popup__prize--full"
            :src="prize.cover"
            alt=""
          />
          <div v-else class="lottery-win-popup__prize-frame" :style="{ backgroundImage: `url(${IMG_MY_PRIZE_COVER_FRAME})` }">
            <img
              class="lottery-win-popup__prize-inner"
              :src="prize.cover"
              :style="{
                width: `${prize.prizeImageWidth}px`,
                height: `${prize.prizeImageHeight}px`,
              }"
              alt=""
            />
          </div>

          <p class="lottery-win-popup__title">{{ prize.title }}</p>

          <button
            type="button"
            class="lottery-win-popup__accept"
            :style="{ backgroundImage: `url(${IMG_LOTTERY_WIN_ACCEPT_BTN})` }"
            aria-label="开心收下"
            @click="handleAccept"
          ></button>
        </div>
      </div>
      <button type="button" class="lottery-win-popup__close" aria-label="关闭" @click="close">
        <img class="lottery-win-popup__close-img" :src="IMG_RULES_CLOSE" alt="" />
      </button>
    </div>
  </van-popup>
</template>

<style lang="scss" scoped>
  .lottery-win-popup {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .lottery-win-popup__panel {
    box-sizing: border-box;
    width: 311px;
    height: 482px;
    background-color: transparent;
    background-repeat: no-repeat;
    background-position: center;
    background-size: 100% 100%;
  }

  .lottery-win-popup__content {
    display: flex;
    box-sizing: border-box;
    flex-direction: column;
    align-items: center;
    padding: 96px 0 0;
  }

  .lottery-win-popup__prize--full {
    display: block;
    width: 219px;
    height: 219px;
    object-fit: contain;
  }

  .lottery-win-popup__prize-frame {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 219px;
    height: 219px;
    background-repeat: no-repeat;
    background-position: center;
    background-size: 100% 100%;
  }

  .lottery-win-popup__prize-inner {
    display: block;
    flex-shrink: 0;
    object-fit: contain;
  }

  .lottery-win-popup__title {
    margin: 18px 0 0;
    padding: 0 20px;
    color: #454545;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 19px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
    text-align: center;
  }

  .lottery-win-popup__accept {
    width: 161px;
    height: 50px;
    margin-top: 40px;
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

  .lottery-win-popup__close {
    flex-shrink: 0;
    width: 30px;
    height: 30px;
    margin-top: 22px;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;

    &:active {
      opacity: 0.88;
    }
  }

  .lottery-win-popup__close-img {
    display: block;
    width: 30px;
    height: 30px;
    object-fit: contain;
  }
</style>
