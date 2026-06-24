<script setup lang="ts">
  import { ref, watch, computed, nextTick, onMounted, onUnmounted } from 'vue';
  import { useMessageInputState } from '@TUIKit/states/MessageInputState';
  import {
    loginImAndOpenCustomerService,
    useCustomerMessageList,
    sendImAudioMessage,
    sendImFileMessage,
    sendImImageMessage,
    formatFileSize,
    getAudioDuration,
    getImageUrl,
    getMessageAvatar,
    openImFileMessage,
    previewImImageMessage,
    useAudioPlayer,
    h5Platform,
  } from '@/utils/im';
  import { IconFont } from '@nutui/icons-vue-taro';

  const loading = ref(true);
  const chatReady = ref(false);
  const errorMsg = ref('');
  const kefuName = ref('客服中心');

  const { messageList } = useCustomerMessageList();
  const { inputRawValue, updateRawValue, sendMessage } = useMessageInputState();
  const { playingAudioId, togglePlay, stopPlay } = useAudioPlayer();

  const showNewMessageTip = ref(false);
  const newMessageCount = ref(0);
  const autoScroll = ref(true);
  const showMorePanel = ref(false);
  const keyboardHeight = ref(0);
  const inputAreaHeight = ref(100);
  const safeBottom = ref(0);
  const inputMode = ref<'text' | 'voice'>('text');
  const isRecording = ref(false);
  const recordCancelled = ref(false);
  let scrollTimer: ReturnType<typeof setTimeout> | null = null;
  let chatInited = false;
  let recordStartY = 0;

  const recorderManager = h5Platform.getRecorderManager();
  const RECORD_OPTIONS = {
    duration: 60000,
    sampleRate: 44100,
    numberOfChannels: 1,
    encodeBitRate: 192000,
    format: 'aac' as const,
  };

  const newMessageTipText = computed(() => `${newMessageCount.value}条新消息`);
  const listPaddingBottom = computed(() => inputAreaHeight.value + 24);

  const inputAreaStyle = computed(() => ({
    paddingBottom: `${safeBottom.value}px`,
    bottom: `${keyboardHeight.value}px`,
  }));

  const calcLayout = () => {
    const sys = h5Platform.getSystemInfoSync();
    safeBottom.value = sys.safeArea ? sys.screenHeight - sys.safeArea.bottom : 0;
    measureInputArea();
  };

  const measureInputArea = () => {
    nextTick(() => {
      const sys = h5Platform.getSystemInfoSync();
      const fallback = (96 * sys.windowWidth) / 750 + safeBottom.value;
      h5Platform
        .createSelectorQuery()
        .select('.input-area')
        .boundingClientRect((rect) => {
          inputAreaHeight.value = rect?.height || fallback;
        })
        .exec();
    });
  };

  let scrollToBottomTimer: ReturnType<typeof setTimeout> | null = null;

  const scrollToBottom = (retry = 0) => {
    if (scrollToBottomTimer) clearTimeout(scrollToBottomTimer);
    measureInputArea();
    nextTick(() => {
      h5Platform
        .pageScrollTo({
          scrollTop: 999999,
          duration: 0,
        })
        .then(() => {
          if (retry < 5) {
            scrollToBottomTimer = setTimeout(() => scrollToBottom(retry + 1), 150);
          }
        })
        .catch(() => {
          if (retry < 5) {
            scrollToBottomTimer = setTimeout(() => scrollToBottom(retry + 1), 150);
          }
        });
    });
  };

  const onImageLoad = () => {
    if (autoScroll.value) scrollToBottom();
  };

  const checkNearBottom = () => {
    h5Platform
      .createSelectorQuery()
      .select('.message-list')
      .boundingClientRect()
      .exec((res) => {
        const listRect = Array.isArray(res?.[0]) ? res[0][0] : res?.[0];
        if (!listRect) return;
        const windowHeight = h5Platform.getSystemInfoSync().windowHeight;
        const distanceToBottom = listRect.height + listRect.top - windowHeight;
        const isNearBottom = distanceToBottom < inputAreaHeight.value + 80;
        if (isNearBottom) {
          if (showNewMessageTip.value) {
            showNewMessageTip.value = false;
            newMessageCount.value = 0;
          }
          autoScroll.value = true;
        } else {
          autoScroll.value = false;
        }
      });
  };

  const initChatLayout = () => {
    if (chatInited) return;
    chatInited = true;
    calcLayout();
    h5Platform.onKeyboardHeightChange(onKeyboardHeightChange);
    if (typeof globalThis.uni !== 'undefined') {
      globalThis.uni.$on('TUIChat:keyboardHeightChange', onKeyboardHeightChange);
    }
    nextTick(() => {
      measureInputArea();
      scrollToBottom();
    });
  };

  const destroyChatLayout = () => {
    if (!chatInited) return;
    chatInited = false;
    if (scrollTimer) clearTimeout(scrollTimer);
    if (scrollToBottomTimer) clearTimeout(scrollToBottomTimer);
    stopPlay();
    h5Platform.offKeyboardHeightChange(onKeyboardHeightChange);
    if (typeof globalThis.uni !== 'undefined') {
      globalThis.uni.$off('TUIChat:keyboardHeightChange', onKeyboardHeightChange);
    }
  };

  const handleNewMessageTipClick = () => {
    showNewMessageTip.value = false;
    newMessageCount.value = 0;
    autoScroll.value = true;
    scrollToBottom();
  };

  const onPageScroll = () => {
    if (scrollTimer) clearTimeout(scrollTimer);
    scrollTimer = setTimeout(checkNearBottom, 80);
  };

  const onInput = (e: Event) => {
    const target = e.target as HTMLInputElement;
    updateRawValue(target?.value ?? '');
  };

  const sendInputMessage = () => {
    if (!inputRawValue.value) return;
    sendMessage();
    inputRawValue.value = '';
    showMorePanel.value = false;
    calcLayout();
    scrollToBottom();
  };

  const toggleMorePanel = () => {
    showMorePanel.value = !showMorePanel.value;
    calcLayout();
    if (showMorePanel.value) scrollToBottom();
  };

  const toggleInputMode = () => {
    inputMode.value = inputMode.value === 'text' ? 'voice' : 'text';
    showMorePanel.value = false;
    calcLayout();
  };

  const onChooseFile = async () => {
    showMorePanel.value = false;
    calcLayout();
    try {
      const res = await h5Platform.chooseMessageFile({ count: 1, type: 'file' });
      if (!res.tempFiles?.length) return;
      await sendImFileMessage(res);
      scrollToBottom();
    } catch (err: any) {
      if (err?.errMsg?.includes('cancel')) return;
      console.error('[choose file]', err);
      h5Platform.showToast({ title: '发送文件失败', icon: 'none' });
    }
  };

  const onChooseImage = async () => {
    showMorePanel.value = false;
    calcLayout();
    try {
      const res = await h5Platform.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
      });
      if (!res.tempFilePaths?.length) return;
      await sendImImageMessage(res);
      scrollToBottom();
    } catch (err: any) {
      if (err?.errMsg?.includes('cancel')) return;
      console.error('[choose image]', err);
      h5Platform.showToast({ title: '发送图片失败', icon: 'none' });
    }
  };

  const onRecordStart = (e: TouchEvent) => {
    recordStartY = e.touches?.[0]?.clientY || 0;
    recordCancelled.value = false;
    isRecording.value = true;
    recorderManager.start(RECORD_OPTIONS);
  };

  const onRecordMove = (e: TouchEvent) => {
    if (!isRecording.value) return;
    const y = e.touches?.[0]?.clientY || 0;
    recordCancelled.value = recordStartY - y > 80;
  };

  const onRecordEnd = () => {
    if (!isRecording.value) return;
    isRecording.value = false;
    recorderManager.stop();
  };

  const onRecordCancel = () => {
    if (!isRecording.value) return;
    recordCancelled.value = true;
    isRecording.value = false;
    recorderManager.stop();
  };

  recorderManager.onStop(async (res) => {
    if (recordCancelled.value) {
      h5Platform.showToast({ title: '已取消', icon: 'none' });
      return;
    }
    if (!res.tempFilePath || (res.duration || 0) < 500) {
      h5Platform.showToast({ title: '说话时间太短', icon: 'none' });
      return;
    }
    try {
      await sendImAudioMessage(res);
      scrollToBottom();
    } catch (err) {
      console.error('[send audio]', err);
      h5Platform.showToast({ title: '发送语音失败', icon: 'none' });
    }
  });

  recorderManager.onError((err) => {
    isRecording.value = false;
    console.error('[recorder error]', err);
    h5Platform.showToast({ title: '录音失败', icon: 'none' });
  });

  const onKeyboardHeightChange = (res: { height: number }) => {
    keyboardHeight.value = res.height;
    if (res.height > 0) {
      showMorePanel.value = false;
    }
    calcLayout();
    scrollToBottom();
  };

  const onAudioTap = (message: any) => {
    togglePlay(message);
  };

  const onFileTap = (message: any) => {
    openImFileMessage(message);
  };

  const onImageTap = (message: any) => {
    previewImImageMessage(message, messageList.value);
  };

  const initCustomerChat = async () => {
    loading.value = true;
    errorMsg.value = '';
    try {
      const kefu = await loginImAndOpenCustomerService();
      kefuName.value = kefu.serviceName;
      h5Platform.setNavigationBarTitle({ title: kefu.serviceName });
      chatReady.value = true;
      initChatLayout();
    } catch (err: any) {
      errorMsg.value = err?.message || '客服连接失败，请稍后重试';
      h5Platform.showToast({ title: '客服连接失败', icon: 'none' });
      console.error('[customer im login]', err);
    } finally {
      loading.value = false;
    }
  };

  const retry = async () => {
    await initCustomerChat();
  };

  watch(
    messageList,
    (newVal) => {
      if (!newVal?.length) return;
      measureInputArea();
      const lastMessage = newVal[newVal.length - 1];
      if (lastMessage?.flow === 'out') {
        autoScroll.value = true;
        scrollToBottom();
        return;
      }
      if (autoScroll.value) {
        scrollToBottom();
        showNewMessageTip.value = false;
        newMessageCount.value = 0;
      } else {
        newMessageCount.value += 1;
        showNewMessageTip.value = true;
      }
    },
    { deep: true },
  );

  watch(showMorePanel, () => {
    setTimeout(() => {
      measureInputArea();
      if (autoScroll.value) scrollToBottom();
    }, 80);
  });

  onMounted(() => {
    window.addEventListener('scroll', onPageScroll, { passive: true });
    initCustomerChat();
  });

  onUnmounted(() => {
    window.removeEventListener('scroll', onPageScroll);
    destroyChatLayout();
  });
</script>

<template>
  <div class="customer-page">
    <div v-if="loading" class="customer-status">
      <span>正在连接客服...</span>
    </div>

    <div v-else-if="errorMsg" class="customer-status">
      <span class="error-text">{{ errorMsg }}</span>
      <div class="retry-btn" @click="retry">重试</div>
    </div>

    <template v-else-if="chatReady">
      <div class="chat-header">
        <span class="chat-header-title">与 {{ kefuName }} 的对话</span>
      </div>

      <div class="message-list" :style="{ paddingBottom: listPaddingBottom + 'px' }">
        <div
          v-for="(message, index) in messageList"
          :id="'msg-' + index"
          :key="message.ID ? `${message.ID}-${index}` : index"
          class="message-item"
          :class="{ 'message-item-me': message?.flow === 'out' }"
        >
          <img class="avatar" :src="getMessageAvatar(message)" alt="" />
          <div class="message-content">
            <div v-if="message?.type === 'TIMImageElem'" class="image-bubble" @click="onImageTap(message)">
              <img class="msg-image" :src="getImageUrl(message)" @load="onImageLoad" alt="" />
            </div>

            <div v-else class="bubble" :class="{ 'bubble-me': message?.flow === 'out' }">
              <span v-if="message?.type === 'TIMTextElem'" class="text">
                {{ message.payload?.text }}
              </span>

              <div v-else-if="message?.type === 'TIMSoundElem'" class="audio-bubble" @click="onAudioTap(message)">
                <div class="audio-icon" :class="{ playing: playingAudioId === message.ID }"></div>
                <span class="audio-duration">{{ getAudioDuration(message) }}秒</span>
              </div>

              <div v-else-if="message?.type === 'TIMFileElem'" class="file-bubble" @click="onFileTap(message)">
                <div class="file-icon">📄</div>
                <div class="file-info">
                  <span class="file-name">{{ message.payload?.fileName || '文件' }}</span>
                  <span class="file-size">{{ formatFileSize(message.payload?.fileSize) }}</span>
                </div>
              </div>

              <span v-else-if="message?.callMessage?.callTip" class="text">
                {{ message.callMessage.callTip }}
              </span>
            </div>
          </div>
        </div>
        <div id="msg-bottom" class="list-bottom-spacer"></div>
      </div>

      <div v-if="showNewMessageTip" class="new-message-tip" @click="handleNewMessageTipClick">
        {{ newMessageTipText }}
      </div>

      <div v-if="isRecording" class="record-overlay" :class="{ cancelled: recordCancelled }">
        <span>{{ recordCancelled ? '松开手指，取消发送' : '松开发送，上滑取消' }}</span>
      </div>

      <div class="input-area" :style="inputAreaStyle">
        <div class="input-bar">
          <div class="mode-btn" @click="toggleInputMode">
            <IconFont :name="inputMode === 'text' ? 'microphone' : 'edit'" size="26" color="#191919" />
          </div>

          <template v-if="inputMode === 'text'">
            <input
              class="message-input"
              type="text"
              :value="inputRawValue as string"
              enterkeyhint="send"
              placeholder="请输入消息"
              :style="{ borderColor: inputRawValue ? '#006eff' : 'transparent' }"
              @keyup.enter="sendInputMessage"
              @input="onInput"
            />
            <div v-if="!inputRawValue" class="icon-btn more-btn" @click="toggleMorePanel">
              <span class="more-btn-text">+</span>
            </div>
            <div v-else class="send-btn" @click="sendInputMessage">
              <span>发送</span>
            </div>
          </template>

          <div
            v-else
            class="voice-btn"
            :class="{ recording: isRecording }"
            @touchstart="onRecordStart"
            @touchmove="onRecordMove"
            @touchend="onRecordEnd"
            @touchcancel="onRecordCancel"
          >
            <span>{{ isRecording ? '松开 发送' : '按住 说话' }}</span>
          </div>

          <div v-if="inputMode === 'voice'" class="icon-btn more-btn" @click="toggleMorePanel">
            <span class="more-btn-text">+</span>
          </div>
        </div>

        <div v-if="showMorePanel" class="more-panel">
          <div class="panel-content">
            <div class="panel-box" @click="onChooseImage">
              <div class="panel-item">
                <IconFont name="photograph" size="28" color="#555" />
              </div>
              <span class="panel-text">图片</span>
            </div>
            <div class="panel-box" @click="onChooseFile">
              <div class="panel-item">
                <span class="panel-emoji">📎</span>
              </div>
              <span class="panel-text">文件</span>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
  .customer-page {
    width: 100%;
    min-height: 100%;
    background: #fff;
  }

  .customer-status {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100vh;
    color: #666;
    font-size: 14px;

    .error-text {
      margin-bottom: 16px;
      padding: 0 20px;
      color: #999;
      text-align: center;
    }

    .retry-btn {
      padding: 8px 24px;
      border-radius: 20px;
      background: #ff6b35;
      color: #fff;
      font-size: 14px;
      cursor: pointer;
    }
  }

  .chat-header {
    padding: 8px 12px;
    border-bottom: 1px solid #eee;
    background: #f7f8fa;
  }

  .chat-header-title {
    color: #666;
    font-size: 12px;
  }

  .message-list {
    box-sizing: border-box;
    width: 100%;
    padding: 8px;
    background: #fff;
  }

  .message-item {
    display: flex;
    align-items: flex-start;
    margin: 7px 0;

    &.message-item-me {
      flex-direction: row-reverse;

      .audio-bubble {
        flex-direction: row-reverse;
      }
    }
  }

  .avatar {
    flex-shrink: 0;
    width: 40px !important;
    min-width: 40px;
    height: 40px !important;
    min-height: 40px;
    border-radius: 5px;
    background: #eee;
    object-fit: cover;
  }

  .message-content {
    max-width: 70%;
    margin: 0 10px;
  }

  .bubble {
    padding: 10px 12px;
    border-radius: 0 10px 10px;
    background: #f0f2f7;

    &.bubble-me {
      border-radius: 10px 0 10px 10px;
      background: #cce2ff;
    }

    .text {
      color: #333;
      font-size: 14px;
      line-height: 1.5;
      word-break: break-all;
    }
  }

  .image-bubble {
    overflow: hidden;
    border-radius: 6px;
    line-height: 0;
    cursor: pointer;
  }

  .msg-image {
    display: block;
    width: 100%;
    min-width: 60px;
    max-width: 200px;
    height: auto;
    border-radius: 6px;
    background: #eee;
  }

  .audio-bubble {
    display: flex;
    align-items: center;
    min-width: 80px;
    gap: 8px;
    cursor: pointer;
  }

  .audio-icon {
    width: 12px;
    height: 16px;
    opacity: 0.8;
    background: #333;
    clip-path: polygon(0 0, 100% 50%, 0 100%);

    &.playing {
      animation: audio-pulse 0.8s ease-in-out infinite alternate;
    }
  }

  @keyframes audio-pulse {
    from {
      transform: scale(0.9);
      opacity: 0.4;
    }

    to {
      transform: scale(1.1);
      opacity: 1;
    }
  }

  .audio-duration {
    color: #333;
    font-size: 14px;
  }

  .file-bubble {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 140px;
    cursor: pointer;
  }

  .file-icon {
    font-size: 24px;
    line-height: 1;
  }

  .file-info {
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .file-name {
    max-width: 180px;
    overflow: hidden;
    color: #333;
    font-size: 14px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .file-size {
    margin-top: 2px;
    color: #999;
    font-size: 11px;
  }

  .list-bottom-spacer {
    height: 1px;
  }

  .new-message-tip {
    position: fixed;
    z-index: 20;
    right: 10px;
    bottom: calc(90px + env(safe-area-inset-bottom));
    padding: 6px 12px;
    border-radius: 3px;
    background: #fff;
    box-shadow: 0 2px 8px rgb(0 0 0 / 10%);
    color: #1c66e5;
    font-size: 12px;
    cursor: pointer;
  }

  .record-overlay {
    position: fixed;
    z-index: 40;
    top: 40%;
    left: 50%;
    padding: 16px 24px;
    transform: translate(-50%, -50%);
    border-radius: 8px;
    background: rgb(0 0 0 / 75%);
    color: #fff;
    font-size: 14px;
    pointer-events: none;

    &.cancelled {
      background: rgb(200 50 50 / 85%);
    }
  }

  .input-area {
    position: fixed;
    z-index: 100;
    right: 0;
    bottom: 0;
    left: 0;
    width: 100%;
    background: #fff;
  }

  .input-bar {
    display: flex;
    box-sizing: border-box;
    align-items: center;
    width: 100%;
    height: 48px;
    padding: 0 10px;
    border-top: 1px solid #e5e5e5;
    background: #fff;
  }

  .mode-btn {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    cursor: pointer;
  }

  .message-input {
    flex: 1;
    height: 36px;
    margin: 0 8px;
    padding: 0 12px;
    border: 1px solid transparent;
    border-radius: 4px;
    outline: none;
    background: #f0f2f7;
    font-size: 14px;

    &::placeholder {
      color: #999;
      font-size: 14px;
    }
  }

  .voice-btn {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: center;
    height: 36px;
    margin: 0 8px;
    border-radius: 4px;
    background: #f0f2f7;
    color: #333;
    font-size: 14px;
    user-select: none;
    touch-action: none;

    &.recording {
      background: #dce8f8;
      color: #006eff;
    }
  }

  .icon-btn {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    cursor: pointer;
  }

  .more-btn {
    width: 28px;
    height: 28px;
  }

  .more-btn-text {
    color: #555;
    font-size: 26px;
    font-weight: 300;
    line-height: 1;
  }

  .send-btn {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    min-width: 60px;
    height: 36px;
    border-radius: 4px;
    background: #006eff;
    color: #fff;
    font-size: 14px;
    cursor: pointer;
  }

  .more-panel {
    width: 100%;
    height: 125px;
    border-top: 1px solid #eee;
    background: #fff;
  }

  .panel-content {
    display: flex;
    flex-wrap: wrap;
    padding: 10px;
  }

  .panel-box {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 10px;
    cursor: pointer;
  }

  .panel-item {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 64px;
    height: 64px;
    margin-bottom: 4px;
    border-radius: 14px;
    background: #f9fafc;
  }

  .panel-emoji {
    font-size: 28px;
    line-height: 1;
  }

  .panel-text {
    color: rgb(0 0 0 / 40%);
    font-size: 12px;
  }
</style>
