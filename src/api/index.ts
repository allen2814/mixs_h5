import { http } from '@/utils/request';

/**
 * 账号密码登录
 * @returns UseAxiosReturn
 */
export function loginPassword() {
  return http.post(`/api/login`, {
    data: { name: '123' },
  });
}

/**
 * 兑换码兑换
 * @returns UseAxiosReturn
 */
export function codePost(data) {
  return http.post('/api/promotion/redeem/exchange', data);
}
