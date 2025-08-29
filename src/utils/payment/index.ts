import { showToast, showDialog } from 'vant';
import { alipayPayment, wxpayPayment, queryPaymentStatus } from '@/api';
import { PaymentStatusManager, type PaymentStatusCallback } from './statusManager';
import { WechatDomainChecker } from './domain-checker';

export interface PaymentOrderData {
  activityId: string;
  paymentMethod: 'alipay' | 'wxpay';
}

export interface PaymentResult {
  success: boolean;
  message: string;
  orderId?: string;
  paymentUrl?: string;
}

export class PaymentService {
  /**
   * 处理支付请求 - 针对H5支付场景优化
   */
  static async processPayment(orderData: PaymentOrderData): Promise<PaymentResult> {
    try {
      // 根据支付方式调用对应的支付接口
      switch (orderData.paymentMethod) {
        case 'wxpay':
          return await this.handleWechatH5Pay(orderData);
        case 'alipay':
          return await this.handleAlipayH5Pay(orderData);
        default:
          throw new Error('不支持的支付方式');
      }
    } catch (error: any) {
      console.error('支付处理失败:', error);
      return {
        success: false,
        message: error.message || '支付失败，请重试',
      };
    }
  }

  /**
   * 检查支付环境兼容性 - H5支付场景
   */
  static checkPaymentEnvironment(paymentMethod: 'wxpay' | 'alipay'): { compatible: boolean; message: string } {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    switch (paymentMethod) {
      case 'wxpay':
        if (!isMobile) {
          return {
            compatible: false,
            message: '微信支付需要在移动设备中使用',
          };
        }
        return {
          compatible: true,
          message: '将跳转到微信支付页面',
        };

      case 'alipay':
        if (!isMobile) {
          return {
            compatible: false,
            message: '支付宝支付需要在移动设备中使用',
          };
        }
        return {
          compatible: true,
          message: '将跳转到支付宝支付页面',
        };

      default:
        return { compatible: false, message: '不支持的支付方式' };
    }
  }

  /**
   * 处理微信H5支付
   */
  private static async handleWechatH5Pay(orderData: PaymentOrderData): Promise<PaymentResult> {
    try {
      // 检查域名配置
      const domainCheck = WechatDomainChecker.checkDomainConfig();
      if (!domainCheck.isValid) {
        console.warn('微信支付域名配置检查:', domainCheck);
        // 继续执行，但记录警告
      }

      // 调用微信支付接口
      const response = await wxpayPayment({ activityId: orderData.activityId });

      if (!response.data) {
        throw new Error('微信支付接口返回数据异常');
      }

      const payData = response.data;

      // H5支付场景，直接使用支付URL跳转
      if (payData.payUrl) {
        return await this.redirectToWechatH5Pay(payData.payUrl, payData.orderId);
      } else {
        // 如果获取不到支付URL，可能是域名配置问题
        const envInfo = WechatDomainChecker.checkPaymentEnvironment();
        console.error('微信H5支付参数获取失败，环境信息:', envInfo);
        console.error('域名配置检查:', domainCheck);
        throw new Error('微信H5支付参数获取失败，请检查域名配置');
      }
    } catch (error: any) {
      // 如果是网络错误或接口错误，提供更友好的提示
      if (error.message.includes('Network Error') || error.message.includes('timeout')) {
        throw new Error('网络连接失败，请检查网络后重试');
      } else if (error.message.includes('401') || error.message.includes('403')) {
        throw new Error('支付权限验证失败，请重新登录');
      } else {
        throw new Error(`微信支付失败: ${error.message}`);
      }
    }
  }

  /**
   * 处理支付宝H5支付
   */
  private static async handleAlipayH5Pay(orderData: PaymentOrderData): Promise<PaymentResult> {
    try {
      // 调用支付宝支付接口
      const response = await alipayPayment({ activityId: orderData.activityId });

      if (!response.data) {
        throw new Error('支付宝支付接口返回数据异常');
      }

      const payData = response.data;

      // H5支付场景，直接使用支付URL跳转
      if (payData.payUrl) {
        return await this.redirectToAlipayH5Pay(payData.payUrl, payData.orderId);
      } else {
        throw new Error('支付宝H5支付参数获取失败');
      }
    } catch (error: any) {
      // 如果是网络错误或接口错误，提供更友好的提示
      if (error.message.includes('Network Error') || error.message.includes('timeout')) {
        throw new Error('网络连接失败，请检查网络后重试');
      } else if (error.message.includes('401') || error.message.includes('403')) {
        throw new Error('支付权限验证失败，请重新登录');
      } else {
        throw new Error(`支付宝支付失败: ${error.message}`);
      }
    }
  }

  /**
   * 跳转到微信H5支付页面
   */
  private static async redirectToWechatH5Pay(payUrl: string, orderId?: string): Promise<PaymentResult> {
    try {
      // 在APP内嵌套H5场景下，使用location.href跳转
      // 这样可以确保在APP的WebView中正常打开支付页面
      window.location.href = payUrl;

      return {
        success: true,
        message: '正在跳转到微信支付...',
        paymentUrl: payUrl,
        orderId: orderId,
      };
    } catch (error: any) {
      throw new Error('跳转微信支付页面失败');
    }
  }

  /**
   * 跳转到支付宝H5支付页面
   */
  private static async redirectToAlipayH5Pay(payUrl: string, orderId?: string): Promise<PaymentResult> {
    try {
      // 在APP内嵌套H5场景下，使用location.href跳转
      // 这样可以确保在APP的WebView中正常打开支付页面
      window.location.href = payUrl;

      return {
        success: true,
        message: '正在跳转到支付宝支付...',
        paymentUrl: payUrl,
        orderId: orderId,
      };
    } catch (error: any) {
      throw new Error('跳转支付宝支付页面失败');
    }
  }

  /**
   * 开始轮询支付状态
   */
  static startPaymentStatusPolling(orderId: string, callback: PaymentStatusCallback) {
    PaymentStatusManager.startPolling(orderId, callback);
  }

  /**
   * 停止轮询支付状态
   */
  static stopPaymentStatusPolling(orderId: string) {
    PaymentStatusManager.stopPolling(orderId);
  }

  /**
   * 轮询检查支付状态（兼容旧版本）
   */
  static async checkPaymentStatus(orderId: string, maxAttempts = 30): Promise<boolean> {
    for (let i = 0; i < maxAttempts; i++) {
      try {
        const result = await queryPaymentStatus(orderId);
        if (result.data?.status === 'paid') {
          return true;
        }

        // 等待2秒后再次检查
        await new Promise((resolve) => setTimeout(resolve, 2000));
      } catch (error) {
        console.error('检查支付状态失败:', error);
      }
    }
    return false;
  }

  /**
   * 显示支付结果
   */
  static showPaymentResult(result: PaymentResult) {
    if (result.success) {
      showDialog({
        title: '支付成功',
        message: result.message,
        confirmButtonText: '确定',
      });
    } else {
      showToast(result.message);
    }
  }

  /**
   * 处理支付完成后的回调
   * 在APP内嵌套H5场景下，支付完成后可能需要通知APP
   */
  static handlePaymentCallback(orderId: string, success: boolean) {
    // 可以在这里添加与APP通信的逻辑
    // 例如通过postMessage或自定义事件通知APP支付结果
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        {
          type: 'payment_result',
          orderId: orderId,
          success: success,
          timestamp: Date.now(),
        },
        '*',
      );
    }

    // 也可以触发自定义事件
    const event = new CustomEvent('payment_completed', {
      detail: {
        orderId: orderId,
        success: success,
      },
    });
    window.dispatchEvent(event);
  }
}
