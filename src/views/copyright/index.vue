<script setup name="CopyrightPage" lang="tsx">
  import { useRoute } from 'vue-router';
  import { getWeChatEnvironment } from '@/api';
  import avatar from '@/assets/images/course/avatar.png';

  const questions = [
    {
      id: 1,
      key: 'question_a',
      question: '请问您的投资预算大概是多少？',
      type: 'select',
      options: [
        { value: 'a', label: 'A：两万以下' },
        { value: 'b', label: 'B：两万以上' },
      ],
    },
    {
      id: 2,
      key: '',
      question: '已收到您的反馈，恭喜您获得免费申领活动名额，点击下方添加客服立即领取!',
      options: [],
    },
  ] as any[];

  const route = useRoute();
  onMounted(async () => {
    await getWeChatEnvironment(route.query);
  });
  const handleClick = () => {
    window.location.href = 'https://work.weixin.qq.com/ca/cawcde6b8daf2c9093?customer_channel=8_tfpZYNbC';
  };
</script>
<template>
  <div class="copyright-container">
    <img src="@/assets/images/copyright/copyright.jpg" alt="copyright" @click="handleClick" />
    <Chat :questions="questions" :avatar="avatar" teacher-name="兔U课程老师" />
  </div>
</template>

<style lang="scss" scoped>
  .copyright-container {
    width: 100%;
    padding-bottom: 10px;

    img {
      width: 100%;
    }
  }
</style>
