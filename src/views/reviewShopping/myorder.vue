<script lang="ts" setup>
  import { useRouter } from 'vue-router';

  const router = useRouter();
</script>

<template>
  <div class="review-shopping-myorder">
    <van-nav-bar title="兔U谷 我的订单" left-arrow @click-left="router.back()" fixed placeholder />

    <div class="empty-state">
      <div class="empty-content">
        <div class="empty-icon">
          <van-icon name="orders-o" size="80" color="#d0d0d0" />
        </div>
        <div class="empty-text">
          <h3>暂无订单信息</h3>
          <p>您还没有任何订单，快去选购心仪的手办吧~</p>
        </div>
        <van-button type="primary" round block @click="router.push('/review-shopping')">
          去逛逛
        </van-button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .review-shopping-myorder {
    min-height: 100vh;
    background: linear-gradient(180deg, #fff5f7 0%, #ffffff 100%);

    .empty-state {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: calc(100vh - 100px);
      padding: 40px 20px;

      .empty-content {
        text-align: center;
        width: 100%;
        max-width: 400px;

        .empty-icon {
          margin-bottom: 24px;
          animation: float 3s ease-in-out infinite;
        }

        .empty-text {
          margin-bottom: 40px;

          h3 {
            font-size: 20px;
            font-weight: 500;
            color: #333;
            margin: 0 0 12px 0;
          }

          p {
            font-size: 14px;
            color: #999;
            margin: 0;
            line-height: 1.6;
          }
        }

        .van-button {
          max-width: 200px;
          margin: 0 auto;
          background: linear-gradient(135deg, #ff6b9d 0%, #ff8fab 100%);
          border: none;
          height: 44px;
        }
      }
    }
  }

  @keyframes float {
    0%,
    100% {
      transform: translateY(0);
    }

    50% {
      transform: translateY(-10px);
    }
  }
</style>
