import { getAnniversaryInfo } from '@/api/second-anniversary';
import { defineStore } from 'pinia';
import type { AnniversaryInfoData } from '@/views/second-anniversary/types/anniversary-info';

interface AnniversaryState {
  info: AnniversaryInfoData | null;
  loading: boolean;
  loaded: boolean;
  error: string | null;
}

export const useAnniversaryStore = defineStore({
  id: 'anniversary',
  state: (): AnniversaryState => ({
    info: null,
    loading: false,
    loaded: false,
    error: null,
  }),
  getters: {
    goldenTurnip: (state) => state.info?.golden_turnip ?? 0,
    ticketCount: (state) => state.info?.ticketCount ?? 0,
    experience: (state) => state.info?.experience ?? 0,
    level: (state) => state.info?.level ?? 1,
    levelTitle: (state) => state.info?.levelTitle ?? '',
    currentDiscount: (state) => state.info?.currentDiscount ?? null,
    purchaseRemain: (state) => state.info?.purchaseRemain ?? 0,
    nextLevelExp: (state) => state.info?.nextLevelExp ?? 0,
    isDoubleExp: (state) => state.info?.isDoubleExp ?? false,
    fixedDiscount: (state) => state.info?.fixedDiscount ?? 95,
  },
  actions: {
    setInfo(info: AnniversaryInfoData | null) {
      this.info = info;
      this.loaded = info != null;
    },
    async fetchInfo(force = false) {
      if (this.loading) {
        return this.info;
      }
      if (this.loaded && !force) {
        return this.info;
      }

      this.loading = true;
      this.error = null;

      try {
        const res = await getAnniversaryInfo();
        this.info = res?.data ?? null;
        this.loaded = true;
        return this.info;
      } catch (err) {
        const message = typeof err === 'string' ? err : '获取活动信息失败';
        this.error = message;
        throw err;
      } finally {
        this.loading = false;
      }
    },
    reset() {
      this.info = null;
      this.loading = false;
      this.loaded = false;
      this.error = null;
    },
  },
});
