/**
 * 微信JS-SDK支持
 */

// 微信JS-SDK配置接口
export interface WechatConfig {
  appId: string;
  timestamp: number;
  nonceStr: string;
  signature: string;
  jsApiList: string[];
}

// 微信支付参数接口
export interface WechatPayParams {
  appId: string;
  timeStamp: string;
  nonceStr: string;
  package: string;
  signType: string;
  paySign: string;
}

/**
 * 微信JS-SDK工具类
 */
export class WechatSDK {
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
   * 等待WeixinJSBridge准备就绪
   */
  static waitForWeixinJSBridge(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.isWeixinJSBridgeReady()) {
        resolve();
        return;
      }

      let resolved = false;

      const checkAndResolve = () => {
        if (!resolved && this.isWeixinJSBridgeReady()) {
          resolved = true;
          resolve();
        }
      };

      // 监听WeixinJSBridge准备就绪
      if (document.addEventListener) {
        document.addEventListener(
          'WeixinJSBridgeReady',
          () => {
            if (!resolved) {
              resolved = true;
              resolve();
            }
          },
          false,
        );
      }

      // 定期检查
      const checkInterval = setInterval(() => {
        checkAndResolve();
        if (resolved) {
          clearInterval(checkInterval);
        }
      }, 100);

      // 超时处理
      setTimeout(() => {
        if (!resolved) {
          resolved = true;
          clearInterval(checkInterval);
          reject(new Error('WeixinJSBridge加载超时'));
        }
      }, 5000); // 增加超时时间到5秒
    });
  }

  /**
   * 配置微信JS-SDK
   */
  static config(config: WechatConfig): Promise<void> {
    return new Promise((resolve, reject) => {
      if (typeof wx === 'undefined') {
        reject(new Error('微信JS-SDK未加载'));
        return;
      }

      wx.config({
        debug: false,
        appId: config.appId,
        timestamp: config.timestamp,
        nonceStr: config.nonceStr,
        signature: config.signature,
        jsApiList: config.jsApiList,
      });

      wx.ready(() => {
        resolve();
      });

      wx.error((res: any) => {
        reject(new Error(`微信JS-SDK配置失败: ${res.errMsg}`));
      });
    });
  }

  /**
   * 调用微信支付
   */
  static callWechatPay(payParams: WechatPayParams): Promise<any> {
    return new Promise((resolve, reject) => {
      // 检查是否在微信环境中
      if (!this.isWechatBrowser()) {
        reject(new Error('非微信环境，无法调用微信支付'));
        return;
      }

      // 优先使用微信JS-SDK
      if (typeof wx !== 'undefined' && wx.chooseWXPay) {
        console.log('使用微信JS-SDK调用支付');
        wx.chooseWXPay({
          timestamp: payParams.timeStamp,
          nonceStr: payParams.nonceStr,
          package: payParams.package,
          signType: payParams.signType,
          paySign: payParams.paySign,
          success: (res: any) => {
            console.log('微信JS-SDK支付成功:', res);
            resolve({ err_msg: 'get_brand_wcpay_request:ok' });
          },
          cancel: (res: any) => {
            console.log('微信JS-SDK支付取消:', res);
            resolve({ err_msg: 'get_brand_wcpay_request:cancel' });
          },
          fail: (res: any) => {
            console.log('微信JS-SDK支付失败:', res);
            resolve({ err_msg: 'get_brand_wcpay_request:fail' });
          }
        });
      } else {
        // 降级到WeixinJSBridge
        console.log('使用WeixinJSBridge调用支付');
        this.waitForWeixinJSBridge()
          .then(() => {
            if (typeof WeixinJSBridge === 'undefined') {
              reject(new Error('WeixinJSBridge不可用'));
              return;
            }

            WeixinJSBridge.invoke(
              'getBrandWCPayRequest',
              {
                appId: payParams.appId,
                timeStamp: payParams.timeStamp,
                nonceStr: payParams.nonceStr,
                package: payParams.package,
                signType: payParams.signType,
                paySign: payParams.paySign,
              },
              (res: any) => {
                console.log('微信支付回调结果:', res);
                resolve(res);
              },
            );
          })
          .catch(reject);
      }
    });
  }

  /**
   * 模拟WeixinJSBridge（用于开发测试）
   */
  static mockWeixinJSBridge() {
    if (typeof window !== 'undefined') {
      // 强制覆盖，即使已存在也重新创建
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
}
