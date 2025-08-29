import { showToast } from 'vant';
import { queryPaymentStatus } from '@/api';

export interface PaymentStatusCallback {
  onSuccess?: (orderId: string) => void;
  onFailed?: (orderId: string, reason: string) => void;
  onTimeout?: (orderId: string) => void;
}

export class PaymentStatusManager {
  private static pollingMap = new Map<string, NodeJS.Timeout>();
  private static callbackMap = new Map<string, PaymentStatusCallback>();

  /**
   * 开始轮询支付状态
   */
  static startPolling(orderId: string, callback: PaymentStatusCallback, interval = 2000, maxAttempts = 30) {
    // 如果已经在轮询，先停止
    this.stopPolling(orderId);

    let attempts = 0;
    const poll = async () => {
      try {
        attempts++;
        const result = await queryPaymentStatus(orderId);

        if (result.data?.status === 'paid') {
          // 支付成功
          this.stopPolling(orderId);
          callback.onSuccess?.(orderId);
          showToast('支付成功！');
        } else if (result.data?.status === 'failed') {
          // 支付失败
          this.stopPolling(orderId);
          callback.onFailed?.(orderId, '支付失败');
          showToast('支付失败，请重试');
        } else if (attempts >= maxAttempts) {
          // 超时
          this.stopPolling(orderId);
          callback.onTimeout?.(orderId);
          showToast('支付超时，请检查支付状态');
        } else {
          // 继续轮询
          const timeout = setTimeout(poll, interval);
          this.pollingMap.set(orderId, timeout);
        }
      } catch (error: any) {
        console.error('检查支付状态失败:', error);
        if (attempts >= maxAttempts) {
          this.stopPolling(orderId);
          callback.onFailed?.(orderId, error.message || '检查支付状态失败');
        } else {
          const timeout = setTimeout(poll, interval);
          this.pollingMap.set(orderId, timeout);
        }
      }
    };

    // 开始第一次轮询
    poll();
    this.callbackMap.set(orderId, callback);
  }

  /**
   * 停止轮询支付状态
   */
  static stopPolling(orderId: string) {
    const timeout = this.pollingMap.get(orderId);
    if (timeout) {
      clearTimeout(timeout);
      this.pollingMap.delete(orderId);
    }
    this.callbackMap.delete(orderId);
  }

  /**
   * 停止所有轮询
   */
  static stopAllPolling() {
    this.pollingMap.forEach((timeout) => {
      clearTimeout(timeout);
    });
    this.pollingMap.clear();
    this.callbackMap.clear();
  }

  /**
   * 检查是否正在轮询
   */
  static isPolling(orderId: string): boolean {
    return this.pollingMap.has(orderId);
  }

  /**
   * 获取正在轮询的订单数量
   */
  static getPollingCount(): number {
    return this.pollingMap.size;
  }
}
