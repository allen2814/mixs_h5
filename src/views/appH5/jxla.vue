<script lang="ts" setup>
  const handleClick = (index: number) => {
    const params = {
      newAlbumId: 607,
      newTrackId: index === 1 ? 5718 : 5717,
      position: 0,
    };
    (window as any).navigateToPage('/player3', params);
  };
</script>

<template>
  <div class="jxla-page">
    <img class="bg" src="/assets/images/appH5/jxla.jpg" alt="兔U" />
    <div class="jxla-content">
      <div class="jxla-content-item" @click="handleClick(1)"></div>
      <div class="jxla-content-item" @click="handleClick(2)"></div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
  .jxla-page {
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

    .jxla-content {
      display: flex;
      position: absolute;
      top: 92.2%;
      left: 53%;
      align-items: center;
      justify-content: space-evenly;
      width: 100%;
      height: 140px;
      transform: translate(-52%, -53%);

      .jxla-content-item {
        width: 170px;
        height: 110px;
      }
    }
  }
</style>
