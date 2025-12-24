<script lang="ts" setup>
  import { ref, onMounted } from 'vue';
  import { useRouter, useRoute } from 'vue-router';
  import { getAddresses, addAddress, updateAddress, getAddressById } from './data';
  import { showToast } from 'vant';

  const router = useRouter();
  const route = useRoute();
  const addressId = route.query.id ? Number(route.query.id) : null;
  const isEdit = !!addressId;

  const form = ref({
    name: '',
    phone: '',
    address: '',
    isDefault: false,
  });

  const loading = ref(false);

  const loadAddress = () => {
    if (!isEdit) return;

    loading.value = true;
    setTimeout(() => {
      const addresses = getAddresses();
      const address = addresses.find((a) => a.id === addressId);
      if (address) {
        form.value = {
          name: address.name,
          phone: address.phone,
          address: address.address,
          isDefault: address.isDefault,
        };
      }
      loading.value = false;
    }, 300);
  };

  const onSubmit = () => {
    if (!form.value.name) {
      showToast('请填写姓名');
      return;
    }
    if (!form.value.phone) {
      showToast('请填写手机号');
      return;
    }
    if (!/^1[3-9]\d{9}$/.test(form.value.phone)) {
      showToast('请输入正确的手机号');
      return;
    }
    if (!form.value.address) {
      showToast('请填写地址');
      return;
    }

    if (isEdit) {
      const result = updateAddress(addressId!, form.value);
      if (result) {
        showToast('更新成功');
        router.back();
      } else {
        showToast('更新失败');
      }
    } else {
      const result = addAddress(form.value);
      if (result) {
        showToast('添加成功');
        router.back();
      } else {
        showToast('添加失败');
      }
    }
  };

  onMounted(() => {
    loadAddress();
  });
</script>

<template>
  <div class="review-shopping-address-edit">
    <van-nav-bar :title="isEdit ? '编辑地址' : '添加地址'" left-arrow @click-left="router.back()" fixed placeholder />

    <van-loading v-if="loading" vertical>加载中...</van-loading>

    <div v-else class="edit-content">
      <van-form @submit="onSubmit">
        <van-cell-group inset>
          <van-field
            v-model="form.name"
            label="姓名"
            placeholder="请填写收货人姓名"
            required
            clearable
            :rules="[{ required: true, message: '请填写姓名' }]"
          />
          <van-field
            v-model="form.phone"
            label="手机号"
            type="tel"
            placeholder="请填写手机号"
            required
            clearable
            :rules="[
              { required: true, message: '请填写手机号' },
              { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号' },
            ]"
          />
          <van-field
            v-model="form.address"
            label="详细地址"
            type="textarea"
            rows="3"
            placeholder="请填写详细地址"
            required
            clearable
            :rules="[{ required: true, message: '请填写详细地址' }]"
          />
          <van-cell title="设为默认地址">
            <template #right-icon>
              <van-switch v-model="form.isDefault" />
            </template>
          </van-cell>
        </van-cell-group>
      </van-form>

      <div class="submit-bar">
        <van-button type="primary" round block @click="onSubmit">保存</van-button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .review-shopping-address-edit {
    min-height: 100vh;
    background: #f5f5f5;
    padding-bottom: 20px;

    .edit-content {
      padding: 12px;

      .submit-bar {
        margin-top: 24px;
        padding: 0 16px;

        .van-button {
          background: linear-gradient(135deg, #ff6b9d 0%, #ff8fab 100%);
          border: none;
          height: 44px;
        }
      }
    }
  }
</style>

