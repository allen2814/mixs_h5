<template>
  <van-popup
    :show="show"
    @update:show="handleUpdateShow"
    position="center"
    :style="{ width: '100%', height: '100%', background: '#fff' }"
    class="wechat-guide-popup"
  >
    <div class="guide-content">
      <!-- 图标和箭头 -->
      <div class="icon-section">
        <div class="arrow-indicator">
          <div class="arrow"></div>
          <span class="arrow-text">点击此处</span>
        </div>
      </div>

      <!-- 操作步骤 -->
      <div class="steps-section">
        <div class="step-item">
          <div class="step-number">1</div>
          <div class="step-content">
            <div class="step-title">点击右上角</div>
            <div class="step-desc">找到微信右上角的"..."按钮</div>
          </div>
        </div>
        <div class="step-item">
          <div class="step-number">2</div>
          <div class="step-content">
            <div class="step-title">选择浏览器打开</div>
            <div class="step-desc">在弹出的菜单中选择"在浏览器中打开"</div>
          </div>
        </div>
      </div>
    </div>
  </van-popup>
</template>

<script setup lang="ts">
  interface Props {
    show: boolean;
  }

  interface Emits {
    (e: 'update:show', value: boolean): void;
  }

  const props = defineProps<Props>();
  const emit = defineEmits<Emits>();

  const handleUpdateShow = (val: boolean) => {
    emit('update:show', val);
  };
</script>

<style scoped lang="scss">
  .wechat-guide-popup {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }

  .guide-content {
    height: 100%;
    padding: 0 20px;
    text-align: center;
  }

  .icon-section {
    position: relative;
    margin-bottom: 30px;
  }

  .arrow-indicator {
    position: absolute;
    top: -20px;
    right: 10px;
    text-align: center;
  }

  .arrow {
    width: 0;
    height: 0;
    border-left: 15px solid #ff6b6b;
    border-top: 10px solid transparent;
    border-bottom: 10px solid transparent;
    margin: 0 auto 5px;
    animation: bounce 2s infinite;
  }

  .arrow-text {
    font-size: 12px;
    color: #ff6b6b;
    font-weight: bold;
  }

  @keyframes bounce {
    0%,
    20%,
    50%,
    80%,
    100% {
      transform: translateX(0);
    }
    40% {
      transform: translateX(-5px);
    }
    60% {
      transform: translateX(-3px);
    }
  }

  .steps-section {
    margin-bottom: 30px;
  }

  .step-item {
    display: flex;
    align-items: center;
    margin-bottom: 20px;
    text-align: left;
  }

  .step-number {
    width: 30px;
    height: 30px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    margin-right: 15px;
    flex-shrink: 0;
  }

  .step-content {
    flex: 1;
  }

  .step-title {
    font-size: 16px;
    font-weight: bold;
    color: #333;
    margin-bottom: 5px;
  }

  .step-desc {
    font-size: 14px;
    color: #666;
    line-height: 1.4;
  }

  // 响应式设计
  @media (max-width: 480px) {
    .guide-content {
      padding: 30px 20px;
    }

    .title {
      font-size: 20px;
    }

    .description {
      font-size: 14px;
    }

    .main-icon {
      font-size: 50px;
    }

    .icon-wrapper {
      padding: 25px;
    }
  }
</style>
