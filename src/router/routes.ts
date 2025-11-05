export const routes = [
  {
    path: '/',
    redirect: '',
    component: () => import('@/layout/basic/index.vue'),
    children: [
      {
        path: '/jhpt_course',
        component: () => import('@/views/tiktok/jhpt_course.vue'),
        meta: {
          title: 'jhpt_course',
          keepAlive: true,
        },
      },
      {
        path: '/lhgc_course',
        component: () => import('@/views/tiktok/lhgc_course.vue'),
        meta: {
          title: 'lhgc_course',
          keepAlive: true,
        },
      },
      {
        path: '/whl',
        component: () => import('@/views/appH5/whl.vue'),
        meta: {
          title: 'whl',
          keepAlive: true,
        },
      },
      {
        path: '/sjm',
        component: () => import('@/views/appH5/sjm.vue'),
        meta: {
          title: 'sjm',
          keepAlive: true,
        },
      },
      {
        path: '/yqh',
        component: () => import('@/views/appH5/yqh.vue'),
        meta: {
          title: 'yqh',
          keepAlive: true,
        },
      },
      {
        path: '/tiktok_course',
        component: () => import('@/views/tiktok/tiktok_course.vue'),
        meta: {
          title: 'tiktok_course',
          keepAlive: true,
        },
      },
      {
        path: '/2025_moon',
        component: () => import('@/views/year2025/year2025_moon.vue'),
        meta: {
          title: 'year2025_moon',
          keepAlive: true,
        },
      },
      {
        path: '/renewal',
        component: () => import('@/views/renewal/index.vue'),
        meta: {
          title: 'renewal',
          keepAlive: true,
        },
      },
      {
        path: '/ys',
        component: () => import('@/views/ys/index.vue'),
        meta: {
          title: 'ys',
          keepAlive: true,
        },
      },
      {
        path: '/rechargehg',
        component: () => import('@/views/rechargehg/index.vue'),
        meta: {
          title: 'rechargehg',
          keepAlive: true,
        },
      },
      {
        path: '/courseone',
        component: () => import('@/views/courseone/index.vue'),
        meta: {
          title: 'courseone',
          keepAlive: true,
        },
      },
      {
        path: '/gloden',
        component: () => import('@/views/gloden/index.vue'),
        meta: {
          title: 'gloden',
          keepAlive: true,
        },
      },
      {
        path: '/story-course',
        component: () => import('@/views/story-course/index.vue'),
        meta: {
          title: 'story-course',
          keepAlive: true,
        },
      },
      {
        path: '/copyright',
        component: () => import('@/views/copyright/index.vue'),
        meta: {
          title: 'copyright',
          keepAlive: true,
        },
      },
      {
        path: '/course',
        component: () => import('@/views/course/index.vue'),
        meta: {
          title: 'course',
          keepAlive: true,
        },
      },
      {
        path: '/course/scbx',
        component: () => import('@/views/course/index.vue'),
        meta: {
          title: 'course-scbx',
          keepAlive: true,
        },
      },
      {
        path: '/course/tgdr',
        component: () => import('@/views/course/index.vue'),
        meta: {
          title: 'course-tgdr',
          keepAlive: true,
        },
      },
      {
        path: '/course/xmys',
        component: () => import('@/views/course/index.vue'),
        meta: {
          title: 'course-xmys',
          keepAlive: true,
        },
      },
      {
        path: '/cv',
        component: () => import('@/views/cv/index.vue'),
        meta: {
          title: 'cv',
          keepAlive: true,
        },
      },
      {
        path: '/redeem-code',
        component: () => import('@/views/redeem-code/index.vue'),
        meta: {
          title: 'redeem-code',
          keepAlive: true,
        },
      },
      {
        path: '/year2025_5_1',
        component: () => import('@/views/year2025/year2025_5_1.vue'),
        meta: {
          title: 'year2025_5_1',
          keepAlive: true,
        },
      },
      {
        path: '/year2025_5_20',
        component: () => import('@/views/year2025/year2025_5_20.vue'),
        meta: {
          title: 'year2025_5_20',
          keepAlive: true,
        },
      },
      {
        path: '/year2025_12306',
        component: () => import('@/views/year2025/year2025_12306.vue'),
        meta: {
          title: 'year2025_12306',
          keepAlive: true,
        },
      },
      {
        path: 'list',
        component: () => import('@/views/list/index.vue'),
        meta: {
          title: 'tabbar.list',
          keepAlive: true,
        },
      },
      {
        path: 'member',
        component: () => import('@/views/member/index.vue'),
        meta: {
          title: 'tabbar.member',
          keepAlive: true,
        },
      },
      {
        path: 'demo',
        component: () => import('@/views/demo/index.vue'),
        meta: {
          title: 'tabbar.demo',
          keepAlive: true,
        },
      },
      {
        path: 'payment-debug',
        component: () => import('@/views/payment-debug/index.vue'),
        meta: {
          title: '支付调试',
          keepAlive: true,
        },
      },
      {
        path: 'domain-check',
        component: () => import('@/views/payment-debug/domain-check.vue'),
        meta: {
          title: '域名配置检查',
          keepAlive: true,
        },
      },
      {
        name: 'listDetails',
        path: '/details',
        component: () => import('@/views/list/details/index.vue'),
        meta: {
          title: 'list.details',
          border: false,
        },
      },
      {
        path: '/wechat-auth',
        component: () => import('@/views/wechat-auth/index.vue'),
        meta: {
          title: '公众号授权',
          keepAlive: true,
        },
      },
    ],
  },
  {
    name: 'login',
    path: '/login',
    component: () => import('@/views/login/index.vue'),
    meta: {
      title: '',
      keepAlive: true,
    },
  },
  // 匹配不到重定向会主页
  {
    // 找不到路由重定向到404页面
    path: '/:pathMatch(.*)',
    redirect: '/Home',
  },
];

export default routes;
