<script setup lang="ts" name="SecondAnniversaryPage">
  import { computed, onMounted, ref, watch } from 'vue';
  import { showToast } from 'vant';
  import 'vant/es/pull-refresh/style/index';
  import 'vant/es/popup/style/index';

  const IMG_BG =
    // 每日任务页背景
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/ecf7e57641721f2c7856646b140ca8a6/55e25d14c4392f15add13b88f9b6da79.png';
  const IMG_BG_GLOBAL =
    // 全局任务页背景
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/7e418c8220a6b7b954ab0c1ad424f9e4/5ddbb812baf0f65636b4a923384e2472.png';
  const IMG_TASK_CARD =
    // 每日任务卡片
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/00983268495f618ee15299d68a44c604/b1ea8991aceeb75fad6c9c598c3302e0.png';
  const IMG_TASK_CARD_GLOBAL =
    // 全局任务卡片
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/0eebcd8a14f464ebf7f2067278ff78a0/30673ff5b19b3bdd3dafd6f9e59a4aaf.png';

  const IMG_PROGRESS_BG =
    // 进度条底图
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/35c7fa12874b870eb09a1eb12752d222/d64ecdfa30bc1560fa55ceccf6f20cc2.png';
  const IMG_STAR =
    // 等级Lv星星
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/8d9f75191147ebd3b00f6cbda581231a/6e4617942be39e7a1d13cf85ee3c429c.png';
  const IMG_EXP_STAR =
    // 漂浮经验星
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/43d93b76c0fc7241e6e020303b2ede80/702cff0d640be46859c94fb9324dabcb.png';

  const IMG_RULES_ENTRY =
    // 活动规则入口
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/ce662b6a130d0a3c88ddb9536f2a6ecb/c4b96811d26c3e4ec22afec0c82d882e.png';
  const IMG_RULES_PANEL_BG =
    // 规则弹窗背景
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/49ce57c760b38285b02d78cd6b1b67d6/5da90842e19e571d8d895b2f61176bdd.png';
  const IMG_RULES_TITLE =
    // 规则弹窗标题
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/45ce14d4dc886b93b5f0fab01b4bc0d7/ac2423bde7ef539ef209617e01ed3c1a.png';
  const IMG_RULES_CONTENT =
    // 规则弹窗正文
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/d67a858200e7380a637b6fc61f5bce96/9afcf60523888a2b85dc541613187a21.png';
  const IMG_RULES_CLOSE =
    // 规则弹窗关闭
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/a87fdd4bd556456d2bebfee0a399eddd/3f0c692c7c0c45c20e45a10b2714c96c.png';

  const IMG_LEVEL_REWARD_PANEL_BG =
    // 等级奖励弹窗背景
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/527a8f1d4073354c78b02b11eed80d8e/51db41e45acd4cc590b3247296f02d76.png';
  const IMG_LEVEL_REWARD_CLAIM =
    // 等级奖励领奖按钮
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/d9079d770bce79159d7b5a505cdbec9f/f2ef42596bc4aadb3a44f6ab7514ebd8.png';
  const IMG_LEVEL_REWARD_LOCK =
    // 等级奖励锁定
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/5c368b5ad2f0bef30e4d7f0989d8d0c7/bb882724a6b7bdb42d0b6111f31583fc.png';

  const LEVEL_REWARD_ICONS = [
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/598ec185ef632efb512c813d43b6974e/7739c6c90f611a44cd161d833c1bdb12.png',
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/56254e38301272f19925f23462f4c225/5084c0522e0cbc53acf431a3b3803030.png',
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/ec08ef77e605964c1b790c31f2be3958/0dd5ce9f3bd651cce4c64661a9fc2269.png',
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/eef6f15ce6039fdf04282f3da9bbf708/32780e6557ebbb0121fa8c1081e80009.png',
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/69cfc387482ce989d8d5b247eb398b0b/a13918e48583d00f44f8266f6dc7909b.png',
    'http://oss-api-audio.zuidie.net/h5/anniversary2x/93cbe769c72bb81fb01c7ff27e16ee28/9dbd20259cfe80fd6bac5d5961bf43d0.png',
  ] as const;

  /** 进度条 100% = 2200 累计经验（第六档） */
  const MAX_TOTAL_EXP = 2200;

  const GROWTH_STAGES = [
    {
      threshold: 10,
      label: '初始播种',
      // 花朵一档种子
      flower: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/76967bb342e1ea6f6d4a44d62518f3ca/f87ac1ae639ccbbbf33abca50d4bf262.png',
    },
    {
      threshold: 200,
      label: '萌芽生长',
      // 花朵二档萌芽
      flower: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/bec629ee5cefc02bc7efaea6abacf405/74c54cf41619cd0dffd33c3adea6c207.png',
    },
    {
      threshold: 500,
      label: '枝叶舒展',
      // 花朵三档枝叶
      flower: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/4b55a23a2e47cf2fc602f70d9b54617c/9bb5bedafddde39a81e4fd56d8d95f0e.png',
    },
    {
      threshold: 900,
      label: '含苞待放',
      // 花朵四档含苞
      flower: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/40a7d70598f028e9da0677bd5e6418d1/2f962b159ce28914c420ac105cbb597b.png',
    },
    {
      threshold: 1500,
      label: '繁花盛开',
      // 花朵五档繁花
      flower: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/56fb369b3bcf05194576cc720298dd68/60323ce002a75ec8e796cde2b19ee6a5.png',
    },
    {
      threshold: 2200,
      label: '时光收获',
      // 花朵六档收获
      flower: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/c03220fcdd78c036feb6bc270c7cd169/6314d16dafee9a121fb29c80bbdad23a.png',
    },
  ] as const;

  const getGrowthStageIndex = (exp: number) => {
    let idx = 0;
    for (let i = 0; i < GROWTH_STAGES.length; i++) {
      if (exp >= GROWTH_STAGES[i].threshold) idx = i;
    }
    return idx;
  };

  /** 各档位阈值，用于预览星星（TODO: 接口下发后替换） */
  const STAGE_THRESHOLD_EXPS = GROWTH_STAGES.map((s) => s.threshold);

  /** 经验星星尺寸（10 / 2200 为设计稿基准，按经验线性插值） */
  const EXP_STAR_SIZE_ANCHOR = {
    10: { w: 33.45, h: 36.31 },
    2200: { w: 48, h: 52 },
  } as const;

  interface ExpStarItem {
    id: string;
    exp: number;
    left: number;
    top: number;
    floatDelay: number;
    collected: boolean;
    collecting: boolean;
  }

  const refreshing = ref(false);
  const showRulesPopup = ref(false);
  const showLevelRewardPopup = ref(false);

  const pullRefreshDisabled = computed(() => showRulesPopup.value || showLevelRewardPopup.value);
  const totalExp = ref(0);

  const currentGrowthStage = computed(() => GROWTH_STAGES[getGrowthStageIndex(totalExp.value)]);

  const growthStageIndex = computed(() => getGrowthStageIndex(totalExp.value));

  const FLOWER_STAGE_ANIM_MS = 1050;

  const flowerImgCurrent = ref<string>(GROWTH_STAGES[0].flower);
  const flowerImgPrev = ref<string | null>(null);
  const isFlowerStageAnimating = ref(false);

  watch(growthStageIndex, (newIdx, oldIdx) => {
    if (oldIdx === undefined) {
      flowerImgCurrent.value = GROWTH_STAGES[newIdx].flower;
      return;
    }
    if (newIdx === oldIdx) return;

    flowerImgPrev.value = GROWTH_STAGES[oldIdx].flower;
    flowerImgCurrent.value = GROWTH_STAGES[newIdx].flower;
    isFlowerStageAnimating.value = true;

    window.setTimeout(() => {
      flowerImgPrev.value = null;
      isFlowerStageAnimating.value = false;
    }, FLOWER_STAGE_ANIM_MS);
  });

  const level = computed(() => growthStageIndex.value + 1);

  const levelLabel = computed(() => currentGrowthStage.value.label);

  const isMaxLevel = computed(() => growthStageIndex.value >= GROWTH_STAGES.length - 1);

  const expToNextLevel = computed(() => {
    if (isMaxLevel.value) return 0;
    const idx = growthStageIndex.value;
    return Math.max(0, GROWTH_STAGES[idx + 1].threshold - totalExp.value);
  });

  const LEVEL_REWARD_DESC = [
    { highlight: '【折扣商店】', suffix: '功能，开启广播剧折扣购买、抽签刷新权限' },
    { highlight: '【折扣商店】', suffix: '功能，开启广播剧折扣购买、抽签刷新权限' },
    { highlight: '【折扣商店】', suffix: '功能，开启广播剧折扣购买、抽签刷新权限' },
    { highlight: '【折扣商店】', suffix: '功能，开启广播剧折扣购买、抽签刷新权限' },
    { highlight: '【折扣商店】', suffix: '功能，开启广播剧折扣购买、抽签刷新权限' },
    { highlight: '【折扣商店】', suffix: '功能，开启广播剧折扣购买、抽签刷新权限' },
  ] as const;

  const levelRewardList = computed(() =>
    GROWTH_STAGES.map((stage, i) => ({
      level: i + 1,
      label: stage.label,
      icon: LEVEL_REWARD_ICONS[i],
      desc: LEVEL_REWARD_DESC[i],
    })),
  );

  const progressPercent = computed(() => Math.min(100, (totalExp.value / MAX_TOTAL_EXP) * 100));

  /** 设计稿 375 宽，内联样式需手动转 vw 与 postcss 保持一致 */
  const DESIGN_WIDTH = 375;
  const GARDEN_BOX_W = 200;

  const pxToVw = (px: number) => `${(px / DESIGN_WIDTH) * 100}vw`;

  const getExpStarSize = (exp: number) => {
    const anchor = EXP_STAR_SIZE_ANCHOR as Record<number, { w: number; h: number }>;
    if (anchor[exp]) return anchor[exp];
    const t = Math.min(1, Math.max(0, (exp - 10) / (MAX_TOTAL_EXP - 10)));
    return {
      w: EXP_STAR_SIZE_ANCHOR[10].w + t * (EXP_STAR_SIZE_ANCHOR[2200].w - EXP_STAR_SIZE_ANCHOR[10].w),
      h: EXP_STAR_SIZE_ANCHOR[10].h + t * (EXP_STAR_SIZE_ANCHOR[2200].h - EXP_STAR_SIZE_ANCHOR[10].h),
    };
  };

  const getExpStarStyle = (star: ExpStarItem) => {
    const size = getExpStarSize(star.exp);
    return {
      left: `${(star.left / GARDEN_BOX_W) * 100}%`,
      top: `${(star.top / GARDEN_STARS_ZONE_H) * 100}%`,
      '--star-w': pxToVw(size.w),
      '--star-h': pxToVw(size.h),
      '--float-delay': `${star.floatDelay}s`,
    };
  };

  /** 经验星星最多 10 个（TODO: 接口下发，超出截断） */
  const MAX_EXP_STARS = 10;

  /** 花园盒上 2/3 为星星区（200×170 设计稿） */
  const GARDEN_STARS_ZONE_H = (170 * 2) / 3;

  /** 星星分布在上半弧，避免与底部花朵重叠 */
  const getUpperZoneStarPositions = (count: number) => {
    const cx = 100;
    const cy = GARDEN_STARS_ZONE_H - 6;
    const radius = 72;
    return Array.from({ length: count }, (_, i) => {
      // -π → 0：经过 -π/2，星星在上半弧
      const angle = -Math.PI + (i * Math.PI) / Math.max(count - 1, 1);
      return {
        left: Math.round((cx + radius * Math.cos(angle)) * 10) / 10,
        top: Math.round((cy + radius * Math.sin(angle)) * 10) / 10,
      };
    });
  };

  const createExpStars = (expList: number[]) => {
    const count = Math.min(expList.length, MAX_EXP_STARS);
    const positions = getUpperZoneStarPositions(count);
    return expList.slice(0, count).map((exp, i) => ({
      id: `exp-${i + 1}`,
      exp,
      left: positions[i].left,
      top: positions[i].top,
      floatDelay: Number(((i * 0.22) % 1.8).toFixed(2)),
      collected: false,
      collecting: false,
    }));
  };

  /** 预览：6 颗星星对应 6 个档位阈值 */
  const expStars = ref<ExpStarItem[]>(createExpStars(STAGE_THRESHOLD_EXPS));

  const visibleExpStars = computed(() => expStars.value.filter((s) => !s.collected));

  const COLLECT_ANIM_MS = 1200;

  const collectExpStar = (star: ExpStarItem) => {
    if (star.collected || star.collecting) return;
    star.collecting = true;
    window.setTimeout(() => {
      star.collected = true;
      star.collecting = false;
      // TODO: 领取经验接口，刷新进度（预览阈值星：取累计经验较大值）
      totalExp.value = Math.min(MAX_TOTAL_EXP, Math.max(totalExp.value, star.exp));
    }, COLLECT_ANIM_MS);
  };

  const quickActions = [
    {
      id: 'level-reward',
      // 等级奖励入口
      icon: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/1007e03d700128daf57133d14eed9579/a6ca20b248630beab369f5b184a23fa2.png',
      label: '等级奖励',
    },
    {
      id: 'discount-mall',
      // 折扣商城入口
      icon: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/8653bbbe035c3937a56b8c273adb2502/dc55b5ea01aa5fc64475b845ece566cb.png',
      label: '折扣商城',
    },
    {
      id: 'lottery',
      // 抽奖入口
      icon: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/fd42ca6a690df3b437942d2da1a859c6/9d0637b5399c8c03d4cfcc19916fe2e4.png',
      label: '抽奖',
    },
  ] as const;

  const handleQuickAction = (id: string) => {
    if (id === 'level-reward') {
      showLevelRewardPopup.value = true;
      return;
    }
    // TODO: 跳转页面或打开弹层
    const item = quickActions.find((a) => a.id === id);
    showToast(item?.label ?? '');
  };

  const handleClaimLevelReward = () => {
    // TODO: 领取当前等级奖励接口
    showToast('领奖成功');
  };

  const IMG_TASK_ICON = {
    // 任务图标登录
    login: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/126d5a093e74bea1ccb2dc56488bccd9/c9626d70df8cde115c109e3f7ff5c89d.png',
    // 任务图标收听
    listen: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/0b2b6ed98465e6aedbe64033d63044db/f2710d5ca1de2c9127215f53b18f5121.png',
    // 任务图标阅读
    read: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/aa9f3f7be784f905f01dfe8c039218da/be6a0cd6617935394254567dd6d6976d.png',
    // 任务图标浏览
    preview: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/05a57918e10b14712fde157c3fbb2138/bf77302691ea163ff45d040b37d9cc44.png',
    // 任务图标发帖
    post: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/58471eb2f1f2b78b345469b44ffae9d7/c50f816171bbd2c8ae9bb8f591f93eba.png',
  };

  const IMG_GLOBAL_TASK_ICON = {
    // 全局任务评论
    comment: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/d5ee435f837faea7060e6f7cdc004884/ff06ae9e03507f027a41d0790ac1779b.png',
    // 全局任务分享
    share: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/60d7916765e8cd3025cdf1925b72412a/faadbaa45556e9ecf8deb032b68ef17a.png',
    // 全局任务抽奖
    lottery: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/372b34197aca4347eb502dd4647658bd/fba0801c4f5fddac4123f764c5200191.png',
    // 全局任务首进
    firstEntry: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/7f5d0325e5ebffe01da7e933b12d6d73/256da2e8d66f215951da106c43579371.png',
    // 全局任务购店
    shop: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/292ad401454d3f4fc6145680eb9e4d41/c5510952658df90cfe0419d1b37fe067.png',
    // 全局任务刷新
    refreshShop: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/d576f064b425ba368b4b928bbb82ecf3/5a2282a5f3ed16bc82c8085885357d29.png',
    // 全局任务登录
    loginDays: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/126d5a093e74bea1ccb2dc56488bccd9/c9626d70df8cde115c109e3f7ff5c89d.png',
  };

  const IMG_TASK_BTN = {
    // 按钮图签到
    signin: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/46ad39ffd6f93209a5ad168dd0f8ce67/de735d8de5fe1735e3892e6c209b700e.png',
    // 按钮图去完成
    go: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/973cc322fb769bcf83c0d602a457f2bd/eedeb7dd96c01532d08d969a92f9c469.png',
    // 按钮图已完成
    done: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/3259bcb8d0ad380a350d493dfbd62a39/6d515ede6ad750c45e837edee6453a02.png',
    // 按钮图明日来
    tomorrow: 'http://oss-api-audio.zuidie.net/h5/anniversary2x/76d58aa5c60dedccf822b91b6601cd55/7e8cf569ebffc2a946b244ca131a158d.png',
  };

  type TaskActionType = 'signin' | 'go' | 'done' | 'tomorrow';

  interface TaskItem {
    id: string;
    icon: string;
    title: string;
    exp: number;
    ticket: number;
    action: TaskActionType;
  }

  const activeTaskTab = ref<'daily' | 'global'>('daily');

  const SIGNIN_STORAGE_KEY = 'second_anniversary_signin_date';

  const getTodayDateKey = () => {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  };

  const dailyTasks = ref<TaskItem[]>([
    {
      id: 'login',
      icon: IMG_TASK_ICON.login,
      title: '登录兔U 每日签到',
      exp: 20,
      ticket: 1,
      action: 'signin',
    },
    {
      id: 'listen',
      icon: IMG_TASK_ICON.listen,
      title: '收听任意广播剧满10分钟',
      exp: 30,
      ticket: 1,
      action: 'done',
    },
    {
      id: 'read',
      icon: IMG_TASK_ICON.read,
      title: '阅读站内任意小说满10分钟',
      exp: 25,
      ticket: 1,
      action: 'go',
    },
    {
      id: 'like',
      icon: IMG_TASK_ICON.preview,
      title: '浏览APP社区动态并点赞1次',
      exp: 15,
      ticket: 1,
      action: 'tomorrow',
    },
    {
      id: 'post',
      icon: IMG_TASK_ICON.post,
      title: '发布1条社区普通动态',
      exp: 40,
      ticket: 2,
      action: 'go',
    },
    {
      id: 'lottery-daily',
      icon: IMG_GLOBAL_TASK_ICON.lottery,
      title: '参与周年庆抽奖1次',
      exp: 20,
      ticket: 1,
      action: 'go',
    },
    {
      id: 'share-daily',
      icon: IMG_GLOBAL_TASK_ICON.share,
      title: '分享任意作品至社交平台',
      exp: 20,
      ticket: 1,
      action: 'go',
    },
    {
      id: 'shop-daily',
      icon: IMG_GLOBAL_TASK_ICON.shop,
      title: '完成1次折扣商店购买',
      exp: 20,
      ticket: 1,
      action: 'done',
    },
  ]);

  const globalTasks = ref<TaskItem[]>([
    {
      id: 'first-entry',
      icon: IMG_GLOBAL_TASK_ICON.firstEntry,
      title: '首次进入二周年活动主页',
      exp: 50,
      ticket: 5,
      action: 'tomorrow',
    },
    {
      id: 'shop-buy',
      icon: IMG_GLOBAL_TASK_ICON.shop,
      title: '完成1次折扣商店购买',
      exp: 20,
      ticket: 1,
      action: 'go',
    },
    {
      id: 'refresh-shop',
      icon: IMG_GLOBAL_TASK_ICON.refreshShop,
      title: '首次使用抽奖券刷新商店折扣',
      exp: 20,
      ticket: 1,
      action: 'go',
    },
    {
      id: 'comment',
      icon: IMG_GLOBAL_TASK_ICON.comment,
      title: '评论任意广播剧/小说作品1次',
      exp: 20,
      ticket: 1,
      action: 'go',
    },
    {
      id: 'share',
      icon: IMG_GLOBAL_TASK_ICON.share,
      title: '分享任意作品至社交平台',
      exp: 20,
      ticket: 1,
      action: 'done',
    },
  ]);

  const currentTasks = computed(() => (activeTaskTab.value === 'daily' ? dailyTasks.value : globalTasks.value));

  const isTaskBtnDisabled = (action: TaskActionType) => action === 'tomorrow' || action === 'done';

  const applySigninState = () => {
    if (localStorage.getItem(SIGNIN_STORAGE_KEY) !== getTodayDateKey()) return;
    const loginTask = dailyTasks.value.find((t) => t.id === 'login');
    if (loginTask) loginTask.action = 'tomorrow';
  };

  const pageBg = computed(() => (activeTaskTab.value === 'daily' ? IMG_BG : IMG_BG_GLOBAL));

  const taskCardBg = computed(() => (activeTaskTab.value === 'daily' ? IMG_TASK_CARD : IMG_TASK_CARD_GLOBAL));

  const getTaskBtnImg = (action: TaskActionType) => IMG_TASK_BTN[action];

  const handleTask = async (task: TaskItem) => {
    if (task.action === 'tomorrow') {
      showToast('明日再来');
      return;
    }
    if (task.action === 'done') return;

    if (task.action === 'signin') {
      // TODO: 签到接口，成功后更新状态
      try {
        await new Promise((resolve) => setTimeout(resolve, 300));
        localStorage.setItem(SIGNIN_STORAGE_KEY, getTodayDateKey());
        const loginTask = dailyTasks.value.find((t) => t.id === task.id);
        if (loginTask) loginTask.action = 'tomorrow';
        showToast('签到成功');
      } catch {
        showToast('签到失败，请稍后重试');
      }
      return;
    }

    // TODO: 去完成跳转
    showToast('去完成');
  };

  const loadPageData = async () => {
    // TODO: 接入接口后替换（接口返回今日是否已签到）
    await new Promise((resolve) => setTimeout(resolve, 600));
    totalExp.value = 0;
    applySigninState();
  };

  const onRefresh = async () => {
    try {
      await loadPageData();
    } catch {
      showToast('刷新失败，请稍后重试');
    } finally {
      refreshing.value = false;
    }
  };

  onMounted(() => {
    loadPageData();
  });
</script>

<template>
  <van-pull-refresh v-model="refreshing" class="pull-refresh" :disabled="pullRefreshDisabled" @refresh="onRefresh">
    <div
      class="anniversary-page"
      :class="activeTaskTab === 'daily' ? 'anniversary-page--daily' : 'anniversary-page--global'"
      :style="{ backgroundImage: `url(${pageBg})` }"
    >
      <button type="button" class="rules-entry" aria-label="活动规则" @click="showRulesPopup = true">
        <img class="rules-entry__img" :src="IMG_RULES_ENTRY" alt="" />
      </button>

      <div class="progress-section">
        <div class="progress-box">
          <div class="progress-box__star">
            <img class="progress-box__star-img" :src="IMG_STAR" alt="" />
            <span class="progress-box__level">Lv.{{ level }}</span>
          </div>

          <div class="progress-bar">
            <img class="progress-bar__bg" :src="IMG_PROGRESS_BG" alt="" />
            <div class="progress-bar__fill" :style="{ width: `${progressPercent}%` }"></div>
            <span class="progress-bar__label 初始播种">{{ levelLabel }}</span>
          </div>
        </div>
      </div>

      <div class="garden-box">
        <div class="garden-box__stars">
          <button
            v-for="star in visibleExpStars"
            :key="star.id"
            type="button"
            class="exp-star"
            :class="{ 'exp-star--collecting': star.collecting }"
            :style="getExpStarStyle(star)"
            :aria-label="`领取${star.exp}经验`"
            @click="collectExpStar(star)"
          >
            <img class="exp-star__img" :src="IMG_EXP_STAR" alt="" />
            <span class="exp-star__value">{{ star.exp }}</span>
          </button>
        </div>
        <div class="garden-box__flower-wrap">
          <img v-if="flowerImgPrev" class="garden-box__flower-img garden-box__flower-img--leave" :src="flowerImgPrev" alt="" />
          <img
            class="garden-box__flower-img"
            :class="{ 'garden-box__flower-img--enter': isFlowerStageAnimating }"
            :src="flowerImgCurrent"
            alt=""
          />
        </div>
      </div>

      <div class="quick-actions">
        <button
          v-for="action in quickActions"
          :key="action.id"
          type="button"
          class="quick-actions__item"
          :aria-label="action.label"
          @click="handleQuickAction(action.id)"
        >
          <img class="quick-actions__icon" :src="action.icon" :alt="action.label" />
        </button>
      </div>

      <section
        class="task-panel"
        :class="{ 'task-panel--global': activeTaskTab === 'global' }"
        :style="{ backgroundImage: `url(${taskCardBg})` }"
      >
        <div class="task-panel__tabs">
          <button type="button" class="task-panel__tab 每日任务" @click="activeTaskTab = 'daily'">每日任务</button>
          <button type="button" class="task-panel__tab 全局任务" @click="activeTaskTab = 'global'">全局任务</button>
        </div>

        <ul v-if="currentTasks.length" class="task-list">
          <li v-for="task in currentTasks" :key="task.id" class="task-item">
            <img class="task-item__icon" :src="task.icon" alt="" />
            <div class="task-item__body">
              <p class="task-item__title">{{ task.title }}</p>
              <p class="task-item__reward">
                <span class="经验">经验 </span>
                <span class="reward-num">+{{ task.exp }}</span>
                <span class="抽奖券"> 抽奖券 </span>
                <span class="reward-num">+{{ task.ticket }}</span>
              </p>
            </div>
            <button
              type="button"
              class="task-item__btn"
              :class="{ 'task-item__btn--disabled': isTaskBtnDisabled(task.action) }"
              :disabled="isTaskBtnDisabled(task.action)"
              @click="handleTask(task)"
            >
              <img class="task-item__btn-img" :src="getTaskBtnImg(task.action)" alt="" />
            </button>
          </li>
        </ul>
        <p v-else class="task-list__empty">暂无任务</p>
      </section>
    </div>
  </van-pull-refresh>

  <van-popup
    v-model:show="showRulesPopup"
    position="center"
    class="rules-popup-wrap"
    :overlay-style="{ background: 'rgba(0, 0, 0, 0.65)' }"
    :close-on-click-overlay="true"
    :lock-scroll="true"
  >
    <div class="rules-popup">
      <div class="rules-popup__panel" :style="{ backgroundImage: `url(${IMG_RULES_PANEL_BG})` }">
        <img class="rules-popup__title" :src="IMG_RULES_TITLE" alt="活动规则" />
        <div class="rules-popup__scroll">
          <img class="rules-popup__content" :src="IMG_RULES_CONTENT" alt="" />
        </div>
      </div>
      <button type="button" class="rules-popup__close" aria-label="关闭" @click="showRulesPopup = false">
        <img class="rules-popup__close-img" :src="IMG_RULES_CLOSE" alt="" />
      </button>
    </div>
  </van-popup>

  <van-popup
    v-model:show="showLevelRewardPopup"
    position="bottom"
    class="level-reward-popup-wrap"
    :overlay-style="{ background: 'rgba(0, 0, 0, 0.65)' }"
    :style="{ background: 'transparent', overflow: 'visible' }"
    :close-on-click-overlay="true"
    :lock-scroll="true"
  >
    <div class="level-reward-popup">
      <button type="button" class="level-reward-popup__close" aria-label="关闭" @click="showLevelRewardPopup = false">
        <img class="level-reward-popup__close-img" :src="IMG_RULES_CLOSE" alt="" />
      </button>
      <div class="level-reward-popup__panel" :style="{ backgroundImage: `url(${IMG_LEVEL_REWARD_PANEL_BG})` }">
        <ul class="level-reward-list">
          <li
            v-for="item in levelRewardList"
            :key="item.level"
            class="level-reward-card"
            :class="{
              'level-reward-card--current': item.level === level && !isMaxLevel,
              'level-reward-card--current-max': item.level === level && isMaxLevel,
              'level-reward-card--locked': item.level > level,
            }"
          >
            <template v-if="item.level === level && !isMaxLevel">
              <div class="level-reward-card__gradient">
                <p v-if="expToNextLevel > 0" class="level-reward-card__exp-tip">还差 {{ expToNextLevel }} 经验可升至下一级</p>
                <div class="level-reward-card__inner">
                  <div class="level-reward-card__body">
                    <img class="level-reward-card__icon" :src="item.icon" alt="" />
                    <div class="level-reward-card__text">
                      <p class="level-reward-card__title">{{ item.level }}级 {{ item.label }}</p>
                      <p class="level-reward-card__desc">
                        <span class="解锁">解锁</span>
                        <span class="level-reward-highlight">{{ item.desc.highlight }}</span>
                        <span class="level-reward-suffix">{{ item.desc.suffix }}</span>
                      </p>
                    </div>
                    <button type="button" class="level-reward-card__claim" aria-label="领奖" @click="handleClaimLevelReward">
                      <img class="level-reward-card__claim-img" :src="IMG_LEVEL_REWARD_CLAIM" alt="" />
                    </button>
                  </div>
                </div>
              </div>
            </template>
            <template v-else-if="item.level === level && isMaxLevel">
              <div class="level-reward-card__body">
                <img class="level-reward-card__icon" :src="item.icon" alt="" />
                <div class="level-reward-card__text">
                  <p class="level-reward-card__title">{{ item.level }}级 {{ item.label }}</p>
                  <p class="level-reward-card__desc">
                    <span class="解锁">解锁</span>
                    <span class="level-reward-highlight">{{ item.desc.highlight }}</span>
                    <span class="level-reward-suffix">{{ item.desc.suffix }}</span>
                  </p>
                </div>
                <button type="button" class="level-reward-card__claim" aria-label="领奖" @click="handleClaimLevelReward">
                  <img class="level-reward-card__claim-img" :src="IMG_LEVEL_REWARD_CLAIM" alt="" />
                </button>
              </div>
            </template>
            <template v-else>
              <div class="level-reward-card__body">
                <img class="level-reward-card__icon" :src="item.icon" alt="" />
                <div class="level-reward-card__text">
                  <p class="level-reward-card__title">{{ item.level }}级 {{ item.label }}</p>
                  <p class="level-reward-card__desc">
                    <span class="解锁">解锁</span>
                    <span class="level-reward-highlight">{{ item.desc.highlight }}</span>
                    <span class="level-reward-suffix">{{ item.desc.suffix }}</span>
                  </p>
                </div>
              </div>
              <div v-if="item.level > level" class="level-reward-card__lock-mask" aria-hidden="true">
                <img class="level-reward-card__lock-icon" :src="IMG_LEVEL_REWARD_LOCK" alt="" />
              </div>
            </template>
          </li>
        </ul>
      </div>
    </div>
  </van-popup>
</template>

<style lang="scss" scoped>


  @keyframes flower-stage-enter {
    0% {
      transform: translateX(-50%) scale(0.7);
      opacity: 0;
    }

    55% {
      transform: translateX(-50%) scale(1.08);
      opacity: 1;
    }

    100% {
      transform: translateX(-50%) scale(1);
      opacity: 1;
    }
  }

  @keyframes flower-stage-leave {
    0% {
      transform: translateX(-50%) scale(1);
      opacity: 1;
    }

    100% {
      transform: translateX(-50%) scale(0.85);
      opacity: 0;
    }
  }

  @keyframes exp-star-shrink {
    0% {
      transform: translate(-50%, -50%) scale(1);
    }

    30% {
      transform: translate(-50%, -50%) scale(0.92);
    }

    55% {
      transform: translate(-50%, -50%) scale(0.78);
    }

    80% {
      transform: translate(-50%, -50%) scale(0.58);
    }

    100% {
      transform: translate(-50%, -50%) scale(0.38);
    }
  }

  @keyframes exp-star-float {
    0% {
      transform: translate(-50%, -50%) rotate(-1deg);
    }

    12% {
      transform: translate(-50.5%, -52.5%) rotate(0.4deg);
    }

    28% {
      transform: translate(-51%, -54.5%) rotate(0.9deg);
    }

    42% {
      transform: translate(-50.5%, -55.5%) rotate(0.5deg);
    }

    55% {
      transform: translate(-50%, -56%) rotate(0deg);
    }

    68% {
      transform: translate(-49.5%, -55.5%) rotate(-0.4deg);
    }

    82% {
      transform: translate(-49%, -54%) rotate(-0.8deg);
    }

    94% {
      transform: translate(-49.5%, -52%) rotate(-0.9deg);
    }

    100% {
      transform: translate(-50%, -50%) rotate(-1deg);
    }
  }

  .pull-refresh {
    min-height: 100vh;
    min-height: 100dvh;
    overflow: visible;
  }

  .anniversary-page {
    position: relative;
    box-sizing: border-box;
    width: 100%;
    margin: 0 auto;
    overflow-x: hidden;
    overflow-y: visible;
    background-color: #d4f08a;
    background-repeat: no-repeat;
    background-position: center top;
  }

  .anniversary-page--daily {
    height: 1059px;
    background-size: 100% 1059px;
  }

  .anniversary-page--global {
    height: 857px;
    background-size: 100% 857px;
  }

  .rules-entry {
    position: absolute;
    z-index: 45;
    top: 70px;
    right: 12px;
    width: 43px;
    height: 43px;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;

    &:active {
      opacity: 0.88;
    }
  }

  .rules-entry__img {
    display: block;
    width: 43px;
    height: 43px;
    object-fit: contain;
  }

  :deep(.rules-popup-wrap) {
    overflow: visible;
    background: transparent;
  }

  .rules-popup {
    display: flex;
    box-sizing: border-box;
    flex-direction: column;
    align-items: center;
  }

  .rules-popup__panel {
    display: flex;
    box-sizing: border-box;
    flex-direction: column;
    align-items: center;
    width: 343px;
    height: 510px;
    padding-top: 6px;
    background-repeat: no-repeat;
    background-position: center top;
    background-size: 100% 100%;
  }

  .rules-popup__title {
    display: block;
    flex-shrink: 0;
    width: 160px;
    height: 40px;
    object-fit: contain;
  }

  .rules-popup__scroll {
    box-sizing: border-box;
    flex: 1;
    width: 100%;
    min-height: 0;
    margin-top: 10px;
    margin-bottom: 20px;
    padding: 0 26px;
    overflow-x: hidden;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    touch-action: pan-y;
  }

  .rules-popup__content {
    display: block;
    width: 100%;
    height: auto;
  }

  .rules-popup__close {
    flex-shrink: 0;
    width: 30px;
    height: 30px;
    margin-top: 22px;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;

    &:active {
      opacity: 0.88;
    }
  }

  .rules-popup__close-img {
    display: block;
    width: 30px;
    height: 30px;
    object-fit: contain;
  }

  :deep(.level-reward-popup-wrap.van-popup) {
    overflow: visible !important;
    overflow-y: visible !important;
    background: transparent !important;
  }

  .level-reward-popup {
    position: relative;
    width: 100%;
    padding-top: 16px;
    overflow: visible;
  }

  .level-reward-popup__panel {
    box-sizing: border-box;
    width: 100%;
    height: 634px;
    margin-top: -16px;
    padding: 80px 26px 26px;
    background-color: transparent;
    background-repeat: no-repeat;
    background-position: center top;
    background-size: 100% 100%;
  }

  .level-reward-popup__close {
    position: absolute;
    z-index: 2;
    top: 0;
    right: 26px;
    width: 30px;
    height: 30px;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;

    &:active {
      opacity: 0.88;
    }
  }

  .level-reward-popup__close-img {
    display: block;
    width: 30px;
    height: 30px;
    object-fit: contain;
  }

  .level-reward-list {
    max-height: 100%;
    margin: 0;
    padding: 0;
    overflow-x: hidden;
    overflow-y: auto;
    list-style: none;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    touch-action: pan-y;
  }

  .level-reward-card {
    position: relative;
    box-sizing: border-box;
    width: 323px;
    height: 80px;
    overflow: hidden;
    border-radius: 8px;
    background: #fff9db;

    & + & {
      margin-top: 8px;
    }

    &--current {
      height: 121px;
      overflow: visible;
      background: transparent;
    }

    &--locked .level-reward-card__body {
      opacity: 1;
    }
  }

  .level-reward-card__gradient {
    position: relative;
    box-sizing: border-box;
    width: 323px;
    height: 121px;
    padding: 38px 0 3px;
    border-radius: 8px;
    background: linear-gradient(180deg, #ffd56f 0%, #fdf0a7 60.83%);
  }

  .level-reward-card__exp-tip {
    position: absolute;
    top: 9px;
    left: 7px;
    margin: 0;
    padding: 0;
    color: #56351ebf;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }

  .level-reward-card__inner {
    box-sizing: border-box;
    width: 100%;
    height: 80px;
    overflow: hidden;
    border-radius: 8px;
    background: #fff9db;
  }

  .level-reward-card__body {
    display: flex;
    box-sizing: border-box;
    align-items: flex-start;
    height: 100%;
    padding: 9px 7px;
  }

  .level-reward-card--current .level-reward-card__body,
  .level-reward-card--current-max .level-reward-card__body {
    align-items: center;
  }

  .level-reward-card__icon {
    flex-shrink: 0;
    width: 52px;
    height: 52px;
    object-fit: contain;
  }

  .level-reward-card__text {
    flex: 1;
    min-width: 0;
    margin-left: 10px;
  }

  .level-reward-card__title {
    align-self: stretch;
    margin: 0;
    color: #56351e;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 15px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }

  .level-reward-card__desc {
    margin: 4px 0 0;
    line-height: normal;
  }

  .解锁 {
    color: #56351ed9;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }

  .level-reward-highlight {
    color: #f3b913;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }

  .level-reward-suffix {
    color: #56351ed9;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }

  .level-reward-card__claim {
    flex-shrink: 0;
    align-self: center;
    width: 40px;
    height: 40px;
    margin-left: 6px;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;

    &:active {
      opacity: 0.88;
    }
  }

  .level-reward-card__claim-img {
    display: block;
    width: 40px;
    height: 40px;
    object-fit: contain;
  }

  .level-reward-card__lock-mask {
    display: flex;
    position: absolute;
    align-items: center;
    justify-content: flex-end;
    padding-right: 16px;
    border-radius: 8px;
    background: #0000004d;
    pointer-events: none;
    inset: 0;
  }

  .level-reward-card__lock-icon {
    display: block;
    width: 25px;
    height: 25px;
    object-fit: contain;
  }

  .progress-section {
    padding-top: 135px;
  }

  /* 距顶 170px：花朵 + 经验星星区域 */
  .garden-box {
    position: absolute;
    z-index: 30;
    top: 170px;
    left: 50%;
    width: 200px;
    height: 170px;
    overflow: visible;
    transform: translateX(-50%);
    pointer-events: none;
  }

  .garden-box__stars {
    position: absolute;
    z-index: 40;
    top: 0;
    left: 0;
    width: 100%;
    height: 113.33px;
    overflow: visible;
    pointer-events: auto;
  }

  .garden-box__flower-wrap {
    position: absolute;
    z-index: 1;
    bottom: -10px;
    left: 50%;
    width: 143px;
    height: 67px;
    transform: translateX(-50%);
    pointer-events: none;
  }

  .garden-box__flower-img {
    display: block;
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 143px;
    height: 123px;
    transform: translateX(-50%);
    pointer-events: none;
    object-fit: contain;
  }

  .garden-box__flower-img--leave {
    z-index: 1;
    animation: flower-stage-leave 1.05s ease-in forwards;
  }

  .garden-box__flower-img--enter {
    z-index: 2;
    animation: flower-stage-enter 1.05s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  .garden-box__flower-img:not(.garden-box__flower-img--leave) {
    z-index: 2;
  }

  .exp-star {
    position: absolute;
    z-index: 41;
    padding: 0;
    transform: translate(-50%, -50%);
    animation: exp-star-float 2s cubic-bezier(0.42, 0, 0.58, 1) infinite;
    animation-delay: var(--float-delay, 0s);
    border: none;
    background: transparent;
    cursor: pointer;
    will-change: transform;

    &:active:not(.exp-star--collecting) {
      transform: translate(-50%, -50%) scale(0.94);
      transition: transform 0.12s ease-out;
      animation-play-state: paused;
    }
  }

  .exp-star--collecting {
    z-index: 50;
    top: 72% !important;
    left: 50% !important;
    transition:
      left 1.15s ease-out,
      top 1.15s ease-out,
      opacity 0.55s ease-out 0.6s;
    animation: exp-star-shrink 1.15s ease-out forwards;
    opacity: 0 !important;
    pointer-events: none;
  }

  .exp-star__img {
    display: block;
    width: var(--star-w);
    height: var(--star-h);
    object-fit: contain;
    pointer-events: none;
  }

  .exp-star__value {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: #fff;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 9.51px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
    text-shadow: 0 0.53px 0.84px #b78c3c3d;
    pointer-events: none;
  }

  .progress-box {
    display: flex;
    position: relative;
    align-items: center;
    width: 197px;
    height: 35px;
    margin: 0 auto;
  }

  .progress-box__star {
    display: flex;
    position: absolute;
    z-index: 3;
    top: 50%;
    left: 0;
    align-items: center;
    justify-content: center;
    width: 35px;
    height: 35px;
    transform: translate(-4px, -50%);
  }

  .progress-box__star-img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .progress-box__level {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: #715913;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 9px;
    font-style: normal;
    font-weight: 700;
    letter-spacing: 0.81px;
    line-height: normal;
    white-space: nowrap;
  }

  .progress-bar {
    position: absolute;
    top: 50%;
    right: 0;
    width: 179px;
    height: 23px;
    transform: translateY(-50%);
  }

  .progress-bar__bg {
    display: block;
    width: 179px;
    height: 23px;
  }

  .progress-bar__fill {
    position: absolute;
    z-index: 1;
    top: 50%;
    left: 0;
    box-sizing: border-box;
    height: 19.41px;
    transform: translateY(-50%);
    transition: width 0.35s ease;
    border: 1px solid #fcfaed;
    border-radius: 0 10px 10px 0;
    opacity: 1;
    background: linear-gradient(180deg, #adce79 0%, #73af60 100%);
  }

  .progress-bar__label {
    position: absolute;
    z-index: 2;
    top: 40%;
    left: 50%;
    transform: translate(-50%, -50%);
    white-space: nowrap;
    pointer-events: none;
  }

  .初始播种 {
    color: #fcfaed;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    letter-spacing: 0.9px;
    line-height: normal;
    -webkit-text-stroke-width: 0.6px;
    -webkit-text-stroke-color: #7aa35c;
    paint-order: stroke fill;
  }

  .quick-actions {
    display: flex;
    position: absolute;
    z-index: 10;
    top: 350px;
    left: 12px;
    justify-content: space-between;
    width: 188px;
  }

  .quick-actions__item {
    flex-shrink: 0;
    width: 53px;
    height: 58px;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;

    &:active {
      opacity: 0.85;
    }
  }

  .quick-actions__icon {
    display: block;
    width: 53px;
    height: 58px;
    object-fit: contain;
  }

  /* 快捷入口底部 12px：350 + 58 + 12 = 420 */
  .task-panel {
    position: absolute;
    z-index: 10;
    top: 420px;
    left: 12px;
    box-sizing: border-box;
    width: 343px;
    height: 617px;
    overflow: hidden;
    background-repeat: no-repeat;
    background-position: center top;
    background-size: 100% 100%;
  }

  .task-panel--global {
    height: 416px;
  }

  .task-panel__tabs {
    position: relative;
    height: 67px;
  }

  .task-panel__tab {
    position: absolute;
    padding: 0;
    border: none;
    background: transparent;
    line-height: normal;
    cursor: pointer;
  }

  /* 每日任务 Tab：左激活样式 */
  .task-panel .每日任务 {
    top: 20px;
    right: auto;
    left: 57px;
    color: #577827;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 18px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
  }

  /* 全局任务 Tab：右未激活样式 */
  .task-panel .全局任务 {
    top: 14px;
    right: 61px;
    left: auto;
    color: #fefdee;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 18px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
  }

  /* 全局任务 Tab：每日任务/全局任务 边距与文字样式互换 */
  .task-panel--global .每日任务 {
    top: 14px;
    right: auto;
    left: 54px;
    color: #fefdee;
  }

  .task-panel--global .全局任务 {
    top: 20px;
    right: 46px;
    left: auto;
    color: #577827;
  }

  .task-list {
    box-sizing: border-box;
    height: calc(100% - 67px);
    margin: 0;
    padding: 0 18px 20px;
    overflow: hidden;
    list-style: none;
  }

  .task-list__empty {
    padding: 0 18px 24px;
    color: #577827;
    font-size: 14px;
    text-align: center;
  }

  .task-item {
    display: flex;
    box-sizing: border-box;
    align-items: center;
    width: 307px;
    height: 55px;
    min-height: 55px;
    max-height: 55px;
    padding: 9px 10px;
    overflow: hidden;
    border-radius: 7.85px;
    background: #fff9db;

    & + & {
      margin-top: 12px;
    }
  }

  .task-item__icon,
  .task-item__body,
  .task-item__btn {
    min-height: 0;
  }

  .task-item__icon {
    flex-shrink: 0;
    width: 33px;
    height: 33px;
    object-fit: contain;
  }

  .task-item__body {
    flex: 1;
    min-width: 0;
    margin-left: 12px;
    overflow: hidden;
  }

  .task-item__title {
    margin: 0 0 2px;
    overflow: hidden;
    color: #56351e;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 13px;
    font-style: normal;
    font-weight: 500;
    line-height: 1;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .task-item__reward {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    margin: 0;
    gap: 2px;
    line-height: 1;
    white-space: nowrap;
  }

  .经验,
  .抽奖券 {
    color: #56351ecc;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }

  .reward-num {
    color: #f3b913;
    font-family: 'Source Han Sans CN', 'PingFang SC', sans-serif;
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
  }

  .task-item__btn {
    flex-shrink: 0;
    width: 63px;
    height: 26px;
    margin-left: 8px;
    padding: 0;
    border: none;
    background: transparent;
    cursor: pointer;

    &:active:not(:disabled) {
      opacity: 0.9;
    }

    &--disabled {
      opacity: 0.85;
      cursor: default;
    }
  }

  .task-item__btn-img {
    display: block;
    width: 63px;
    height: 26px;
    object-fit: contain;
  }
</style>

<style lang="scss">
  /* teleport 到 body，需非 scoped 才能作用在 van-popup 根节点 */
  .level-reward-popup-wrap.van-popup {
    overflow: visible !important;
    overflow-y: visible !important;
    background: transparent !important;
  }
</style>
