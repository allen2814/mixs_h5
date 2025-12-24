<script lang="ts" setup>
  import { useRouter } from 'vue-router';
  import { showToast } from 'vant';

  const router = useRouter();

  const contactPhone = '19030943716';
  const companyAddress = '浙江省杭州市西湖区西溪壹号22幢兔u集团';

  const handleOnlineService = () => {
    showToast('正在跳转到在线客服...');
    // 这里可以跳转到在线客服系统
    window.location.href = 'https://work.weixin.qq.com/kfid/kfcce72e43129928f01';
  };

  const handleExclusiveService = () => {
    showToast('正在跳转到专属客服...');
    // 这里可以跳转到专属客服系统
    window.location.href = 'https://work.weixin.qq.com/kfid/kfcce72e43129928f01';
  };

  const copyPhone = () => {
    // 复制手机号到剪贴板
    if (navigator.clipboard) {
      navigator.clipboard.writeText(contactPhone).then(() => {
        showToast('手机号已复制');
      });
    } else {
      showToast(`联系电话：${contactPhone}`);
    }
  };

  const copyAddress = () => {
    // 复制地址到剪贴板
    if (navigator.clipboard) {
      navigator.clipboard.writeText(companyAddress).then(() => {
        showToast('地址已复制');
      });
    } else {
      showToast(`公司地址：${companyAddress}`);
    }
  };
</script>

<template>
  <div class="review-shopping-customer">
    <van-nav-bar title="客服" left-arrow @click-left="router.back()" fixed placeholder />

    <div class="customer-content">
      <!-- 在线客服 -->
      <div class="service-card online-service">
        <div class="service-header">
          <van-icon name="chat-o" size="24" color="#ff6b9d" />
          <h3>在线客服24小时</h3>
        </div>
        <p class="service-desc">专业客服团队，为您提供24小时在线服务</p>
        <van-button type="primary" round block @click="handleOnlineService">立即咨询</van-button>
      </div>

      <!-- 专属客服 -->
      <div class="service-card exclusive-service">
        <div class="service-header">
          <van-icon name="service-o" size="24" color="#ffa500" />
          <h3>专属客服</h3>
        </div>
        <p class="service-desc">一对一专属服务，为您提供更贴心的购物体验</p>
        <van-button type="warning" round block @click="handleExclusiveService">立即咨询</van-button>
      </div>

      <!-- 联系信息 -->
      <div class="contact-info">
        <div class="contact-item">
          <div class="contact-label">联系电话</div>
          <div class="contact-value" @click="copyPhone">
            <span>{{ contactPhone }}</span>
            <van-icon name="copy" size="16" />
          </div>
        </div>
        <div class="contact-item">
          <div class="contact-label">公司地址</div>
          <div class="contact-value" @click="copyAddress">
            <span>{{ companyAddress }}</span>
            <van-icon name="copy" size="16" />
          </div>
        </div>
      </div>

      <!-- 服务时间 -->
      <div class="service-time">
        <van-icon name="clock-o" size="16" />
        <span>服务时间：周一至周日 9:00-21:00</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .review-shopping-customer {
    min-height: 100vh;
    background: linear-gradient(180deg, #fff5f7 0%, #ffffff 100%);
    padding-bottom: 20px;

    .customer-content {
      padding: 16px;

      .service-card {
        background: #fff;
        border-radius: 12px;
        padding: 24px;
        margin-bottom: 16px;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

        .service-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;

          h3 {
            margin: 0;
            font-size: 18px;
            font-weight: 500;
            color: #333;
          }
        }

        .service-desc {
          margin: 0 0 20px 0;
          font-size: 14px;
          color: #666;
          line-height: 1.6;
        }

        .van-button {
          height: 44px;
          font-size: 16px;
          font-weight: 500;
        }

        &.online-service {
          .van-button {
            background: linear-gradient(135deg, #ff6b9d 0%, #ff8fab 100%);
            border: none;
          }
        }

        &.exclusive-service {
          .van-button {
            background: linear-gradient(135deg, #ffa500 0%, #ffb347 100%);
            border: none;
          }
        }
      }

      .contact-info {
        background: #fff;
        border-radius: 12px;
        padding: 20px;
        margin-bottom: 16px;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);

        .contact-item {
          margin-bottom: 20px;

          &:last-child {
            margin-bottom: 0;
          }

          .contact-label {
            font-size: 14px;
            color: #999;
            margin-bottom: 8px;
          }

          .contact-value {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px;
            background: #f5f5f5;
            border-radius: 8px;
            cursor: pointer;
            transition: background 0.2s;

            &:active {
              background: #eeeeee;
            }

            span {
              flex: 1;
              font-size: 16px;
              color: #333;
              word-break: break-all;
            }

            .van-icon {
              color: #999;
              margin-left: 8px;
              flex-shrink: 0;
            }
          }
        }
      }

      .service-time {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 12px;
        font-size: 14px;
        color: #999;
        background: #fff;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
      }
    }
  }
</style>
