const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
const isAndroid = /Android/i.test(navigator.userAgent);
export const goToApp = (url?: string) => {
  const appIntent = url || 'bunnyu://h5';
  const appScheme = url || 'https://apple.zuidie.net';

  if (isIOS) {
    const link = document.createElement('a');
    link.href = appScheme;
    link.click();
    window.location.href = 'https://apps.apple.com/cn/app/%E5%85%94u/id6479624182';
  } else if (isAndroid) {
    const intentUrl = appIntent;
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = intentUrl;
    document.body.appendChild(iframe);
    setTimeout(() => {
      document.body.removeChild(iframe);
      window.location.href = 'https://h5.mixs.cn/download';
    }, 1000);
  }
};
