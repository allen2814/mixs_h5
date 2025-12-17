<script lang="ts" setup>
  import { useRouter } from 'vue-router';
  import { ref } from 'vue';

  const router = useRouter();

  const handleClickBack = () => {
    router.push('/shopping/detail');
  };
  const username = ref('');
  const password = ref('');
  const address = ref('');
  const onSubmit = (values) => {
    console.log('submit', values);
  };
</script>

<template>
  <div class="shopping-order-page">
    <img class="bg" src="/assets/images/shopping/order.png" alt="" />
    <div class="content-back" @click="handleClickBack"></div>
    <div class="content-form">
      <h4>收货信息</h4>
      <van-form @submit="onSubmit" required>
        <van-cell-group inset>
          <van-field
            v-model="username"
            name="username"
            label="姓名"
            placeholder="请填写姓名"
            :rules="[{ required: true, message: '请填写姓名' }]"
          />
          <van-field
            v-model="password"
            type="password"
            name="password"
            label="手机号"
            placeholder="请填写手机号"
            :rules="[{ required: true, message: '请填写手机号' }]"
          />
          <van-field
            v-model="address"
            name="address"
            label="地址"
            placeholder="请填写地址"
            :rules="[{ required: true, message: '请填写地址' }]"
          />
        </van-cell-group>
      </van-form>
    </div>
  </div>
</template>
<style lang="scss" scoped>
  .shopping-order-page {
    position: relative;

    .bg {
      width: 100%;
    }

    .content-back {
      position: absolute;
      top: 2%;
      left: 0%;
      width: 30%;
      height: 10%;
    }

    .content-form {
      position: absolute;
      top: 13%;
      left: 5%;

      h4 {
        margin-left: 3%;
      }
    }
  }
</style>
