/**
 * @name ConfigMockPlugin
 * @description 引入mockjs，本地模拟接口
 */
import { viteMockServe } from 'vite-plugin-mock';

export const ConfigMockPlugin = () => {
  return viteMockServe({
    mockPath: 'mock',
    enable: true,
    watchFiles: true,
  });
};
