import { ref, type Ref } from 'vue';
import TencentCloudChat from '@tencentcloud/lite-chat/basic';
import TUIStore from '@TUIKit/utils/TUIStore';
import { EVENT } from '@TUIKit/constants/event';
import { JSONToObject, formatDuration } from '@TUIKit/utils';
import { getImServiceUserId } from './kefuSession';
import { IM_SELF_AVATAR, IM_KEFU_AVATAR } from './constants';
import h5Platform from './h5-platform';

const SUPPORTED_TYPES = new Set(['TIMTextElem', 'TIMSoundElem', 'TIMFileElem', 'TIMImageElem', 'TIMCustomElem']);

const activeConversationID = ref<string | undefined>(undefined);
const conversationMessageMap = ref<Map<string, any[]>>(new Map());
const messageList = ref<any[] | undefined>(undefined);

function shouldIncludeMessage(message: any): boolean {
  const { type } = message;
  if (!SUPPORTED_TYPES.has(type)) return false;

  if (type === 'TIMCustomElem') {
    if (message?._isExcludedFromLastMessage && message?._isExcludedFromUnreadCount) {
      return false;
    }
    const callMessage = handleCallKitSignaling(message);
    if (!callMessage.callTip) return false;
    message.callMessage = callMessage;
  }
  return true;
}

function handleCallKitSignaling(message: any) {
  const callMessage: any = JSONToObject(message.payload.data);
  const objectData = JSONToObject(callMessage?.data);
  const callType = objectData.call_type;
  let callTip = '';
  const myUserID = wx.$chat!.getLoginUser();
  adjustCallMessageDirection(message);

  switch (callMessage?.actionType) {
    case 1:
      callTip = objectData?.data?.cmd === 'hangup' ? `通话时长: ${formatDuration(Number(objectData?.call_end))}` : '发起通话';
      break;
    case 2:
      callTip = callMessage?.inviter === myUserID ? '已取消' : '对方已取消';
      break;
    case 4:
      if (objectData?.line_busy === 'line_busy' || objectData?.data?.message === 'lineBusy') {
        callTip = callMessage?.inviter === myUserID ? '对方忙线中' : '忙线未接听';
      } else {
        callTip = callMessage?.inviter === myUserID ? '对方已拒绝' : '已拒绝';
      }
      break;
    case 5:
      callTip = callMessage?.inviter === myUserID ? '对方无应答' : '超时无应答';
      break;
    default:
      callTip = '';
  }

  return { callTip, callType };
}

function adjustCallMessageDirection(message: any) {
  const myUserID = wx.$chat!.getLoginUser();
  const callMessage = JSONToObject(message.payload.data);
  const customData = JSONToObject(callMessage?.data);
  if (customData?.data?.consumed !== true) {
    const inviter = customData?.data?.inviter;
    const { from, to } = message;
    if (inviter !== myUserID && message.from === myUserID) {
      message.from = to;
      message.to = from;
      message.flow = 'in';
    }
    if (inviter === myUserID && message.from !== myUserID) {
      message.from = to;
      message.to = from;
      message.flow = 'out';
    }
  }
}

function enrichMessageAvatar(message: any) {
  message.avatar = message?.flow === 'out' ? IM_SELF_AVATAR : IM_KEFU_AVATAR;
}

function appendMessages(messages: any[]) {
  messages.forEach((message) => {
    const { conversationID } = message;
    if (!conversationID || !shouldIncludeMessage(message)) return;

    enrichMessageAvatar(message);

    const currentMessages = conversationMessageMap.value.get(conversationID) || [];
    const exists = currentMessages.some((m) => m.ID === message.ID);
    if (exists) return;

    const updatedMessages = [...currentMessages, message];
    conversationMessageMap.value.set(conversationID, updatedMessages);

    if (conversationID === activeConversationID.value) {
      messageList.value = updatedMessages;
    }
  });
}

function onMessageListUpdated(event: { data: any[] }) {
  appendMessages(event.data);
}

function onMessageSend(messages: any[]) {
  onMessageListUpdated({ data: messages });
}

async function loadHistoryMessages(conversationID: string) {
  if (!wx.$chat?.getMessageList) return;
  try {
    const res = await wx.$chat.getMessageList({ conversationID });
    const list = res?.data?.messageList || [];
    if (list.length) appendMessages(list);
  } catch (err) {
    console.warn('[customerMessages] load history failed', err);
  }
}

function onActiveConversationIDUpdated(conversationID: string) {
  activeConversationID.value = conversationID;
  const messages = conversationMessageMap.value.get(conversationID) || [];
  messageList.value = messages;
  loadHistoryMessages(conversationID);
}

function onLoginSuccess() {
  wx.$chat!.on(TencentCloudChat.EVENT.MESSAGE_RECEIVED, onMessageListUpdated);
}

function onLogoutSuccess() {
  wx.$chat!.off(TencentCloudChat.EVENT.MESSAGE_RECEIVED, onMessageListUpdated);
  dispose();
}

function dispose() {
  TUIStore.unSubscribeEvent(EVENT.LOGIN_SUCCESS, onLoginSuccess);
  TUIStore.unSubscribeEvent(EVENT.LOGOUT_SUCCESS, onLogoutSuccess);
  TUIStore.unSubscribeEvent(EVENT.ACTIVE_CONV_UPDATED, onActiveConversationIDUpdated);
  TUIStore.unSubscribeEvent(EVENT.SEND_MESSAGE, onMessageSend);
}

let messagesInstalled = false;

function install() {
  if (messagesInstalled) return;
  messagesInstalled = true;
  TUIStore.subscribeEvent(EVENT.LOGIN_SUCCESS, onLoginSuccess);
  TUIStore.subscribeEvent(EVENT.LOGOUT_SUCCESS, onLogoutSuccess);
  TUIStore.subscribeEvent(EVENT.ACTIVE_CONV_UPDATED, onActiveConversationIDUpdated);
  TUIStore.subscribeEvent(EVENT.SEND_MESSAGE, onMessageSend);
}

export function ensureCustomerMessagesInstalled() {
  install();
}

export function getMessageAvatar(message: any): string {
  return message?.flow === 'out' ? IM_SELF_AVATAR : IM_KEFU_AVATAR;
}

export function useCustomerMessageList(): { messageList: Ref<any[] | undefined> } {
  ensureCustomerMessagesInstalled();
  return { messageList };
}

export async function sendImAudioMessage(recordResult: { tempFilePath: string; duration: number; file?: File }): Promise<void> {
  if (!wx.$chat?.createAudioMessage) {
    throw new Error('语音功能未就绪');
  }
  const payload = recordResult.file ? { file: recordResult.file } : { file: recordResult };
  const message = wx.$chat.createAudioMessage({
    to: getImServiceUserId(),
    conversationType: TencentCloudChat.TYPES.CONV_C2C,
    payload,
  });
  await wx.$chat.sendMessage(message);
  TUIStore.emitEvent(EVENT.SEND_MESSAGE, [message]);
}

export async function sendImFileMessage(fileRes: {
  tempFiles?: Array<{ name: string; size: number; path: string; file: File }>;
}): Promise<void> {
  if (!wx.$chat?.createFileMessage) {
    throw new Error('文件功能未就绪');
  }
  const message = wx.$chat.createFileMessage({
    to: getImServiceUserId(),
    conversationType: TencentCloudChat.TYPES.CONV_C2C,
    payload: { file: fileRes },
  });
  await wx.$chat.sendMessage(message);
  TUIStore.emitEvent(EVENT.SEND_MESSAGE, [message]);
}

export async function sendImImageMessage(imageRes: {
  tempFilePaths?: string[];
  tempFiles?: Array<{ path: string; file: File }>;
}): Promise<void> {
  if (!wx.$chat?.createImageMessage) {
    throw new Error('图片功能未就绪');
  }
  const message = wx.$chat.createImageMessage({
    to: getImServiceUserId(),
    conversationType: TencentCloudChat.TYPES.CONV_C2C,
    payload: { file: imageRes },
  });
  await wx.$chat.sendMessage(message);
  TUIStore.emitEvent(EVENT.SEND_MESSAGE, [message]);
}

export function getImageUrl(message: any): string {
  const payload = message?.payload;
  if (!payload) return '';

  const localPath = payload.tempImagePath || payload.tempFilePath;
  if (localPath) return localPath;

  const infos = payload.imageInfoArray;
  if (Array.isArray(infos) && infos.length) {
    const preferred = infos.find((item: any) => item?.type === 2) || infos.find((item: any) => item?.type === 1) || infos[0];
    return preferred?.imageUrl || preferred?.url || preferred?.ImageUrl || '';
  }

  return payload.imageUrl || payload.url || '';
}

export function previewImImageMessage(message: any, allMessages?: any[]): void {
  const current = getImageUrl(message);
  if (!current) {
    h5Platform.showToast({ title: '图片地址无效', icon: 'none' });
    return;
  }

  const urls = (allMessages || [])
    .filter((item) => item?.type === 'TIMImageElem')
    .map(getImageUrl)
    .filter(Boolean);

  h5Platform.previewImage({
    current,
    urls: urls.length ? urls : [current],
  });
}

export function formatFileSize(bytes?: number): string {
  const size = bytes || 0;
  if (size < 1024) return `${size}B`;
  if (size < 1048576) return `${(size / 1024).toFixed(1)}KB`;
  return `${(size / 1048576).toFixed(1)}MB`;
}

export function getAudioDuration(message: any): number {
  return message?.payload?.second || message?.payload?.duration || 0;
}

export async function openImFileMessage(message: any): Promise<void> {
  const url = message?.payload?.fileUrl || message?.payload?.url;
  if (!url) {
    h5Platform.showToast({ title: '文件地址无效', icon: 'none' });
    return;
  }
  h5Platform.showLoading({ title: '下载中...' });
  try {
    const { tempFilePath } = await h5Platform.downloadFile({ url });
    await h5Platform.openDocument({ filePath: tempFilePath, showMenu: true });
  } catch (err) {
    console.error('[openImFileMessage]', err);
    h5Platform.showToast({ title: '无法打开文件', icon: 'none' });
  } finally {
    h5Platform.hideLoading();
  }
}

let audioCtx: ReturnType<typeof h5Platform.createInnerAudioContext> | null = null;
const playingAudioId = ref<string | null>(null);

export function useAudioPlayer() {
  const togglePlay = (message: any) => {
    const url = message?.payload?.url || message?.payload?.remoteAudioUrl;
    const id = message?.ID;
    if (!url || !id) return;

    if (playingAudioId.value === id) {
      audioCtx?.stop();
      playingAudioId.value = null;
      return;
    }

    audioCtx?.destroy();
    audioCtx = h5Platform.createInnerAudioContext();
    audioCtx.src = url;
    audioCtx.onEnded(() => {
      playingAudioId.value = null;
    });
    audioCtx.onStop(() => {
      playingAudioId.value = null;
    });
    audioCtx.onError(() => {
      playingAudioId.value = null;
      h5Platform.showToast({ title: '播放失败', icon: 'none' });
    });
    audioCtx.play();
    playingAudioId.value = id;
  };

  const stopPlay = () => {
    audioCtx?.stop();
    playingAudioId.value = null;
  };

  return { playingAudioId, togglePlay, stopPlay };
}
