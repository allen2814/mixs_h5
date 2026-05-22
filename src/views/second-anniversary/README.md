# 二周年活动页模块结构

```
second-anniversary/
├── index.vue                 # 页面入口
├── components/               # UI 子组件
├── composables/              # 业务逻辑
├── constants/                # 图片 URL、任务数据、存储 key
├── types/                    # 类型定义
├── utils/                    # 设计稿 px → vw 等工具
└── styles/
    ├── page-scoped.scss      # 页面 scoped 样式
    └── popup-global.scss     # van-popup teleport 全局样式
```

样式统一使用 SCSS，由 `index.vue` 引入 `page-scoped.scss` 与 `popup-global.scss`，与重构前视觉效果一致。
