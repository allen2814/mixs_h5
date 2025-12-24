<script lang="ts" setup>
  import { ref, onMounted } from 'vue';
  import { useRouter, useRoute } from 'vue-router';
  import { getOrderById } from './data';
  import { showToast } from 'vant';

  const router = useRouter();
  const route = useRoute();
  const orderId = Number(route.params.id);
  const order = ref<any>(null);
  const loading = ref(false);

  const statusMap: Record<string, string> = {
    pending: '待支付',
    paid: '已支付',
    shipped: '已发货',
    completed: '已完成',
    failed: '交易失败',
    cancelled: '已取消',
  };

  const statusColorMap: Record<string, string> = {
    pending: '#ff9800',
    paid: '#4caf50',
    shipped: '#2196f3',
    completed: '#4caf50',
    failed: '#f44336',
    cancelled: '#999',
  };

  const loadOrderDetail = () => {
    loading.value = true;

    // 模拟异步加载
    setTimeout(() => {
      const data = getOrderById(orderId);
      if (data) {
        order.value = data;
      } else {
        showToast('订单不存在');
        router.back();
      }
      loading.value = false;
    }, 300);
  };

  onMounted(() => {
    loadOrderDetail();
  });
</script>

<template>
  <div class="review-shopping-order-detail">
    <van-nav-bar title="订单详情" left-arrow @click-left="router.back()" fixed placeholder />

    <van-loading v-if="loading" vertical>加载中...</van-loading>

    <div v-else-if="order" class="order-detail-content">
      <!-- 订单状态 -->
      <div class="order-status-card">
        <div class="status-icon">
          <van-icon v-if="order.status === 'paid' || order.status === 'completed'" name="success" size="48" color="#4caf50" />
          <van-icon v-else-if="order.status === 'failed'" name="close" size="48" color="#f44336" />
          <van-icon v-else name="clock-o" size="48" color="#ff9800" />
        </div>
        <div class="status-text" :style="{ color: statusColorMap[order.status] || '#999' }">
          {{ order.statusText || statusMap[order.status] || order.status }}
        </div>
        <div v-if="order.orderNo" class="order-no">订单号：{{ order.orderNo }}</div>
      </div>

      <!-- 收货信息 -->
      <div class="section receiver-section">
        <h3 class="section-title">收货信息</h3>
        <van-cell-group inset>
          <van-cell title="姓名" :value="order.receiver?.name || ''" />
          <van-cell title="手机号" :value="order.receiver?.phone || ''" />
          <van-cell title="地址" :value="order.receiver?.address || ''" />
        </van-cell-group>
      </div>

      <!-- 商品信息 -->
      <div class="section products-section">
        <h3 class="section-title">商品信息</h3>
        <div v-if="order.products && order.products.length > 0" class="products-list">
          <div v-for="(item, index) in order.products" :key="index" class="product-item">
            <img :src="item.image" :alt="item.name" />
            <div class="product-details">
              <h4>{{ item.name }}</h4>
              <p v-if="item.style?.name">{{ item.style.name }}</p>
              <div class="product-meta">
                <span class="price">¥{{ item.price }}</span>
                <span class="quantity">x{{ item.quantity }}</span>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="empty-products">
          <span>暂无商品订单</span>
        </div>
      </div>

      <!-- 订单信息 -->
      <div class="section order-info-section">
        <h3 class="section-title">订单信息</h3>
        <van-cell-group inset>
          <van-cell title="创建时间" :value="order.createTime || ''" />
          <van-cell v-if="order.payTime" title="支付时间" :value="order.payTime" />
          <van-cell v-if="order.paymentMethod" title="支付方式" :value="order.paymentMethod === 'alipay' ? '支付宝支付' : '微信支付'" />
        </van-cell-group>
      </div>

      <!-- 价格明细 -->
      <div class="section price-section">
        <div class="price-item">
          <span>商品总额</span>
          <span>¥{{ order.totalPrice }}</span>
        </div>
        <div class="price-item total">
          <span>合计</span>
          <span class="total-price">¥{{ order.totalPrice }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .review-shopping-order-detail {
    min-height: 100vh;
    background: #f5f5f5;
    padding-bottom: 20px;

    .order-detail-content {
      .order-status-card {
        background: linear-gradient(135deg, #fff5f7 0%, #ffffff 100%);
        padding: 40px 20px;
        text-align: center;
        margin-bottom: 12px;

        .status-icon {
          margin-bottom: 16px;
        }

        .status-text {
          font-size: 20px;
          font-weight: 500;
          margin-bottom: 8px;
        }

        .order-no {
          font-size: 14px;
          color: #999;
        }
      }

      .section {
        margin-bottom: 12px;

        .section-title {
          padding: 16px 16px 12px;
          margin: 0;
          font-size: 16px;
          font-weight: 500;
          color: #333;
        }

        &.receiver-section,
        &.products-section,
        &.order-info-section {
          background: #fff;
          padding-bottom: 16px;

          .products-list {
            padding: 0 16px;

            .product-item {
              display: flex;
              gap: 12px;
              padding: 12px 0;
              border-bottom: 1px solid #f0f0f0;

              &:last-child {
                border-bottom: none;
              }

              img {
                width: 100px;
                height: 100px;
                border-radius: 8px;
                object-fit: cover;
              }

              .product-details {
                flex: 1;
                display: flex;
                flex-direction: column;
                justify-content: space-between;

                h4 {
                  margin: 0 0 8px 0;
                  font-size: 16px;
                  font-weight: 500;
                  color: #333;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  display: -webkit-box;
                  -webkit-line-clamp: 2;
                  -webkit-box-orient: vertical;
                }

                p {
                  margin: 0 0 8px 0;
                  font-size: 14px;
                  color: #999;
                }

                .product-meta {
                  display: flex;
                  justify-content: space-between;
                  align-items: center;

                  .price {
                    font-size: 18px;
                    font-weight: bold;
                    color: #ff6b9d;
                  }

                  .quantity {
                    font-size: 14px;
                    color: #999;
                  }
                }
              }
            }

            .empty-products {
              padding: 40px 0;
              text-align: center;
              color: #999;
              font-size: 14px;
            }
          }
        }

        &.price-section {
          background: #fff;
          padding: 16px;

          .price-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 8px 0;
            font-size: 14px;
            color: #666;

            &.total {
              margin-top: 8px;
              padding-top: 16px;
              border-top: 1px solid #f0f0f0;
              font-size: 16px;
              font-weight: 500;
              color: #333;

              .total-price {
                font-size: 20px;
                font-weight: bold;
                color: #ff6b9d;
              }
            }
          }
        }
      }
    }
  }
</style>
