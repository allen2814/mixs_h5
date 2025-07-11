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

/**
 * 手机号查验
 * @returns UseAxiosReturn
 */
export function phoneGet(params) {
  return http.get('/api/promotion/redeem/phone', { params });
}

/**
 * 获取CV列表
 * @returns UseAxiosReturn
 */
export function getCVList() {
  return http.get('/basic-api/album/cvShow/detail');
}

/**
 * 获取企微表单跳转链接
 * @returns UseAxiosReturn
 */
export function getWeChatWorkLink() {
  return http.get('/api/wework/link');
}

/**
 * 提交企微表单
 * @returns UseAxiosReturn
 */
export function submitWeChatWorkForm(data) {
  return http.post('/api/wework/form', data);
}

/**
 * 获取检测链接传参
 * @returns UseAxiosReturn
 */
export function getWeChatEnvironment(params) {
  return http.get('/admin/surrender/wechat_record', { params });
}

/**
 * 获取故事课程详情
 * @returns UseAxiosReturn
 */
export function getStoryCourse(id) {
  return http.get(`/basic-api/novel/content/detail/${id}`);
}

/**
 * 获取金兔奖活动状态
 * @returns UseAxiosReturn
 */
export function getGoldenRabbitAwardStatus(params) {
  return http.get('/app/v1/web/golden_turnip/can_receive', { params });
}

/**
 * 领取金兔奖
 * @returns UseAxiosReturn
 */
export function receiveGoldenRabbitAward(data) {
  return http.post('/app/v1/web/golden_turnip/receive', data);
}
