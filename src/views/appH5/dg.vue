<script lang="ts" setup>
  // import { getDescriptionItems } from '@/api';

  // const content = ref([]);

  const handleClick = (index: number) => {
    const params = {
      newAlbumId: 495,
      newTrackId: index === 1 ? 5576 : 5604,
      position: 0,
    };
    (window as any).navigateToPage('/player3', params);
  };

  // onMounted(async () => {
  //   const res = await getDescriptionItems({ id: 495, sound_id: '5576,4429' });
  //   content.value = res?.data;
  // });
</script>

<template>
  <div class="dg-page">
    <img class="bg" src="/assets/images/appH5/dg.jpg" alt="兔U" />
    <div class="dg-content">
      <div class="dg-content-item" @click="handleClick(1)"></div>
      <div class="dg-content-item" @click="handleClick(2)"></div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
  .dg-page {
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

    .dg-content {
      display: flex;
      position: absolute;
      top: 79%;
      left: 53%;
      align-items: center;
      justify-content: space-evenly;
      width: 100%;
      height: 140px;
      transform: translate(-52%, -53%);

      .dg-content-item {
        width: 170px;
        height: 110px;
      }
    }
  }
</style>
