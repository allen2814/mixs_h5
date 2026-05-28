<script setup lang="ts">
  import { IMG_EXP_STAR } from '../constants/images';
  import type { ExpStarItem } from '../types';

  defineProps<{
    visibleExpStars: ExpStarItem[];
    flowerImgPrev: string | null;
    flowerImgCurrent: string;
    isFlowerStageAnimating: boolean;
    getExpStarStyle: (star: ExpStarItem) => Record<string, string>;
  }>();

  const emit = defineEmits<{
    collectStar: [star: ExpStarItem];
  }>();
</script>

<template>
  <div class="garden-box">
    <div class="garden-box__stars">
      <button
        v-for="star in visibleExpStars"
        :key="star.taskId"
        type="button"
        class="exp-star"
        :class="{ 'exp-star--collecting': star.collecting }"
        :style="getExpStarStyle(star)"
        :aria-label="`领取${star.exp}经验`"
        @click="emit('collectStar', star)"
      >
        <img class="exp-star__img" :src="IMG_EXP_STAR" alt="" />
        <span class="exp-star__value">{{ star.exp }}</span>
      </button>
    </div>
    <div class="garden-box__flower-wrap">
      <img v-if="flowerImgPrev" class="garden-box__flower-img garden-box__flower-img--leave" :src="flowerImgPrev" alt="" />
      <img
        class="garden-box__flower-img"
        :class="{ 'garden-box__flower-img--enter': isFlowerStageAnimating }"
        :src="flowerImgCurrent"
        alt=""
      />
    </div>
  </div>
</template>
