<script setup lang="ts">
  import { IMG_RULES_CLOSE, IMG_RULES_CONTENT, IMG_RULES_PANEL_BG, IMG_RULES_TITLE } from '../constants/images';

  defineProps<{
    show: boolean;
  }>();

  const emit = defineEmits<{
    'update:show': [value: boolean];
  }>();
</script>

<template>
  <van-popup
    :show="show"
    position="center"
    class="rules-popup-wrap"
    :overlay-style="{ background: 'rgba(0, 0, 0, 0.65)' }"
    :style="{ background: 'transparent', overflow: 'visible' }"
    :close-on-click-overlay="true"
    :lock-scroll="true"
    @update:show="emit('update:show', $event)"
  >
    <div class="rules-popup">
      <div class="rules-popup__panel" :style="{ backgroundImage: `url(${IMG_RULES_PANEL_BG})` }">
        <img class="rules-popup__title" :src="IMG_RULES_TITLE" alt="活动规则" />
        <div class="rules-popup__scroll">
          <img class="rules-popup__content" :src="IMG_RULES_CONTENT" alt="" />
        </div>
      </div>
      <button type="button" class="rules-popup__close" aria-label="关闭" @click="emit('update:show', false)">
        <img class="rules-popup__close-img" :src="IMG_RULES_CLOSE" alt="" />
      </button>
    </div>
  </van-popup>
</template>
