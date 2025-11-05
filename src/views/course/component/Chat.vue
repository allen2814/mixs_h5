<script setup name="CoursePage" lang="tsx">
  import { getWeChatWorkLink, submitWeChatWorkForm } from '@/api';
  import { ref, reactive, onMounted, nextTick, computed, PropType, watch } from 'vue';

  // 定义 props
  const props = defineProps({
    questions: {
      type: Array as PropType<Question[]>,
      required: true,
    },
    avatar: {
      type: String,
      required: true,
    },
    teacherName: {
      type: String,
      default: '课程老师',
    },
    typeLink: {
      type: String,
      default: '',
    },
    disableButtonCondition: {
      type: Function as PropType<(answers: Record<number, string>) => boolean>,
      default: () => false,
    },
  });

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

  // 修改初始化逻辑，使用传入的 questions
  onMounted(() => {
    getWeWorkLink();
    setTimeout(() => {
      isShow.value = true;
      // 添加第一个问题到聊天记录
      addQuestionToChat(props.questions[0]);
    }, 500);
  });

  // 添加问题到聊天记录
  const addQuestionToChat = (question: Question) => {
    // 如果是最后一个问题，需要检查按钮状态
    if (question.id === props.questions[props.questions.length - 1].id) {
      // 如果按钮被禁用，不显示最后一个问题
      if (!allQuestionsAnswered.value) {
        return;
      }
      // 最后一个问题直接添加到末尾
      chatMessages.push({
        type: 'question',
        content: question.question,
        options: question.options,
        questionId: question.id,
      });
    } else {
      // 找到最后一个回答消息的位置
      const lastAnswerIndex = chatMessages.findIndex((msg) => msg.type === 'answer');

      if (lastAnswerIndex === -1) {
        // 如果没有回答消息，直接添加到末尾
        chatMessages.push({
          type: 'question',
          content: question.question,
          options: question.options,
          questionId: question.id,
        });
      } else {
        // 在最后一个回答消息之后插入新问题
        chatMessages.splice(lastAnswerIndex + 1, 0, {
          type: 'question',
          content: question.question,
          options: question.options,
          questionId: question.id,
        });
      }
    }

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
    if (currentQuestionIndex.value < props.questions.length - 1) {
      currentQuestionIndex.value++;
      setTimeout(() => {
        // 检查下一个问题是否已添加
        const nextQuestionId = props.questions[currentQuestionIndex.value].id;
        const nextQuestionAdded = chatMessages.some((msg) => msg.type === 'question' && msg.questionId === nextQuestionId);
        if (!nextQuestionAdded) {
          // 如果是最后一个问题，需要检查按钮状态
          if (nextQuestionId === props.questions[props.questions.length - 1].id) {
            if (allQuestionsAnswered.value) {
              addQuestionToChat(props.questions[currentQuestionIndex.value]);
            }
          } else {
            addQuestionToChat(props.questions[currentQuestionIndex.value]);
          }
        }
      }, 300);
    }
  };

  // 判断是否回答了所有问题
  const allQuestionsAnswered = computed(() => {
    // 检查是否所有必答问题都已回答
    const requiredQuestions = props.questions.slice(0, props.questions.length - 1);
    const basicCondition = requiredQuestions.every((q) => questionAnswers[q.id] !== undefined);

    // 添加自定义条件判断
    return basicCondition && !props.disableButtonCondition(questionAnswers);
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
      const question = props.questions.find((q) => q.id === parseInt(questionId));
      if (question && question.key) {
        formData[question.key] = answer;
      }
    });
    try {
      // 提交带有问题键值对的数据
      await submitWeChatWorkForm({
        ...formData,
        ...(weWorkLink as any),
        type: props.typeLink || undefined,
        question_d: props.typeLink || undefined,
      });
    } catch (error) {
      console.error('提交失败:', error);
    } finally {
      const link = weWorkLink.link as string;
      window.location.href = link;
    }
  };

  // 添加一个 watch 来监听 allQuestionsAnswered 的变化
  watch(allQuestionsAnswered, (newValue) => {
    if (newValue) {
      // 如果按钮变为可点击状态，检查是否需要显示最后一个问题
      const lastQuestion = props.questions[props.questions.length - 1];
      const lastQuestionAdded = chatMessages.some((msg) => msg.type === 'question' && msg.questionId === lastQuestion.id);
      if (!lastQuestionAdded) {
        // 最后一个问题直接添加到末尾
        chatMessages.push({
          type: 'question',
          content: lastQuestion.question,
          options: lastQuestion.options,
          questionId: lastQuestion.id,
        });
      }
    } else {
      // 如果按钮变为不可点击状态，移除最后一个问题
      const lastQuestion = props.questions[props.questions.length - 1];
      const lastQuestionIndex = chatMessages.findIndex((msg) => msg.type === 'question' && msg.questionId === lastQuestion.id);
      if (lastQuestionIndex !== -1) {
        chatMessages.splice(lastQuestionIndex, 1);
      }
    }
  });

  // 按照 questionId 排序消息，确保问题和回答按照 id 顺序显示
  const sortedChatMessages = computed(() => {
    return [...chatMessages].sort((a, b) => {
      // 如果两个消息都有 questionId，按照 questionId 排序
      if (a.questionId !== undefined && b.questionId !== undefined) {
        // 如果 questionId 相同，问题应该在回答之前（type === 'question' 排在前面）
        if (a.questionId === b.questionId) {
          return a.type === 'question' ? -1 : 1;
        }
        return a.questionId - b.questionId;
      }
      // 如果只有一个有 questionId，有 questionId 的排在后面（保持原有逻辑）
      if (a.questionId !== undefined) return 1;
      if (b.questionId !== undefined) return -1;
      // 如果都没有 questionId，保持原有顺序
      return 0;
    });
  });
</script>

<template>
  <div class="chat-container">
    <!-- 咨询步骤界面 -->
    <div class="consultation-setup" v-if="isShow" ref="chatContainerRef">
      <!-- 聊天消息列表和问题选项 -->
      <div class="chat-messages">
        <div
          v-for="(message, idx) in sortedChatMessages"
          :key="`${message.questionId || 'temp'}-${message.type || 'unknown'}-${idx}`"
          class="chat-message"
        >
          <!-- 问题消息 -->
          <div v-if="message.type === 'question'" class="question-block">
            <div class="consultation-step-left">
              <img :src="avatar" :alt="teacherName" />
              <div>
                <div class="consultation-step-title">
                  <span>{{ teacherName }}</span>
                  <span>{{ message.content }}</span>
                </div>
              </div>
            </div>

            <!-- 该问题对应的选项 -->
            <div class="consultation-step-content" v-if="!questionAnswers[message.questionId!]">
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
      justify-self: flex-end;
      margin-top: 20px;

      .consultation-step-right-item {
        display: flex;
        position: relative;
        align-items: center;
        justify-self: flex-end;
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
