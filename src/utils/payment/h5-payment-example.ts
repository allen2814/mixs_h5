import { PaymentService } from './index';
import { showToast } from 'vant';

/**
 * H5支付使用示例 - 适用于APP内嵌套H5场景
 */
export class H5PaymentExample {
  /**
   * 发起微信H5支付
   */
  static async startWechatPayment(activityId: string) {
    try {
      // 1. 检查支付环境
      const envCheck = PaymentService.checkPaymentEnvironment('wxpay');
      if (!envCheck.compatible) {
        showToast(envCheck.message);
        return;
      }

      // 2. 发起支付
      const result = await PaymentService.processPayment({
        activityId: activityId,
        paymentMethod: 'wxpay',
      });

      if (result.success) {
        // 3. 开始轮询支付状态
        PaymentService.startPaymentStatusPolling(result.orderId!, (status) => {
          if (status === 'paid') {
            this.handlePaymentSuccess(result.orderId!);
          } else if (status === 'failed') {
            this.handlePaymentFailed(result.orderId!);
          }
        });

        // 4. 显示支付跳转提示
        showToast(result.message);
      } else {
        showToast(result.message);
      }
    } catch (error: any) {
      showToast(error.message || '支付发起失败');
    }
  }

  /**
   * 发起支付宝H5支付
   */
  static async startAlipayPayment(activityId: string) {
    try {
      // 1. 检查支付环境
      const envCheck = PaymentService.checkPaymentEnvironment('alipay');
      if (!envCheck.compatible) {
        showToast(envCheck.message);
        return;
      }

      // 2. 发起支付
      const result = await PaymentService.processPayment({
        activityId: activityId,
        paymentMethod: 'alipay',
      });

      if (result.success) {
        // 3. 开始轮询支付状态
        PaymentService.startPaymentStatusPolling(result.orderId!, (status) => {
          if (status === 'paid') {
            this.handlePaymentSuccess(result.orderId!);
          } else if (status === 'failed') {
            this.handlePaymentFailed(result.orderId!);
          }
        });

        // 4. 显示支付跳转提示
        showToast(result.message);
      } else {
        showToast(result.message);
      }
    } catch (error: any) {
      showToast(error.message || '支付发起失败');
    }
  }

  /**
   * 处理支付成功
   */
  private static handlePaymentSuccess(orderId: string) {
    // 停止轮询
    PaymentService.stopPaymentStatusPolling(orderId);

    // 通知APP支付成功
    PaymentService.handlePaymentCallback(orderId, true);

    // 显示成功提示
    PaymentService.showPaymentResult({
      success: true,
      message: '支付成功！',
      orderId: orderId,
    });

    // 可以在这里添加其他成功后的业务逻辑
    // 例如：跳转到成功页面、更新用户状态等
  }

  /**
   * 处理支付失败
   */
  private static handlePaymentFailed(orderId: string) {
    // 停止轮询
    PaymentService.stopPaymentStatusPolling(orderId);

    // 通知APP支付失败
    PaymentService.handlePaymentCallback(orderId, false);

    // 显示失败提示
    PaymentService.showPaymentResult({
      success: false,
      message: '支付失败，请重试',
      orderId: orderId,
    });
  }

  /**
   * 监听支付完成事件（可选）
   * 在APP内嵌套H5场景下，可以通过监听自定义事件来处理支付结果
   */
  static setupPaymentEventListeners() {
    // 监听支付完成事件
    window.addEventListener('payment_completed', (event: any) => {
      const { orderId, success } = event.detail;
      if (success) {
        this.handlePaymentSuccess(orderId);
      } else {
        this.handlePaymentFailed(orderId);
      }
    });

    // 监听来自APP的消息（如果APP使用postMessage通信）
    window.addEventListener('message', (event) => {
      if (event.data.type === 'payment_result') {
        const { orderId, success } = event.data;
        if (success) {
          this.handlePaymentSuccess(orderId);
        } else {
          this.handlePaymentFailed(orderId);
        }
      }
    });
  }
}

/**
 * 在Vue组件中的使用示例
 */
export const useH5Payment = () => {
  const startWechatPay = async (activityId: string) => {
    await H5PaymentExample.startWechatPayment(activityId);
  };

  const startAlipayPay = async (activityId: string) => {
    await H5PaymentExample.startAlipayPayment(activityId);
  };

  return {
    startWechatPay,
    startAlipayPay,
  };
};
