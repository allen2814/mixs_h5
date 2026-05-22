import { http } from '@/utils/request';
import type { AnniversaryShopRefreshData } from '@/views/second-anniversary/discount-mall/types/shop';

const API_PREFIX = '/second-anniversary/v1';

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
  cover?: string;
  thumbUrl?: string;
  discount_price?: number;
  discountPrice?: number;
  original_price?: number;
  originalPrice?: number;
  price?: number;
  carrot_price?: number;
  [key: string]: unknown;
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
  return http.post<{ code: number; data: AnniversaryShopRefreshData; msg?: string }>(`${API_PREFIX}/anniversary/shop/refresh`, data ?? {});
}
