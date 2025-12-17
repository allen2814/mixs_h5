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
    <img class="bg" src="/assets/images/eqxiul/bg.webp" alt="" />
    <img class="text" src="/assets/images/eqxiul/text2.png" alt="" />
    <span class="text-title">电话：18511281126</span>
    <div class="text-content">
      <div class="form-item">
        <label class="form-label">姓名</label>
        <input v-model="formData.name" class="form-input" type="text" placeholder="姓名" />
      </div>
      <div class="form-item">
        <label class="form-label">电话</label>
        <input v-model="formData.phone" class="form-input" type="tel" placeholder="电话" />
      </div>
      <button class="submit-btn" @click="handleSubmit">提交</button>
    </div>
  </div>
</template>
<style lang="scss" scoped>
  .eqxiul-course-page {
    background-color: #eeeeee;
    position: relative;
    padding-bottom: 20px;
    padding-top: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;

    .bg {
      width: 320px;
    }
    .text-title {
      color: #000;
      font-size: 14px;
      width: 100%;
      margin-left: 70px;
    }

    .text-content {
      width: 320px;
      padding: 20px;
      display: flex;
      flex-direction: column;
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
          width: 100%;
          height: 44px;
          padding: 0 12px;
          background-color: #fff;
          border: none;
          border-radius: 4px;
          font-size: 14px;
          color: #333;
          box-sizing: border-box;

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
        background-color: #007aff;
        color: #fff;
        border: none;
        border-radius: 4px;
        font-size: 16px;
        cursor: pointer;
        margin-top: 10px;

        &:active {
          opacity: 0.8;
        }
      }
    }
  }
</style>
