<script lang="ts" setup>
  import { getDescriptionItems } from '@/api';

  const content = ref([]);

  const handleClick = (index: number) => {
    const params = {
      newAlbumId: 484,
      newTrackId: index === 1 ? 4423 : 4429,
      position: 0,
    };
    (window as any).navigateToPage('/player3', params);
  };

  onMounted(async () => {
    const res = await getDescriptionItems({ id: 484, sound_id: '4423,4429' });
    content.value = res?.data;
  });
</script>

<template>
  <div class="sjm-page">
    <img class="bg" src="/assets/images/appH5/sjm.png" alt="兔U" />
    <div class="sjm-content">
      <div class="sjm-content-item" @click="handleClick(1)"></div>
      <div class="sjm-content-item" @click="handleClick(2)"></div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
  .sjm-page {
    display: flex;
    position: relative;
    align-items: flex-end;
    justify-content: center;
    width: 100%;
    min-height: 100vh;

    .bg {
      width: 100%;
      height: auto;
      min-height: 100vh;
      object-fit: cover;
    }
    .sjm-content {
      display: flex;
      justify-content: space-evenly;
      align-items: center;
      position: absolute;
      top: 70.5%;
      left: 50%;
      transform: translate(-50%, -50%);
      display: flex;
      width: 100%;
      height: 120px;
      gap: 5px;
      .sjm-content-item {
        width: 140px;
        height: 80px;
      }
    }
  }
</style>
