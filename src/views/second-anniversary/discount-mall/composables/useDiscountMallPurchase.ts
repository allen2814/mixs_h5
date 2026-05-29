import { ref } from 'vue';
import { showConfirmDialog, showToast } from 'vant';
import { getBuyoutBalance, postBuyoutAlbumAdd } from '@/api/discount-mall';
import type { DiscountProduct } from '../types/product';

type PurchaseDeps = {
  getPurchaseRemain: () => number;
  onPurchaseSuccess: () => Promise<void>;
};

export function useDiscountMallPurchase({ getPurchaseRemain, onPurchaseSuccess }: PurchaseDeps) {
  const buyingProductId = ref<string | null>(null);

  const handleBuy = async (product: DiscountProduct) => {
    if (buyingProductId.value) return;

    if (!product.albumId) {
      showToast('商品信息异常');
      return;
    }

    if (getPurchaseRemain() <= 0) {
      showToast('可购买数量不足');
      return;
    }

    buyingProductId.value = product.id;

    try {
      await getBuyoutBalance(product.discountPrice);
    } catch (err) {
      const message = typeof err === 'string' ? err : '金萝卜余额不足';
      showToast(message);
      buyingProductId.value = null;
      return;
    }

    try {
      await showConfirmDialog({
        title: '确认购买',
        message: `确定花费 ${product.discountPrice} 金萝卜购买「${product.title}」吗？`,
        confirmButtonText: '确认购买',
        cancelButtonText: '取消',
      });
    } catch {
      buyingProductId.value = null;
      return;
    }

    try {
      const res = await postBuyoutAlbumAdd({
        album_id: product.albumId,
        years: product.years,
        sign: 1,
      });
      if (res.code === 0 || res.code === 200) {
        showToast(res.data?.msg);
        await onPurchaseSuccess();
      }
    } catch (err) {
      const message = typeof err === 'string' ? err : '购买失败，请稍后重试';
      showToast(message);
    } finally {
      buyingProductId.value = null;
    }
  };

  const isProductBuying = (productId: string) => buyingProductId.value === productId;

  return {
    buyingProductId,
    handleBuy,
    isProductBuying,
  };
}
