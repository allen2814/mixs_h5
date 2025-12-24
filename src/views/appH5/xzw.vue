<script lang="ts" setup>
  const handleClick = (index: number) => {
    const params = {
      newAlbumId: 510,
      newTrackId: index === 1 ? 5783 : 5782,
      position: 0,
    };
    (window as any).navigateToPage('/player3', params);
  };
</script>

<template>
  <div class="xzw-page">
    <img class="bg" src="/assets/images/appH5/xzw.jpg" alt="兔U" />
    <div class="xzw-content">
      <div class="xzw-content-item" @click="handleClick(1)"></div>
      <div class="xzw-content-item" @click="handleClick(2)"></div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
  .xzw-page {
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

    .xzw-content {
      display: flex;
      position: absolute;
      top: 85%;
      left: 53%;
      align-items: center;
      justify-content: space-evenly;
      width: 100%;
      height: 140px;
      transform: translate(-52%, -53%);

      .xzw-content-item {
        width: 170px;
        height: 110px;
      }
    }
  }
</style>
