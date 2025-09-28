<script lang="ts" setup>
  import { get2025MoonRanking } from '@/api';
  import { ref } from 'vue';
  import { closeToast } from 'vant';

  // 投喂榜数据类型
  interface FeedingRankingItem {
    albumId: number;
    albumName: string;
    feedTotal: number;
    cover: string;
    cvName: string;
  }

  // 萌主榜数据类型
  interface MasterRankingItem {
    userId: number;
    nickName: string;
    rewardTotal: number;
    avatar: string;
    albumName: string;
  }

  // 当前选中的tab
  const activeTab = ref('feeding');

  // 投喂榜数据
  const feedingRanking = ref<FeedingRankingItem[]>([]);

  // 萌主榜数据
  const masterRanking = ref<MasterRankingItem[]>([]);

  // 获取当前排行榜数据（转换为显示格式）
  const currentRanking = computed(() => {
    const data = activeTab.value === 'feeding' ? feedingRanking.value : masterRanking.value;
    return data.map((item, index) => {
      if (activeTab.value === 'feeding') {
        const feedingItem = item as FeedingRankingItem;
        return {
          rank: index + 1,
          title: feedingItem.albumName,
          subtitle: feedingItem.cvName,
          score: formatNumber(feedingItem.feedTotal),
          avatar: feedingItem.cover,
        };
      } else {
        const masterItem = item as MasterRankingItem;
        return {
          rank: index + 1,
          title: masterItem.nickName,
          subtitle: masterItem.albumName,
          score: formatNumber(masterItem.rewardTotal),
          avatar: masterItem.avatar,
        };
      }
    });
  });

  // 获取前三名
  const topThree = computed(() => {
    return currentRanking.value.slice(0, 3);
  });

  // 获取4-10名
  const restRanking = computed(() => {
    return currentRanking.value.slice(3);
  });

  // 格式化数字显示
  const formatNumber = (num: number): string => {
    if (num >= 10000) {
      return (num / 10000).toFixed(1) + 'W';
    }
    return num.toString();
  };

  // 获取榜数据
  const getRankingData = async (type: 'feeding' | 'master' = 'feeding') => {
    try {
      const res = await get2025MoonRanking(type);
      if (!Array.isArray(res.data.list)) {
        return;
      }
      if (type === 'feeding') {
        feedingRanking.value = res.data.list;
      } else {
        masterRanking.value = res.data.list;
      }
    } catch (error) {
      console.error('获取排行榜数据失败:', error);
    } finally {
      // 关闭loading
      closeToast();
    }
  };

  // tab切换事件处理
  const handleTabSwitch = (tab: 'feeding' | 'master') => {
    if (activeTab.value !== tab) {
      activeTab.value = tab;
      getRankingData(tab);
    }
  };

  onMounted(() => {
    // 初始加载投喂榜数据
    getRankingData('feeding');
  });

  // 获取排名背景图
  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return '/assets/images/2025moon/firstbg@2x.png';
      case 2:
        return '/assets/images/2025moon/secondbg@2x.png';
      case 3:
        return '/assets/images/2025moon/thirdbg@2x.png';
      default:
        return '';
    }
  };

  // 获取萝卜图标
  const getCarrotIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return '/assets/images/2025moon/first@2x.png';
      case 2:
        return '/assets/images/2025moon/second@2x.png';
      case 3:
        return '/assets/images/2025moon/third@2x.png';
      default:
        return '/assets/images/2025moon/other@2x.png';
    }
  };
</script>

<template>
  <div
    class="year2025-moon-page-container"
    style="
      position: absolute;
      width: 100%;
      height: 2547px;
      background-image: url('/assets/images/2025moon/bg@2x.png');
      background-repeat: no-repeat;
      background-size: 100% 100%;
    "
  >
    <div class="year2025-moon-page">
      <!-- 背景装饰 -->
      <div class="bg-decoration">
        <div class="left-decoration">
          <div class="star star-1"></div>
          <div class="star star-2"></div>
        </div>
        <div class="right-decoration">
          <div class="star star-3"></div>
        </div>
      </div>

      <!-- 主要内容区域 -->
      <div class="main-content">
        <!-- Tab 切换 -->
        <div class="tab-container">
          <div class="tab-item" :class="{ active: activeTab === 'feeding' }" @click="handleTabSwitch('feeding')"> 投喂榜 </div>
          <div class="tab-item" :class="{ active: activeTab === 'master' }" @click="handleTabSwitch('master')"> 萌主榜 </div>
        </div>

        <!-- 排行榜内容 -->
        <div class="ranking-content">
          <!-- 前三名 -->
          <div class="top-three">
            <div v-for="item in topThree" :key="item.rank" class="rank-card" :class="`rank-${item.rank}`">
              <div class="rank-bg">
                <img :src="getRankBg(item.rank)" alt="rank bg" />
              </div>
              <div style="margin-top: 30px"></div>
              <div class="avatar" :class="{ 'feeding-avatar': activeTab === 'feeding', 'master-avatar': activeTab === 'master' }">
                <img :src="item.avatar" alt="avatar" />
              </div>
              <div class="title">{{ item.title }}</div>
              <div class="subtitle">{{ item.subtitle }}</div>
              <div class="score">
                <img :src="getCarrotIcon(item.rank)" alt="carrot" />
                <span>{{ item.score }}</span>
              </div>
            </div>
          </div>

          <!-- 4-10名列表 -->
          <div class="rest-ranking">
            <div v-for="item in restRanking" :key="item.rank" class="ranking-item">
              <div class="rank-number">{{ item.rank }}</div>
              <div class="avatar" :class="{ 'feeding-avatar': activeTab === 'feeding', 'master-avatar': activeTab === 'master' }">
                <img :src="item.avatar" alt="avatar" />
              </div>
              <div class="info">
                <div class="title">{{ item.title }}</div>
                <div class="subtitle">{{ item.subtitle }}</div>
              </div>
              <div class="score">
                <img :src="getCarrotIcon(item.rank)" alt="carrot" />
                <span>{{ item.score }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style lang="scss" scoped>


  // 响应式设计
  @media (width <= 375px) {
    .year2025-moon-page {
      .main-content {
        margin: 10px;
        border-radius: 15px;

        .ranking-content {
          padding: 15px;

          .top-three {
            padding: 0 5px;

            .rank-card {
              width: 90px;
              padding: 12px 8px;

              .avatar {
                width: 45px;
                height: 45px;
              }

              .title {
                font-size: 11px;
              }

              .subtitle {
                font-size: 9px;
              }
            }
          }
        }
      }
    }
  }

  .year2025-moon-page {
    position: relative;
    top: 51%;
    left: 50%;
    width: 75%;
    min-height: 300px;
    transform: translateX(-50%);

    // 背景装饰
    .bg-decoration {
      position: absolute;
      z-index: 1;
      inset: 0;
      pointer-events: none;

      .left-decoration {
        position: absolute;
        top: 0;
        left: 0;
        width: 18px;
        height: 100%;
        border-radius: 0 8px 8px 0;

        .star {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #ff5730;

          &.star-1 {
            top: 20%;
            left: 50%;
            transform: translateX(-50%);
          }

          &.star-2 {
            top: 60%;
            left: 50%;
            transform: translateX(-50%);
          }
        }
      }

      .right-decoration {
        position: absolute;
        top: 0;
        right: 0;
        width: 18px;
        height: 100%;
        border-radius: 0 6px 6px 0;

        .star {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #ffd700;

          &.star-3 {
            right: 50%;
            bottom: 20%;
            transform: translateX(50%);
          }
        }
      }
    }

    // 主要内容区域
    .main-content {
      position: relative;
      z-index: 2;
      max-width: 100%;
      margin: 0 auto;
      margin-top: 100px;
      overflow: hidden;
      border-radius: 20px;
      background-color: rgb(255 255 255 / 100%);

      // Tab 容器
      .tab-container {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px 0;

        .tab-item {
          position: relative;
          padding: 5px 20px;
          transition: all 0.3s ease;
          color: #999;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;

          &.active {
            background: linear-gradient(270deg, #f8a77d 11%, #f8a77d 14.84%, #ff7066 89%);
            background-clip: text;
            background-clip: text;
            font-weight: 700;
            -webkit-text-fill-color: transparent;

            &::after {
              content: '';
              position: absolute;
              bottom: -10px;
              left: 50%;
              width: 20px;
              height: 3px;
              transform: translateX(-50%);
              border-radius: 20px;
              background: #ff5730;
            }
          }

          &:hover {
            opacity: 0.8;
          }
        }
      }

      // 排行榜内容
      .ranking-content {
        padding: 20px 0;

        // 前三名
        .top-three {
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding: 0 10px;
          gap: 15px;

          .rank-card {
            display: flex;
            position: relative;
            flex-direction: column;
            align-items: center;
            width: 100px;
            height: 160px;
            padding: 15px 10px;
            border-radius: 15px;

            .rank-bg {
              position: absolute;
              inset: 0;
              overflow: hidden;
              border-radius: 15px;

              img {
                width: 100%;
                object-fit: cover;
              }
            }

            .avatar {
              position: relative;
              z-index: 2;
              width: 50px;
              height: 50px;
              margin-bottom: 10px;
              overflow: hidden;
              border-radius: 50%;

              img {
                width: 100%;
                height: 100%;
                object-fit: cover;
              }

              // 投喂榜头像样式 - 正方形
              &.feeding-avatar {
                border-radius: 5px;
              }

              // 萌主榜头像样式 - 圆形
              &.master-avatar {
                border-radius: 50%;
              }
            }

            .title {
              position: relative;
              z-index: 2;
              margin-bottom: 6px;
              color: #333;
              font-size: 10px;
              font-weight: 600;
              text-align: center;
            }

            .subtitle {
              position: relative;
              z-index: 2;
              margin-bottom: 8px;
              color: #666;
              font-size: 10px;
              text-align: center;
            }

            .score {
              display: flex;
              position: relative;
              z-index: 2;
              align-items: center;
              font-family: 'Source Han Sans CN';
              font-size: 10px;
              font-style: normal;
              font-weight: 400;
              gap: 4px;

              img {
                height: 14px;
              }
            }

            // 不同排名的位置调整和颜色
            &.rank-1 {
              order: 2; // 第一名在中间
              margin-bottom: 20px; // 比其他两个高一些

              .score {
                color: #ffb548;
              }
            }

            &.rank-2 {
              order: 1; // 第二名在左边

              .score {
                color: #d890e0;
              }
            }

            &.rank-3 {
              order: 3; // 第三名在右边

              .score {
                color: #90ade8;
              }
            }
          }
        }

        // 4-10名列表
        .rest-ranking {
          .ranking-item {
            display: flex;
            align-items: center;
            padding: 6px;

            &:last-child {
              border-bottom: none;
            }

            .rank-number {
              width: 30px;
              color: #999;
              font-size: 14px;
              font-weight: 600;
              text-align: center;
            }

            .avatar {
              width: 40px;
              height: 40px;
              margin: 0 12px;
              overflow: hidden;
              border-radius: 50%;

              img {
                width: 100%;
                height: 100%;
                object-fit: cover;
              }

              // 投喂榜头像样式 - 正方形
              &.feeding-avatar {
                border-radius: 5px;
              }

              // 萌主榜头像样式 - 圆形
              &.master-avatar {
                border-radius: 50%;
              }
            }

            .info {
              flex: 1;

              .title {
                margin-bottom: 2px;
                color: #333;
                font-size: 10px;
                font-weight: 600;
              }

              .subtitle {
                color: #666;
                font-size: 8px;
              }
            }

            .score {
              display: flex;
              align-items: center;
              gap: 4px;
              color: #a0a5b6;
              font-family: 'Source Han Sans CN';
              font-size: 8px;
              font-style: normal;
              font-weight: 400;

              img {
                height: 14px;
              }
            }
          }
        }
      }
    }
  }
</style>
