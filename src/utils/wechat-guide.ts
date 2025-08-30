export interface WechatGuideConfig {
  title: string;
  description: string;
}

const defaultConfig: WechatGuideConfig = {
  title: '请在浏览器中打开',
  description: '为了更好的体验，请点击右上角菜单，选择"在浏览器中打开"',
};

export class WechatGuide {
  private static config = defaultConfig;

  /**
   * 设置配置
   */
  static setConfig(config: Partial<WechatGuideConfig>) {
    this.config = { ...this.config, ...config };
  }

  /**
   * 获取配置
   */
  static getConfig(): WechatGuideConfig {
    return { ...this.config };
  }

  /**
   * 检测是否为微信浏览器
   */
  static isWechatBrowser(): boolean {
    const ua = navigator.userAgent.toLowerCase();
    return ua.includes('micromessenger');
  }

  /**
   * 检测是否为移动设备
   */
  static isMobileDevice(): boolean {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }

  /**
   * 检测是否为微信移动端
   */
  static isWechatMobile(): boolean {
    return this.isWechatBrowser() && this.isMobileDevice();
  }
}
