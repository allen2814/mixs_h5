<script setup name="CoursePage" lang="tsx">
  import Chat from './component/Chat.vue';
  import { useRoute } from 'vue-router';
  import { getWeChatEnvironment } from '@/api';
  import { computed, onMounted } from 'vue';
  import avatar from '/assets/images/course/avatar.png';

  // 定义问题列表
  const questions = [
    {
      id: 1,
      key: 'question_a',
      question: '您的性别是？',
      type: 'select',
      options: [
        { value: 'a', label: 'A：男' },
        { value: 'b', label: 'B：女' },
      ],
    },
    {
      id: 2,
      key: 'question_b',
      question: '您的年龄是？',
      type: 'select',
      options: [
        { value: 'a', label: 'A：18-25岁' },
        { value: 'b', label: 'B：26-35岁' },
        { value: 'c', label: 'C：36-45岁' },
        { value: 'd', label: 'D：46岁以上' },
      ],
    },
    {
      id: 3,
      key: 'question_c',
      question: '您的联系方式？',
      type: 'input',
    },
    {
      id: 4,
      key: '',
      question: '已收到您的反馈，恭喜您获得免费申领活动名额，点击下方添加客服立即领取!',
      options: [],
    },
  ] as any[];

  const route = useRoute();

  // 从 URL 参数或路径中获取图片名称（不带后缀）
  const imageName = computed(() => {
    // 优先从 query 参数获取
    let image = route.query.image as string;

    // 如果没有 query 参数，尝试从路径中提取（如 /course/scbx）
    if (!image && route.path) {
      const pathParts = route.path.split('/');
      const lastPart = pathParts[pathParts.length - 1];
      if (lastPart && ['scbx', 'tgdr', 'xmys'].includes(lastPart)) {
        image = lastPart;
      }
    }

    // 支持的图片名称：scbx, tgdr, xmys
    const validImages = ['scbx', 'tgdr', 'xmys'];
    if (image && validImages.includes(image)) {
      return image;
    }
    return null;
  });

  // 根据图片名称获取图片路径
  const imagePath = computed(() => {
    if (!imageName.value) {
      return '/assets/images/course/courseTitle.jpg'; // 默认图片
    }
    // 根据图片名称确定文件扩展名
    const extMap: Record<string, string> = {
      scbx: 'jpg',
      tgdr: 'png',
      xmys: 'jpg',
    };
    const ext = extMap[imageName.value] || 'jpg';
    return `/assets/images/course/new2025_11/${imageName.value}.${ext}`;
  });

  onMounted(async () => {
    await getWeChatEnvironment(route.query);
  });
</script>

<template>
  <div class="course-container">
    <img :src="imagePath" alt="course" />
    <Chat
      :questions="questions"
      :avatar="avatar"
      teacher-name="兔U课程老师"
      :disable-button-condition="() => false"
      :type-link="imageName || ''"
    />
  </div>
</template>

<style lang="scss" scoped>
  .course-container {
    width: 100%;

    img {
      width: 100%;
    }
  }
</style>
