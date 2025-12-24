<script lang="ts" setup>
  import { ref, onMounted } from 'vue';
  import { useRouter } from 'vue-router';
  import { getProducts, getCartCount } from './data';
  import { showToast } from 'vant';

  const router = useRouter();
  const products = ref<any[]>([]);
  const loading = ref(false);
  const finished = ref(false);
  const page = ref(1);
  const pageSize = ref(30);
  const keyword = ref('');
  const cartCount = ref(0);

  // 更新购物车数量
  const updateCartCount = () => {
    cartCount.value = getCartCount();
  };

  const loadProducts = () => {
    if (loading.value || finished.value) return;

    loading.value = true;

    // 模拟异步加载
    setTimeout(() => {
      try {
        const newProducts = getProducts({
          page: page.value,
          pageSize: pageSize.value,
          keyword: keyword.value,
        });

        if (newProducts.length === 0) {
          // 没有数据了，标记为完成
          finished.value = true;
        } else {
          // 有数据，添加到列表
          if (page.value === 1) {
            products.value = newProducts;
          } else {
            products.value.push(...newProducts);
          }

          // 如果返回的数据少于每页数量，说明没有更多了
          if (newProducts.length < pageSize.value) {
            finished.value = true;
          } else {
            // 还有更多数据，准备加载下一页
            page.value++;
          }
        }
      } catch (error) {
        showToast('加载失败，请重试');
        finished.value = true; // 出错时也标记为完成，避免无限重试
      } finally {
        loading.value = false;
      }
    }, 300);
  };

  const onSearch = () => {
    page.value = 1;
    finished.value = false;
    products.value = [];
    loadProducts();
  };

  const goToDetail = (id: number) => {
    router.push(`/review-shopping/detail/${id}`);
  };

  const goToCustomer = () => {
    router.push('/review-shopping/customer');
  };

  const goToMyOrder = () => {
    router.push('/review-shopping/myorder');
  };

  const goToCart = () => {
    router.push('/review-shopping/cart');
  };

  const goToFavorites = () => {
    router.push('/review-shopping/favorites');
  };

  onMounted(() => {
    loadProducts();
    updateCartCount();
    // 监听购物车变化（可以通过事件或定时刷新）
    setInterval(() => {
      updateCartCount();
    }, 1000);
  });
</script>

<template>
  <div class="review-shopping-home">
    <!-- 顶部导航栏 -->
    <van-nav-bar title="兔U谷" fixed placeholder>
      <template #right>
        <div class="nav-actions">
          <div class="cart-icon-wrapper" @click="goToCart">
            <van-icon name="shopping-cart-o" size="20" />
            <van-badge v-if="cartCount > 0" :content="cartCount > 99 ? '99+' : cartCount" />
          </div>
          <van-icon name="star-o" size="20" @click="goToFavorites" />
          <van-icon name="chat-o" size="20" @click="goToCustomer" />
          <van-icon name="orders-o" size="20" @click="goToMyOrder" />
        </div>
      </template>
    </van-nav-bar>

    <!-- 搜索栏 -->
    <div class="search-bar">
      <van-search v-model="keyword" placeholder="搜索商品" shape="round" @search="onSearch" @clear="onSearch" />
    </div>

    <!-- 轮播图 -->
    <div class="banner-container">
      <van-swipe class="banner-swipe" :autoplay="3000" indicator-color="#ff6b9d">
        <van-swipe-item>
          <div class="banner-item" :style="{ backgroundImage: 'url(/assets/images/reviewShopping/banner/Rectangle3.jpg)' }">
            <div class="banner-content">
              <h3>限时特惠活动</h3>
              <p>全场手办低至5折起</p>
              <div class="banner-tag">火热进行中</div>
            </div>
          </div>
        </van-swipe-item>
        <van-swipe-item>
          <div class="banner-item" :style="{ backgroundImage: 'url(/assets/images/reviewShopping/banner/Rectangle10.jpg)' }">
            <div class="banner-content">
              <h3>新品首发</h3>
              <p>最新款手办抢先体验</p>
              <div class="banner-tag">限时抢购</div>
            </div>
          </div>
        </van-swipe-item>
        <van-swipe-item>
          <div class="banner-item" :style="{ backgroundImage: 'url(/assets/images/reviewShopping/banner/Rectangle13.jpg)' }">
            <div class="banner-content">
              <h3>会员专享</h3>
              <p>注册即送优惠券，满减更划算</p>
              <div class="banner-tag">立即参与</div>
            </div>
          </div>
        </van-swipe-item>
      </van-swipe>
    </div>

    <!-- 商品列表 -->
    <div class="products-container">
      <van-list v-model:loading="loading" :finished="finished" finished-text="没有更多了" @load="loadProducts">
        <div class="products-grid">
          <div v-for="product in products" :key="product.id" class="product-card" @click="goToDetail(product.id)">
            <div class="product-image">
              <img :src="product.image" :alt="product.name" />
              <div v-if="product.originalPrice > product.price" class="discount-badge">
                {{ Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) }}% OFF
              </div>
            </div>
            <div class="product-info">
              <h3 class="product-name">{{ product.name }}</h3>
              <div class="product-price">
                <span class="current-price">¥{{ product.price }}</span>
                <span v-if="product.originalPrice > product.price" class="original-price"> ¥{{ product.originalPrice }} </span>
              </div>
              <div class="product-sales">
                <span>{{ product.sales }}+人加入购物车</span>
              </div>
            </div>
          </div>
        </div>
      </van-list>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .review-shopping-home {
    min-height: 100vh;
    background: linear-gradient(180deg, #fff5f7 0%, #ffffff 100%);
    padding-bottom: 20px;

    .nav-actions {
      display: flex;
      gap: 16px;
      align-items: center;

      .cart-icon-wrapper {
        position: relative;
        cursor: pointer;
      }
    }

    .search-bar {
      padding: 10px 16px;
      background: #fff;
    }

    .banner-container {
      padding: 0 16px;
      box-sizing: border-box;
      width: 100%;
      height: 180px;
      margin: 10px 0;

      .banner-swipe {
        width: 100%;
        height: 100%;

        .banner-item {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          position: relative;
          overflow: hidden;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;

          &::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(135deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.1) 100%);
            z-index: 1;
          }

          .banner-content {
            text-align: center;
            color: #fff;
            position: relative;
            z-index: 2;
            padding: 0 20px;

            h3 {
              font-size: 24px;
              font-weight: bold;
              margin-bottom: 8px;
              text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
            }

            p {
              font-size: 14px;
              opacity: 0.95;
              margin-bottom: 12px;
              text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
            }

            .banner-tag {
              display: inline-block;
              padding: 4px 12px;
              background: rgba(255, 107, 157, 0.9);
              border-radius: 12px;
              font-size: 12px;
              font-weight: 500;
              backdrop-filter: blur(4px);
              box-shadow: 0 2px 8px rgba(255, 107, 157, 0.4);
            }
          }
        }
      }
    }

    .products-container {
      padding: 0 12px;

      :deep(.van-list__finished-text) {
        padding: 20px 0;
        color: #999;
        font-size: 14px;
        text-align: center;
      }

      .products-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;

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
            padding: 16px 0;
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
              padding: 2px 4px;
              border-radius: 4px;
              font-size: 10px;
              font-weight: 500;
              z-index: 2;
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
</style>
