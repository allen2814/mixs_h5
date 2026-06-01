<script lang="ts" setup>
  import { onMounted, ref } from 'vue';
  import { showToast } from 'vant';
  import { getPermissionInfoStatus, postPromotionParams } from '@/api';
  import { useRoute } from 'vue-router';

  const IMG_LOGIN_BTN = 'https://oss-api-audio.zuidie.net/h5/bunnyu/a6d9d4871f8f7d7dfab4b21ad58f2735.png';
  const IMG_AGREE_OFF = 'https://oss-api-audio.zuidie.net/h5/bunnyu/bdf21b00fcc804c9645d4ed938f2174b.png';
  const IMG_AGREE_ON = 'https://oss-api-audio.zuidie.net/h5/bunnyu/891575fc0d6d903269a44d50f5defd5a.png';

  const PRIVACY_URL = 'https://store.0168.net.cn/activity-mall/privacy/content.html';
  const BENEFIT_PLATFORM_URL = 'https://mf.0168.net.cn/benefit-platform';

  const route = useRoute();
  const phone = ref('');
  const agreed = ref(false);
  const activityModalVisible = ref(false);

  const toggleAgree = () => {
    agreed.value = !agreed.value;
  };

  const openActivityDoc = (e: Event) => {
    e.preventDefault();
    activityModalVisible.value = true;
  };

  const closeActivityModal = () => {
    activityModalVisible.value = false;
  };

  const openPrivacyDoc = (e: Event) => {
    e.preventDefault();
    window.open(PRIVACY_URL, '_self', 'noopener,noreferrer');
  };

  const handleLogin = async () => {
    const n = phone.value.replace(/\s/g, '');
    if (!/^1\d{10}$/.test(n)) {
      showToast('请输入正确的手机号');
      return;
    }
    if (!agreed.value) {
      showToast('请先阅读并同意协议');
      return;
    }
    if (!data.value) {
      showToast('参数加载中，请稍后重试');
      return;
    }
    try {
      const landingPage = window.location.origin + route.fullPath;
      const res = (await postPromotionParams({ mobile: n, landingPage, optype: 'vcode', ...data.value })) as { url?: string; msg?: string };
      if (res.url) {
        window.location.href = res.url;
      } else if (res.msg) {
        showToast(res.msg);
      }
    } catch (e) {
      if (typeof e === 'string') {
        showToast(e);
      }
    }
  };

  const data = ref<any>(null);
  const getPermissionInfo = async () => {
    const code = await getPermissionInfoStatus({ spid: 'DTPadQ' });
    if (code.data) {
      data.value = code.data;
    }
  };
  onMounted(() => {
    getPermissionInfo();
  });
</script>

<template>
  <div class="shuqi-page">
    <img class="bg" src="https://oss-api-audio.zuidie.net/h5/bunnyu/b9cfcfd0406ca2bebddde614ba61d849.jpg" alt="兔U" />
    <div class="shuqi-content">
      <div class="shuqi-content-item-container">
        <div class="login-form">
          <div class="phone-field">
            <span class="phone-field-star" aria-hidden="true">*</span>
            <input
              v-model="phone"
              class="phone-input"
              type="tel"
              inputmode="numeric"
              maxlength="11"
              placeholder="请输入你的手机号"
              autocomplete="tel"
            />
          </div>
          <button type="button" class="login-submit" @click="handleLogin">
            <img class="login-submit-img" :src="IMG_LOGIN_BTN" alt="立即登录" />
          </button>
          <div class="agreement-row">
            <button type="button" class="agree-check" :aria-checked="agreed" role="checkbox" @click="toggleAgree">
              <img class="agree-check-img" :src="agreed ? IMG_AGREE_ON : IMG_AGREE_OFF" alt="" />
            </button>
            <p class="agreement-text">
              我已同意并阅读
              <a class="agreement-link" href="#" @click="openActivityDoc">《活动说明》</a>
              <a class="agreement-link" href="#" @click="openPrivacyDoc">《用户隐私协议》</a>
            </p>
          </div>
        </div>
      </div>
      <Teleport to="body">
        <div v-show="activityModalVisible" class="activity-modal-root">
          <div class="activity-modal-mask" @click.self="closeActivityModal"></div>
          <div class="activity-modal-panel" role="dialog" aria-modal="true" aria-labelledby="activity-modal-title">
            <div class="activity-modal-title-wrap">
              <h2 id="activity-modal-title" class="activity-modal-title">◆ 活动说明 ◆</h2>
            </div>
            <div class="activity-modal-scroll">
              <p class="activity-modal-p"> 本页面仅供客户购买权益，非用于鉴权登录等其他服务，老年及未成年人请谨慎消费，敬请知悉！ </p>
              <p class="activity-modal-p">
                为了您的权益保障，请注意核实订购规则及订单详情,不要轻信陌生人通过网络、电话、短信告知的信息，谨防网络电信诈骗。
              </p>
              <p class="activity-modal-p">1、本产品为连续包月产品，业务名称：书旗小说会员，业务资费:29.9元/月。</p>
              <p class="activity-modal-p">
                2、活动期间成功开通的用户，可以获得书旗小说会员月卡+热门VIP会员任选一，月续订购领取具体以领取页面为准。
              </p>
              <p class="activity-modal-p">3、活动对象: 2G/3G/4G/5G用户。</p>
              <p class="activity-modal-p">4、热门会员月卡权益详情:</p>
              <p class="activity-modal-p">
                （1）、活动内容：活动期间凡首次在本页面成功开通业务，即可获得热门VIP会员任选一(仅开通当月享有一次机会)。热门VIP会员（10选一）：百度网盘普通会员月卡、QQ音乐付费音乐包月卡、饿了么超级会员月卡、喜马拉雅VIP月卡、腾讯视频VIP月卡、优酷视频黄金会员月卡、爱奇艺黄金VIP会员月卡、芒果TV会员月卡、青桔单车月卡。
              </p>
              <p class="activity-modal-p">
                5、权益兑换：用户办理成功后，书旗小说会员月卡会自动到账至订购手机号，并可领取热门VIP会员任选一（仅开通当月享有一次机会）。热门权益兑换方式：进入
                <a class="activity-modal-inline-link" :href="BENEFIT_PLATFORM_URL" target="_blank" rel="noopener noreferrer">{{
                  BENEFIT_PLATFORM_URL
                }}</a>
                ，登录后，选择您需要的权益进行兑换。
              </p>
              <p class="activity-modal-p">
                温馨提示：使用相关权益时，请遵守相应平台的用户服务协议和权益使用协议，如违反相关协定规定，运营商和联合权益提供方均有权单独进行处理，包括但不限于中止或终止提供其所属平台的服务及要求侵权赔偿等。
              </p>
              <p class="activity-modal-p">6、注意事项：</p>
              <p class="activity-modal-p">(1) 每个手机号仅限参与一次；</p>
              <p class="activity-modal-p">(2) 本活动业务为自动续费产品，用户订购期内不退订，下月将进行自动缴费续订；</p>
              <p class="activity-modal-p">
                (3) 本业务退订后视作放弃本活动福利礼品，未充值到账或未兑换的礼品将不再发放（福利礼品包括会员、代金券、话费等）；
              </p>
              <p class="activity-modal-p">(4) 已开通本业务的老用户不可再次参与本次推广活动。</p>
              <p class="activity-modal-p">7、如有疑问可致电客服热线：4008008663。</p>
              <p class="activity-modal-p">
                8、使用相关权益时，请遵守相应平台的用户服务协议和权益使用协议，如违反相关协定规定，联合权益提供方均有权单独进行处理，包括但不限于中止或终止提供其所属平台的服务及要求侵权赔偿等。如对福利会员权益产品服务有任何疑问，可拨打:4008008663热线电话进行咨询。在法律允许的范围内，页面开发者可能会根据本产品服务的整体规划，对本产品服务的相关服务细则:权益发放方式等进行修改和变更，前述修改变更的内容页面开发者将在相应服务页面公告或以其他合理方式进行告知，并在告知时生效。如您接受服务(包括但不限于您支付相关费用、未退订继续使用本产品服务等形式)即表明您已经接受本产品服务内容的全部修改，以及接受本产品服务细则内容的修改变更。
              </p>
            </div>
            <button type="button" class="activity-modal-btn" @click="closeActivityModal">我知道了</button>
          </div>
        </div>
      </Teleport>
      <img class="bg2" src="https://oss-api-audio.zuidie.net/h5/bunnyu/0569ff48ca9ca0b1fc2fae5b030467d5.jpg" alt="兔U" />
      <img class="bg2" src="https://oss-api-audio.zuidie.net/h5/bunnyu/23faced26229326336a08b81247de8a1.png" alt="兔U" />
    </div>
  </div>
</template>
<style lang="scss" scoped>
  .shuqi-page {
    position: relative;
    width: 100%;
    min-height: 100vh;

    .bg {
      width: 100%;
      object-fit: contain;
    }

    .bg2 {
      width: 100%;
      object-fit: contain;
    }

    .shuqi-content {
      @keyframes login-heartbeat {
        0%,
        100% {
          transform: scale(1);
        }

        12% {
          transform: scale(1.08);
        }

        24% {
          transform: scale(1);
        }

        36% {
          transform: scale(1.06);
        }

        48% {
          transform: scale(1);
        }
      }

      width: 100%;
      height: 100vh;
      margin-top: -10vh;
      padding-top: 10vh;
      background-color: #e33e2b;

      .shuqi-content-item-container {
        display: flex;
        justify-content: center;
        padding: 24px 20px 32px;
      }

      .login-form {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 100%;
        max-width: 320px;
      }

      .phone-field {
        display: flex;
        box-sizing: border-box;
        align-items: center;
        width: 100%;
        height: 48px;
        padding: 0 20px;
        border-radius: 999px;
        background-color: #f5f5f5;
      }

      .phone-field-star {
        flex-shrink: 0;
        margin-right: 4px;
        color: #e33e2b;
        font-size: 15px;
        line-height: 1;
      }

      .phone-input {
        flex: 1;
        min-width: 0;
        padding: 0;
        border: none;
        outline: none;
        background: transparent;
        color: #333;
        font-size: 15px;

        &::placeholder {
          color: #999;
        }
      }

      .login-submit {
        display: block;
        margin-top: 20px;
        padding: 0;
        border: none;
        background: transparent;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }

      .login-submit-img {
        display: block;
        width: 80%;
        max-width: 320px;
        height: auto;
        margin: 0 auto;
        transform-origin: center;
        animation: login-heartbeat 1.5s ease-in-out infinite;
        will-change: transform;
      }

      .agreement-row {
        display: flex;
        align-items: center;
        width: 100%;
        margin-top: 18px;
        padding: 0 4px;
      }

      .agree-check {
        flex-shrink: 0;
        margin-right: 8px;
        padding: 0;
        border: none;
        background: transparent;
        line-height: 0;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
      }

      .agree-check-img {
        display: block;
        width: 18px;
        height: 18px;
        object-fit: contain;
      }

      .agreement-text {
        margin: 0;
        color: #000;
        font-size: 12px;
        line-height: 1.5;
      }

      .agreement-link {
        color: #000;
        text-decoration: underline;
        -webkit-tap-highlight-color: transparent;
      }

      .shuqi-content-item {
        position: absolute;
        top: 79%;
        left: 53%;
        width: 170px;
        height: 110px;
        background-color: #000;
      }
    }
  }

  /* Teleport 到 body，选择器不可嵌套在 .shuqi-page 内 */
  .activity-modal-root {
    display: flex;
    position: fixed;
    z-index: 3000;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    padding: 20px 16px;
    pointer-events: none;
    inset: 0;
  }

  .activity-modal-mask {
    position: absolute;
    inset: 0;
    background: rgb(60 20 15 / 55%);
    pointer-events: auto;
  }

  .activity-modal-panel {
    display: flex;
    position: relative;
    z-index: 1;
    box-sizing: border-box;
    flex-direction: column;
    width: 100%;
    max-width: 340px;
    max-height: min(78vh, 620px);
    overflow: hidden;
    border-radius: 24px;
    background: #fff9f1;
    box-shadow: 0 8px 32px rgb(0 0 0 / 18%);
    pointer-events: auto;
  }

  .activity-modal-title-wrap {
    flex-shrink: 0;
    margin: 14px auto 6px;
    padding: 10px 28px 12px;
    border-radius: 14px;
    background: #fff;
    box-shadow: 0 2px 10px rgb(93 58 26 / 8%);
  }

  .activity-modal-title {
    margin: 0;
    color: #5d3a1a;
    font-size: 17px;
    font-weight: 700;
    text-align: center;
  }

  .activity-modal-scroll {
    flex: 1;
    min-height: 0;
    margin-top: 0;
    padding: 8px 22px 16px;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  .activity-modal-p {
    margin: 0 0 12px;
    color: #4a4a4a;
    font-size: 14px;
    line-height: 1.55;
    text-align: left;

    &:last-child {
      margin-bottom: 0;
    }
  }

  .activity-modal-inline-link {
    color: #5d3a1a;
    text-decoration: underline;
    word-break: break-all;
  }

  .activity-modal-btn {
    flex-shrink: 0;
    margin: 0 20px 20px;
    padding: 14px 24px;
    border: none;
    border-radius: 999px;
    background: #f9d8a7;
    color: #5d3a1a;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
</style>
