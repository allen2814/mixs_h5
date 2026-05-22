export type FilterGroupKey = 'sort' | 'type' | 'category' | 'status' | 'fee';

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterGroup {
  key: FilterGroupKey;
  label: string;
  options: FilterOption[];
}

export const FILTER_GROUPS: readonly FilterGroup[] = [
  {
    key: 'sort',
    label: '排序',
    options: [
      { label: '更新', value: 'update' },
      { label: '上架', value: 'shelf' },
      { label: '热度', value: 'hot' },
      { label: '随机', value: 'random' },
    ],
  },
  {
    key: 'type',
    label: '类型',
    options: [
      { label: '连续季', value: 'series' },
      { label: '全一期', value: 'full' },
    ],
  },
  {
    key: 'category',
    label: '分类',
    options: [
      { label: '古风', value: 'ancient' },
      { label: '现代', value: 'modern' },
      { label: '言情', value: 'romance' },
      { label: '猎奇', value: 'curiosity' },
      { label: '分桃', value: 'bl' },
      { label: '蔷薇', value: 'gl' },
    ],
  },
  {
    key: 'status',
    label: '状态',
    options: [
      { label: '已完结', value: 'finished' },
      { label: '连载中', value: 'ongoing' },
    ],
  },
  {
    key: 'fee',
    label: '资费',
    options: [
      { label: '免费', value: 'free' },
      { label: 'VIP', value: 'vip' },
      { label: 'SVIP', value: 'svip' },
    ],
  },
] as const;

export function createDefaultFilterState(): Record<FilterGroupKey, string | null> {
  return {
    sort: null,
    type: null,
    category: null,
    status: null,
    fee: null,
  };
}

/** 仅包含已选具体筛选项（类型标签选中时不传该字段） */
export function toFilterParams(state: Record<FilterGroupKey, string | null>): Partial<Record<FilterGroupKey, string>> {
  const params: Partial<Record<FilterGroupKey, string>> = {};
  (Object.keys(state) as FilterGroupKey[]).forEach((key) => {
    const value = state[key];
    if (value !== null) {
      params[key] = value;
    }
  });
  return params;
}
