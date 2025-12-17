<script lang="ts" setup>
  import { useRouter } from 'vue-router';
  import { ref } from 'vue';

  const router = useRouter();

  const handleClickBack = () => {
    router.push('/');
  };
  const username = ref('阿伦');
  const password = ref('18511281126');
  const address = ref('杭州市余杭区西溪八方城1-502');
  const onSubmit = (values) => {
    console.log('submit', values);
  };
</script>

<template>
  <div class="shopping-myorder-page">
    <img class="bg" src="/assets/images/shopping/myorder.png" alt="" />
    <div class="content-top" @click="handleClickBack"></div>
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
            type="tel"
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
  .shopping-myorder-page {
    position: relative;
    .bg {
      width: 100%;
    }
    .content-top {
      width: 30%;
      height: 10%;
      position: absolute;
      top: 2%;
      left: 20%;
    }
    .content-form {
      position: absolute;
      top: 14%;
      left: 5%;
      h4 {
        margin-left: 3%;
      }
    }
  }
</style>
