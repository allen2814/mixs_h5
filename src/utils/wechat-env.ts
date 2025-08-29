/**
 * 微信环境模拟工具
 */

// 微信环境配置
export interface WechatEnvConfig {
  // 是否模拟微信环境
  mockWechat: boolean;
  // 是否模拟WeixinJSBridge
  mockWeixinJSBridge: boolean;
  // 是否模拟微信JS-SDK
  mockWxSDK: boolean;
}

// 默认配置
const defaultConfig: WechatEnvConfig = {
  mockWechat: true,
  mockWeixinJSBridge: true,
  mockWxSDK: false,
};

/**
 * 微信环境模拟器
 */
export class WechatEnvMock {
  private static config = defaultConfig;

  /**
   * 设置配置
   */
  static setConfig(config: Partial<WechatEnvConfig>) {
    this.config = { ...this.config, ...config };
  }

  /**
   * 初始化微信环境模拟
   */
  static init() {
    console.log('初始化微信环境模拟...');

    if (this.config.mockWechat) {
      this.mockWechatEnvironment();
    }

    if (this.config.mockWeixinJSBridge) {
      this.mockWeixinJSBridge();
    }

    if (this.config.mockWxSDK) {
      this.mockWxSDK();
    }

    console.log('微信环境模拟初始化完成');
  }

  /**
   * 模拟微信环境
   */
  private static mockWechatEnvironment() {
    // 模拟微信UserAgent
    Object.defineProperty(navigator, 'userAgent', {
      value: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 MicroMessenger/8.0.0(0x18000000) NetType/WIFI Language/zh_CN',
      writable: false,
    });

    console.log('已模拟微信UserAgent');
  }

  /**
   * 模拟WeixinJSBridge
   */
  private static mockWeixinJSBridge() {
    if (typeof window !== 'undefined') {
      (window as any).WeixinJSBridge = {
        invoke: (api: string, params: any, callback: (res: any) => void) => {
          console.log('模拟WeixinJSBridge调用:', api, params);
          
          // 模拟支付成功
          setTimeout(() => {
            callback({
              err_msg: 'get_brand_wcpay_request:ok',
            });
          }, 1000);
        },
        on: (event: string, callback: (res: any) => void) => {
          console.log('模拟WeixinJSBridge监听事件:', event);
        },
        call: (api: string, params: any, callback: (res: any) => void) => {
          console.log('模拟WeixinJSBridge调用:', api, params);
          setTimeout(() => {
            callback({
              err_msg: 'ok',
            });
          }, 500);
        },
      };

      // 触发WeixinJSBridgeReady事件
      setTimeout(() => {
        const event = new Event('WeixinJSBridgeReady');
        document.dispatchEvent(event);
        console.log('已触发WeixinJSBridgeReady事件');
      }, 100);

      console.log('已模拟WeixinJSBridge对象');
    }
  }

  /**
   * 模拟微信JS-SDK
   */
  private static mockWxSDK() {
    if (typeof window !== 'undefined') {
      (window as any).wx = {
        config: (config: any) => {
          console.log('模拟wx.config:', config);
        },
        ready: (callback: () => void) => {
          console.log('模拟wx.ready');
          setTimeout(callback, 100);
        },
        error: (callback: (res: any) => void) => {
          console.log('模拟wx.error');
        },
        chooseWXPay: (params: any) => {
          console.log('模拟wx.chooseWXPay:', params);
        },
      };

      console.log('已模拟微信JS-SDK');
    }
  }

  /**
   * 检查是否在微信环境中
   */
  static isWechatBrowser(): boolean {
    const ua = navigator.userAgent.toLowerCase();
    return ua.includes('micromessenger');
  }

  /**
   * 检查WeixinJSBridge是否可用
   */
  static isWeixinJSBridgeReady(): boolean {
    return typeof WeixinJSBridge !== 'undefined';
  }

  /**
   * 获取环境信息
   */
  static getEnvInfo() {
    return {
      userAgent: navigator.userAgent,
      isWechat: this.isWechatBrowser(),
      hasWeixinJSBridge: this.isWeixinJSBridgeReady(),
      hasWxSDK: typeof wx !== 'undefined',
    };
  }
}
