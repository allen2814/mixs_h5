<script setup lang="ts">
  withDefaults(
    defineProps<{
      count?: number;
    }>(),
    { count: 6 },
  );
</script>

<template>
  <div class="discount-mall-skeleton" aria-busy="true" aria-label="广播剧列表加载中">
    <article v-for="n in count" :key="n" class="discount-mall-skeleton__card">
      <div class="discount-mall-skeleton__cover"></div>
      <div class="discount-mall-skeleton__body">
        <div class="discount-mall-skeleton__line discount-mall-skeleton__line--title"></div>
        <div class="discount-mall-skeleton__line discount-mall-skeleton__line--cast"></div>
        <div class="discount-mall-skeleton__line discount-mall-skeleton__line--price"></div>
        <div class="discount-mall-skeleton__btn"></div>
      </div>
    </article>
  </div>
</template>

<style lang="scss" scoped>
  @keyframes discount-mall-skeleton-shimmer {
    0% {
      background-position: 100% 0;
    }

    100% {
      background-position: -100% 0;
    }
  }

  .discount-mall-skeleton {
    display: grid;
    grid-template-columns: repeat(2, 162px);
    justify-content: space-between;
    gap: 16px;
  }

  .discount-mall-skeleton__card {
    box-sizing: border-box;
    width: 162px;
    height: 261px;
    overflow: hidden;
    border: 1px solid #fce7a4;
    border-radius: 6px;
    background: #fff;
  }

  .discount-mall-skeleton__cover {
    width: 162px;
    height: 162px;
    animation: discount-mall-skeleton-shimmer 1.2s ease-in-out infinite;
    background: linear-gradient(90deg, #f3e6b8 25%, #faf3d4 50%, #f3e6b8 75%);
    background-size: 200% 100%;
  }

  .discount-mall-skeleton__body {
    display: flex;
    flex-direction: column;
    padding: 8px;
    gap: 8px;
  }

  .discount-mall-skeleton__line {
    height: 12px;
    animation: discount-mall-skeleton-shimmer 1.2s ease-in-out infinite;
    border-radius: 4px;
    background: linear-gradient(90deg, #f3e6b8 25%, #faf3d4 50%, #f3e6b8 75%);
    background-size: 200% 100%;

    &--title {
      width: 75%;
      height: 14px;
    }

    &--cast {
      width: 55%;
    }

    &--price {
      width: 65%;
    }
  }

  .discount-mall-skeleton__btn {
    width: 86px;
    height: 23px;
    margin: 4px auto 0;
    animation: discount-mall-skeleton-shimmer 1.2s ease-in-out infinite;
    border-radius: 12px;
    background: linear-gradient(90deg, #f3e6b8 25%, #faf3d4 50%, #f3e6b8 75%);
    background-size: 200% 100%;
  }
</style>
