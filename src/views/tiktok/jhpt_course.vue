<script lang="ts" setup>
  const linkUrl = 'https://work.weixin.qq.com/ca/cawcded506f055931a';

  const handleClick = (e?: Event) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    (window as any).sendToFlutter?.('launchTourl', { url: linkUrl, isinnApp: 0 });
    // showDialog({
    //   title: '',
    //   showConfirmButton: true,
    //   showCancelButton: true,
    //   message: '请复制链接至浏览器打开',
    //   confirmButtonText: '复制',
    //   cancelButtonText: '取消',
    // })
    //   .then(() => {
    //     copyToClipboard(linkUrl);
    //   })
    //   .catch(() => {
    //     showToast('复制失败，请手动复制');
    //   });
  };

  // const copyToClipboard = async (text: string) => {
  //   try {
  //     await navigator.clipboard.writeText(text);
  //     showToast('链接已复制到剪贴板');
  //   } catch (error) {
  //     // 降级方案：使用传统方法复制
  //     const textArea = document.createElement('textarea');
  //     textArea.value = text;
  //     textArea.style.position = 'fixed';
  //     textArea.style.left = '-999999px';
  //     document.body.appendChild(textArea);
  //     textArea.select();
  //     try {
  //       document.execCommand('copy');
  //       showToast('链接已复制到剪贴板');
  //     } catch (err) {
  //       showToast('取消复制');
  //     }
  //     document.body.removeChild(textArea);
  //   }
  // };
</script>

<template>
  <div class="jhpt_tiktok_course-page">
    <img class="bg" src="/assets/images/tiktok/jhpt_course.jpg" alt="兔U" />
    <div class="toClick1" @click="handleClick"></div>
    <div class="toClick2" @click="handleClick"></div>
  </div>
</template>
<style lang="scss" scoped>
  .jhpt_tiktok_course-page {
    position: relative;
    padding-bottom: 30px;

    .bg {
      width: 100%;
    }

    .toClick1 {
      position: absolute;
      top: 16%;
      width: 100%;
      height: 100px;
      cursor: pointer;
      z-index: 10;
    }

    .toClick2 {
      position: absolute;
      top: 76%;
      width: 100%;
      height: 100px;
      cursor: pointer;
      z-index: 10;
    }
  }
</style>
