const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
const isAndroid = /Android/i.test(navigator.userAgent);

export const toApp = (url?: string) => {
  const appDownloadUrl = 'https://h5.mixs.cn/download';
  const appIntent = url || appDownloadUrl;
  const appScheme = url || 'https://apple.zuidie.net';
  const appStoreUrl = 'https://apps.apple.com/cn/app/%E5%85%94u/id6479624182';
  const timeout = 2000;
  const startTime = Date.now();

  if (isIOS) {
    window.location.href = appScheme;
    setTimeout(function () {
      const elapsedTime = Date.now() - startTime;
      if (elapsedTime < timeout - 100) {
        return;
      } else {
        window.location.href = appStoreUrl;
      }
    }, timeout);
  } else if (isAndroid) {
    const intentUrl = appIntent;
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = intentUrl;
    document.body.appendChild(iframe);
    setTimeout(function () {
      const elapsedTime = Date.now() - startTime;
      document.body.removeChild(iframe);
      if (elapsedTime < timeout - 100) {
        return;
      } else {
        window.location.href = appDownloadUrl;
      }
    }, timeout);
  }
};
