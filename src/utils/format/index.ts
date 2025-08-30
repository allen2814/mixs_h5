import dayjs from 'dayjs';

export const formatPayTime = (timestamp: number | string) => {
  if (!timestamp) return '未知时间';
  const time = typeof timestamp === 'string' ? parseInt(timestamp) : timestamp;
  const milliseconds = time < 10000000000 ? time * 1000 : time;
  return dayjs(milliseconds).format('YYYY-MM-DD HH:mm:ss');
};
