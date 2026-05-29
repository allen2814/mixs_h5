<script setup lang="ts" name="AnniversaryLotteryPage">
  import { computed, ref, watch } from 'vue';
  import { showToast } from 'vant';
  import 'vant/es/popup/style/index';
  import AnniversarySubPageHeader from '../components/AnniversarySubPageHeader.vue';
  import { useAnniversarySubPageBack } from '../composables/useAnniversarySubPageBack';
  import LotteryPrizeCard from './components/LotteryPrizeCard.vue';
  import LotteryWinPopup from './components/LotteryWinPopup.vue';
  import MyPrizesPopup from './components/MyPrizesPopup.vue';
  import { useLotteryPrizePool } from './composables/useLotteryPrizePool';
  import { useMyPrizeList } from './composables/useMyPrizeList';
  import { useLotterySpin } from './composables/useLotterySpin';
  import { IMG_DRAW_BTN, IMG_LOTTERY_BOX_BG, IMG_LOTTERY_PAGE_BG, IMG_NOTE_LINE_LEFT, IMG_NOTE_LINE_RIGHT } from './constants/images';
  import { buildLotteryWinPrize } from './utils/win-prize';
  import { fetchLotteryDrawResult } from './utils/lottery-draw';
  import type { LotteryWinPrize } from './types/lottery-win';

  const { handleBack } = useAnniversarySubPageBack();
  const { prizePool, prizePoolLoading, remainDrawCount, fetchPrizePool } = useLotteryPrizePool();
  const { myPrizeList, myPrizeLoading, fetchMyPrizeList } = useMyPrizeList(() => prizePool.value);
  const { activeIndex, isSpinning, runSpin, resetHighlight } = useLotterySpin();

  const showMyPrizesPopup = ref(false);
  const showWinPopup = ref(false);
  const winPrize = ref<LotteryWinPrize | null>(null);
  const drawing = ref(false);

  const isDrawDisabled = computed(
    () => prizePoolLoading.value || drawing.value || isSpinning.value || remainDrawCount.value <= 0 || prizePool.value.length === 0,
  );

  const handleDraw = async () => {
    if (isDrawDisabled.value) {
      if (prizePoolLoading.value) return;
      if (remainDrawCount.value <= 0) showToast('抽奖次数不足');
      return;
    }

    drawing.value = true;

    try {
      const { targetIndex, prize } = await fetchLotteryDrawResult(prizePool.value);

      await runSpin(targetIndex);
      await new Promise((resolve) => setTimeout(resolve, 180));

      winPrize.value = buildLotteryWinPrize(prize);
      showWinPopup.value = true;
      await fetchPrizePool();
    } catch {
      resetHighlight();
      showToast('抽奖失败，请稍后重试');
    } finally {
      drawing.value = false;
    }
  };

  watch(showWinPopup, (show) => {
    if (!show) {
      resetHighlight();
    }
  });

  watch(showMyPrizesPopup, (show) => {
    if (show) {
      void fetchMyPrizeList();
    }
  });

  const handleViewPrizes = () => {
    showMyPrizesPopup.value = true;
  };
</script>

<template>
  <div class="lottery-page" :style="{ backgroundImage: `url(${IMG_LOTTERY_PAGE_BG})` }">
    <AnniversarySubPageHeader title="抽奖" @back="handleBack" />

    <main class="lottery-page__main">
      <section class="lottery-box" :style="{ backgroundImage: `url(${IMG_LOTTERY_BOX_BG})` }">
        <div class="lottery-box__inner" :class="{ 'lottery-box__inner--spinning': isSpinning }">
          <template v-if="prizePoolLoading">
            <div v-for="n in 9" :key="n" class="lottery-prize-skeleton" aria-hidden="true">
              <div class="lottery-prize-skeleton__img"></div>
              <div class="lottery-prize-skeleton__label"></div>
            </div>
          </template>
          <template v-else>
            <LotteryPrizeCard
              v-for="(prize, index) in prizePool"
              :key="prize.id"
              :label="prize.label"
              :image="prize.image"
              :image-width="prize.imageWidth"
              :image-height="prize.imageHeight"
              :card-bg="prize.cardBg"
              :active="activeIndex === index"
            />
          </template>
        </div>
      </section>

      <button
        type="button"
        class="lottery-draw-btn"
        :class="{ 'lottery-draw-btn--disabled': isDrawDisabled }"
        :style="{ backgroundImage: `url(${IMG_DRAW_BTN})` }"
        :disabled="isDrawDisabled"
        aria-label="立即抽奖"
        @click="handleDraw"
      ></button>

      <div class="lottery-info-row">
        <div class="lottery-info-chip">
          <span class="剩余抽奖机会">剩余抽奖机会</span>
          <span class="lottery-info-chip__num">{{ remainDrawCount }}</span>
          <span class="剩余抽奖机会">次</span>
        </div>
        <button type="button" class="lottery-info-chip lottery-info-chip--link" @click="handleViewPrizes">
          <span class="剩余抽奖机会">查看我的奖品</span>
          <span class="lottery-info-chip__arrow">&gt;&gt;</span>
        </button>
      </div>

      <div class="lottery-page__note-wrap">
        <img class="lottery-page__note-line" :src="IMG_NOTE_LINE_LEFT" alt="" />
        <p class="lottery-page__note">注：奖池图片仅供参考，请以实物为准</p>
        <img class="lottery-page__note-line" :src="IMG_NOTE_LINE_RIGHT" alt="" />
      </div>
    </main>

    <MyPrizesPopup v-model:show="showMyPrizesPopup" :loading="myPrizeLoading" :prize-list="myPrizeList" />
    <LotteryWinPopup v-model:show="showWinPopup" :prize="winPrize" />
  </div>
</template>

<style lang="scss" scoped>
  @import '../styles/safe-bottom.scss';

  .lottery-page {
    @include anniversary-safe-bottom;

    display: flex;
    box-sizing: border-box;
    flex-direction: column;
    width: 100%;
    min-height: 100vh;
    min-height: 100dvh;
    padding: 0 14px;
    background-repeat: no-repeat;
    background-position: center top;
    background-size: 100% 100%;
  }

  .lottery-page__main {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 190px;
  }

  .lottery-box {
    box-sizing: border-box;
    flex-shrink: 0;
    width: 343px;
    height: 410px;
    padding: 19px 16px;
    background-repeat: no-repeat;
    background-position: center;
    background-size: 100% 100%;
  }

  .lottery-box__inner {
    display: grid;
    grid-template-columns: repeat(3, 100px);
    gap: 7px;
    justify-content: center;
    overflow: visible;

    &--spinning {
      pointer-events: none;
    }
  }

  @keyframes lottery-prize-skeleton-shimmer {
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

  .lottery-prize-skeleton {
    display: flex;
    box-sizing: border-box;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100px;
    height: 120px;
    padding: 8px 6px 6px;
    border-radius: 8px;
    background: rgb(255 249 219 / 72%);
  }

  .lottery-prize-skeleton__img {
    width: 64px;
    height: 64px;
    animation: lottery-prize-skeleton-shimmer 1.2s ease-in-out infinite;
    border-radius: 6px;
    background: #ebe3c4;
  }

  .lottery-prize-skeleton__label {
    width: 72px;
    height: 10px;
    margin-top: 8px;
    animation: lottery-prize-skeleton-shimmer 1.2s ease-in-out infinite;
    border-radius: 4px;
    background: #ebe3c4;
  }

  .lottery-draw-btn {
    width: 161px;
    height: 50px;
    margin-top: 14px;
    padding: 0;
    border: none;
    background-color: transparent;
    background-repeat: no-repeat;
    background-position: center;
    background-size: 100% 100%;
    cursor: pointer;

    &:active:not(:disabled) {
      opacity: 0.9;
    }

    &--disabled,
    &:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
  }

  .lottery-info-row {
    display: flex;
    align-items: center;
    align-self: stretch;
    justify-content: space-between;
    margin-top: 14px;
  }

  .lottery-info-chip {
    display: inline-flex;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    min-width: 92px;
    height: 21px;
    padding: 3px 5px;
    border: 1px solid #fce7a4;
    border-radius: 4px;
    background: #fefdee;
    box-shadow: 0 0 0.5px 0 #8eaa3a;
    gap: 2px;

    &--link {
      padding: 3px 5px;
      border: 1px solid #fce7a4;
      cursor: pointer;

      &:active {
        opacity: 0.88;
      }
    }
  }

  .剩余抽奖机会 {
    color: #531e24;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }

  .lottery-info-chip__num {
    color: #f3b913;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    text-align: center;
  }

  .lottery-info-chip__arrow {
    color: #531e24;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 10px;
    font-weight: 500;
    line-height: normal;
  }

  .lottery-page__note-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 12px 0 0;
    gap: 9px;
  }

  .lottery-page__note-line {
    display: block;
    flex-shrink: 0;
    width: 59px;
    height: 2px;
    object-fit: fill;
  }

  .lottery-page__note {
    margin: 0;
    color: #fff;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 11px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    text-align: center;
    white-space: nowrap;
  }
</style>
<style lang="scss" src="../styles/popup-global.scss"></style>
