import { http } from '@/utils/request';
import type { AnniversaryShopRefreshData } from '@/views/second-anniversary/discount-mall/types/shop';

const API_PREFIX = '/api/v1';

export interface AnniversaryAlbumListParams {
  page: number;
  pageSize: number;
  sorts?: number | string;
  seriesType?: number | string;
  status?: number | string;
  priceClass?: number | string;
  /** 分类（接口字段名以服务端为准，常见为 cate / album_sort_id） */
  cate?: number | string;
}

export interface AnniversaryAlbumItem {
  id?: number;
  album_id?: number;
  name?: string;
  author?: string;
  cv_nicknames?: string;
  cover?: string;
  thumbUrl?: string;
  discounted_price?: number;
  discount_price?: number;
  discountPrice?: number;
  original_price?: number;
  originalPrice?: number;
  price?: number;
  carrot_price?: number;
  years?: number | string;
  /** 1-已买断 0-未买断 */
  is_buyout?: number | string;
  [key: string]: unknown;
}

export interface BuyoutAlbumAddParams {
  album_id: number;
  years: number | string;
  sign?: number;
}

export interface AnniversaryAlbumListData {
  page?: number;
  pageSize?: number;
  total?: number;
  data?: AnniversaryAlbumItem[];
  items?: AnniversaryAlbumItem[];
  list?: AnniversaryAlbumItem[];
}

export interface SearchConditionOption {
  name: string;
  value: string | number;
}

export interface SearchConditionData {
  cond?: Array<{ data?: SearchConditionOption[] }>;
}

/** 折扣商城 - 广播剧列表 */
export function getAnniversaryAlbumList(params: AnniversaryAlbumListParams) {
  return http.get<{ code: number; data: AnniversaryAlbumListData; msg?: string }>(`${API_PREFIX}/anniversary/album/index`, { params });
}

/** 搜索筛选条件（分类等） */
export function getSearchCondition() {
  return http.get<{ code: number; data: SearchConditionData; msg?: string }>(`${API_PREFIX}/search/condition`);
}

/** 折扣商城 - 立即刷新（消耗抽奖券刷新礼盒折扣） */
export function refreshAnniversaryShop(data?: Record<string, unknown>) {
  return http.post<{ code: number; data?: AnniversaryShopRefreshData; msg?: string }>(`${API_PREFIX}/anniversary/shop/refresh`, data ?? {});
}

/** 购买前校验金萝卜余额（query: price 为折扣价，成功表示余额足够） */
export function getBuyoutBalance(price: number) {
  return http.get<{ code: number; data?: unknown; msg?: string }>(`${API_PREFIX}/buyout/balance`, { params: { price } });
}

export interface BuyoutAlbumAddResult {
  code: number;
  msg?: string;
  isPopup?: number;
  data?: { msg?: string };
}

/** 折扣商城 - 购买广播剧（multipart/form-data） */
export function postBuyoutAlbumAdd(params: BuyoutAlbumAddParams) {
  const formData = new FormData();
  formData.append('album_id', String(params.album_id));
  formData.append('years', String(params.years));
  formData.append('sign', String(params.sign ?? 1));

  return http.post<BuyoutAlbumAddResult>(`${API_PREFIX}/buyout/album_add`, formData, {
    skipBusinessCode: true,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
}
