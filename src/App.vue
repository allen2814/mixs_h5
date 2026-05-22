<template>
  <div class="app-router-view">
    <router-view v-slot="{ Component, route }">
      <transition :name="routeTransitionName">
        <div :key="route.fullPath" class="app-route-shell">
          <keep-alive v-if="route.meta.keepAlive">
            <component :is="Component" />
          </keep-alive>
          <component :is="Component" v-else />
        </div>
      </transition>
    </router-view>
  </div>
</template>

<script setup lang="ts">
  import { routeTransitionName } from '@/router/transition';
</script>

<style>
  #app {
    color: #2c3e50;
    font-family: Avenir, Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
</style>
