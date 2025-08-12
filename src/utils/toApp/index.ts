export const toApp = (url?: string) => {
  const appDownloadUrl = 'https://h5.mixs.cn/download';
  const appIntent = url || appDownloadUrl;
  window.location.href = appIntent;
};
