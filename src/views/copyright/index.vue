<script setup name="CopyrightPage" lang="tsx">
  import { useRoute } from 'vue-router';
  import { getWeChatEnvironment } from '@/api';
  import avatar from '/assets/images/course/avatar.png';
  import Chat from '../course/component/Chat.vue';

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

  // 添加按钮禁用条件函数
  const disableButtonWhenAnswerA = (answers: Record<number, string>) => {
    // 当第一个问题选择 'a' 时禁用按钮
    return answers[1] === 'a';
  };
</script>
<template>
  <div class="copyright-container">
            <img src="/assets/images/copyright/copyright.jpg" alt="copyright" />
    <Chat
      :questions="questions"
      :avatar="avatar"
      teacher-name="蜜阅广播剧老师"
      :disable-button-condition="disableButtonWhenAnswerA"
      type-link="2"
    />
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
