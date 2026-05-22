import { createRouter, createWebHistory, Router } from 'vue-router';
import routes from './routes';
import { setupRouteTransition } from './transition';
import { useUserStore } from '@/store/modules/user';

const router: Router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
});

setupRouteTransition(router);

router.beforeEach(async (to, _from, next) => {
  const token = to.query.token as string;
  if (token) {
    const userStore = useUserStore();
    userStore.setToken(token);
  }
  if (to.query.activityId) {
    // console.log('路由守卫 - 检测到 activityId:', to.query.activityId);
  }
  next();
});

export default router;
