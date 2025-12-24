<script lang="ts" setup>
  import { ref, onMounted } from 'vue';
  import { useRouter } from 'vue-router';
  import { getAddresses, deleteAddress, setDefaultAddress } from './data';
  import { showToast, showDialog } from 'vant';

  const router = useRouter();
  const addresses = ref<any[]>([]);
  const loading = ref(false);

  const loadAddresses = () => {
    loading.value = true;
    setTimeout(() => {
      addresses.value = getAddresses();
      loading.value = false;
    }, 300);
  };

  const handleAdd = () => {
    router.push('/review-shopping/address-edit');
  };

  const handleEdit = (id: number) => {
    router.push(`/review-shopping/address-edit?id=${id}`);
  };

  const handleDelete = (id: number) => {
    showDialog({
      title: '确认删除',
      message: '确定要删除这个收货地址吗？',
    })
      .then(() => {
        if (deleteAddress(id)) {
          showToast('删除成功');
          loadAddresses();
        } else {
          showToast('删除失败');
        }
      })
      .catch(() => {
        // 取消删除
      });
  };

  const handleSetDefault = (id: number) => {
    if (setDefaultAddress(id)) {
      showToast('设置成功');
      loadAddresses();
    } else {
      showToast('设置失败');
    }
  };

  onMounted(() => {
    loadAddresses();
  });
</script>

<template>
  <div class="review-shopping-address">
    <van-nav-bar title="收货地址管理" left-arrow @click-left="router.back()" fixed placeholder />

    <van-loading v-if="loading" vertical>加载中...</van-loading>

    <div v-else class="address-content">
      <div v-if="addresses.length === 0" class="empty-state">
        <van-empty description="暂无收货地址">
          <van-button type="primary" round @click="handleAdd">添加地址</van-button>
        </van-empty>
      </div>

      <div v-else class="address-list">
        <div v-for="address in addresses" :key="address.id" class="address-item">
          <div class="address-info" @click="handleEdit(address.id)">
            <div class="address-header">
              <span class="name">{{ address.name }}</span>
              <span class="phone">{{ address.phone }}</span>
              <van-tag v-if="address.isDefault" type="primary" size="small">默认</van-tag>
            </div>
            <div class="address-detail">{{ address.address }}</div>
          </div>
          <div class="address-actions">
            <van-button
              v-if="!address.isDefault"
              size="small"
              type="primary"
              plain
              @click="handleSetDefault(address.id)"
            >
              设为默认
            </van-button>
            <van-button size="small" type="danger" plain @click="handleDelete(address.id)">删除</van-button>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-bar">
      <van-button type="primary" round block @click="handleAdd">+ 添加新地址</van-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .review-shopping-address {
    min-height: 100vh;
    background: #f5f5f5;
    padding-bottom: 80px;

    .address-content {
      padding: 12px;

      .empty-state {
        padding-top: 100px;
      }

      .address-list {
        .address-item {
          background: #fff;
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 12px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

          .address-info {
            margin-bottom: 12px;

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

          .address-actions {
            display: flex;
            justify-content: flex-end;
            gap: 8px;
            padding-top: 12px;
            border-top: 1px solid #f0f0f0;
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
      box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
      z-index: 100;

      .van-button {
        background: linear-gradient(135deg, #ff6b9d 0%, #ff8fab 100%);
        border: none;
        height: 44px;
      }
    }
  }
</style>

