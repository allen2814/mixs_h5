<script setup lang="ts">
  import { IMG_LEVEL_REWARD_CLAIM, IMG_LEVEL_REWARD_LOCK, IMG_LEVEL_REWARD_PANEL_BG, IMG_RULES_CLOSE } from '../constants/images';
  import type { LevelRewardItem } from '../types';

  defineProps<{
    show: boolean;
    level: number;
    isMaxLevel: boolean;
    expToNextLevel: number;
    levelRewardList: LevelRewardItem[];
  }>();

  const emit = defineEmits<{
    'update:show': [value: boolean];
    claim: [];
  }>();
</script>

<template>
  <van-popup
    :show="show"
    position="bottom"
    class="level-reward-popup-wrap"
    :overlay-style="{ background: 'rgba(0, 0, 0, 0.65)' }"
    :style="{ background: 'transparent', overflow: 'visible' }"
    :close-on-click-overlay="true"
    :lock-scroll="true"
    @update:show="emit('update:show', $event)"
  >
    <div class="level-reward-popup">
      <button type="button" class="level-reward-popup__close" aria-label="关闭" @click="emit('update:show', false)">
        <img class="level-reward-popup__close-img" :src="IMG_RULES_CLOSE" alt="" />
      </button>
      <div class="level-reward-popup__panel" :style="{ backgroundImage: `url(${IMG_LEVEL_REWARD_PANEL_BG})` }">
        <ul class="level-reward-list">
          <li
            v-for="item in levelRewardList"
            :key="item.level"
            class="level-reward-card"
            :class="{
              'level-reward-card--current': item.level === level && !isMaxLevel,
              'level-reward-card--current-max': item.level === level && isMaxLevel,
              'level-reward-card--locked': item.level > level,
            }"
          >
            <template v-if="item.level === level && !isMaxLevel">
              <div class="level-reward-card__gradient">
                <p v-if="expToNextLevel > 0" class="level-reward-card__exp-tip">还差 {{ expToNextLevel }} 经验可升至下一级</p>
                <div class="level-reward-card__inner">
                  <div class="level-reward-card__body">
                    <img class="level-reward-card__icon" :src="item.icon" alt="" />
                    <div class="level-reward-card__text">
                      <p class="level-reward-card__title">{{ item.level }}级 {{ item.label }}</p>
                      <p class="level-reward-card__desc">
                        <span class="解锁">解锁</span>
                        <span class="level-reward-highlight">{{ item.desc.highlight }}</span>
                        <span class="level-reward-suffix">{{ item.desc.suffix }}</span>
                      </p>
                    </div>
                    <button type="button" class="level-reward-card__claim" aria-label="领奖" @click="emit('claim')">
                      <img class="level-reward-card__claim-img" :src="IMG_LEVEL_REWARD_CLAIM" alt="" />
                    </button>
                  </div>
                </div>
              </div>
            </template>
            <template v-else-if="item.level === level && isMaxLevel">
              <div class="level-reward-card__body">
                <img class="level-reward-card__icon" :src="item.icon" alt="" />
                <div class="level-reward-card__text">
                  <p class="level-reward-card__title">{{ item.level }}级 {{ item.label }}</p>
                  <p class="level-reward-card__desc">
                    <span class="解锁">解锁</span>
                    <span class="level-reward-highlight">{{ item.desc.highlight }}</span>
                    <span class="level-reward-suffix">{{ item.desc.suffix }}</span>
                  </p>
                </div>
                <button type="button" class="level-reward-card__claim" aria-label="领奖" @click="emit('claim')">
                  <img class="level-reward-card__claim-img" :src="IMG_LEVEL_REWARD_CLAIM" alt="" />
                </button>
              </div>
            </template>
            <template v-else>
              <div class="level-reward-card__body">
                <img class="level-reward-card__icon" :src="item.icon" alt="" />
                <div class="level-reward-card__text">
                  <p class="level-reward-card__title">{{ item.level }}级 {{ item.label }}</p>
                  <p class="level-reward-card__desc">
                    <span class="解锁">解锁</span>
                    <span class="level-reward-highlight">{{ item.desc.highlight }}</span>
                    <span class="level-reward-suffix">{{ item.desc.suffix }}</span>
                  </p>
                </div>
              </div>
              <div v-if="item.level > level" class="level-reward-card__lock-mask" aria-hidden="true">
                <img class="level-reward-card__lock-icon" :src="IMG_LEVEL_REWARD_LOCK" alt="" />
              </div>
            </template>
          </li>
        </ul>
      </div>
    </div>
  </van-popup>
</template>
