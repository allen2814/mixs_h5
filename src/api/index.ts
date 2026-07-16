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

// 支付相关接口
/**
 * 支付宝支付
 * @param data 支付信息
 * @returns UseAxiosReturn
 */
export function alipayPayment(data: { activityId: string }) {
  const formData = new FormData();
  formData.append('activityId', data.activityId);
  return http.post('/v1/activity/payment/alipay', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
}

/**
 * 微信支付
 * @param data 支付信息
 * @returns UseAxiosReturn
 */
export function wxpayPayment(data: { activityId: string }) {
  const formData = new FormData();
  formData.append('activityId', data.activityId);

  return http.post('/v1/activity/payment/wxpay', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
}

/**
 * 新年套餐微信支付
 * @param data 支付信息
 * @returns UseAxiosReturn
 */
export function newYearPackageWxpay(data: Record<string, any>, token: string) {
  const formData = new FormData();
  Object.keys(data).forEach((key) => {
    formData.append(key, data[key]);
  });

  return http.post('/v1/new_year_package/wxpay', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      Authorization: token,
    },
  });
}

/**
 * 查询支付状态
 * @param orderId 订单ID
 * @returns UseAxiosReturn
 */
export function queryPaymentStatus(orderId: string) {
  return http.get(`/v1/activity/payment/status/${orderId}`);
}

/**
 * 获取支付日志
 * @returns UseAxiosReturn
 */
export function getLogData(params: { activityId: string }) {
  return http.get('/v1/activity/payment/list', { params });
}

/**
 * 获取描述项
 * @returns UseAxiosReturn
 */
export function getDescriptionItems(params: { id: number; sound_id: string }) {
  return http.get('/basic-api/album/web/info', { params });
}

/**
 * 获取续费信息
 * @returns UseAxiosReturn
 */
export function getRenewalment(params: { user_id: string }) {
  return http.get('/basic-api/app/web/checkin/' + params.user_id);
}

/**
 * 获取投喂榜,萌主榜
 * @returns UseAxiosReturn
 */
export function get2025MoonRanking(type: 'feeding' | 'master' = 'feeding') {
  const pathMap = {
    feeding: '/basic-api/behavior/activity/album_feed/list',
    master: '/basic-api/behavior/activity/cute_master/list',
  };
  return http.get(pathMap[type]);
}

/**
 * 获取公众号授权信息
 * @returns UseAxiosReturn
 */
export function getWeChatAuthInfo() {
  return http.get('/wechat-api/wechat/response');
}

// 手办商城相关接口
/**
 * 获取商品列表
 * @param params 查询参数
 * @returns UseAxiosReturn
 */
export function getReviewShoppingProducts(params?: { page?: number; pageSize?: number; keyword?: string }) {
  return http.get('/api/review-shopping/products', { params });
}

/**
 * 获取商品详情
 * @param id 商品ID
 * @returns UseAxiosReturn
 */
export function getReviewShoppingProductDetail(id: number) {
  return http.get(`/api/review-shopping/products/${id}`);
}

/**
 * 创建订单
 * @param data 订单数据
 * @returns UseAxiosReturn
 */
export function createReviewShoppingOrder(data: {
  products: Array<{ productId: number; styleId: number; quantity: number }>;
  receiver: { name: string; phone: string; address: string };
  paymentMethod: string;
}) {
  return http.post('/api/review-shopping/orders', data);
}

/**
 * 获取订单列表
 * @returns UseAxiosReturn
 */
export function getReviewShoppingOrders() {
  return http.get('/api/review-shopping/orders');
}

/**
 * 获取订单详情
 * @param id 订单ID
 * @returns UseAxiosReturn
 */
export function getReviewShoppingOrderDetail(id: number) {
  return http.get(`/api/review-shopping/orders/${id}`);
}

/**
 * 支付订单
 * @param id 订单ID
 * @param paymentMethod 支付方式
 * @returns UseAxiosReturn
 */
export function payReviewShoppingOrder(id: number, paymentMethod: string) {
  return http.post(`/api/review-shopping/orders/${id}/pay`, { paymentMethod });
}

// AI相册支付相关接口
/**
 * AI相册微信支付
 * @param data 支付信息
 * @returns UseAxiosReturn
 */
export function aiPlayApplyWxpay(data?: any) {
  return http.post('/v1/activity/ai_play_apply/wxpay', data);
}

/**
 * AI相册支付宝支付
 * @param data 支付信息
 * @returns UseAxiosReturn
 */
export function aiPlayApplyAlipay(data?: any) {
  return http.post('/v1/activity/ai_play_apply/alipay', data);
}

/**
 * AI相册支付查询
 * @param data 支付信息
 * @returns UseAxiosReturn
 */
export function aiPlayApplyQuery(params: { outTradeNo: string }) {
  return http.get('/v1/activity/ai_play_apply/pay_status', { params });
}

/**
 * AI相册微信授权获取code
 * @returns UseAxiosReturn
 */
export function aiPlayApplyWechatGetCode() {
  return http.get('/v1/activity/ai_play_apply/wechat/outh/get_code');
}

/**
 * AI相册微信JSAPI支付
 * @param data 支付信息
 * @returns UseAxiosReturn
 */
export function aiPlayApplyWxjsapipay(data: { code: string }) {
  return http.post('/v1/activity/ai_play_apply/wxjsapipay', data);
}

// 权限益相关接口
/**
 * 获取权限益信息
 * @returns UseAxiosReturn
 */
export function getPermissionInfo(data: any) {
  return http.post('/quanyi/api/quanyiReq', data);
}

/**
 * 获取权限益信息
 * @returns UseAxiosReturn
 */
export function getPermissionInfoStatus(params: { spid: string }) {
  return http.get('/quanyi/api/promotion/params', { params });
}

/**
 * 推广活动参数（含手机号）
 */
export function postPromotionParams(data: Record<string, unknown>) {
  return http.post('/quanyi/api/quanyiReq', data);
}

/**
 * 动漫剧集详情（当前播放/专辑信息）
 */
export function getAnimeEpisodeInfo(params: { episodeId: string | number }) {
  return http.get('/app/v1/anime/episode/info', { params });
}

/**
 * 猜你喜欢
 */
export function getAnimeGuessYouLike(params?: { page?: number; pageSize?: number }) {
  const page = params?.page ?? 1;
  const pageSize = params?.pageSize ?? 10;
  return http.get('/app/v1/anime/guessYouLike', { params: { page, pageSize } });
}

/**
 * 群红包 - 抽取金额
 */
export function postDrawHongbao(groupId: string | number) {
  const formData = new FormData();
  formData.append('groupId', String(groupId));
  return http.post<{ data?: { amount?: number }; amount?: number }>('/app/v1/im/group/drawHongbao', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
}

/**
 * 群红包 - 领取
 */
export function postClaimHongbao(groupId: string | number) {
  const formData = new FormData();
  formData.append('groupId', String(groupId));
  return http.post('/app/v1/im/group/claimHongbao', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
}

/**
 * 活动买断 - 查询领取状态
 */
export function getAlbumBuyoutStatus(albumId: number) {
  return http.get('/app/v1/activity/album_buyout/status', { params: { albumId } });
}

/**
 * 活动买断 - 领取
 */
export function postAlbumBuyoutClaim(albumId: number) {
  const formData = new FormData();
  formData.append('albumId', String(albumId));
  return http.post('/app/v1/activity/album_buyout/claim', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
}

/**
 * 分销二维码详情
 */
export function getDistributionQrcodeDetail(params: { random_code: string }) {
  return http.get('/distribution/qrcode/detail', { params });
}
