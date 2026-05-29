/** 每日任务「去完成」对应的原生 route */
export const DAILY_TASK_ROUTE_MAP: Record<string, { route: string; params?: Record<string, unknown> }> = {
  listen: { route: '/h5toAlbum' },
  read: { route: '/h5toNovel' },
  like: { route: '/h5toSociety' },
  post: { route: '/h5toSociety' },
  comment: { route: '/h5toAlbum' },
  'share-daily': { route: '/h5toAlbum' },
};
