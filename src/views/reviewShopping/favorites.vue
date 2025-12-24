<script lang="ts" setup>
  import { ref, onMounted } from 'vue';
  import { useRouter } from 'vue-router';
  import { getFavorites, removeFromFavorites } from './data';
  import { showToast, showDialog } from 'vant';

  const router = useRouter();
  const favorites = ref<any[]>([]);
  const loading = ref(false);
  const empty = ref(false);

  const loadFavorites = () => {
    loading.value = true;
    setTimeout(() => {
      favorites.value = getFavorites();
      empty.value = favorites.value.length === 0;
      loading.value = false;
    }, 300);
  };

  const goToDetail = (id: number) => {
    router.push(`/review-shopping/detail/${id}`);
  };

  const handleRemove = (productId: number) => {
    showDialog({
      title: '确认取消收藏',
      message: '确定要取消收藏这个商品吗？',
    })
      .then(() => {
        if (removeFromFavorites(productId)) {
          showToast('已取消收藏');
          loadFavorites();
        } else {
          showToast('取消收藏失败');
        }
      })
      .catch(() => {
        // 取消
      });
  };

  onMounted(() => {
    loadFavorites();
  });
</script>

<template>
  <div class="review-shopping-favorites">
    <van-nav-bar title="我的收藏" left-arrow @click-left="router.back()" fixed placeholder />

    <van-loading v-if="loading" vertical>加载中...</van-loading>

    <div v-else-if="empty" class="empty-state">
      <van-empty description="暂无收藏商品">
        <van-button type="primary" round @click="router.push('/review-shopping')">去逛逛</van-button>
      </van-empty>
    </div>

    <div v-else class="favorites-content">
      <div class="favorites-grid">
        <div v-for="item in favorites" :key="item.id" class="favorite-item">
          <div class="product-card" @click="goToDetail(item.productId)">
            <div class="product-image">
              <img :src="item.product.image" :alt="item.product.name" />
              <div v-if="item.product.originalPrice > item.product.price" class="discount-badge">
                {{ Math.round(((item.product.originalPrice - item.product.price) / item.product.originalPrice) * 100) }}% OFF
              </div>
              <div class="remove-btn" @click.stop="handleRemove(item.productId)">
                <van-icon name="close" size="16" color="#fff" />
              </div>
            </div>
            <div class="product-info">
              <h3 class="product-name">{{ item.product.name }}</h3>
              <div class="product-price">
                <span class="current-price">¥{{ item.product.price }}</span>
                <span v-if="item.product.originalPrice > item.product.price" class="original-price">
                  ¥{{ item.product.originalPrice }}
                </span>
              </div>
              <div class="product-sales">
                <span>{{ item.product.sales }}+人加入购物车</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .review-shopping-favorites {
    min-height: 100vh;
    background: linear-gradient(180deg, #fff5f7 0%, #ffffff 100%);
    padding-bottom: 20px;

    .empty-state {
      padding-top: 100px;
    }

    .favorites-content {
      padding: 12px;

      .favorites-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;

        .favorite-item {
          .product-card {
            background: #fff;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
            transition:
              transform 0.2s,
              box-shadow 0.2s;

            &:active {
              transform: scale(0.98);
              box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
            }

            .product-image {
              position: relative;
              width: 100%;
              height: 180px;
              overflow: hidden;
              background: #f5f5f5;

              img {
                width: 100%;
                height: 100%;
                object-fit: cover;
              }

              .discount-badge {
                position: absolute;
                top: 8px;
                right: 8px;
                background: #ff4757;
                color: #fff;
                padding: 4px 8px;
                border-radius: 4px;
                font-size: 12px;
                font-weight: bold;
              }

              .remove-btn {
                position: absolute;
                top: 8px;
                left: 8px;
                width: 28px;
                height: 28px;
                background: rgba(0, 0, 0, 0.5);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: background 0.2s;

                &:active {
                  background: rgba(0, 0, 0, 0.7);
                }
              }
            }

            .product-info {
              padding: 12px;

              .product-name {
                font-size: 14px;
                font-weight: 500;
                color: #333;
                margin: 0 0 8px 0;
                overflow: hidden;
                text-overflow: ellipsis;
                display: -webkit-box;
                -webkit-line-clamp: 2;
                line-clamp: 2;
                -webkit-box-orient: vertical;
                line-height: 1.4;
                min-height: 39px;
              }

              .product-price {
                display: flex;
                align-items: center;
                gap: 8px;
                margin-bottom: 6px;

                .current-price {
                  font-size: 18px;
                  font-weight: bold;
                  color: #ff6b9d;
                }

                .original-price {
                  font-size: 12px;
                  color: #999;
                  text-decoration: line-through;
                }
              }

              .product-sales {
                font-size: 12px;
                color: #999;
              }
            }
          }
        }
      }
    }
  }
</style>
