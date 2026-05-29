// 微信JSAPI类型声明
declare global {
  interface Window {
    WeixinJSBridge: {
      invoke(api: string, config: any, callback: (res: any) => void): void;
    };
    AlipayJSBridge: {
      call(api: string, config: any, callback: (res: any) => void): void;
    };
    navigateToPage: (route: string, params?: Record<string, unknown>) => void;
  }
}

declare const WeixinJSBridge: {
  invoke(api: string, config: any, callback: (res: any) => void): void;
};

declare const AlipayJSBridge: {
  call(api: string, config: any, callback: (res: any) => void): void;
};
