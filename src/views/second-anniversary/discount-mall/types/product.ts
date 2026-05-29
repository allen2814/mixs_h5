export interface DiscountProduct {
  id: string;
  albumId: number;
  years: number | string;
  title: string;
  cv_nicknames: string;
  /** 接口返回的封面地址，无则留空不展示占位图 */
  cover: string;
  discountPrice: number;
  originalPrice: number;
  /** 是否已买断 */
  isBuyout: boolean;
}
