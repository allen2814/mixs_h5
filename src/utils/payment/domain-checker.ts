/**
 * 微信支付域名配置检查工具
 */
export class WechatDomainChecker {
  // 当前域名
  private static getCurrentDomain(): string {
    return window.location.hostname;
  }

  // 当前完整URL
  private static getCurrentUrl(): string {
    return window.location.href;
  }

  /**
   * 检查当前域名是否配置正确
   */
  static checkDomainConfig(): {
    isValid: boolean;
    currentDomain: string;
    currentUrl: string;
    issues: string[];
    suggestions: string[];
  } {
    const currentDomain = this.getCurrentDomain();
    const currentUrl = this.getCurrentUrl();
    const issues: string[] = [];
    const suggestions: string[] = [];

    // 检查是否为内网穿透域名
    if (currentDomain.includes('easyipx.nmread.com')) {
      suggestions.push('检测到内网穿透域名，请确保已在微信开放平台配置以下域名：');
      suggestions.push(`- 支付域名白名单：${currentUrl}`);
      suggestions.push(`- JS接口安全域名：${currentDomain}`);
      suggestions.push(`- 网页授权域名：${currentDomain}`);
    }

    // 检查是否为HTTPS
    if (!currentUrl.startsWith('https://')) {
      issues.push('微信支付要求使用HTTPS协议');
      suggestions.push('请使用HTTPS协议或配置内网穿透支持HTTPS');
    }

    // 检查域名格式
    if (!currentDomain.includes('.') || currentDomain.length < 3) {
      issues.push('域名格式不正确');
    }

    return {
      isValid: issues.length === 0,
      currentDomain,
      currentUrl,
      issues,
      suggestions,
    };
  }

  /**
   * 获取微信开放平台配置指南
   */
  static getConfigGuide(): {
    title: string;
    steps: string[];
    urls: { name: string; url: string }[];
  } {
    return {
      title: '微信开放平台配置指南',
      steps: [
        '1. 登录微信开放平台：https://open.weixin.qq.com/',
        '2. 进入您的应用管理页面',
        '3. 找到"微信支付"或"H5支付"设置',
        '4. 在"支付域名白名单"中添加您的域名',
        '5. 在"JS接口安全域名"中添加您的域名',
        '6. 在"网页授权域名"中添加您的域名',
        '7. 保存配置并等待生效（通常需要几分钟）',
      ],
      urls: [
        {
          name: '微信开放平台',
          url: 'https://open.weixin.qq.com/',
        },
        {
          name: '微信支付文档',
          url: 'https://pay.weixin.qq.com/wiki/doc/apiv3/index.shtml',
        },
        {
          name: 'H5支付文档',
          url: 'https://pay.weixin.qq.com/wiki/doc/apiv3/apis/chapter3_3_1.shtml',
        },
      ],
    };
  }

  /**
   * 检查支付环境
   */
  static checkPaymentEnvironment(): {
    isWechat: boolean;
    isMobile: boolean;
    isHttps: boolean;
    domain: string;
    userAgent: string;
  } {
    const userAgent = navigator.userAgent;
    const isWechat = /micromessenger/i.test(userAgent);
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
    const isHttps = window.location.protocol === 'https:';
    const domain = this.getCurrentDomain();

    return {
      isWechat,
      isMobile,
      isHttps,
      domain,
      userAgent,
    };
  }

  /**
   * 生成配置检查报告
   */
  static generateReport(): string {
    const domainCheck = this.checkDomainConfig();
    const envCheck = this.checkPaymentEnvironment();
    const guide = this.getConfigGuide();

    let report = `
=== 微信支付域名配置检查报告 ===

当前环境信息：
- 域名: ${envCheck.domain}
- 完整URL: ${domainCheck.currentUrl}
- 是否微信环境: ${envCheck.isWechat ? '是' : '否'}
- 是否移动设备: ${envCheck.isMobile ? '是' : '否'}
- 是否HTTPS: ${envCheck.isHttps ? '是' : '否'}

配置状态: ${domainCheck.isValid ? '✅ 正常' : '❌ 需要配置'}

`;

    if (domainCheck.issues.length > 0) {
      report += `
发现的问题：
${domainCheck.issues.map(issue => `- ❌ ${issue}`).join('\n')}
`;
    }

    if (domainCheck.suggestions.length > 0) {
      report += `
配置建议：
${domainCheck.suggestions.map(suggestion => `- 💡 ${suggestion}`).join('\n')}
`;
    }

    report += `
配置步骤：
${guide.steps.join('\n')}

相关链接：
${guide.urls.map(url => `- ${url.name}: ${url.url}`).join('\n')}
`;

    return report;
  }
}
