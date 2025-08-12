<script setup name="CourseOnePage" lang="tsx">
  const handleClick = () => {
    window.location.href = 'https://work.weixin.qq.com/ca/cawcdebbbe998a6054';
  };
</script>

<template>
  <div class="courseone-container" @click="handleClick">
    <div class="courseone-button">
      <img src="@/assets/images/courseone/hand.png" alt="点击" />
    </div>
    <div class="courseone-button2">
      <img src="@/assets/images/courseone/hand.png" alt="点击" />
    </div>
    <img src="@/assets/images/courseone/bg.jpg" alt="报名" />
  </div>
</template>

<style lang="scss" scoped>
  .courseone-container {
    position: relative;
    width: 100%;
    img {
      width: 100%;
    }
    margin-bottom: 20px;
    .courseone-button {
      width: 100%;
      height: 140px;
      position: absolute;
      top: 24%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      display: flex;
      justify-content: end;
      img {
        width: 100px;
      }
    }
    .courseone-button2 {
      width: 100%;
      height: 140px;
      position: absolute;
      top: 72%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      display: flex;
      justify-content: end;
      img {
        width: 100px;
      }
    }
  }

  @keyframes leftHandMove {
    0%,
    100% {
      transform: translateY(0) rotate(-5deg);
    }
    50% {
      transform: translateY(-5px) rotate(-10deg);
    }
  }

  @keyframes rightHandMove {
    0%,
    100% {
      transform: translateY(0) rotate(5deg);
    }
    50% {
      transform: translateY(-5px) rotate(10deg);
    }
  }

  @keyframes clickPulse {
    0% {
      transform: scale(0.5);
      opacity: 1;
    }
    100% {
      transform: scale(2);
      opacity: 0;
    }
  }
</style>
