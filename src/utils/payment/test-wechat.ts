/**
 * 微信支付测试工具
 */
import { WechatSDK } from './wechat-sdk';

export class WechatTest {
  /**
   * 测试WeixinJSBridge模拟
   */
  static testMockWeixinJSBridge() {
    console.log('=== 测试WeixinJSBridge模拟 ===');
    
    // 检查初始状态
    console.log('初始WeixinJSBridge状态:', typeof WeixinJSBridge);
    
    // 模拟WeixinJSBridge
    WechatSDK.mockWeixinJSBridge();
    
    // 检查模拟后状态
    console.log('模拟后WeixinJSBridge状态:', typeof WeixinJSBridge);
    
    // 测试调用
    if (typeof WeixinJSBridge !== 'undefined') {
      WeixinJSBridge.invoke('getBrandWCPayRequest', {
        appId: 'test_app_id',
        timeStamp: '1234567890',
        nonceStr: 'test_nonce',
        package: 'prepay_id=test_prepay_id',
        signType: 'MD5',
        paySign: 'test_sign',
      }, (res: any) => {
        console.log('测试调用结果:', res);
      });
    }
  }

  /**
   * 测试等待WeixinJSBridge
   */
  static async testWaitForWeixinJSBridge() {
    console.log('=== 测试等待WeixinJSBridge ===');
    
    try {
      await WechatSDK.waitForWeixinJSBridge();
      console.log('WeixinJSBridge准备就绪');
    } catch (error) {
      console.error('等待WeixinJSBridge失败:', error);
    }
  }

  /**
   * 完整测试流程
   */
  static async runFullTest() {
    console.log('=== 开始完整测试 ===');
    
    // 1. 模拟WeixinJSBridge
    this.testMockWeixinJSBridge();
    
    // 2. 等待准备就绪
    await this.testWaitForWeixinJSBridge();
    
    // 3. 测试支付调用
    try {
      const result = await WechatSDK.callWechatPay({
        appId: 'test_app_id',
        timeStamp: '1234567890',
        nonceStr: 'test_nonce',
        package: 'prepay_id=test_prepay_id',
        signType: 'MD5',
        paySign: 'test_sign',
      });
      
      console.log('支付调用结果:', result);
    } catch (error) {
      console.error('支付调用失败:', error);
    }
  }
}
