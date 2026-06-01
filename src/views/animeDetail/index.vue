<script lang="ts" setup>
  import { getAnimeEpisodeInfo, getAnimeGuessYouLike } from '@/api';
  import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
  import { useRoute } from 'vue-router';

  interface EpisodeRange {
    label: string;
    start: number;
    end: number;
  }

  interface RecommendItem {
    id: number;
    title: string;
    tags: string;
    heat: string;
    /** 如「78集全」，叠在封面底部角标 */
    episodeText: string;
    image: string;
    /** 为「爆剧」时展示封面左上角角标 */
    coverTag: string;
  }

  const route = useRoute();

  const totalEpisodes = ref(77);
  const rangeStep = 30;
  const currentEpisode = ref(2);
  const selectedRangeIndex = ref(0);
  const showAllEpisodesPopup = ref(false);

  const albumTitle = ref('');
  const albumDesc = ref('');
  const albumCover = ref('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=480&q=80');
  const topBackground = ref('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=480&q=80');
  const albumTags = ref<string[]>([]);
  const albumTotalLine = ref('');

  function pickStr(o: Record<string, unknown>, keys: string[]): string | undefined {
    for (const k of keys) {
      const v = o[k];
      if (v != null && String(v).trim() !== '') return String(v);
    }
    return undefined;
  }

  function pickNum(o: Record<string, unknown>, keys: string[]): number | undefined {
    for (const k of keys) {
      const v = o[k];
      if (v == null) continue;
      const n = typeof v === 'number' ? v : Number(v);
      if (!Number.isNaN(n)) return n;
    }
    return undefined;
  }

  function pickTags(data: Record<string, unknown>): string[] {
    const raw = data.tags ?? data.tagList ?? data.labelList;
    if (Array.isArray(raw)) return raw.map((x) => String(x)).filter(Boolean);
    if (typeof raw === 'string')
      return raw
        .split(/[,，·]/)
        .map((s) => s.trim())
        .filter(Boolean);
    return [];
  }

  function unwrapData(res: unknown): Record<string, unknown> | null {
    if (!res || typeof res !== 'object') return null;
    const r = res as Record<string, unknown>;
    const d = r.data;
    if (d && typeof d === 'object' && !Array.isArray(d)) return d as Record<string, unknown>;
    return r;
  }

  function unwrapListPayload(res: unknown): unknown {
    if (!res || typeof res !== 'object') return res;
    const r = res as Record<string, unknown>;
    return r.data !== undefined ? r.data : r;
  }

  function extractList(payload: unknown): Record<string, unknown>[] {
    if (Array.isArray(payload)) return payload as Record<string, unknown>[];
    if (payload && typeof payload === 'object') {
      const o = payload as Record<string, unknown>;
      if (Array.isArray(o.data)) return o.data as Record<string, unknown>[];
      const inner = o.list ?? o.records ?? o.rows ?? o.items;
      if (Array.isArray(inner)) return inner as Record<string, unknown>[];
    }
    return [];
  }

  /** serial_status：与后端约定，1 连载 2 完结 */
  function serialStatusLabel(serialStatus: unknown): string {
    const s = Number(serialStatus);
    if (s === 1) return '连载中';
    if (s === 2) return '已完结';
    return '已完结';
  }

  function formatHeatValue(n: number): string {
    if (n >= 10000) return `${(n / 10000).toFixed(1)}万`;
    return String(n);
  }

  function formatTagsLine(tags: string): string {
    return tags
      .split(/[,，]/)
      .map((s) => s.trim())
      .filter(Boolean)
      .join(' · ');
  }

  function applyEpisodeInfo(data: Record<string, unknown> | null) {
    if (!data) return;

    const animeRaw = data.anime_info;
    if (animeRaw && typeof animeRaw === 'object' && !Array.isArray(animeRaw)) {
      const anime = animeRaw as Record<string, unknown>;
      const name = pickStr(anime, ['name']);
      if (name) albumTitle.value = name;
      const desc = pickStr(anime, ['desc', 'description', 'introduction']);
      if (desc) albumDesc.value = desc;
      const cover = pickStr(anime, ['cover']);
      if (cover) {
        albumCover.value = cover;
        topBackground.value = cover;
      }
      const tagArr = pickTags(anime);
      if (tagArr.length) albumTags.value = tagArr;

      const ec = pickNum(anime, ['episode_count']) ?? pickNum(data, ['episode_count']);
      if (ec != null && ec > 0) totalEpisodes.value = Math.floor(ec);

      const customLine = pickStr(anime, ['albumTotalLine', 'statusText', 'subtitle']);
      if (customLine) {
        albumTotalLine.value = customLine;
      } else if (ec != null && ec > 0) {
        albumTotalLine.value = `${serialStatusLabel(anime.serial_status)}·共${Math.floor(ec)}集`;
      }
    } else {
      const t = pickStr(data, ['title', 'albumTitle', 'name', 'albumName']);
      if (t) albumTitle.value = t;
      const desc = pickStr(data, ['description', 'desc', 'intro', 'summary', 'albumDesc', 'introduction']);
      if (desc) albumDesc.value = desc;
      const cover = pickStr(data, ['cover', 'coverUrl', 'coverImage', 'poster', 'albumCover', 'verticalCover']);
      if (cover) {
        albumCover.value = cover;
        topBackground.value = pickStr(data, ['background', 'backgroundImage', 'bgCover', 'topBackground']) ?? cover;
      } else {
        const bg = pickStr(data, ['background', 'backgroundImage', 'bgCover', 'topBackground']);
        if (bg) topBackground.value = bg;
      }
      const tags = pickTags(data);
      if (tags.length) albumTags.value = tags;
      const te = pickNum(data, ['totalEpisodes', 'episodeCount', 'totalEpisode', 'episodeTotal', 'albumEpisodeCount']);
      if (te != null && te > 0) totalEpisodes.value = Math.floor(te);
      const line = pickStr(data, ['albumTotalLine', 'subtitle', 'episodeSummaryLine', 'statusText']);
      if (line) {
        albumTotalLine.value = line;
      } else if (te != null && te > 0) {
        const status = pickStr(data, ['finishStatus', 'playStatus', 'status']) ?? '已完结';
        albumTotalLine.value = `${status}·共${Math.floor(te)}集`;
      }
    }

    const epTitle = pickStr(data, ['title']);
    if (epTitle) {
      const m = epTitle.match(/第\s*(\d+)\s*集/);
      if (m) {
        const n = Number(m[1]);
        if (!Number.isNaN(n) && n > 0) currentEpisode.value = n;
      }
    }
    const ce = pickNum(data, ['current_episode', 'currentEpisode', 'episodeNo', 'episodeNumber', 'playingEpisode']);
    if (ce != null && ce > 0) currentEpisode.value = Math.floor(ce);
  }

  function normalizeGuessItem(raw: Record<string, unknown>, fallbackId: number): RecommendItem {
    const id = Number(raw.id ?? raw.animeId ?? raw.albumId ?? fallbackId);
    const title = pickStr(raw, ['name', 'title', 'albumTitle']) ?? '';
    let tags = '';
    const tr = raw.tags ?? raw.tagList;
    if (Array.isArray(tr)) tags = tr.map(String).join(' · ');
    else if (typeof tr === 'string' && tr.trim()) tags = formatTagsLine(tr);
    else tags = pickStr(raw, ['tagStr', 'labels']) ?? '';

    const heatNum = pickNum(raw, ['heatValue', 'heat', 'hot', 'hotCount']);
    let heat = '';
    if (heatNum != null) heat = formatHeatValue(heatNum);
    else {
      const heatRaw = raw.popularity;
      if (heatRaw != null) heat = typeof heatRaw === 'number' ? formatHeatValue(heatRaw) : String(heatRaw);
    }

    const cnt = pickNum(raw, ['episode_count']);
    const ss = raw.serial_status;
    let episodeText = '';
    if (cnt != null && cnt > 0) {
      episodeText = Number(ss) === 1 ? `更新至${cnt}集` : `${cnt}集全`;
    } else {
      const ep = raw.episodeText ?? raw.totalEpisode ?? raw.episodes;
      episodeText = typeof ep === 'number' ? `${ep}集全` : pickStr(raw, ['episodeLabel', 'episodeDesc']) ?? (ep != null ? String(ep) : '');
    }

    const image = pickStr(raw, ['cover', 'image', 'coverUrl', 'poster']) ?? '';
    const coverTag = String(raw.coverTag ?? '').trim();
    return { id, title, tags, heat, episodeText, image, coverTag };
  }

  const episodeRanges = computed<EpisodeRange[]>(() => {
    const max = totalEpisodes.value;
    if (max <= 0) return [];
    const ranges: EpisodeRange[] = [];
    for (let start = 1; start <= max; start += rangeStep) {
      const end = Math.min(start + rangeStep - 1, max);
      ranges.push({
        label: `${start}-${end}`,
        start,
        end,
      });
    }
    return ranges;
  });

  const selectedRange = computed(() => episodeRanges.value[selectedRangeIndex.value]);

  const selectedRangeEpisodes = computed(() => {
    const range = selectedRange.value;
    if (!range) return [];
    return Array.from({ length: range.end - range.start + 1 }, (_, i) => range.start + i);
  });

  const mainEpisodes = computed(() => selectedRangeEpisodes.value.slice(0, 6));

  const selectRange = (index: number) => {
    selectedRangeIndex.value = index;
  };

  const openAllEpisodes = () => {
    showAllEpisodesPopup.value = true;
  };

  const closeAllEpisodes = () => {
    showAllEpisodesPopup.value = false;
  };

  const introExpanded = ref(false);
  const introBodyRef = ref<HTMLElement | null>(null);
  const needIntroToggle = ref(false);

  const checkIntroOverflow = async () => {
    await nextTick();
    const el = introBodyRef.value;
    if (!el || introExpanded.value) return;
    needIntroToggle.value = el.scrollHeight > el.clientHeight + 1;
  };

  const toggleIntro = () => {
    introExpanded.value = !introExpanded.value;
    if (!introExpanded.value) {
      void nextTick(() => checkIntroOverflow());
    }
  };

  const GUESS_PAGE_SIZE = 10;
  const guessPage = ref(1);

  const recommendList = ref<RecommendItem[]>([]);
  const loadingMore = ref(false);
  const hasMore = ref(true);

  function queryEpisodeId(): string | undefined {
    const raw = route.query.episodeId;
    const v = Array.isArray(raw) ? raw[0] : raw;
    if (v === undefined || v === null || String(v) === '') return undefined;
    return String(v);
  }

  const ANIME_PLAYER_PATH = 'bunnyu://app.zuidie.net/open/anime_player_page';

  /** App 侧参数名为 animeId，取值与当前 H5 地址上的 episodeId 一致 */
  function openAnimePlayerPage() {
    const params = new URLSearchParams();
    params.set('isFullScreen', 'true');
    const episodeId = queryEpisodeId();
    if (episodeId) params.set('animeId', episodeId);
    window.location.href = `${ANIME_PLAYER_PATH}?${params.toString()}`;
  }

  async function fetchEpisodeInfo() {
    const episodeId = queryEpisodeId();
    if (!episodeId) return;
    try {
      const res = await getAnimeEpisodeInfo({ episodeId });
      applyEpisodeInfo(unwrapData(res));
      selectedRangeIndex.value = 0;
      await nextTick();
      void checkIntroOverflow();
    } catch {
      /* 请求封装已 toast */
    }
  }

  async function fetchGuessYouLike(reset = false) {
    if (loadingMore.value) return;
    if (reset) {
      guessPage.value = 1;
      recommendList.value = [];
      hasMore.value = true;
    }
    if (!hasMore.value && !reset) return;

    loadingMore.value = true;
    try {
      const res = await getAnimeGuessYouLike({ page: guessPage.value, pageSize: GUESS_PAGE_SIZE });
      const payload = unwrapListPayload(res);
      const rawList = extractList(payload);
      const baseId = guessPage.value * 1000;
      const mapped = rawList.map((raw, i) => normalizeGuessItem(raw, baseId + i));
      recommendList.value.push(...mapped);

      let noMore = rawList.length < GUESS_PAGE_SIZE;
      if (payload && typeof payload === 'object' && !Array.isArray(payload)) {
        const o = payload as Record<string, unknown>;
        const total = o.total;
        if (typeof total === 'number' && Number.isFinite(total)) {
          noMore = recommendList.value.length >= total;
        }
      }
      hasMore.value = !noMore;
      guessPage.value += 1;
    } catch {
      hasMore.value = false;
    } finally {
      loadingMore.value = false;
    }
  }

  const loadMoreRecommend = () => {
    void fetchGuessYouLike(false);
  };

  const handleScroll = () => {
    if (!hasMore.value || loadingMore.value) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const viewportHeight = window.innerHeight;
    const fullHeight = document.documentElement.scrollHeight;

    if (scrollTop + viewportHeight >= fullHeight - 180) {
      loadMoreRecommend();
    }
  };

  const onWindowResize = () => {
    void checkIntroOverflow();
  };

  watch(
    () => route.query.episodeId,
    () => {
      if (queryEpisodeId()) void fetchEpisodeInfo();
    },
  );

  onMounted(() => {
    void fetchEpisodeInfo();
    void fetchGuessYouLike(true);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', onWindowResize);
    void nextTick(() => checkIntroOverflow());
  });

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
    window.removeEventListener('resize', onWindowResize);
  });
</script>

<template>
  <div class="anime-detail-page">
    <img class="top-background" :src="topBackground" alt="背景封面" />
    <div class="content-layer">
      <section class="header-section">
        <img class="cover-image" :src="albumCover" alt="封面图" />
        <div class="header-info">
          <div class="album-title">{{ albumTitle }}</div>
          <div class="album-total">{{ albumTotalLine }}</div>
          <div class="tag-list">
            <div v-for="tag in albumTags" :key="tag" class="tag-item">{{ tag }}</div>
          </div>
        </div>
      </section>

      <section class="intro-section">
        <div class="intro-title">简介：</div>
        <div ref="introBodyRef" class="intro-body" :class="{ 'is-collapsed': !introExpanded }">{{ albumDesc }}</div>
        <button v-if="needIntroToggle" type="button" class="intro-toggle" @click="toggleIntro">
          {{ introExpanded ? '收起' : '展开' }}
        </button>
      </section>

      <section class="episode-title-row">
        <div class="episode-title">剧集</div>
        <div class="all-entry" @click="openAllEpisodes">
          全部
          <van-icon name="arrow" size="12" />
        </div>
      </section>

      <section class="episode-section">
        <div class="range-list">
          <div
            v-for="(range, index) in episodeRanges"
            :key="range.label"
            class="range-item"
            :class="{ active: selectedRangeIndex === index }"
            @click="selectRange(index)"
          >
            {{ range.label }}
          </div>
        </div>
        <div class="episode-grid">
          <div
            v-for="episode in mainEpisodes"
            :key="episode"
            class="episode-item"
            :class="{ active: currentEpisode === episode }"
            @click="openAnimePlayerPage()"
          >
            {{ episode }}
          </div>
        </div>
      </section>

      <div class="divider"></div>

      <section class="recommend-section">
        <div class="recommend-title">猜你喜欢</div>
        <div class="recommend-grid">
          <div v-for="item in recommendList" :key="item.id" class="recommend-card" @click="openAnimePlayerPage()">
            <div class="recommend-cover">
              <img class="recommend-image" :src="item.image" :alt="item.title" />
              <img
                v-if="item.coverTag === '爆剧'"
                class="recommend-badge"
                src="https://oss-api-audio.zuidie.net/h5/acitve_26/xs/e91915bd16dcd9352df53a19bc55849d/5ccb763ced71e40b781e30640da902ea.png"
                alt="爆剧"
              />
              <div class="recommend-cover-badges" aria-hidden="true">
                <div class="badge-heat">
                  <span class="heat-icon">🔥</span>
                  <span>{{ item.heat }}</span>
                </div>
                <div class="badge-ep">{{ item.episodeText }}</div>
              </div>
            </div>
            <div class="recommend-info">
              <div class="recommend-name">{{ item.title }}</div>
              <div class="recommend-tags">{{ item.tags }}</div>
            </div>
          </div>
        </div>
        <div class="load-tip">
          <span v-if="loadingMore">加载中...</span>
          <span v-else-if="!hasMore">没有更多了</span>
        </div>
      </section>
    </div>

    <van-popup v-model:show="showAllEpisodesPopup" position="bottom" round class="all-episodes-popup">
      <div class="popup-content">
        <div class="popup-head">
          <van-icon name="arrow-down" size="20" class="popup-close" @click="closeAllEpisodes" />
          <div class="popup-title-wrap">
            <div class="popup-title">剧集观看</div>
            <div class="popup-total">{{ albumTotalLine }}</div>
          </div>
        </div>

        <div class="popup-range-list">
          <div
            v-for="(range, index) in episodeRanges"
            :key="`popup-${range.label}`"
            class="popup-range-item"
            :class="{ active: selectedRangeIndex === index }"
            @click="selectRange(index)"
          >
            {{ range.label }}
          </div>
        </div>

        <div class="popup-episode-grid">
          <div
            v-for="episode in selectedRangeEpisodes"
            :key="`popup-${episode}`"
            class="popup-episode-item"
            :class="{ active: currentEpisode === episode }"
            @click="openAnimePlayerPage()"
          >
            {{ episode }}
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<style scoped lang="scss">
  .anime-detail-page {
    min-height: 100vh;
    background: #3f588a;
    color: #f7f7f7;
  }

  .top-background {
    display: block;
    width: 100%;
    height: 260px;
    background: #3f588a;
    object-fit: cover;
    object-position: center top;
  }

  .content-layer {
    min-height: calc(100vh - 260px);
    margin-top: -260px;
    padding: 20px 16px calc(24px + env(safe-area-inset-bottom));
    background: linear-gradient(180deg, rgb(51 73 114 / 52%) 0, #3f588a 260px);
    backdrop-filter: blur(1px);
  }

  .header-section {
    display: flex;
    align-items: flex-end;
    height: 220px;
    gap: 12px;
  }

  .cover-image {
    flex-shrink: 0;
    width: 106px;
    height: 141px;
    border-radius: 6px;
    object-fit: cover;
  }

  .header-info {
    min-width: 0;
    padding-bottom: 2px;
  }

  .album-title {
    color: #f7f7f7;
    font-size: 17px;
    font-weight: 500;
    line-height: normal;
  }

  .album-total {
    margin-top: 10px;
    color: #d0d0d0;
    font-size: 15px;
    font-weight: 400;
    line-height: normal;
  }

  .tag-list {
    display: flex;
    flex-wrap: wrap;
    margin-top: 10px;
    gap: 8px;
  }

  .tag-item {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1px 7px;
    gap: 10px;
    border-radius: 4px;
    background: rgb(255 255 255 / 10%);
    color: rgb(255 255 255 / 50%);
    font-size: 13px;
    font-weight: 400;
    line-height: normal;
  }

  .intro-section {
    display: flex;
    box-sizing: border-box;
    flex-direction: column;
    width: 343px;
    max-width: 100%;
    margin-top: 20px;
    padding: 14px 12px;
    border-radius: 6px;
    background: rgb(255 255 255 / 7%);
  }

  .intro-title {
    flex-shrink: 0;
    width: 100%;
    max-width: 100%;
    color: rgb(255 255 255 / 75%);
    font-size: 13px;
    font-weight: 500;
    line-height: normal;
  }

  .intro-body {
    width: 100%;
    max-width: 100%;
    margin-top: 6px;
    color: rgb(255 255 255 / 50%);
    font-size: 13px;
    font-weight: 400;
    line-height: 1.35;
    word-break: break-word;
  }

  .intro-body.is-collapsed {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 4;
    line-clamp: 4;
    overflow: hidden;
  }

  .intro-toggle {
    flex-shrink: 0;
    align-self: flex-end;
    margin-top: 8px;
    padding: 2px 0 0;
    border: none;
    background: transparent;
    color: rgb(255 255 255 / 75%);
    font-size: 13px;
    line-height: normal;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  .episode-title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 20px;
  }

  .episode-title,
  .recommend-title {
    color: #f7f7f7;
    font-size: 15px;
    font-weight: 700;
    line-height: normal;
  }

  .all-entry {
    display: flex;
    align-items: center;
    color: #f7f7f7;
    font-size: 13px;
    font-weight: 400;
    line-height: normal;
    gap: 2px;
  }

  .episode-section {
    margin-top: 20px;
  }

  .range-list {
    display: flex;
    align-items: center;
    gap: 24px;
  }

  .range-item {
    color: #d0d0d0;
    font-size: 13px;
    font-weight: 400;
    line-height: normal;
    cursor: pointer;
  }

  .range-item.active {
    color: #f7f7f7;
    font-weight: 500;
  }

  .episode-grid {
    display: grid;
    grid-template-columns: repeat(6, 49px);
    margin-top: 12px;
    gap: 12px;
  }

  .episode-item {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 49px;
    height: 49px;
    border-radius: 6px;
    background: rgb(255 255 255 / 7%);
    color: #f7f7f7;
    font-size: 13px;
    font-weight: 500;
    line-height: normal;
    cursor: pointer;
  }

  .episode-item.active {
    background: #4165a8;
  }

  .divider {
    width: 375px;
    max-width: 100vw;
    height: 6px;
    margin: 20px -16px 0;
    background: rgb(255 255 255 / 4%);
  }

  .recommend-section {
    margin-top: 20px;
  }

  .recommend-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    margin-top: 12px;
    gap: 12px;
  }

  .recommend-card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    cursor: pointer;
  }

  .recommend-cover {
    position: relative;
    width: 100%;
    max-height: 200px;
    overflow: hidden;
    border-radius: 6px;
    background: rgb(255 255 255 / 12%);
    aspect-ratio: 106 / 141;
  }

  .recommend-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .recommend-cover::after {
    content: '';
    position: absolute;
    z-index: 1;
    right: 0;
    bottom: 0;
    left: 0;
    height: 40%;
    background: linear-gradient(180deg, rgb(0 0 0 / 0%) 0%, rgb(0 0 0 / 50%) 100%);
    pointer-events: none;
  }

  .recommend-badge {
    display: block;
    position: absolute;
    z-index: 2;
    top: 0;
    left: 0;
    width: auto;
    height: 16px;
    pointer-events: none;
    object-fit: contain;
  }

  .recommend-cover-badges {
    display: flex;
    position: absolute;
    z-index: 2;
    right: 0;
    bottom: 0;
    left: 0;
    align-items: flex-end;
    justify-content: space-between;
    padding: 0 5px 5px;
    gap: 6px;
  }

  .badge-heat,
  .badge-ep {
    display: flex;
    align-items: center;
    max-width: 50%;
    padding: 2px 5px;
    border-radius: 3px;
    background: rgb(0 0 0 / 42%);
    color: #fff;
    font-size: 9px;
    font-weight: 500;
    line-height: 1.2;
  }

  .badge-heat {
    gap: 1px;
  }

  .heat-icon {
    font-size: 9px;
    line-height: 1;
  }

  .recommend-info {
    min-width: 0;
    margin-top: 6px;
    padding: 0 1px;
  }

  .recommend-name {
    display: -webkit-box;
    overflow: hidden;
    color: #f7f7f7;
    font-size: 14px;
    font-weight: 500;
    line-height: 1.25;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
  }

  .recommend-tags {
    margin-top: 2px;
    overflow: hidden;
    color: rgb(255 255 255 / 50%);
    font-size: 12px;
    font-weight: 400;
    line-height: normal;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .load-tip {
    margin-top: 14px;
    padding-bottom: 8px;
    color: rgb(255 255 255 / 70%);
    font-size: 12px;
    text-align: center;
  }

  :deep(.all-episodes-popup) {
    height: 88vh;
    overflow: hidden;
    border-radius: 16px 16px 0 0;
  }

  .popup-content {
    padding: 14px 12px calc(16px + env(safe-area-inset-bottom));
    overflow-y: auto;
    background: #f8f8f9;
  }

  .popup-head {
    position: relative;
    padding-top: 6px;
    padding-bottom: 10px;
  }

  .popup-close {
    position: absolute;
    top: 8px;
    left: 0;
    color: #3a3a3a;
  }

  .popup-title-wrap {
    text-align: center;
  }

  .popup-title {
    color: #2c2c3c;
    font-family: 'Source Han Sans CN', 'Noto Sans SC', sans-serif;
    font-size: 17px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
  }

  .popup-total {
    margin-top: 2px;
    color: #a6a7af;
    font-family: 'Source Han Sans CN', 'Noto Sans SC', sans-serif;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
  }

  .popup-range-list {
    display: flex;
    align-items: center;
    margin-top: 12px;
    margin-bottom: 12px;
    gap: 30px;
    padding: 0 6px;
  }

  .popup-range-item {
    color: #a6a7af;
    font-family: 'Source Han Sans SC', 'Source Han Sans CN', 'Noto Sans SC', sans-serif;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    cursor: pointer;
  }

  .popup-range-item.active {
    color: #2c2c3c;
    font-family: 'Source Han Sans CN', 'Noto Sans SC', sans-serif;
    font-size: 13px;
    font-weight: 500;
    line-height: normal;
  }

  .popup-episode-grid {
    display: grid;
    grid-template-columns: repeat(6, 49px);
    gap: 10px;
    justify-content: flex-start;
  }

  .popup-episode-item {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 49px;
    height: 49px;
    border-radius: 6px;
    background: #f7f7f7;
    color: #2c2c3c;
    font-family: 'Source Han Sans CN', 'Noto Sans SC', sans-serif;
    font-size: 13px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    cursor: pointer;
  }

  .popup-episode-item.active {
    background: #ffefeb;
    color: #ff5730;
    font-weight: 500;
  }
</style>
