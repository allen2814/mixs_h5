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
    const res = await getDescriptionItems({ id: 497, sound_id: '4492,4514' });
    content.value = res?.data;
  });
</script>
+
<template>
  <div class="yqh-page">
    <img class="bg" src="/assets/images/appH5/yqh.jpg" alt="兔U" />
    <div class="yqh-content">
      <img v-for="item in content" :key="item?.id" :src="item?.cover" alt="兔U" @click="handleClick(item)" />
    </div>
  </div>
</template>
<style lang="scss" scoped>
  .yqh-page {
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

    .yqh-content {
      display: flex;
      position: absolute;
      top: 63.2%;
      left: 50%;
      height: 70px;
      transform: translate(-50%, -50%);
      gap: 65px;

      img {
        height: 100%;
        object-fit: cover;
      }
    }
  }
</style>
