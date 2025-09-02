<script setup name="CourseOnePage" lang="tsx">
  const handleClick = () => {
    window.location.href = 'https://work.weixin.qq.com/ca/cawcdebbbe998a6054';
  };
</script>

<template>
  <div class="courseone-container" @click="handleClick">
            <img src="/assets/images/courseone/bg.jpg" alt="报名" />
  </div>
</template>

<style lang="scss" scoped>
  .courseone-container {
    position: relative;
    width: 100%;
    margin-bottom: 20px;

    img {
      width: 100%;
    }
  }
</style>
