<script setup lang="ts">
  const IMG_BACK = 'https://oss-api-audio.zuidie.net/h5/search/e0f397d570e632d9678d67d614085ef4.png';

  defineProps<{
    title: string;
  }>();

  const emit = defineEmits<{
    back: [];
  }>();
</script>

<template>
  <header class="anniversary-sub-header">
    <div class="anniversary-sub-header__bar">
      <button type="button" class="anniversary-sub-header__back" aria-label="返回" @click="emit('back')">
        <img class="anniversary-sub-header__back-img" :src="IMG_BACK" alt="" />
      </button>
      <h1 class="anniversary-sub-header__title">{{ title }}</h1>
    </div>
  </header>
</template>

<style lang="scss" scoped>
  .anniversary-sub-header {
    padding-top: 44px;
  }

  .anniversary-sub-header__bar {
    display: flex;
    position: relative;
    align-items: center;
    height: 24px;
    padding: 0 12px;
  }

  .anniversary-sub-header__back {
    position: relative;
    z-index: 1;
    flex-shrink: 0;
    width: 24px;
    height: 24px;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;

    &:active {
      opacity: 0.88;
    }
  }

  .anniversary-sub-header__back-img {
    display: block;
    width: 24px;
    height: 24px;
    object-fit: contain;
  }

  .anniversary-sub-header__title {
    position: absolute;
    top: 50%;
    left: 50%;
    margin: 0;
    transform: translate(-50%, -50%);
    color: #2c2c3c;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 17px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
    white-space: nowrap;
  }
</style>
