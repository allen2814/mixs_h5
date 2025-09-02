<script lang="ts" setup>
  const handleClick = () => {
    window.navigateToPage('/become_vip', {
      index: 1,
    });
  };
</script>

<template>
  <div class="year2025-page">
            <img class="bg" src="/assets/images/year2025/5_20.png" alt="兔U" />
    <div class="toapp" @click="handleClick">
                <div><img src="/assets/images/year2025/download_5_20.png" alt="兔U" /></div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
  .year2025-page {
    position: relative;
    padding-bottom: 30px;

    .bg {
      width: 100%;
    }

    .toapp {
      position: absolute;
      top: 69%;
      left: 27%;
      width: 50%;
      height: 40px;

      div {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 100%;

        img {
          width: 80%;
        }
      }
    }
  }
</style>
