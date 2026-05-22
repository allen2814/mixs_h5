<script setup lang="ts">
  import { IMG_PROGRESS_BG, IMG_STAR } from '../constants/images';

  defineProps<{
    level: number;
    levelLabel: string;
    progressPercent: number;
  }>();
</script>

<template>
  <div class="progress-section">
    <div class="progress-box">
      <div class="progress-box__star">
        <img class="progress-box__star-img" :src="IMG_STAR" alt="" />
        <span class="progress-box__level">Lv.{{ level }}</span>
      </div>

      <div class="progress-bar">
        <img class="progress-bar__bg" :src="IMG_PROGRESS_BG" alt="" />
        <div class="progress-bar__fill" :style="{ width: `${progressPercent}%` }"></div>
        <span class="progress-bar__label 初始播种">{{ levelLabel }}</span>
      </div>
    </div>
  </div>
</template>
