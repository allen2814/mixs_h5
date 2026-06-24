import { IM_H5_USER_ID, IM_H5_USER_SIG, IM_KEFU_NAME, IM_SDK_APP_ID, IM_SERVICE_USER } from './constants';

export interface ImKefuInfo {
  id?: number;
  serviceUserId: string;
  serviceName: string;
  selfUserName: string;
  url?: string;
}

export interface ImAuthResult {
  userId: string;
  userSig: string;
  sdkAppId: number;
  kefu: ImKefuInfo;
}

/** H5 暂写死 IM 鉴权信息，不走微信 code / 后端接口 */
export async function ensureImAuth(): Promise<ImAuthResult> {
  const userId = IM_H5_USER_ID;
  const userSig = IM_H5_USER_SIG;

  return {
    userId,
    userSig,
    sdkAppId: IM_SDK_APP_ID,
    kefu: {
      serviceUserId: IM_SERVICE_USER,
      serviceName: IM_KEFU_NAME,
      selfUserName: userId,
    },
  };
}
