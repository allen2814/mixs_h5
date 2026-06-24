import { IM_SERVICE_USER } from './constants';

export interface ImKefuSession {
  /** 客服 IM userID */
  serviceUserId: string;
  /** 客服展示名称 */
  serviceName: string;
  /** 当前用户展示名称 */
  selfUserName: string;
}

let kefuSession: ImKefuSession | null = null;

export function setImKefuSession(session: ImKefuSession) {
  kefuSession = session;
}

export function getImKefuSession(): ImKefuSession | null {
  return kefuSession;
}

/** 当前会话客服 userID，未拉取 kefu 信息时回退到默认常量 */
export function getImServiceUserId(): string {
  return kefuSession?.serviceUserId || IM_SERVICE_USER;
}
