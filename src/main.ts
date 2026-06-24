import { createApp } from 'vue';
import App from './App.vue';
import { i18n } from '@/i18n';
import router from '@/router';
import store from '@/store';
import './assets/font/iconfont.css';
import './assets/app.css';
import './styles/route-transition.scss';
import { setupUniPolyfill } from '@/utils/im/uni-polyfill';
// 全局引入 Vant 组件样式
import 'vant/es/dialog/style/index';
import 'vant/es/toast/style/index';

setupUniPolyfill();

const app = createApp(App);

// 路由
app.use(router);

// 国际化
app.use(i18n);

// 状态管理
app.use(store);

app.mount('#app');
