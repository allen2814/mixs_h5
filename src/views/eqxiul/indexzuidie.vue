<script lang="ts" setup>
  import { reactive } from 'vue';

  const formData = reactive({
    name: '',
    phone: '',
  });

  const handleSubmit = () => {
    // 提交表单逻辑
    console.log('提交表单', formData);
  };
</script>

<template>
  <div class="eqxiul-course-page">
    <img class="bg" src="/assets/images/eqxiul/zuidie/bg_01.jpg" alt="" />
    <img class="bg" src="/assets/images/eqxiul/zuidie/bg_02.jpg" alt="" />
    <img class="bg" src="/assets/images/eqxiul/zuidie/bg_03.jpg" alt="" />
    <img class="bg" src="/assets/images/eqxiul/zuidie/bg_04.jpg" alt="" />
    <div class="text-box">
      <span class="text-name">杭州醉蝶文化创意有限公司</span>
      <span class="text-address">地址：浙江省杭州市西湖区龙章路159号5楼5278室</span>
      <span class="text-title">电话：18301255595</span>
    </div>
    <div class="text-content">
      <!-- <div class="form-item">
        <label class="form-label">姓名</label>
        <input v-model="formData.name" class="form-input" type="text" placeholder="姓名" />
      </div>
      <div class="form-item">
        <label class="form-label">电话</label>
        <input v-model="formData.phone" class="form-input" type="tel" placeholder="电话" />
      </div> -->
      <button class="submit-btn" @click="handleSubmit">立即报名</button>
    </div>
  </div>
</template>
<style lang="scss" scoped>
  .eqxiul-course-page {
    display: flex;
    position: relative;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding-top: 20px;
    padding-bottom: 20px;
    background-color: #eee;

    .bg {
      width: 320px;
    }

    .text-box {
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 20px 30px;
      gap: 10px;
    }

    .text-content {
      display: flex;
      flex-direction: column;
      width: 320px;
      padding: 20px;
      gap: 20px;

      .form-item {
        display: flex;
        flex-direction: column;
        gap: 8px;

        .form-label {
          color: #000;
          font-size: 14px;
        }

        .form-input {
          box-sizing: border-box;
          width: 100%;
          height: 44px;
          padding: 0 12px;
          border: none;
          border-radius: 4px;
          background-color: #fff;
          color: #333;
          font-size: 14px;

          &::placeholder {
            color: #999;
          }

          &:focus {
            outline: none;
          }
        }
      }

      .submit-btn {
        width: 100%;
        height: 44px;
        margin-top: 10px;
        border: none;
        border-radius: 4px;
        background-color: #007aff;
        color: #fff;
        font-size: 16px;
        cursor: pointer;

        &:active {
          opacity: 0.8;
        }
      }
    }
  }
</style>
