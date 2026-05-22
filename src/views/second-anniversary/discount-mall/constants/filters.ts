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

/** 前端筛选项 key → 接口 query 字段名 */
export const FILTER_API_KEY_MAP: Record<FilterGroupKey, string> = {
  sort: 'sorts',
  type: 'seriesType',
  category: 'cate',
  status: 'status',
  fee: 'priceClass',
};

export const FILTER_GROUPS: readonly FilterGroup[] = [
  {
    key: 'sort',
    label: '排序',
    options: [
      { label: '更新', value: '1' },
      { label: '上架', value: '2' },
      { label: '热度', value: '3' },
      { label: '随机', value: '4' },
    ],
  },
  {
    key: 'type',
    label: '类型',
    options: [
      { label: '连续季', value: '3' },
      { label: '全一期', value: '2' },
    ],
  },
  {
    key: 'category',
    label: '分类',
    options: [],
  },
  {
    key: 'status',
    label: '状态',
    options: [
      { label: '已完结', value: '1' },
      { label: '连载中', value: '2' },
    ],
  },
  {
    key: 'fee',
    label: '资费',
    options: [
      { label: 'VIP', value: '3' },
      { label: 'SVIP', value: '4' },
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

/** 转为接口 query 参数（仅包含已选具体筛选项） */
export function toApiFilterParams(state: Record<FilterGroupKey, string | null>): Partial<Record<string, string | number>> {
  const params: Partial<Record<string, string | number>> = {};
  (Object.keys(state) as FilterGroupKey[]).forEach((key) => {
    const value = state[key];
    if (value !== null && value !== '') {
      const apiKey = FILTER_API_KEY_MAP[key];
      params[apiKey] = value;
    }
  });
  return params;
}
