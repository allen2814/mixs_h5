<script lang="ts" setup>
  import { ref, onMounted, computed } from 'vue';
  import { useRouter, useRoute } from 'vue-router';
  import { getProductById, addToCart, addToFavorites, removeFromFavorites, isProductFavorited } from './data';
  import { showToast, showImagePreview } from 'vant';

  const router = useRouter();
  const route = useRoute();
  const productId = Number(route.params.id);
  const product = ref<any>(null);
  const selectedStyle = ref<any>(null);
  const quantity = ref(1);
  const showStyleModal = ref(false);
  const loading = ref(false);
  const isFavorited = ref(false);

  const loadProductDetail = () => {
    loading.value = true;

    // 模拟异步加载
    setTimeout(() => {
      const data = getProductById(productId);
      if (data) {
        product.value = data;
        if (product.value.styles && product.value.styles.length > 0) {
          selectedStyle.value = product.value.styles[0];
        }
        // 检查是否已收藏
        isFavorited.value = isProductFavorited(productId);
      } else {
        showToast('商品不存在');
        router.back();
      }
      loading.value = false;
    }, 300);
  };

  const selectStyle = (style: any) => {
    selectedStyle.value = style;
    showStyleModal.value = false;
  };

  const decreaseQuantity = () => {
    if (quantity.value > 1) {
      quantity.value--;
    }
  };

  const increaseQuantity = () => {
    if (product.value && quantity.value < product.value.stock) {
      quantity.value++;
    } else {
      showToast('库存不足');
    }
  };

  const previewImages = () => {
    if (product.value?.images) {
      showImagePreview({
        images: product.value.images,
        startPosition: 0,
      });
    }
  };

  const buyNow = () => {
    if (!selectedStyle.value) {
      showToast('请选择款式');
      return;
    }
    router.push({
      path: '/review-shopping/order',
      query: {
        productId: product.value.id,
        styleId: selectedStyle.value.id,
        quantity: quantity.value.toString(),
      },
    });
  };

  const handleAddToCart = () => {
    if (!selectedStyle.value) {
      showToast('请选择款式');
      return;
    }
    const result = addToCart({
      productId: product.value.id,
      styleId: selectedStyle.value.id,
      quantity: quantity.value,
    });
    if (result) {
      showToast('已加入购物车');
    } else {
      showToast('加入购物车失败');
    }
  };

  const handleToggleFavorite = () => {
    if (isFavorited.value) {
      if (removeFromFavorites(productId)) {
        isFavorited.value = false;
        showToast('已取消收藏');
      }
    } else {
      const result = addToFavorites(productId);
      if (result) {
        isFavorited.value = true;
        showToast('已收藏');
      } else {
        showToast('收藏失败');
      }
    }
  };

  onMounted(() => {
    loadProductDetail();
  });
</script>

<template>
  <div class="review-shopping-detail">
    <van-nav-bar title="兔U商城" left-arrow @click-left="router.back()" fixed placeholder />

    <van-loading v-if="loading" vertical>加载中...</van-loading>

    <div v-else-if="product" class="detail-content">
      <!-- 商品图片 -->
      <div class="product-images" @click="previewImages">
        <van-swipe :autoplay="3000" indicator-color="#ff6b9d">
          <van-swipe-item v-for="(image, index) in product.images" :key="index">
            <img :src="image" :alt="product.name" />
          </van-swipe-item>
        </van-swipe>
      </div>

      <!-- 商品信息 -->
      <div class="product-info">
        <div class="price-section">
          <span class="current-price">¥{{ selectedStyle?.price || product.price }}</span>
          <span v-if="product.originalPrice > product.price" class="original-price"> ¥{{ product.originalPrice }} </span>
        </div>
        <div class="sales-info">
          <span>{{ product.sales }}+人加入购物车</span>
          <span>库存{{ product.stock }}件</span>
        </div>
        <h2 class="product-name">{{ product.name }}</h2>
        <p class="product-description">{{ product.description }}</p>
      </div>

      <!-- 选择款式 -->
      <div class="style-section" @click="showStyleModal = true">
        <div class="section-header">
          <span>选择款式</span>
          <van-icon name="arrow" />
        </div>
        <div class="selected-style">
          <img v-if="selectedStyle" :src="selectedStyle.image" :alt="selectedStyle.name" />
          <span>{{ selectedStyle?.name || '请选择款式' }}</span>
          <span class="style-price">¥{{ selectedStyle?.price || product.price }}</span>
        </div>
      </div>
    </div>

    <!-- 底部操作栏 -->
    <div class="bottom-bar">
      <div class="action-left">
        <div class="favorite-btn" @click="handleToggleFavorite">
          <van-icon :name="isFavorited ? 'star' : 'star-o'" :color="isFavorited ? '#ff6b9d' : '#666'" size="24" />
          <span>{{ isFavorited ? '已收藏' : '收藏' }}</span>
        </div>
        <div class="cart-btn" @click="handleAddToCart">
          <van-icon name="shopping-cart-o" size="24" />
          <span>购物车</span>
        </div>
      </div>
      <div class="action-right">
        <van-button type="primary" round block @click="buyNow">立即购买</van-button>
      </div>
    </div>

    <!-- 款式选择弹窗 -->
    <van-popup v-model:show="showStyleModal" position="bottom" :style="{ height: '60%' }">
      <div class="style-modal">
        <div class="modal-header">
          <h3>选择款式</h3>
          <van-icon name="cross" @click="showStyleModal = false" />
        </div>
        <div class="style-list">
          <div
            v-for="style in product?.styles"
            :key="style.id"
            class="style-item"
            :class="{ active: selectedStyle?.id === style.id }"
            @click="selectStyle(style)"
          >
            <img :src="style.image" :alt="style.name" />
            <div class="style-info">
              <span class="style-name">{{ style.name }}</span>
              <span class="style-price">¥{{ style.price }}</span>
            </div>
            <van-icon v-if="selectedStyle?.id === style.id" name="success" color="#ff6b9d" />
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<style lang="scss" scoped>
  .review-shopping-detail {
    min-height: 100vh;
    background: #f5f5f5;
    padding-bottom: 80px;

    .detail-content {
      .product-images {
        background: #fff;
        margin-bottom: 10px;

        img {
          width: 100%;
          height: 375px;
          object-fit: cover;
        }
      }

      .product-info {
        background: #fff;
        padding: 16px;
        margin-bottom: 10px;

        .price-section {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;

          .current-price {
            font-size: 28px;
            font-weight: bold;
            color: #ff6b9d;
          }

          .original-price {
            font-size: 16px;
            color: #999;
            text-decoration: line-through;
          }
        }

        .sales-info {
          display: flex;
          gap: 16px;
          font-size: 14px;
          color: #999;
          margin-bottom: 12px;
        }

        .product-name {
          font-size: 18px;
          font-weight: 500;
          color: #333;
          margin: 0 0 12px 0;
          line-height: 1.5;
        }

        .product-description {
          font-size: 14px;
          color: #666;
          line-height: 1.6;
          margin: 0;
        }
      }

      .style-section {
        background: #fff;
        padding: 16px;
        margin-bottom: 10px;

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 16px;
          font-weight: 500;
          color: #333;
          margin-bottom: 12px;
        }

        .selected-style {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          background: #f5f5f5;
          border-radius: 8px;

          img {
            width: 60px;
            height: 60px;
            border-radius: 6px;
            object-fit: cover;
          }

          span {
            flex: 1;
            font-size: 14px;
            color: #333;
          }

          .style-price {
            font-size: 16px;
            font-weight: bold;
            color: #ff6b9d;
          }
        }
      }
    }

    .bottom-bar {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background: #fff;
      padding: 12px 16px;
      display: flex;
      align-items: center;
      gap: 12px;
      box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
      z-index: 100;

      .action-left {
        display: flex;
        gap: 16px;
        align-items: center;

        .favorite-btn,
        .cart-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 4px 8px;
          cursor: pointer;
          transition: opacity 0.2s;

          &:active {
            opacity: 0.7;
          }

          span {
            font-size: 12px;
            color: #666;
          }
        }
      }

      .action-right {
        flex: 1;

        .van-button {
          width: 100%;
          background: linear-gradient(135deg, #ff6b9d 0%, #ff8fab 100%);
          border: none;
          height: 44px;
        }
      }
    }

    .style-modal {
      height: 100%;
      display: flex;
      flex-direction: column;

      .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 16px;
        border-bottom: 1px solid #eee;

        h3 {
          margin: 0;
          font-size: 18px;
          font-weight: 500;
        }
      }

      .style-list {
        flex: 1;
        overflow-y: auto;
        padding: 16px;

        .style-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          margin-bottom: 12px;
          background: #f5f5f5;
          border-radius: 8px;
          border: 2px solid transparent;
          transition: all 0.2s;

          &.active {
            background: #fff5f7;
            border-color: #ff6b9d;
          }

          img {
            width: 80px;
            height: 80px;
            border-radius: 6px;
            object-fit: cover;
          }

          .style-info {
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 6px;

            .style-name {
              font-size: 14px;
              color: #333;
            }

            .style-price {
              font-size: 16px;
              font-weight: bold;
              color: #ff6b9d;
            }
          }
        }
      }
    }
  }
</style>
