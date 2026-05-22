import { onMounted, onUnmounted, ref, watch, type Ref } from 'vue';
import { toFilterParams, type FilterGroupKey } from '../constants/filters';
import type { DiscountProduct } from '../types/product';

const PAGE_SIZE = 10;
const SCROLL_LOAD_OFFSET = 180;
/** 占位：模拟最多 5 页，接接口后删除 */
const MOCK_MAX_PAGE = 5;

export const DEFAULT_PRODUCT_COVER = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=324&h=324&fit=crop';

function buildMockItem(page: number, index: number): DiscountProduct {
  const id = (page - 1) * PAGE_SIZE + index + 1;
  return {
    id: String(id),
    title: '剧名剧名剧名',
    cast: '薄棠 & 小红',
    cover: DEFAULT_PRODUCT_COVER,
    discountPrice: 100,
    originalPrice: 200,
  };
}

async function fetchDiscountProducts(
  page: number,
  pageSize: number,
  _filters: Partial<Record<FilterGroupKey, string>>,
): Promise<DiscountProduct[]> {
  await new Promise((resolve) => setTimeout(resolve, 280));
  if (page > MOCK_MAX_PAGE) {
    return [];
  }
  return Array.from({ length: pageSize }, (_, i) => buildMockItem(page, i));
}

export function useDiscountMallList(selectedFilters: Ref<Record<FilterGroupKey, string | null>>) {
  const productList = ref<DiscountProduct[]>([]);
  const page = ref(1);
  const loading = ref(false);
  const hasMore = ref(true);

  const loadList = async (reset = false) => {
    if (loading.value) return;
    if (reset) {
      page.value = 1;
      productList.value = [];
      hasMore.value = true;
    }
    if (!hasMore.value && !reset) return;

    loading.value = true;
    try {
      const filters = toFilterParams(selectedFilters.value);
      const list = await fetchDiscountProducts(page.value, PAGE_SIZE, filters);
      productList.value.push(...list);
      hasMore.value = list.length >= PAGE_SIZE && page.value < MOCK_MAX_PAGE;
      if (list.length > 0) {
        page.value += 1;
      }
    } finally {
      loading.value = false;
    }
  };

  const handleScroll = () => {
    if (!hasMore.value || loading.value) return;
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

  return {
    productList,
    loading,
    hasMore,
    pageSize: PAGE_SIZE,
  };
}
