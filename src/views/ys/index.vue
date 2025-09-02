<script setup name="YsPage" lang="tsx">
  import firstbg from '@/assets/images/ys/firstbg.png';
  import secondbg from '@/assets/images/ys/secondbg.png';

  const handleClick = (key: string) => {
    const map = {
      albuminfo: {
        path: '/work_detail',
        params: {
          id: 1,
        },
      },
      qiangxian: {
        path: '/work_detail',
        params: {
          id: 1,
        },
      },
      activety: {
        path: '/work_detail',
        params: {
          id: 1,
        },
      },
      first: {
        path: '/work_detail',
        params: {
          id: 1,
        },
      },
      yg: {
        path: '/work_detail',
        params: {
          id: 1,
        },
      },
      dyj: {
        path: '/work_detail',
        params: {
          id: 1,
        },
      },
    };
    window.navigateToPage(map[key], map[key].params);
  };
</script>

<template>
  <div class="ys-container">
    <img src="@/assets/images/ys/bg.png" alt="报名" />
    <div class="ys-content-buttom">
      <div class="ys-content-item" @click="handleClick('albuminfo')"></div>
      <div class="ys-content-item" style="margin: 0 10px" @click="handleClick('qx')"></div>
      <div class="ys-content-item" @click="handleClick('activety')"></div>
    </div>
    <div class="ys-content-description">
      <div class="ys-content-item" @click="handleClick('ztq')">
        <div
          :style="{
            backgroundImage: `url(${firstbg})`,
            height: '100px',
            width: '100px',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }"
        >
          <img src="@/assets/images/ys/font.png" alt="" />
        </div>
        <img src="@/assets/images/ys/ztq.png" alt="" />
      </div>
      <div class="ys-content-item" style="margin: 0 10px" @click="handleClick('yg')">
        <div
          :style="{
            backgroundImage: `url(${secondbg})`,
            height: '100px',
            width: '100px',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }"
        >
          <img src="@/assets/images/ys/font.png" alt="" />
        </div>
        <img src="@/assets/images/ys/yg.png" alt="" />
      </div>
      <div class="ys-content-item" @click="handleClick('dyj')">
        <div
          :style="{
            backgroundImage: `url(${secondbg})`,
            height: '100px',
            width: '100px',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }"
        >
          <img src="@/assets/images/ys/font.png" alt="" />
        </div>
        <img src="@/assets/images/ys/dyj.png" alt="" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .ys-container {
    position: relative;
    width: 100%;
    margin-bottom: 20px;

    img {
      width: 100%;
    }

    .ys-content-buttom {
      display: flex;
      position: absolute;
      top: 16%;
      left: 0;
      align-items: center;
      justify-content: center;
      width: 100%;

      .ys-content-item {
        width: 30%;
        height: 60px;
        border-radius: 10px;
        opacity: 0.5;
      }
    }

    .ys-content-description {
      display: flex;
      position: absolute;
      top: 51.9%;
      left: 0;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 180px;

      .ys-content-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 24.5%;
        height: 120px;
        padding: 5px 5px 10px;
        background-color: #3d2815;
        gap: 10px;

        img {
          width: 60px;
        }
      }
    }
  }
</style>
