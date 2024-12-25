const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
const isAndroid = /Android/i.test(navigator.userAgent);
export const goToApp = () => {
  const appIntent = 'bunnyu://h5';
  const appScheme = 'https://apple.zuidie.net/h5';

  if (isIOS) {
    window.location.href = appScheme;
    setTimeout(() => {
      window.location.href = 'https://apps.apple.com/cn/app/%E5%85%94u/id6479624182';
    }, 1000);
  } else if (isAndroid) {
    window.location.href = appIntent;
    setTimeout(() => {
      window.location.href = 'https://h5.mixs.cn/download';
    }, 1000);
  }
};
