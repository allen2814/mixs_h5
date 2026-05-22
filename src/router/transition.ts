import { ref } from 'vue';
import type { Router } from 'vue-router';

export type RouteTransitionName = 'van-slide-left' | 'van-slide-right' | 'van-fade';

/** 全局路由过渡名，供 App.vue 绑定 */
export const routeTransitionName = ref<RouteTransitionName>('van-fade');

const routeStack: string[] = [];

export function setupRouteTransition(router: Router) {
  router.beforeEach((to, from, next) => {
    if (!from?.name) {
      routeTransitionName.value = 'van-fade';
      routeStack.length = 0;
      routeStack.push(to.fullPath);
      next();
      return;
    }

    const stackIndex = routeStack.indexOf(to.fullPath);
    const isBack = stackIndex >= 0 && stackIndex < routeStack.length - 1;

    if (isBack) {
      routeTransitionName.value = 'van-slide-right';
      routeStack.splice(stackIndex + 1);
    } else {
      routeTransitionName.value = 'van-slide-left';
      if (stackIndex === -1) {
        routeStack.push(to.fullPath);
      }
    }

    next();
  });
}
