<script lang="ts" setup>
  import { ref, onMounted, computed } from 'vue';
  import { useRouter, useRoute } from 'vue-router';
  import {
    getProductById,
    createOrder,
    payOrder,
    getAddresses,
    getDefaultAddress,
    getCartItems,
    getCartSelectedTotal,
    deleteCartItem,
  } from './data';
  import { showToast, showDialog } from 'vant';

  const router = useRouter();
  const route = useRoute();
  const loading = ref(false);
  const submitting = ref(false);
  const showAddressPicker = ref(false);

  // 商品信息
  const product = ref<any>(null);
  const selectedStyle = ref<any>(null);
  const quantity = ref(1);
  const fromCart = ref(false);
  const cartItems = ref<any[]>([]);

  // 收货信息
  const receiver = ref({
    name: '',
    phone: '',
    address: '',
  });

  // 地址列表
  const addresses = ref<any[]>([]);
  const selectedAddressId = ref<number | null>(null);

  // 支付方式
  const paymentMethod = ref('alipay');

  // 总价
  const totalPrice = computed(() => {
    if (fromCart.value) {
      return getCartSelectedTotal();
    }
    if (selectedStyle.value) {
      return selectedStyle.value.price * quantity.value;
    }
    return product.value?.price * quantity.value || 0;
  });

  const loadProductInfo = () => {
    fromCart.value = route.query.fromCart === 'true';

    if (fromCart.value) {
      // 从购物车跳转
      loading.value = true;
      setTimeout(() => {
        cartItems.value = getCartItems().filter((item) => item.selected);
        if (cartItems.value.length === 0) {
          showToast('请先选择要结算的商品');
          router.back();
          return;
        }
        loading.value = false;
        loadAddresses();
      }, 300);
    } else {
      // 从商品详情页跳转
      const productId = Number(route.query.productId);
      const styleId = Number(route.query.styleId);
      const qty = Number(route.query.quantity) || 1;

      if (!productId) {
        showToast('商品信息错误');
        router.back();
        return;
      }

      loading.value = true;

      // 模拟异步加载
      setTimeout(() => {
        const data = getProductById(productId);
        if (data) {
          product.value = data;
          quantity.value = qty;

          if (styleId && product.value.styles) {
            selectedStyle.value = product.value.styles.find((s: any) => s.id === styleId);
          } else if (product.value.styles && product.value.styles.length > 0) {
            selectedStyle.value = product.value.styles[0];
          }
        } else {
          showToast('商品不存在');
          router.back();
        }
        loading.value = false;
      }, 300);

      // 加载地址列表
      loadAddresses();
    }
  };

  const loadAddresses = () => {
    addresses.value = getAddresses();
    const defaultAddress = getDefaultAddress();
    if (defaultAddress) {
      selectedAddressId.value = defaultAddress.id;
      receiver.value = {
        name: defaultAddress.name,
        phone: defaultAddress.phone,
        address: defaultAddress.address,
      };
    }
  };

  const selectAddress = (address: any) => {
    selectedAddressId.value = address.id;
    receiver.value = {
      name: address.name,
      phone: address.phone,
      address: address.address,
    };
    showAddressPicker.value = false;
  };

  const goToAddressManage = () => {
    router.push('/review-shopping/address');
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

  const submitOrder = () => {
    // 验证表单
    if (!receiver.value.name) {
      showToast('请填写姓名');
      return;
    }
    if (!receiver.value.phone) {
      showToast('请填写手机号');
      return;
    }
    if (!/^1[3-9]\d{9}$/.test(receiver.value.phone)) {
      showToast('请输入正确的手机号');
      return;
    }
    if (!receiver.value.address) {
      showToast('请填写地址');
      return;
    }

    submitting.value = true;

    // 模拟异步提交
    setTimeout(() => {
      try {
        let order;
        if (fromCart.value) {
          // 从购物车创建订单
          order = createOrder({
            products: cartItems.value.map((item) => ({
              productId: item.productId,
              styleId: item.styleId || 0,
              quantity: item.quantity,
            })),
            receiver: receiver.value,
            paymentMethod: paymentMethod.value,
          });
          // 清空购物车中已选中的商品
          cartItems.value.forEach((item) => {
            deleteCartItem(item.id);
          });
        } else {
          // 从商品详情页创建订单
          order = createOrder({
            products: [
              {
                productId: product.value.id,
                styleId: selectedStyle.value?.id || 0,
                quantity: quantity.value,
              },
            ],
            receiver: receiver.value,
            paymentMethod: paymentMethod.value,
          });
        }

        // 支付订单
        const paidOrder = payOrder(order.id, paymentMethod.value);
        if (paidOrder) {
          showDialog({
            title: '支付成功',
            message: '订单已创建并支付成功！',
            confirmButtonText: '查看订单',
          })
            .then(() => {
              router.push('/review-shopping/myorder');
            })
            .catch(() => {
              router.push('/review-shopping');
            });
        } else {
          showToast('支付失败');
        }
      } catch (error) {
        showToast('创建订单失败，请重试');
      } finally {
        submitting.value = false;
      }
    }, 500);
  };

  onMounted(() => {
    loadProductInfo();
  });
</script>

<template>
  <div class="review-shopping-order">
    <van-nav-bar title="下单付款" left-arrow @click-left="router.back()" fixed placeholder />

    <van-loading v-if="loading" vertical>加载中...</van-loading>

    <div v-else-if="product || (fromCart && cartItems.length > 0)" class="order-content">
      <!-- 收货信息 -->
      <div class="section receiver-section">
        <div class="section-header">
          <h3 class="section-title">收货信息</h3>
          <van-button size="small" type="primary" plain @click="goToAddressManage">管理地址</van-button>
        </div>
        <div v-if="addresses.length > 0" class="address-selector">
          <van-cell-group inset>
            <van-cell title="选择地址" :value="selectedAddressId ? '已选择' : '请选择地址'" is-link @click="showAddressPicker = true" />
          </van-cell-group>
          <div v-if="selectedAddressId" class="selected-address">
            <div class="address-info">
              <span class="name">{{ receiver.name }}</span>
              <span class="phone">{{ receiver.phone }}</span>
            </div>
            <div class="address-detail">{{ receiver.address }}</div>
          </div>
        </div>
        <van-cell-group inset>
          <van-field v-model="receiver.name" label="姓名" placeholder="请填写姓名" required clearable />
          <van-field v-model="receiver.phone" label="手机号" type="tel" placeholder="请填写手机号" required clearable />
          <van-field v-model="receiver.address" label="地址" placeholder="请填写详细地址" required clearable type="textarea" rows="2" />
        </van-cell-group>
      </div>

      <!-- 商品信息 -->
      <div class="section product-section">
        <h3 class="section-title">商品信息</h3>
        <!-- 从购物车跳转 -->
        <div v-if="fromCart" class="cart-products">
          <div v-for="item in cartItems" :key="item.id" class="product-item">
            <img :src="item.styleImage || item.productImage" :alt="item.productName" />
            <div class="product-details">
              <h4>{{ item.productName }}</h4>
              <p v-if="item.styleName">{{ item.styleName }}</p>
              <div class="product-price">
                <span class="price">¥{{ item.price }}</span>
                <span class="quantity">x{{ item.quantity }}</span>
              </div>
            </div>
          </div>
        </div>
        <!-- 从商品详情页跳转 -->
        <div v-else>
          <div class="product-item">
            <img :src="selectedStyle?.image || product.image" :alt="product.name" />
            <div class="product-details">
              <h4>{{ product.name }}</h4>
              <p v-if="selectedStyle">{{ selectedStyle.name }}</p>
              <div class="product-price">
                <span class="price">¥{{ selectedStyle?.price || product.price }}</span>
              </div>
            </div>
          </div>
          <div class="quantity-selector">
            <span>数量：</span>
            <van-stepper v-model="quantity" :min="1" :max="product.stock" />
          </div>
        </div>
      </div>

      <!-- 支付方式 -->
      <div class="section payment-section">
        <h3 class="section-title">支付方式</h3>
        <van-radio-group v-model="paymentMethod">
          <van-cell-group inset>
            <van-cell title="支付宝支付" clickable @click="paymentMethod = 'alipay'">
              <template #right-icon>
                <van-radio name="alipay" />
              </template>
            </van-cell>
            <van-cell title="微信支付" clickable @click="paymentMethod = 'wechat'">
              <template #right-icon>
                <van-radio name="wechat" />
              </template>
            </van-cell>
          </van-cell-group>
        </van-radio-group>
      </div>
    </div>

    <!-- 底部支付栏 -->
    <div class="bottom-bar">
      <div class="total-price">
        <span>合计：</span>
        <span class="price">¥{{ totalPrice }}</span>
      </div>
      <van-button type="primary" round block :loading="submitting" @click="submitOrder"> 付款 </van-button>
    </div>

    <!-- 地址选择弹窗 -->
    <van-popup v-model:show="showAddressPicker" position="bottom" :style="{ height: '60%' }">
      <div class="address-picker">
        <div class="picker-header">
          <h3>选择收货地址</h3>
          <van-icon name="cross" @click="showAddressPicker = false" />
        </div>
        <div class="picker-content">
          <div v-if="addresses.length === 0" class="empty-address">
            <van-empty description="暂无地址">
              <van-button type="primary" round @click="goToAddressManage">去添加</van-button>
            </van-empty>
          </div>
          <div v-else class="address-list">
            <div
              v-for="address in addresses"
              :key="address.id"
              class="address-item"
              :class="{ active: selectedAddressId === address.id }"
              @click="selectAddress(address)"
            >
              <div class="address-info">
                <div class="address-header">
                  <span class="name">{{ address.name }}</span>
                  <span class="phone">{{ address.phone }}</span>
                  <van-tag v-if="address.isDefault" type="primary" size="small">默认</van-tag>
                </div>
                <div class="address-detail">{{ address.address }}</div>
              </div>
              <van-icon v-if="selectedAddressId === address.id" name="success" color="#ff6b9d" />
            </div>
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<style lang="scss" scoped>
  .review-shopping-order {
    min-height: 100vh;
    background: #f5f5f5;
    padding-bottom: 80px;

    .order-content {
      .section {
        margin-bottom: 12px;

        .section-title {
          padding: 16px 16px 12px;
          margin: 0;
          font-size: 16px;
          font-weight: 500;
          color: #333;
        }

        &.receiver-section {
          background: #fff;
          padding-bottom: 16px;

          .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px 16px 12px;
          }

          .address-selector {
            margin-bottom: 12px;

            .selected-address {
              padding: 12px 16px;
              background: #f5f5f5;
              border-radius: 8px;
              margin: 12px 16px;

              .address-info {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 8px;

                .name {
                  font-size: 16px;
                  font-weight: 500;
                  color: #333;
                }

                .phone {
                  font-size: 14px;
                  color: #666;
                }
              }

              .address-detail {
                font-size: 14px;
                color: #666;
                line-height: 1.6;
              }
            }
          }
        }

        &.product-section {
          background: #fff;
          padding-bottom: 16px;

          .product-item {
            display: flex;
            gap: 12px;
            padding: 16px;
            border-bottom: 1px solid #f0f0f0;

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

              .product-price {
                .price {
                  font-size: 18px;
                  font-weight: bold;
                  color: #ff6b9d;
                }
              }
            }
          }

          .quantity-selector {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px;
            font-size: 14px;
            color: #333;
          }

          .cart-products {
            .product-item {
              margin-bottom: 12px;

              &:last-child {
                margin-bottom: 0;
              }

              .product-details {
                .product-price {
                  display: flex;
                  justify-content: space-between;
                  align-items: center;

                  .quantity {
                    font-size: 14px;
                    color: #999;
                  }
                }
              }
            }
          }
        }

        &.payment-section {
          background: #fff;
          padding-bottom: 16px;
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
      gap: 16px;
      box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
      z-index: 100;

      .total-price {
        flex: 1;
        font-size: 16px;
        color: #333;

        .price {
          font-size: 20px;
          font-weight: bold;
          color: #ff6b9d;
        }
      }

      .van-button {
        flex: 1;
        max-width: 200px;
        background: linear-gradient(135deg, #ff6b9d 0%, #ff8fab 100%);
        border: none;
        height: 44px;
      }
    }

    .address-picker {
      height: 100%;
      display: flex;
      flex-direction: column;

      .picker-header {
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

      .picker-content {
        flex: 1;
        overflow-y: auto;
        padding: 16px;

        .empty-address {
          padding-top: 100px;
        }

        .address-list {
          .address-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px;
            margin-bottom: 12px;
            background: #f5f5f5;
            border-radius: 8px;
            border: 2px solid transparent;
            transition: all 0.2s;

            &.active {
              background: #fff5f7;
              border-color: #ff6b9d;
            }

            .address-info {
              flex: 1;

              .address-header {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 8px;

                .name {
                  font-size: 16px;
                  font-weight: 500;
                  color: #333;
                }

                .phone {
                  font-size: 14px;
                  color: #666;
                }
              }

              .address-detail {
                font-size: 14px;
                color: #666;
                line-height: 1.6;
              }
            }
          }
        }
      }
    }
  }
</style>
