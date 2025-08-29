// 支付配置
export interface PaymentConfig {
  // API配置
  api: {
    baseUrl: string;
    timeout: number;
    retryTimes: number;
  };
}

// 开发环境配置
const devConfig: PaymentConfig = {
  api: {
    baseUrl: process.env.VITE_API_BASE_URL || 'http://127.0.0.1:3000',
    timeout: 10000,
    retryTimes: 3,
  },
};

// 生产环境配置
const prodConfig: PaymentConfig = {
  api: {
    baseUrl: process.env.VITE_API_BASE_URL || '',
    timeout: 15000,
    retryTimes: 3,
  },
};

// 根据环境返回配置
export const getPaymentConfig = (): PaymentConfig => {
  const isDev = import.meta.env.DEV;
  return isDev ? devConfig : prodConfig;
};

// 获取当前环境的配置
export const paymentConfig = getPaymentConfig();

// 获取支付方式的环境支持情况
export const getPaymentMethodSupport = () => {
  return {
    wxpay: {
      enabled: true,
      inApp: true, // 微信内支付
      h5: true, // H5支付
    },
    alipay: {
      enabled: true,
      inApp: true, // 支付宝内支付
      h5: true, // H5支付
    },
  };
};
