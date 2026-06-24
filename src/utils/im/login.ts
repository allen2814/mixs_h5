import { ensureImAuth, type ImKefuInfo } from './auth';
import { IM_SELF_AVATAR } from './constants';
import { setImKefuSession } from './kefuSession';
import { ensureImMediaPlugin } from './mediaPlugin';
import { ensureCustomerMessagesInstalled } from './customerMessages';
import { useLoginState } from '@TUIKit/states/LoginState';
import { useConversationListState } from '@TUIKit/states/ConversationListState';

/** 登录 IM 并打开与客服的单聊会话，返回客服展示信息 */
export async function loginImAndOpenCustomerService(): Promise<ImKefuInfo> {
  const { userId, userSig, sdkAppId, kefu } = await ensureImAuth();
  const { login, setSelfInfo } = useLoginState();
  const { setActiveConversation } = useConversationListState();

  setImKefuSession(kefu);
  ensureCustomerMessagesInstalled();

  await login({
    userId,
    userSig,
    sdkAppId,
  });

  ensureImMediaPlugin();

  await setSelfInfo({
    userName: kefu.selfUserName || userId,
    avatarUrl: IM_SELF_AVATAR,
  });

  setActiveConversation(`C2C${kefu.serviceUserId}`);

  return kefu;
}
