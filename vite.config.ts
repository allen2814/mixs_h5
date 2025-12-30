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
      ],
    },
    server: {
      port: 8080,
      host: '0.0.0.0', // 支持所有IP访问，包括127.0.0.1
      open: true,
      proxy: {
        '/wechat-api': {
          target: 'http://121.40.198.105:9250',
          changeOrigin: true,
          ws: true,
          rewrite: (path) => path.replace(new RegExp(`^/wechat-api`), ''),
        },
        '/api': {
          target: 'https://bunnyu.mixs.cn',
          changeOrigin: true,
          ws: true,
          rewrite: (path) => path.replace(new RegExp(`^/api`), ''),
        },
        '/basic-api': {
          target: 'https://bunnyu.mixs.cn',
          changeOrigin: true,
          ws: true,
        },
        '/v1': {
          target: 'http://dev.bunnyweb.mixs.cn',
          changeOrigin: true,
          ws: true,
        },
        '/quanyi': {
          target: 'https://api.easyipx.zuidie.net',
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
