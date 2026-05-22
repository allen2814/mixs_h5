import type { AnniversaryAlbumItem } from '@/api/discount-mall';
import type { DiscountProduct } from './product';

export function mapAnniversaryAlbumToProduct(item: AnniversaryAlbumItem): DiscountProduct {
  const discountPrice = item.discount_price ?? item.discountPrice ?? item.carrot_price ?? (item.price as number | undefined) ?? 0;
  const originalPrice = item.original_price ?? item.originalPrice ?? (item.price as number | undefined) ?? discountPrice;

  return {
    id: String(item.album_id ?? item.id ?? ''),
    title: item.name ?? '',
    cast: item.author ?? '',
    cover: String(item.cover ?? item.thumbUrl ?? '').trim(),
    discountPrice: Number(discountPrice) || 0,
    originalPrice: Number(originalPrice) || 0,
  };
}

export function extractAlbumList(data?: { data?: AnniversaryAlbumItem[]; items?: AnniversaryAlbumItem[]; list?: AnniversaryAlbumItem[] }) {
  if (!data) return [];
  if (Array.isArray(data.data)) return data.data;
  if (Array.isArray(data.items)) return data.items;
  if (Array.isArray(data.list)) return data.list;
  return [];
}
