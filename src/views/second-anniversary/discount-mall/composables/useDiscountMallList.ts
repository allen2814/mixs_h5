import { onMounted, onUnmounted, ref, watch, type Ref } from 'vue';
import { getAnniversaryAlbumList } from '@/api/discount-mall';
import { toApiFilterParams, type FilterGroupKey } from '../constants/filters';
import { extractAlbumList, mapAnniversaryAlbumToProduct } from '../types/album';
import type { DiscountProduct } from '../types/product';

const PAGE_SIZE = 10;
const SCROLL_LOAD_OFFSET = 180;

export function useDiscountMallList(selectedFilters: Ref<Record<FilterGroupKey, string | null>>) {
  const productList = ref<DiscountProduct[]>([]);
  const page = ref(1);
  const initialLoading = ref(false);
  const loadingMore = ref(false);
  const hasMore = ref(true);

  const loadList = async (reset = false, force = false) => {
    if (reset) {
      if (initialLoading.value && !force) return;
      page.value = 1;
      productList.value = [];
      hasMore.value = true;
      initialLoading.value = true;
    } else {
      if (loadingMore.value || !hasMore.value) return;
      loadingMore.value = true;
    }

    try {
      const filterParams = toApiFilterParams(selectedFilters.value);
      const res = await getAnniversaryAlbumList({
        page: page.value,
        pageSize: PAGE_SIZE,
        ...filterParams,
      });

      const rawList = extractAlbumList(res.data);
      const list = rawList.map(mapAnniversaryAlbumToProduct).filter((item) => item.id);

      productList.value.push(...list);

      const total = res.data?.total ?? 0;
      if (total > 0) {
        hasMore.value = productList.value.length < total;
      } else {
        hasMore.value = list.length >= PAGE_SIZE;
      }

      if (list.length > 0) {
        page.value += 1;
      }
    } catch (error) {
      console.error('获取广播剧列表失败:', error);
      if (reset) {
        productList.value = [];
      }
      hasMore.value = false;
    } finally {
      initialLoading.value = false;
      loadingMore.value = false;
    }
  };

  const handleScroll = () => {
    if (initialLoading.value || loadingMore.value || !hasMore.value) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const viewportHeight = window.innerHeight;
    const fullHeight = document.documentElement.scrollHeight;
    if (scrollTop + viewportHeight >= fullHeight - SCROLL_LOAD_OFFSET) {
      void loadList(false);
    }
  };

  watch(
    selectedFilters,
    () => {
      void loadList(true);
    },
    { deep: true },
  );

  onMounted(() => {
    void loadList(true);
    window.addEventListener('scroll', handleScroll, { passive: true });
  });

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
  });

  const reloadList = () => loadList(true, true);

  return {
    productList,
    initialLoading,
    loadingMore,
    hasMore,
    pageSize: PAGE_SIZE,
    reloadList,
  };
}
