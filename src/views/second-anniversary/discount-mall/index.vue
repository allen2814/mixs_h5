<script setup lang="ts" name="DiscountMallPage">
  import { computed, onMounted, ref } from 'vue';
  import { useRouter } from 'vue-router';
  import { showToast } from 'vant';
  import { refreshAnniversaryShop } from '@/api/discount-mall';
  import { useDiscountMallPurchase } from './composables/useDiscountMallPurchase';
  import { useAnniversaryStore } from '@/store/modules/anniversary';
  import AnniversarySubPageHeader from '../components/AnniversarySubPageHeader.vue';
  import { useAnniversarySubPageBack } from '../composables/useAnniversarySubPageBack';
  import DiscountMallListSkeleton from './components/DiscountMallListSkeleton.vue';
  import DiscountProductCard from './components/DiscountProductCard.vue';
  import { useDiscountMallCategories } from './composables/useDiscountMallCategories';
  import { useDiscountMallList } from './composables/useDiscountMallList';
  import { useDiscountMallShop } from './composables/useDiscountMallShop';
  import { createDefaultFilterState, FILTER_GROUPS, type FilterGroup, type FilterGroupKey } from './constants/filters';

  const IMG_PAGE_BG =
    'https://oss-api-audio.zuidie.net/h5/anniversary2x/74b8761b9acebc0924e1b3f3bbb0d72d/021b63e209de9626ffe087f870f9de05.png';
  const IMG_GIFT_BOX =
    'https://oss-api-audio.zuidie.net/h5/anniversary2x/51c61ac12591d08e42e84a2ca259ff43/613b7ae42f4971dfe1c3101dbd086e83.png';
  const IMG_BUBBLE =
    'https://oss-api-audio.zuidie.net/h5/anniversary2x/e3fc3800b5483f49935d8474855d6aed/289afc4f0ae1f3e96c9385b359cc3373.png';
  const IMG_REFRESH_BTN =
    'https://oss-api-audio.zuidie.net/h5/anniversary2x/898f8d60bb885e5a232c92b1e75631af/4401046191333543555333fad27ae589.png';
  const IMG_COUPON_ICON =
    'https://oss-api-audio.zuidie.net/h5/anniversary2x/263dfcf4ca0f370c4d82691bd495c98c/4fd3bd8719705b216deb7fc43d43fa1e.png';
  const IMG_CARROT_ICON =
    'https://oss-api-audio.zuidie.net/h5/anniversary2x/c77976f0c404de988e933cfbda7c9a0d/c9348aed0b5b7cd531a555ba647434ec.png';
  const IMG_FILTER_ICON = 'https://oss-api-audio.zuidie.net/h5/index/03f00886e19e82b908bf635693a6af8d.png';

  const anniversaryStore = useAnniversaryStore();
  const carrotBalance = computed(() => anniversaryStore.goldenTurnip);
  const myLotteryTickets = computed(() => anniversaryStore.ticketCount);
  const { currentDiscount, purchaseRemain, applyShopData } = useDiscountMallShop();
  const displayCurrentDiscount = computed(() => {
    if (currentDiscount.value == null) return '--';
    return (currentDiscount.value / 10).toFixed(1);
  });

  const syncShopFromAnniversaryInfo = () => {
    const info = anniversaryStore.info;
    if (!info) return;
    applyShopData({
      currentDiscount: info.currentDiscount,
      ticketCount: info.ticketCount,
      purchaseRemain: info.purchaseRemain,
    });
  };

  onMounted(async () => {
    if (!anniversaryStore.loaded) {
      try {
        await anniversaryStore.fetchInfo();
      } catch {
        // 首页未拉取到时，进入页补拉一次
      }
    }
    syncShopFromAnniversaryInfo();
  });

  interface GiftBubble {
    size: number;
    top: string;
    left: string;
    floatDelay: number;
  }

  /** 礼品盒周围漂浮问号气泡（最大 48px，原位轻微浮动） */
  const giftBubbles: GiftBubble[] = [
    { size: 48, top: '-6px', left: '60px', floatDelay: 0 },
    { size: 36, top: '62px', left: '20px', floatDelay: 0.35 },
    { size: 24, top: '132px', left: '30px', floatDelay: 0.7 },
    { size: 22, top: '138px', left: '185px', floatDelay: 1.05 },
    { size: 40, top: '68px', left: '200px', floatDelay: 1.4 },
  ];

  /** 顶栏：44px + 24px 导航行 */
  const HEADER_OFFSET = 44 + 24;
  const GIFT_BOX_TOP = 168;
  const giftSectionMarginTop = GIFT_BOX_TOP - HEADER_OFFSET;

  const filterCollapsed = ref(false);
  const selectedFilters = ref(createDefaultFilterState());
  const { categoryOptions } = useDiscountMallCategories();
  const { productList, initialLoading, loadingMore, hasMore, reloadList } = useDiscountMallList(selectedFilters);
  const { handleBuy, isProductBuying } = useDiscountMallPurchase({
    onPurchaseSuccess: async () => {
      await anniversaryStore.fetchInfo(true);
      syncShopFromAnniversaryInfo();
      await reloadList();
    },
  });
  const refreshingShop = ref(false);
  const isRefreshDisabled = computed(() => purchaseRemain.value >= 5);

  type DiscountAnimPhase = 'idle' | 'exit' | 'enter';
  const discountAnimPhase = ref<DiscountAnimPhase>('idle');

  const DISCOUNT_ANIM_EXIT_MS = 550;
  const DISCOUNT_ANIM_ENTER_MS = 550;

  const waitMs = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

  const filterGroups = computed<FilterGroup[]>(() =>
    FILTER_GROUPS.map((group) =>
      group.key === 'category' ? { ...group, options: categoryOptions.value } : { ...group, options: [...group.options] },
    ),
  );

  const router = useRouter();
  const { handleBack } = useAnniversarySubPageBack();

  const handleGoGetTickets = () => {
    router.push('/second-anniversary');
  };

  const handleGoRecharge = () => {
    window.navigateToPage('/recharge', {});
  };

  const isCategoryActive = (key: FilterGroupKey) => selectedFilters.value[key] === null;

  const isOptionActive = (key: FilterGroupKey, value: string) => selectedFilters.value[key] === value;

  const selectCategory = (key: FilterGroupKey) => {
    selectedFilters.value[key] = null;
  };

  const selectOption = (key: FilterGroupKey, value: string) => {
    selectedFilters.value[key] = value;
  };

  const toggleFilterCollapse = () => {
    filterCollapsed.value = !filterCollapsed.value;
  };

  const handleRefreshShop = async () => {
    if (refreshingShop.value || isRefreshDisabled.value) return;
    refreshingShop.value = true;

    try {
      discountAnimPhase.value = 'exit';
      await waitMs(DISCOUNT_ANIM_EXIT_MS);

      const res = await refreshAnniversaryShop();
      if (res?.data?.code === 1) {
        discountAnimPhase.value = 'idle';
        showToast(res.data.msg);
        return;
      }

      if (res?.data) {
        applyShopData(res.data);
      }
      await reloadList();
      await anniversaryStore.fetchInfo(true);
      syncShopFromAnniversaryInfo();

      discountAnimPhase.value = 'enter';
      await waitMs(DISCOUNT_ANIM_ENTER_MS);
      discountAnimPhase.value = 'idle';
      showToast(res.msg || '刷新成功');
    } catch (error) {
      discountAnimPhase.value = 'idle';
      const message = typeof error === 'string' ? error : '刷新失败，请稍后重试';
      showToast(message);
    } finally {
      refreshingShop.value = false;
    }
  };
</script>

<template>
  <div class="discount-mall-page" :style="{ backgroundImage: `url(${IMG_PAGE_BG})` }">
    <AnniversarySubPageHeader title="折扣商城" @back="handleBack" />

    <section class="discount-mall-gift" :style="{ marginTop: `${giftSectionMarginTop}px` }">
      <div class="discount-mall-gift__stage">
        <div class="discount-mall-gift__box" :style="{ backgroundImage: `url(${IMG_GIFT_BOX})` }">
          <div
            class="discount-mall-gift__discount"
            :class="{
              'discount-mall-gift__discount--exit': discountAnimPhase === 'exit',
              'discount-mall-gift__discount--enter': discountAnimPhase === 'enter',
            }"
          >
            <div class="discount-mall-gift__discount-inner">
              <span class="discount-mall-gift__num">{{ displayCurrentDiscount }}</span>
              <span class="折">折</span>
            </div>
          </div>
        </div>
        <img
          v-for="(bubble, index) in giftBubbles"
          :key="index"
          class="discount-mall-gift__bubble"
          :src="IMG_BUBBLE"
          alt=""
          :style="{
            width: `${bubble.size}px`,
            height: `${bubble.size}px`,
            top: bubble.top,
            left: bubble.left,
            '--float-delay': `${bubble.floatDelay}s`,
          }"
        />
      </div>
      <div class="discount-mall-refresh-wrap">
        <p class="discount-mall-refresh__quota"> 随机折扣可购买数量：{{ 5 - purchaseRemain }}部 </p>
        <button
          type="button"
          class="discount-mall-refresh"
          :class="{ 'discount-mall-refresh--loading': refreshingShop }"
          :disabled="refreshingShop || isRefreshDisabled"
          :style="{ backgroundImage: `url(${IMG_REFRESH_BTN})` }"
          @click="handleRefreshShop"
        >
          <img class="discount-mall-refresh__icon" :src="IMG_COUPON_ICON" alt="" />
          <span class="discount-mall-refresh__text">10抽奖券</span>
          <span class="discount-mall-refresh__text">立即刷新</span>
        </button>
      </div>

      <div class="discount-mall-balance">
        <div class="discount-mall-balance__item">
          <img class="discount-mall-balance__icon" :src="IMG_CARROT_ICON" alt="" />
          <span class="discount-mall-balance__text">金萝卜余额：{{ carrotBalance }}</span>
          <button type="button" class="去充值" @click="handleGoRecharge">去充值</button>
        </div>
        <div class="discount-mall-balance__item">
          <img class="discount-mall-balance__icon" :src="IMG_COUPON_ICON" alt="" />
          <span class="discount-mall-balance__text">我的抽奖券：{{ myLotteryTickets }}</span>
          <button type="button" class="去获取" @click="handleGoGetTickets">去获取</button>
        </div>
      </div>

      <div class="discount-mall-filters">
        <div
          v-for="(group, rowIndex) in filterGroups"
          v-show="!filterCollapsed || rowIndex === 0"
          :key="group.key"
          class="discount-mall-filters__row"
          :class="{ 'discount-mall-filters__row--sort': rowIndex === 0 }"
        >
          <div class="discount-mall-filters__options">
            <button
              type="button"
              class="discount-mall-filter-chip"
              :class="{ 'discount-mall-filter-chip--active': isCategoryActive(group.key) }"
              @click="selectCategory(group.key)"
            >
              {{ group.label }}
            </button>
            <button
              v-for="option in group.options"
              :key="option.value"
              type="button"
              class="discount-mall-filter-chip"
              :class="{ 'discount-mall-filter-chip--active': isOptionActive(group.key, option.value) }"
              @click="selectOption(group.key, option.value)"
            >
              {{ option.label }}
            </button>
          </div>
          <button v-if="rowIndex === 0" type="button" class="discount-mall-filters__toggle" @click="toggleFilterCollapse">
            <img class="discount-mall-filters__toggle-icon" :src="IMG_FILTER_ICON" alt="" />
            <span class="discount-mall-filters__toggle-text">{{ filterCollapsed ? '展开' : '收起' }}</span>
          </button>
        </div>
      </div>

      <div class="discount-mall-list">
        <template v-if="initialLoading">
          <DiscountMallListSkeleton />
        </template>
        <template v-else>
          <div v-if="productList.length" class="discount-mall-list__grid">
            <DiscountProductCard
              v-for="item in productList"
              :key="item.id"
              :product="item"
              :buying="isProductBuying(item.id)"
              @buy="handleBuy(item)"
            />
          </div>
        </template>
        <p v-if="loadingMore" class="discount-mall-list__footer">加载中...</p>
        <p v-else-if="!initialLoading && !hasMore && productList.length" class="discount-mall-list__footer">没有更多了</p>
        <p v-else-if="!initialLoading && !productList.length" class="discount-mall-list__footer">暂无广播剧</p>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
  @import '../styles/safe-bottom.scss';

  /* 原位轻柔上下浮动（百分比位移 + 多关键帧，避免抽搐感） */
  @keyframes discount-mall-moon-exit {
    0% {
      transform: scale(1);
      opacity: 1;
    }

    65% {
      transform: scale(0.42);
      opacity: 0.4;
    }

    100% {
      transform: scale(0.2);
      opacity: 0;
    }
  }

  @keyframes discount-mall-moon-enter {
    0% {
      transform: scale(0.2);
      opacity: 0;
    }

    35% {
      transform: scale(0.42);
      opacity: 0.4;
    }

    100% {
      transform: scale(1);
      opacity: 1;
    }
  }

  @keyframes discount-mall-bubble-float {
    0%,
    100% {
      transform: translate3d(0, 0, 0);
    }

    12.5% {
      transform: translate3d(0, -2.5%, 0);
    }

    25% {
      transform: translate3d(0, -5%, 0);
    }

    37.5% {
      transform: translate3d(0, -7%, 0);
    }

    50% {
      transform: translate3d(0, -8%, 0);
    }

    62.5% {
      transform: translate3d(0, -7%, 0);
    }

    75% {
      transform: translate3d(0, -5%, 0);
    }

    87.5% {
      transform: translate3d(0, -2.5%, 0);
    }
  }

  .discount-mall-page {
    @include anniversary-safe-bottom;

    box-sizing: border-box;
    width: 100%;
    min-height: 100vh;
    min-height: 100dvh;
    padding: 0 16px;
    background-color: #fffdf0;
    background-repeat: no-repeat;
    background-position: center top;
    background-size: 100% auto;
  }

  .discount-mall-gift {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    padding-bottom: 16px;
  }

  .discount-mall-gift__stage {
    position: relative;
    width: 280px;
    height: 197px;
    overflow: visible;
  }

  .discount-mall-gift__remain {
    margin: 8px 0 0;
    color: #8b6914;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 12px;
    font-weight: 500;
    line-height: normal;
  }

  .discount-mall-refresh-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 16px;
  }

  .discount-mall-refresh__quota {
    margin: 0 0 8px;
    color: #56351e;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 11px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    text-align: center;
    text-shadow: 0 0 1.9px #fcf5baa8;
  }

  .discount-mall-refresh {
    display: inline-flex;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    width: 214px;
    height: 44px;
    margin-top: 0;
    padding: 9px 20px;
    border: none;
    background-color: transparent;
    background-repeat: no-repeat;
    background-position: center;
    background-size: 100% 100%;
    cursor: pointer;

    &:active:not(:disabled) {
      opacity: 0.9;
    }

    &:disabled {
      opacity: 0.65;
      cursor: not-allowed;
    }

    &--loading {
      pointer-events: none;
    }
  }

  .discount-mall-refresh__icon {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    transform: rotate(-30deg);
    object-fit: contain;
  }

  .discount-mall-refresh__text {
    color: #518234;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 17px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
    white-space: nowrap;

    & + & {
      margin-left: 8px;
    }
  }

  .discount-mall-refresh__icon + .discount-mall-refresh__text {
    margin-left: 6px;
  }

  .discount-mall-balance {
    display: flex;
    align-items: center;
    align-self: stretch;
    justify-content: space-between;
    width: 100%;
    margin-top: 16px;
  }

  .discount-mall-balance__item {
    display: flex;
    flex-shrink: 0;
    align-items: center;
  }

  .discount-mall-balance__icon {
    flex-shrink: 0;
    width: 14px;
    height: 14px;
    object-fit: contain;
  }

  .discount-mall-balance__text {
    margin-left: 4px;
    color: #56351e;
    font-family: 'Source Han Sans SC', 'PingFang SC', sans-serif;
    font-size: 11px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    white-space: nowrap;
  }

  .去充值,
  .去获取 {
    flex-shrink: 0;
    margin-left: 8px;
    padding: 0;
    border: none;
    background: transparent;
    color: #669745;
    font-family: 'Source Han Sans SC', 'PingFang SC', sans-serif;
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    white-space: nowrap;
    cursor: pointer;

    &:active {
      opacity: 0.85;
    }
  }

  .discount-mall-filters {
    align-self: stretch;
    width: 100%;
    margin-top: 20px;
  }

  .discount-mall-filters__row {
    display: flex;
    align-items: center;
    margin-top: 12px;

    &:first-child {
      margin-top: 0;
    }

    &--sort {
      justify-content: space-between;
      gap: 8px;
    }
  }

  .discount-mall-filters__options {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 16px;
    min-width: 0;
  }

  .discount-mall-filters__row--sort .discount-mall-filters__options {
    flex: 1;
  }

  .discount-mall-filter-chip {
    flex-shrink: 0;
    padding: 2px 0;
    border: none;
    background: transparent;
    color: #56351e;
    font-family: 'Source Han Sans SC', 'PingFang SC', sans-serif;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    white-space: nowrap;
    cursor: pointer;

    &--active {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 2px 12px;
      border-radius: 30px;
      background: #fce7a4;
      color: #b18814;
      font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
      font-weight: 500;
    }

    &:active {
      opacity: 0.88;
    }
  }

  .discount-mall-filters__toggle {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    padding: 4px 8px;
    border: 0.4px solid #f3ebde;
    border-radius: 36px;
    background: #fff;
    gap: 3px;
    cursor: pointer;

    &:active {
      opacity: 0.9;
    }
  }

  .discount-mall-filters__toggle-icon {
    flex-shrink: 0;
    width: 11px;
    height: 11px;
    object-fit: contain;
  }

  .discount-mall-filters__toggle-text {
    color: #56351e;
    font-family: 'Source Han Sans SC', 'PingFang SC', sans-serif;
    font-size: 11px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    white-space: nowrap;
  }

  .discount-mall-list {
    align-self: stretch;
    width: 100%;
    margin-top: 16px;
  }

  .discount-mall-list__grid {
    display: grid;
    grid-template-columns: repeat(2, 162px);
    justify-content: space-between;
    gap: 16px;
  }

  .discount-mall-list__footer {
    margin: 12px 0 0;
    color: #a6a7af;
    font-family: 'Source Han Sans SC', 'PingFang SC', sans-serif;
    font-size: 12px;
    font-weight: 400;
    line-height: normal;
    text-align: center;
  }

  .discount-mall-gift__bubble {
    position: absolute;
    z-index: 2;
    max-width: 48px;
    max-height: 48px;
    transform: translate3d(0, 0, 0);
    backface-visibility: hidden;
    animation: discount-mall-bubble-float 3.2s ease-in-out infinite;
    animation-delay: var(--float-delay, 0s);
    pointer-events: none;
    object-fit: contain;
  }

  .discount-mall-gift__box {
    position: relative;
    z-index: 0;
    flex-shrink: 0;
    width: 163px;
    height: 197px;
    margin: 0 auto;
    background-repeat: no-repeat;
    background-position: center;
    background-size: 100% 100%;
  }

  .discount-mall-gift__discount {
    display: flex;
    position: absolute;
    z-index: 1;
    box-sizing: border-box;
    align-items: baseline;
    justify-content: center;
    padding: 68px 55.11px 69px 46.89px;
    inset: 0;
    pointer-events: none;
  }

  .discount-mall-gift__discount-inner {
    display: flex;
    align-items: baseline;
    justify-content: center;
    transform-origin: center center;
    will-change: transform, opacity;
  }

  .discount-mall-gift__discount--exit .discount-mall-gift__discount-inner {
    animation: discount-mall-moon-exit 0.55s ease-in forwards;
  }

  .discount-mall-gift__discount--enter .discount-mall-gift__discount-inner {
    animation: discount-mall-moon-enter 0.55s ease-out forwards;
  }

  .discount-mall-gift__num {
    color: #518234;
    -webkit-text-stroke-width: 1px;
    -webkit-text-stroke-color: #fff;
    paint-order: stroke fill;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 40px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
  }

  .折 {
    color: #518234;
    -webkit-text-stroke-width: 1px;
    -webkit-text-stroke-color: #fff;
    paint-order: stroke fill;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 13px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
  }
</style>
