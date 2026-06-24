declare global {
  interface Window {
    wx?: {
      $chat?: any;
    };
    uni?: {
      getSystemInfoSync: () => ReturnType<typeof import('@/utils/im/h5-platform').getSystemInfoSync>;
      onKeyboardHeightChange: (callback: (res: { height: number }) => void) => void;
      offKeyboardHeightChange: (callback?: (res: { height: number }) => void) => void;
      $on: (event: string, handler: (...args: any[]) => void) => void;
      $off: (event: string, handler?: (...args: any[]) => void) => void;
      $emit: (event: string, ...args: any[]) => void;
    };
  }

  // eslint-disable-next-line no-var
  var wx: Window['wx'];
  // eslint-disable-next-line no-var
  var uni: Window['uni'];
}

export {};
