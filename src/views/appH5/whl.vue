<script lang="ts" setup>
  import { getDescriptionItems } from '@/api';

  const content = ref([]);

  const handleClick = (item: any) => {
    if (!item?.album_id) return;
    const params = {
      newAlbumId: item?.album_id,
      newTrackId: item?.album_sound_id,
      position: 0,
    };
    (window as any).navigateToPage('/player3', params);
  };

  onMounted(async () => {
    const res = await getDescriptionItems({ id: 520, sound_id: '4451,4450' });
    content.value = res?.data;
  });
</script>

<template>
  <div class="whl-page">
    <img class="bg" src="/assets/images/appH5/whl.png" alt="兔U" />
    <div class="whl-content">
      <img v-for="item in content" :key="item?.id" :src="item?.cover" alt="兔U" @click="handleClick(item)" />
    </div>
  </div>
</template>
<style lang="scss" scoped>
  .whl-page {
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
    .whl-content {
      position: absolute;
      top: 65.6%;
      left: 50%;
      transform: translate(-50%, -50%);
      display: flex;
      height: 120px;
      gap: 43px;
    }
  }
</style>
