<script lang="ts" setup>
  import { ref, onMounted, computed } from 'vue';
  import { useRouter } from 'vue-router';
  import {
    getCartItems,
    updateCartItemQuantity,
    deleteCartItem,
    toggleCartItemSelected,
    toggleAllCartItemsSelected,
    getCartSelectedTotal,
    clearCart,
  } from './data';
  import { showToast, showDialog } from 'vant';

  const router = useRouter();
  const cartItems = ref<any[]>([]);
  const loading = ref(false);
  const allSelected = ref(false);

  // 计算总价
  const totalPrice = computed(() => {
    return getCartSelectedTotal();
  });

  // 计算选中数量
  const selectedCount = computed(() => {
    return cartItems.value.filter((item) => item.selected).length;
  });

  // 加载购物车
  const loadCart = () => {
    loading.value = true;
    setTimeout(() => {
      cartItems.value = getCartItems();
      checkAllSelected();
      loading.value = false;
    }, 300);
  };

  // 检查是否全选
  const checkAllSelected = () => {
    if (cartItems.value.length === 0) {
      allSelected.value = false;
      return;
    }
    allSelected.value = cartItems.value.every((item) => item.selected);
  };

  // 切换全选
  const handleToggleAll = () => {
    allSelected.value = !allSelected.value;
    toggleAllCartItemsSelected(allSelected.value);
    loadCart();
  };

  // 切换单个商品选中状态
  const handleToggleItem = (id: number) => {
    toggleCartItemSelected(id);
    loadCart();
  };

  // 更新数量
  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (updateCartItemQuantity(id, quantity)) {
      loadCart();
    } else {
      showToast('更新失败');
    }
  };

  // 删除商品
  const handleDelete = (id: number) => {
    showDialog({
      title: '确认删除',
      message: '确定要从购物车中删除这个商品吗？',
    })
      .then(() => {
        if (deleteCartItem(id)) {
          showToast('已删除');
          loadCart();
        } else {
          showToast('删除失败');
        }
      })
      .catch(() => {
        // 取消删除
      });
  };

  // 去结算
  const handleCheckout = () => {
    const selectedItems = cartItems.value.filter((item) => item.selected);
    if (selectedItems.length === 0) {
      showToast('请选择要结算的商品');
      return;
    }

    // 这里可以跳转到结算页面，或者直接创建订单
    // 暂时跳转到订单页面，传递购物车选中的商品
    router.push({
      path: '/review-shopping/order',
      query: {
        fromCart: 'true',
      },
    });
  };

  // 清空购物车
  const handleClearCart = () => {
    if (cartItems.value.length === 0) {
      return;
    }
    showDialog({
      title: '确认清空',
      message: '确定要清空购物车吗？',
    })
      .then(() => {
        clearCart();
        showToast('已清空');
        loadCart();
      })
      .catch(() => {
        // 取消
      });
  };

  onMounted(() => {
    loadCart();
  });
</script>

<template>
  <div class="review-shopping-cart">
    <van-nav-bar title="购物车" left-arrow @click-left="router.back()" fixed placeholder>
      <template #right>
        <van-icon v-if="cartItems.length > 0" name="delete-o" size="20" @click="handleClearCart" />
      </template>
    </van-nav-bar>

    <van-loading v-if="loading" vertical>加载中...</van-loading>

    <div v-else-if="cartItems.length === 0" class="empty-state">
      <van-empty description="购物车是空的">
        <van-button type="primary" round @click="router.push('/review-shopping')">去逛逛</van-button>
      </van-empty>
    </div>

    <div v-else class="cart-content">
      <!-- 全选栏 -->
      <div class="select-all-bar">
        <van-checkbox v-model="allSelected" @click="handleToggleAll">全选</van-checkbox>
        <span class="selected-count">已选{{ selectedCount }}件</span>
      </div>

      <!-- 商品列表 -->
      <div class="cart-items">
        <div v-for="item in cartItems" :key="item.id" class="cart-item">
          <van-checkbox v-model="item.selected" @click="handleToggleItem(item.id)" />
          <div class="item-content" @click="router.push(`/review-shopping/detail/${item.productId}`)">
            <img :src="item.styleImage || item.productImage" :alt="item.productName" />
            <div class="item-info">
              <h4>{{ item.productName }}</h4>
              <p v-if="item.styleName">{{ item.styleName }}</p>
              <div class="item-price">
                <span class="price">¥{{ item.price }}</span>
              </div>
            </div>
          </div>
          <div class="item-actions">
            <van-stepper
              v-model="item.quantity"
              :min="1"
              :max="99"
              @change="handleUpdateQuantity(item.id, item.quantity)"
            />
            <van-icon name="delete-o" size="20" color="#ff4757" @click="handleDelete(item.id)" />
          </div>
        </div>
      </div>
    </div>

    <!-- 底部结算栏 -->
    <div v-if="cartItems.length > 0" class="bottom-bar">
      <div class="total-info">
        <span>合计：</span>
        <span class="total-price">¥{{ totalPrice }}</span>
      </div>
      <van-button type="primary" round @click="handleCheckout">结算({{ selectedCount }})</van-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .review-shopping-cart {
    min-height: 100vh;
    background: #f5f5f5;
    padding-bottom: 80px;

    .empty-state {
      padding-top: 100px;
    }

    .cart-content {
      .select-all-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 16px;
        background: #fff;
        margin-bottom: 8px;

        .selected-count {
          font-size: 14px;
          color: #666;
        }
      }

      .cart-items {
        .cart-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          background: #fff;
          margin-bottom: 8px;

          .item-content {
            flex: 1;
            display: flex;
            gap: 12px;
            cursor: pointer;

            img {
              width: 100px;
              height: 100px;
              border-radius: 8px;
              object-fit: cover;
            }

            .item-info {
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
                line-clamp: 2;
                -webkit-box-orient: vertical;
              }

              p {
                margin: 0 0 8px 0;
                font-size: 14px;
                color: #999;
              }

              .item-price {
                .price {
                  font-size: 18px;
                  font-weight: bold;
                  color: #ff6b9d;
                }
              }
            }
          }

          .item-actions {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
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
      justify-content: space-between;
      gap: 16px;
      box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
      z-index: 100;

      .total-info {
        font-size: 16px;
        color: #333;

        .total-price {
          font-size: 20px;
          font-weight: bold;
          color: #ff6b9d;
          margin-left: 4px;
        }
      }

      .van-button {
        background: linear-gradient(135deg, #ff6b9d 0%, #ff8fab 100%);
        border: none;
        height: 44px;
        min-width: 120px;
      }
    }
  }
</style>

