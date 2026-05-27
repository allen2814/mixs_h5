<script setup lang="ts" name="SecondAnniversaryPage">
  import 'vant/es/pull-refresh/style/index';
  import 'vant/es/popup/style/index';

  import AnniversaryMain from './components/AnniversaryMain.vue';
  import LevelRewardPopup from './components/LevelRewardPopup.vue';
  import RulesPopup from './components/RulesPopup.vue';
  import { useSecondAnniversary } from './composables/useSecondAnniversary';

  const {
    refreshing,
    showRulesPopup,
    showLevelRewardPopup,
    pullRefreshDisabled,
    onRefresh,
    pageBg,
    activeTaskTab,
    level,
    levelLabel,
    progressPercent,
    visibleExpStars,
    flowerImgPrev,
    flowerImgCurrent,
    isFlowerStageAnimating,
    getExpStarStyle,
    collectExpStar,
    quickActions,
    handleQuickAction,
    taskCardBg,
    currentTasks,
    isTaskBtnDisabled,
    getTaskBtnImg,
    handleTask,
    levelRewardList,
    levelRewardExpToNextLevel,
    prizeUserLoading,
    claimLoading,
    handleClaimLevelReward,
  } = useSecondAnniversary();
</script>

<template>
  <van-pull-refresh v-model="refreshing" class="pull-refresh" :disabled="pullRefreshDisabled" @refresh="onRefresh">
    <AnniversaryMain
      v-model:active-task-tab="activeTaskTab"
      :page-bg="pageBg"
      :level="level"
      :level-label="levelLabel"
      :progress-percent="progressPercent"
      :visible-exp-stars="visibleExpStars"
      :flower-img-prev="flowerImgPrev"
      :flower-img-current="flowerImgCurrent"
      :is-flower-stage-animating="isFlowerStageAnimating"
      :get-exp-star-style="getExpStarStyle"
      :quick-actions="quickActions"
      :task-card-bg="taskCardBg"
      :current-tasks="currentTasks"
      :is-task-btn-disabled="isTaskBtnDisabled"
      :get-task-btn-img="getTaskBtnImg"
      @open-rules="showRulesPopup = true"
      @collect-star="collectExpStar"
      @quick-action="handleQuickAction"
      @task-click="handleTask"
    />
  </van-pull-refresh>

  <RulesPopup v-model:show="showRulesPopup" />

  <LevelRewardPopup
    v-model:show="showLevelRewardPopup"
    :loading="prizeUserLoading"
    :claim-loading="claimLoading"
    :exp-to-next-level="levelRewardExpToNextLevel"
    :level-reward-list="levelRewardList"
    @claim="handleClaimLevelReward"
  />
</template>

<style lang="scss" src="./styles/page-scoped.scss"></style>
<style lang="scss" src="./styles/popup-global.scss"></style>
