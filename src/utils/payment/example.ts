import { PaymentService } from './index';
import { showToast } from 'vant';

/**
 * 支付使用示例
 */
export class PaymentExample {
  /**
   * 微信支付示例
   */
  static async wechatPayExample(activityId: string) {
    try {
      const orderData = {
        activityId: activityId,
        paymentMethod: 'wxpay' as const,
      };

      const result = await PaymentService.processPayment(orderData);

      if (result.success) {
        showToast('正在调起微信支付...');
        // 开始轮询支付状态
        if (result.orderId) {
          PaymentService.startPaymentStatusPolling(result.orderId, {
            onSuccess: (orderId) => {
              showToast('支付成功！');
              console.warn('支付成功，订单ID:', orderId);
            },
            onFailed: (orderId, reason) => {
              showToast(`支付失败: ${reason}`);
              console.warn('支付失败，订单ID:', orderId, '原因:', reason);
            },
            onTimeout: (orderId) => {
              showToast('支付超时，请检查支付状态');
              console.warn('支付超时，订单ID:', orderId);
            },
          });
        }
      } else {
        showToast(result.message);
      }
    } catch (error) {
      console.error('微信支付失败:', error);
      showToast('支付失败，请重试');
    }
  }

  /**
   * 支付宝支付示例
   */
  static async alipayPayExample(activityId: string) {
    try {
      const orderData = {
        activityId: activityId,
        paymentMethod: 'alipay' as const,
      };

      const result = await PaymentService.processPayment(orderData);

      if (result.success) {
        showToast('正在调起支付宝支付...');
        // 开始轮询支付状态
        if (result.orderId) {
          PaymentService.startPaymentStatusPolling(result.orderId, {
            onSuccess: (orderId) => {
              showToast('支付成功！');
              console.warn('支付成功，订单ID:', orderId);
            },
            onFailed: (orderId, reason) => {
              showToast(`支付失败: ${reason}`);
              console.warn('支付失败，订单ID:', orderId, '原因:', reason);
            },
            onTimeout: (orderId) => {
              showToast('支付超时，请检查支付状态');
              console.warn('支付超时，订单ID:', orderId);
            },
          });
        }
      } else {
        showToast(result.message);
      }
    } catch (error) {
      console.error('支付宝支付失败:', error);
      showToast('支付失败，请重试');
    }
  }

  /**
   * 停止支付状态轮询
   */
  static stopPaymentPolling(orderId: string) {
    PaymentService.stopPaymentStatusPolling(orderId);
  }
}
