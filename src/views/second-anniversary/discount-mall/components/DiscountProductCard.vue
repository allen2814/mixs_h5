<script setup lang="ts">
  import { computed } from 'vue';
  import type { DiscountProduct } from '../types/product';

  const props = defineProps<{
    product: DiscountProduct;
    buying?: boolean;
  }>();

  const emit = defineEmits<{
    buy: [];
  }>();

  const IMG_CARROT_GOLD =
    'https://oss-api-audio.zuidie.net/h5/anniversary2x/c77976f0c404de988e933cfbda7c9a0d/c9348aed0b5b7cd531a555ba647434ec.png';
  const IMG_CARROT_GRAY =
    'https://oss-api-audio.zuidie.net/h5/anniversary2x/a79d7ecbbd448359e856f6a0985c429d/bddd1ab32d9324f2c0ba06b3caa4ed37.png';
  const IMG_BUY_BTN =
    'https://oss-api-audio.zuidie.net/h5/anniversary2x/b814111f255d69ac0b43b02b9d02c96a/59cd092343151f6244901d4241145094.png';
  const IMG_BUYOUT_BTN =
    'https://oss-api-audio.zuidie.net/h5/anniversary2x/3f3b2d38d8dd7c4c07e8a48d7d225eb0/3366dbb6de8529749dac2e5dc01173fd.png';

  const buyBtnImage = computed(() => (props.product.isBuyout ? IMG_BUYOUT_BTN : IMG_BUY_BTN));
  const isBuyDisabled = computed(() => props.buying || props.product.isBuyout);
</script>

<template>
  <article class="discount-product-card">
    <img v-if="product.cover" class="discount-product-card__cover" :src="product.cover" alt="" loading="lazy" />
    <div v-else class="discount-product-card__cover discount-product-card__cover--empty"></div>
    <div class="discount-product-card__body">
      <h3 class="discount-product-card__title">{{ product.title }}</h3>
      <p class="discount-product-card__cast">{{ product.cv_nicknames }}</p>
      <div class="discount-product-card__prices">
        <span class="discount-product-card__discount">
          折扣价：{{ product.discountPrice }}
          <img class="discount-product-card__carrot" :src="IMG_CARROT_GOLD" alt="" />
        </span>
        <span class="discount-product-card__original">
          <span class="discount-product-card__original-text">原价：{{ product.originalPrice }}</span>
          <img class="discount-product-card__carrot discount-product-card__carrot--gray" :src="IMG_CARROT_GRAY" alt="" />
        </span>
      </div>
      <button
        type="button"
        class="discount-product-card__buy"
        :class="{
          'discount-product-card__buy--disabled': buying,
          'discount-product-card__buy--buyout': product.isBuyout,
        }"
        :style="{ backgroundImage: `url(${buyBtnImage})` }"
        :disabled="isBuyDisabled"
        @click="emit('buy')"
      >
        <span class="sr-only">{{ product.isBuyout ? '已买断' : '立即购买' }}</span>
      </button>
    </div>
  </article>
</template>

<style lang="scss" scoped>
  .discount-product-card {
    box-sizing: border-box;
    flex-shrink: 0;
    width: 162px;
    height: 261px;
    overflow: hidden;
    border: 1px solid #fce7a4;
    border-radius: 6px;
    background: #fff;
  }

  .discount-product-card__cover {
    display: block;
    width: 162px;
    height: 162px;
    border-radius: 6px 6px 0 0;
    object-fit: cover;

    &--empty {
      background-color: #f5f0e0;
    }
  }

  .discount-product-card__body {
    padding: 4px 8px 4px 4px;
  }

  .discount-product-card__title {
    margin: 0;
    overflow: hidden;
    color: #2c2c3c;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .discount-product-card__cast {
    margin: 0;
    color: #a6a7af;
    font-family: 'Source Han Sans SC', 'PingFang SC', sans-serif;
    font-size: 11px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
  }

  .discount-product-card__prices {
    display: flex;
    box-sizing: border-box;
    flex-wrap: nowrap;
    align-items: center;
    max-width: 100%;
    margin-top: 4px;
    white-space: nowrap;
  }

  .discount-product-card__discount {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    color: #ff5730;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    white-space: nowrap;
  }

  .discount-product-card__original {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    margin-left: 5px;
    white-space: nowrap;
  }

  .discount-product-card__original-text {
    color: #a0a5b6;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 9px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    text-decoration-line: line-through;
  }

  .discount-product-card__carrot {
    flex-shrink: 0;
    width: 12px;
    height: 12px;
    margin-left: 1px;
    object-fit: contain;
  }

  .discount-product-card__buy {
    display: block;
    width: 86px;
    height: 23px;
    margin: 4px auto;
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
    &:disabled:not(.discount-product-card__buy--buyout) {
      opacity: 0.55;
      cursor: not-allowed;
    }

    &--buyout,
    &--buyout:disabled {
      opacity: 1;
      cursor: default;
    }
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    border: 0;
    white-space: nowrap;
  }
</style>
