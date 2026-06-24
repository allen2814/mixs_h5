import RichMediaMessagePlugin from '@tencentcloud/lite-chat/plugins/rich-media-message';

let registered = false;

/** 注册富媒体消息插件（语音、文件等），需在 wx.$chat 创建后调用 */
export function ensureImMediaPlugin(): void {
  if (registered) return;
  const chat = globalThis.wx?.$chat;
  if (!chat?.use) return;
  chat.use(RichMediaMessagePlugin);
  registered = true;
}
