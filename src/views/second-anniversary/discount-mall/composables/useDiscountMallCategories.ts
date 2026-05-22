import { onMounted, ref } from 'vue';
import { getSearchCondition } from '@/api/discount-mall';
import type { FilterOption } from '../constants/filters';

/**
 * 分类选项来自 /v1/search/condition（与 vue_h5_app_to-u Album 页一致）
 * 分类筛选项 UI 已预留，选项由接口填充
 */
export function useDiscountMallCategories() {
  const categoryOptions = ref<FilterOption[]>([]);
  const categoryLoading = ref(false);

  const fetchCategories = async () => {
    categoryLoading.value = true;
    try {
      const res = await getSearchCondition();
      const cond = res.data?.cond?.[0]?.data;
      if (Array.isArray(cond) && cond.length) {
        categoryOptions.value = cond.map((item) => ({
          label: item.name,
          value: String(item.value),
        }));
      }
    } catch (error) {
      console.error('获取分类列表失败:', error);
    } finally {
      categoryLoading.value = false;
    }
  };

  onMounted(() => {
    void fetchCategories();
  });

  return {
    categoryOptions,
    categoryLoading,
    fetchCategories,
  };
}
