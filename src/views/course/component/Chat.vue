<script setup name="CoursePage" lang="tsx">
  import { getWeChatWorkLink, submitWeChatWorkForm } from '@/api';
  import { ref, reactive, onMounted, nextTick, computed } from 'vue';

  // 类型定义，提高可维护性
  type Question = {
    id: number;
    key: string;
    question: string;
    type?: 'select' | 'input';
    options?: Array<{ value: string; label: string }>;
  };

  type ChatMessage = {
    type?: 'question' | 'answer';
    content: string;
    options?: Array<{ value: string; label: string }>;
    questionId?: number;
  };

  // 定义所有问题和选项
  const questions: Question[] = [
    {
      id: 1,
      key: 'question_e',
      question: '您的姓名是？请在下方输入框输入您的姓名',
      type: 'input',
    },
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
    // {
    //   id: 2,
    //   key: 'question_b',
    //   question: '您的性别是？',
    //   options: [
    //     { value: 'a', label: '男' },
    //     { value: 'b', label: '女' },
    //   ],
    // },
    // {
    //   id: 3,
    //   key: 'question_c',
    //   question: '您平常喜欢的网文类型是？',
    //   options: [
    //     { value: 'a', label: '言情' },
    //     { value: 'b', label: '纯爱' },
    //     { value: 'c', label: '年代' },
    //     { value: 'd', label: '悬疑' },
    //     { value: 'e', label: '影视原著' },
    //     { value: 'f', label: '其他' },
    //   ],
    // },
    // {
    //   id: 4,
    //   key: 'question_d',
    //   question: '您的写作基础是？',
    //   options: [
    //     { value: 'a', label: '新手' },
    //     { value: 'b', label: '有经验' },
    //     { value: 'c', label: '已发表作品' },
    //   ],
    // },
    {
      id: 5,
      key: '',
      question: '已收到您的反馈，恭喜您获得免费申领活动名额，点击下方添加客服立即领取!',
      options: [],
    },
  ];

  // 当前显示的问题索引
  const currentQuestionIndex = ref<number>(0);
  // 聊天消息列表
  const chatMessages = reactive<ChatMessage[]>([]);
  const isShow = ref<boolean>(false);
  // 新增：聊天容器的引用
  const chatContainerRef = ref<HTMLDivElement | null>(null);
  // 显示用户选择的临时状态
  const tempUserSelection = reactive({
    isShow: false,
    text: '',
  });
  // 记录每个问题的回答，用于跟踪哪个问题已回答
  const questionAnswers = reactive<Record<number, string>>({});
  // 企微表单跳转链接数据
  const weWorkLink = reactive<{ link: string; state: string }>({ link: '', state: '' });

  // 添加输入框的值
  const inputValue = ref('');

  const getWeWorkLink = async () => {
    const res = await getWeChatWorkLink();
    Object.assign(weWorkLink, res.data);
  };

  // 初始化第一个问题
  onMounted(() => {
    getWeWorkLink();
    setTimeout(() => {
      isShow.value = true;
      // 添加第一个问题到聊天记录
      addQuestionToChat(questions[0]);
    }, 500);
  });

  // 添加问题到聊天记录
  const addQuestionToChat = (question: Question) => {
    chatMessages.push({
      type: 'question',
      content: question.question,
      options: question.options,
      questionId: question.id,
    });
    // 使用 nextTick 等待 DOM 更新后再滚动
    nextTick(() => scrollToBottom());
  };

  // 修改选择选项的处理函数
  const selectedItem = (option: { value: string; label: string }, questionId: number) => {
    // 显示用户选择
    tempUserSelection.isShow = true;
    tempUserSelection.text = option.label;
    // 存储或更新问题的回答
    questionAnswers[questionId] = option.value;
    // 检查这个问题是否已经有了回答(即是否是更改答案)
    const existingAnswerIndex = chatMessages.findIndex((msg) => msg.type === 'answer' && msg.questionId === questionId);
    setTimeout(() => {
      if (existingAnswerIndex !== -1) {
        // 更新现有回答
        chatMessages[existingAnswerIndex].content = option.label;
      } else {
        // 添加新回答
        chatMessages.push({
          type: 'answer',
          content: option.label,
          questionId,
        });
        // 处理下一个问题
        handleNextQuestion();
      }
      // 清除临时显示
      tempUserSelection.isShow = false;
      // 使用 nextTick 等待 DOM 更新后再滚动
      nextTick(() => scrollToBottom());
    }, 300);
  };

  // 修改输入框的处理函数
  const handleInput = (value: string, questionId: number) => {
    questionAnswers[questionId] = value;
    chatMessages.push({
      type: 'answer',
      content: value,
      questionId,
    });
    inputValue.value = ''; // 清空输入框
    handleNextQuestion();
    nextTick(() => scrollToBottom());
  };

  const scrollToBottom = () => {
    if (chatContainerRef.value) {
      requestAnimationFrame(() => {
        const container = chatContainerRef.value!;
        const scrollTarget = container.scrollHeight;
        // 使用平滑滚动
        const currentPosition = container.scrollTop;
        const distance = scrollTarget - currentPosition;
        // 如果距离很短，直接滚动，避免动画延迟感
        if (distance < 200) {
          container.scrollTop = scrollTarget;
          return;
        }
        // 如果距离较长，使用平滑滚动效果
        const duration = 300; // 毫秒
        const startTime = performance.now();
        function scrollAnimation(currentTime: number) {
          const elapsedTime = currentTime - startTime;
          if (elapsedTime >= duration) {
            container.scrollTop = scrollTarget;
            return;
          }
          // 使用缓动函数计算滚动位置
          const progress = elapsedTime / duration;
          const easeProgress = easeOutCubic(progress);
          container.scrollTop = currentPosition + distance * easeProgress;
          requestAnimationFrame(scrollAnimation);
        }
        requestAnimationFrame(scrollAnimation);
      });
    }
  };

  // 添加缓动函数使滚动更加平滑
  const easeOutCubic = (t: number): number => {
    return 1 - Math.pow(1 - t, 3);
  };

  // 抽取显示下一个问题的逻辑到独立函数
  const handleNextQuestion = () => {
    if (currentQuestionIndex.value < questions.length - 1) {
      currentQuestionIndex.value++;
      setTimeout(() => {
        // 检查下一个问题是否已添加
        const nextQuestionId = questions[currentQuestionIndex.value].id;
        const nextQuestionAdded = chatMessages.some((msg) => msg.type === 'question' && msg.questionId === nextQuestionId);
        if (!nextQuestionAdded) {
          addQuestionToChat(questions[currentQuestionIndex.value]);
        }
      }, 300);
    }
  };

  // 判断是否回答了所有问题
  const allQuestionsAnswered = computed(() => {
    // 检查是否所有必答问题都已回答
    // 这里我们排除最后一个问题，因为它看起来是提示信息而不是需要回答的问题
    const requiredQuestions = questions.slice(0, questions.length - 1);
    return requiredQuestions.every((q) => questionAnswers[q.id] !== undefined);
  });

  const startConsultation = async () => {
    // 确保所有问题都已回答
    if (!allQuestionsAnswered.value) {
      return;
    }

    // 创建提交数据对象
    const formData: Record<string, string> = {};

    // 遍历所有问题答案，提取key和value
    Object.entries(questionAnswers).forEach(([questionId, answer]) => {
      const question = questions.find((q) => q.id === parseInt(questionId));
      if (question && question.key) {
        formData[question.key] = answer;
      }
    });
    // 提交带有问题键值对的数据
    await submitWeChatWorkForm({
      ...formData,
      ...(weWorkLink as any),
    });
    const link = weWorkLink.link as string;
    window.location.href = link;
  };
</script>

<template>
  <div class="chat-container">
    <!-- 咨询步骤界面 -->
    <div class="consultation-setup" v-if="isShow" ref="chatContainerRef">
      <!-- 聊天消息列表和问题选项 -->
      <div class="chat-messages">
        <div v-for="(message, idx) in chatMessages" :key="idx" class="chat-message">
          <!-- 问题消息 -->
          <div v-if="message.type === 'question'" class="question-block">
            <div class="consultation-step-left">
              <img src="@/assets/images/course/avatar.png" alt="兔U课程老师" />
              <div>
                <div class="consultation-step-title">
                  <span>兔U课程老师</span>
                  <span>{{ message.content }}</span>
                </div>
              </div>
            </div>

            <!-- 该问题对应的选项 -->
            <div class="consultation-step-content">
              <!-- 选择类型的问题 -->
              <template v-if="message.options">
                <div
                  class="consultation-step-content-item"
                  v-for="item in message.options"
                  :key="item.value"
                  @click="selectedItem(item, message.questionId!)"
                  :class="{ 'selected': questionAnswers[message.questionId!] === item.value }"
                >
                  {{ item.label }}
                </div>
              </template>

              <!-- 输入类型的问题 -->
              <template v-else-if="!message.options">
                <div class="input-container">
                  <van-field
                    v-model="inputValue"
                    placeholder="请输入您的回答"
                    :rules="[{ required: true, message: '请输入内容' }]"
                    maxlength="20"
                    show-word-limit
                  />
                  <van-button class="submit-input" @click="handleInput(inputValue, message.questionId!)" :disabled="!inputValue">
                    提交
                  </van-button>
                </div>
              </template>
            </div>
          </div>

          <!-- 回答消息 -->
          <div v-else class="consultation-step-right">
            <div class="consultation-step-right-item">
              <span>{{ message.content }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 临时显示用户选择 -->
      <div class="consultation-step-right" v-if="tempUserSelection.isShow">
        <div class="consultation-step-right-item">
          <span>{{ tempUserSelection.text }}</span>
        </div>
      </div>
    </div>

    <div class="chat-container" v-else>
      <div class="chat-container-loading">
        <van-loading type="spinner" color="#fc4839" />
      </div>
    </div>

    <!-- 咨询按钮 -->
    <div class="start-consultation">
      <van-button
        round
        class="consult-button"
        @click="startConsultation"
        :disabled="!allQuestionsAnswered"
        :class="{ 'disabled-button': !allQuestionsAnswered }"
      >
        立即咨询
      </van-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .chat-container {
    display: flex;
    flex-direction: column;
    width: 100%;
    min-height: 300px;
    max-height: 500px;
    background-color: #fff;

    .chat-container-loading {
      display: flex;
      flex: 1;
      align-items: center;
      justify-content: center;
    }
  }

  .consultation-setup {
    margin-top: 34px;
    padding: 0 15px 34px;
    overflow-y: auto;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
    will-change: scroll-position;

    .chat-messages {
      display: flex;
      flex-direction: column;
      gap: 20px;
      margin-bottom: 20px;
    }

    .chat-message {
      width: 100%;
    }

    .question-block {
      display: flex;
      flex-direction: column;
    }

    .consultation-step-left {
      display: flex;

      img {
        width: 30px;
        height: 30px;
        margin-right: 10px;
        border-radius: 50%;
      }

      .consultation-step-title {
        display: flex;
        flex-direction: column;

        span:first-child {
          margin-bottom: 5px;
          color: rgb(99 99 99 / 100%);
          font-size: 10px;
          font-weight: 400;
          letter-spacing: 0;
          line-height: 14.48px;
        }

        span:last-child {
          display: flex;
          position: relative;
          align-items: center;
          justify-content: center;
          width: 216px;
          height: auto;
          min-height: 25px;
          padding: 6px 8px;
          border: 1px solid rgb(194 194 194 / 100%);
          border-radius: 8px;
          opacity: 1;
          background: rgb(255 255 255 / 100%);
          box-shadow: 0 1px 3px rgb(0 0 0 / 5%);
          color: rgb(33 33 33 / 100%);
          font-size: 12px;
          font-weight: 400;
          text-align: center;

          &::before {
            content: '';
            position: absolute;
            top: 50%;
            left: -5px;
            width: 8px;
            height: 8px;
            transform: translateY(-50%) rotate(45deg);
            border-bottom: 1px solid rgb(194 194 194 / 100%);
            border-left: 1px solid rgb(194 194 194 / 100%);
            background: #fff;
          }
        }
      }
    }

    .consultation-step-content {
      display: flex;
      flex-direction: column;
      margin-top: 23px;
      gap: 10px;

      .consultation-step-content-item {
        align-self: flex-start;
        width: auto;
        min-width: 100px;
        padding: 8px 20px;
        transition: all 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        border-radius: 5px;
        background: rgb(252 72 57 / 100%);
        color: rgb(255 255 255 / 100%);
        font-size: 16px;
        font-weight: 400;
        text-align: left;
        white-space: nowrap;
        cursor: pointer;
        will-change: transform, opacity;

        &:hover {
          transform: translateY(-2px);
          opacity: 0.9;
        }

        &.selected {
          background: rgb(220 50 35 / 100%);
          box-shadow: 0 2px 4px rgb(0 0 0 / 10%);
        }
      }

      .input-container {
        display: flex;
        flex-direction: column;
        width: 100%;
        gap: 10px;

        .submit-input {
          width: 100%;
          height: 40px;
          border: none;
          border-radius: 5px;
          background: rgb(252 72 57 / 100%);
          color: white;

          &:disabled {
            background: rgb(252 72 57 / 50%);
          }
        }
      }
    }

    .consultation-step-right {
      display: flex;
      justify-content: end;
      margin-top: 20px;

      .consultation-step-right-item {
        display: flex;
        position: relative;
        align-items: center;
        justify-content: center;
        width: 165px;
        height: auto;
        min-height: 30px;
        padding: 6px 12px;
        border: 1px solid rgb(255 3 3 / 100%);
        border-radius: 8px;
        opacity: 1;
        background: rgb(255 255 255 / 100%);
        box-shadow: 0 1px 3px rgb(0 0 0 / 5%);
        font-size: 16px;
        font-weight: 400;

        &::before {
          content: '';
          position: absolute;
          top: 50%;
          right: -5px;
          width: 8px;
          height: 8px;
          transform: translateY(-50%) rotate(45deg);
          border-top: 1px solid rgb(255 3 3 / 100%);
          border-right: 1px solid rgb(255 3 3 / 100%);
          background: #fff;
        }
      }
    }
  }

  .start-consultation {
    display: flex;
    justify-content: center;
    padding: 20px;
  }

  .consult-button {
    width: 220px;
    height: 46px;
    border-radius: 16.73px;
    opacity: 1;
    background: rgb(252 72 57 / 100%);
    color: rgb(255 255 255 / 100%);
    font-size: 24px;
    font-weight: 400;
    letter-spacing: 0;
    line-height: 34.75px;
    text-align: left;
    vertical-align: top;

    &.disabled-button {
      background: rgb(252 72 57 / 50%);
      cursor: not-allowed;
    }
  }
</style>
