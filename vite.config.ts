import { createVitePlugins } from './build/vite/plugins';
import { resolve } from 'path';
import { ConfigEnv, loadEnv, UserConfig } from 'vite';
import { wrapperEnv } from './build/utils';

const pathResolve = (dir: string) => {
  return resolve(process.cwd(), '.', dir);
};

// https://vitejs.dev/config/
export default function ({ command, mode }: ConfigEnv): UserConfig {
  const isProduction = command === 'build';
  const root = process.cwd();
  const env = loadEnv(mode, root);
  const viteEnv = wrapperEnv(env);

  /** 通过 HTTPS 域名访问本地 dev（如内网穿透）时，用于 HMR WebSocket 对齐公网地址 */
  const devPublicUrl = (env.VITE_DEV_PUBLIC_URL || '').trim();
  let devServerHmr: { host: string; protocol: 'ws' | 'wss'; clientPort: number } | undefined;
  if (devPublicUrl) {
    try {
      const u = new URL(devPublicUrl);
      const isHttps = u.protocol === 'https:';
      const clientPort = u.port ? Number(u.port) : isHttps ? 443 : 80;
      devServerHmr = {
        host: u.hostname,
        protocol: isHttps ? 'wss' : 'ws',
        clientPort,
      };
    } catch {
      devServerHmr = undefined;
    }
  }

  return {
    base: '/',
    root,
    resolve: {
      alias: [
        {
          find: 'vue-i18n',
          replacement: 'vue-i18n/dist/vue-i18n.cjs.js',
        },
        // @/xxxx => src/xxxx
        {
          find: /@\//,
          replacement: pathResolve('src') + '/',
        },
        // #/xxxx => types/xxxx
        {
          find: /#\//,
          replacement: pathResolve('types') + '/',
        },
        {
          find: '@TUIKit',
          replacement: pathResolve('node_modules/tuikit-atomicx-uniapp-wx'),
        },
      ],
    },
    server: {
      port: 8080,
      host: '0.0.0.0', // 支持所有IP访问，包括127.0.0.1
      open: true,
      // 仅配置 VITE_DEV_PUBLIC_URL 时走穿透 HMR；默认 localhost，避免 vite-ping 404 导致反复刷新
      ...(devPublicUrl && devServerHmr ? { origin: devPublicUrl, hmr: devServerHmr } : {}),
      proxy: {
        /** 仅代理 API，避免与前端路由 /second-anniversary 冲突导致页面 404 */
        // '/second-anniversary/v1': {
        //   target: 'http://192.168.8.86:8891',
        //   changeOrigin: true,
        //   ws: true,
        //   rewrite: (path) => path.replace(/^\/second-anniversary/, ''),
        // },
        '/distribution': {
          target: 'http://121.40.198.105:10018',
          changeOrigin: true,
          ws: true,
        },
        '/api': {
          target: 'https://bunny.zuidie.net',
          changeOrigin: true,
          ws: true,
          rewrite: (path) => path.replace(new RegExp(`^/api`), ''),
        },
        '/wechat-api': {
          target: 'http://121.40.198.105:9250',
          changeOrigin: true,
          ws: true,
          rewrite: (path) => path.replace(new RegExp(`^/wechat-api`), ''),
        },
        /** IM 客服接口（与 taro-vue miniapi 一致） */
        '/v1/im': {
          target: 'https://miniapi.mixs.cn',
          changeOrigin: true,
          ws: true,
        },
        '/course': {
          target: 'https://miniapi.mixs.cn',
          changeOrigin: true,
          ws: true,
        },
        '/v1': {
          target: 'http://bunnyweb.mixs.cn',
          changeOrigin: true,
          ws: true,
          // rewrite: (path) => path.replace(new RegExp(`^/v1`), ''),
        },
        /** 动漫等 /app/v1/* 接口（开发环境经域名访问时需走代理） */
        '/app': {
          target: 'https://dev.bunnyweb.mixs.cn',
          changeOrigin: true,
          ws: true,
        },
        '/basic-api': {
          target: 'https://bunnyu.mixs.cn',
          changeOrigin: true,
          ws: true,
        },
        /* 勿配置 path 为 /anime：会与前端路由 /animeDetail 前缀冲突，请求会被代理走导致 404 */
        '/quanyi': {
          target: 'http://quanyipingtaiapi.mixs.cn',
          changeOrigin: true,
          ws: true,
          rewrite: (path) => path.replace(new RegExp(`^/quanyi`), ''),
        },
      },
    },
    plugins: createVitePlugins(viteEnv, isProduction),
    build: {
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
        },
      },
      // 确保每次构建都生成新的文件名
      rollupOptions: {
        output: {
          // 为chunk文件添加时间戳
          chunkFileNames: 'assets/[name]-[hash].js',
          entryFileNames: 'assets/[name]-[hash].js',
          assetFileNames: 'assets/[name]-[hash].[ext]',
        },
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          // 配置 nutui 全局 scss 变量
          additionalData: `@import "@nutui/nutui/dist/styles/variables.scss";@import '@/styles/mixin.scss'; @import '@/styles/vant.scss';`,
        },
      },
    },
  };
}
