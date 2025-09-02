<script setup name="CoursePage" lang="tsx">
  import Chat from './component/Chat.vue';
  import { useRoute } from 'vue-router';
  import { getWeChatEnvironment } from '@/api';
  import avatar from '/assets/images/course/avatar.png';

  // 定义问题列表
  const questions = [
    // {
    //   id: 1,
    //   key: 'question_e',
    //   question: '您的姓名是？请在下方输入框输入您的姓名',
    //   type: 'input',
    // },
    {
      id: 2,
      key: 'question_f',
      question: '您的学习目的是？点击下方按钮即可',
      type: 'select',
      options: [
        { value: 'a', label: 'A：兴趣爱好' },
        { value: 'b', label: 'B：0基础发展副业' },
        { value: 'c', label: 'C：有基础进阶提升副业写作技巧' },
      ],
    },
    {
      id: 5,
      key: '',
      question: '已收到您的反馈，恭喜您获得免费申领活动名额，点击下方添加客服立即领取!',
      options: [],
    },
  ] as any[];

  const route = useRoute();
  onMounted(async () => {
    await getWeChatEnvironment(route.query);
  });
</script>

<template>
  <div class="course-container">
            <img src="/assets/images/course/courseTitle.jpg" alt="course" class="course-title" />
    <Chat :questions="questions" :avatar="avatar" teacher-name="兔U课程老师" :disable-button-condition="() => false" />
          <img src="/assets/images/course/courseContent2.jpg" alt="course" class="course-content" />
          <img src="/assets/images/course/courseContent4.jpg" alt="course" class="course-content" />
          <img src="/assets/images/course/courseFooter.jpg" alt="course" class="course-footer" />
  </div>
</template>

<style lang="scss" scoped>
  .course-container {
    width: 100%;

    img {
      width: 100%;
    }

    .course-content {
      margin-top: -5px;
    }

    .course-footer {
      margin-top: -5px;
    }
  }
</style>
