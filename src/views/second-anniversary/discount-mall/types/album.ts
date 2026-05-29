import type { AnniversaryAlbumItem } from '@/api/discount-mall';
import type { DiscountProduct } from './product';

const toHttpsUrl = (url: string): string => url.replace(/^http:\/\//i, 'https://');

export function mapAnniversaryAlbumToProduct(item: AnniversaryAlbumItem): DiscountProduct {
  const discountPrice =
    item.discounted_price ?? item.discount_price ?? item.discountPrice ?? item.carrot_price ?? (item.price as number | undefined) ?? 0;
  const originalPrice = item.original_price ?? item.originalPrice ?? (item.price as number | undefined) ?? discountPrice;

  const albumId = Number(item.album_id ?? item.id ?? 0);

  return {
    id: String(albumId || (item.album_id ?? item.id ?? '')),
    albumId,
    years: item.years ?? 1,
    title: item.name ?? '',
    cv_nicknames: String(item.cv_nicknames ?? '').trim(),
    cover: toHttpsUrl(String(item.cover ?? item.thumbUrl ?? '').trim()),
    discountPrice: Number(discountPrice) || 0,
    originalPrice: Number(originalPrice) || 0,
    isBuyout: Number(item.is_buyout) === 1,
  };
}

export function extractAlbumList(data?: { data?: AnniversaryAlbumItem[]; items?: AnniversaryAlbumItem[]; list?: AnniversaryAlbumItem[] }) {
  if (!data) return [];
  if (Array.isArray(data.data)) return data.data;
  if (Array.isArray(data.items)) return data.items;
  if (Array.isArray(data.list)) return data.list;
  return [];
}
