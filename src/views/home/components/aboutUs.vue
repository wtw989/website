<!-- 关于我们 -->
<template>
  <div class="about-us-page">
    <img src="../../../assets/images/banner-6.png" alt="">

    <div class="about-section">
      <div class="about-bg">
        <div class="container">
          <div class="title">
            <h2>关于我们</h2>
            <div class="underline"></div>
          </div>

          <div class="about-content">
            <img src="../../../assets/images/公司简介.png" alt="简介图片" class="about-image">
            <div class="about-card" v-for="(item, index) in aboutItems" :key="index">
              <img :src="item.icon" alt="" class="step-image">
              <div class="card-text">&emsp;&emsp;{{ item.desc }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="contact-section">
      <div class="container">
        <div class="contact-content">
          <div class="contact-map">
            <img src="../../../assets/images/地图.png" alt="地图" class="map-image">
          </div>

          <div class="contact-info">
            <div class="contact-left">
              <div class="contact-title-inner">
                <img src="../../../assets/images/联系我们.png" alt="">
                <span class="contact-subtitle-inner">联系我们</span>
              </div>

              <div class="contact-item">
                <div class="contact-label">
                  <img src="../../../assets/images/电话-黑.png" alt="电话" class="contact-icon">
                  <span>联系我们</span>
                </div>
                <div class="contact-detail">固话咨询: 028-65262417</div>
                <div class="contact-detail">陆经理: 19156245214</div>
              </div>

              <div class="contact-item">
                <div class="contact-label">
                  <img src="../../../assets/images/邮箱-黑.png" alt="邮箱" class="contact-icon">
                  <span>联系邮箱</span>
                </div>
                <div class="contact-detail">tianguixing@qq.com</div>
              </div>

              <div class="contact-item">
                <div class="contact-label">
                  <img src="../../../assets/images/地址-黑.png" alt="地址" class="contact-icon">
                  <span>公司地址</span>
                </div>
                <div class="contact-detail">四川省成都市武侯区龙湖时代天街B栋32楼407</div>
              </div>
            </div>

            <div class="qr-wrapper">
              <img src="../../../assets/images/二维码.png" alt="二维码" class="qr-code">
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const aboutItems = ref([
  {
    icon: new URL('../../../assets/images/jj-step-1.png', import.meta.url).href,
    desc: '四川天贵星信息技术有限公司作为智能科技领域的创新践行者，始终专注于信息技术的创新与应用，深耕软件开发、工业互联网及信息系统集成三大核心领域。'
  },
  {
    icon: new URL('../../../assets/images/jj-step-2.png', import.meta.url).href,
    desc: '致力于为政府与企业客户量身打造专业、高效、全方位的智能化解决方案，全力推动客户实现数字化转型与智能化升级。'
  },
  {
    icon: new URL('../../../assets/images/jj-step-3.png', import.meta.url).href,
    desc: '公司汇聚各领域专业人才，构建起以技术研发中心、行业解决方案中心、项目交付中心、客户服务中心四位一体的核心架构，具备全流程技术服务能力的专业团队，为信息系统集成、软件开发及工业互联网业务提供全周期保障。'
  },
  {
    icon: new URL('../../../assets/images/jj-step-4.png', import.meta.url).href,
    desc: '公司发展出多元、稳定、可靠的业务板块，对每个客户都有着对应的个性化方案和优质的服务。并且积极参与国家政策的改革与创新，为信息集成发展新的方向，建设成果对行业发展起到了引领和推动的作用。'
  }
]);

</script>


<style scoped>
.about-us-page {
  .about-section {
    padding: 20px;
    display: flex;
    align-items: center;
    justify-content: center;

    .about-bg {
      width: 100%;
      padding: 20px;
      min-height: 600px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .title {
      text-align: center;
      margin-bottom: 50px;
    }

    .title h2 {
      font-size: 28px;
      font-weight: 700;
      color: #333;
      margin: 0;
    }

    .underline {
      width: 40px;
      height: 6px;
      border-radius: 5px;
      background-color: #007aff;
      margin: 12px auto 0;
    }

    .about-content {
      padding: 60px 40px;
      background: url("../../../assets/images/简介背景.png") center center / cover no-repeat;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
      position: relative;
    }

    .about-image{
      width: 200px;
      height: 40px;
      position: absolute;
      top: -39px;
      left: 0;
    }

    .about-card {
      background: #fff;
      border-radius: 12px;
      padding: 40px 24px 30px;
      position: relative;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
      min-height: 280px;
    }

    .step-image{
      width: 25px;
      position: absolute;
      top: 0;
      left: 20px;
      transform: translate(0, -50%);
    }

    .card-text {
      font-size: 14px;
      color: #333;
      line-height: 1.9;
      position: relative;
      z-index: 1;
      text-align: justify;
    }

    @media (max-width: 1024px) {
      .about-content {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .about-content {
        grid-template-columns: 1fr;
      }
    }
  }

  .contact-section {
    padding: 60px 20px;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;

    .contact-content {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 60px;
      align-items: flex-start;
    }

    .contact-map {
      width: 100%;
    }

    .map-image {
      width: 100%;
      height: auto;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .contact-info {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .contact-left{
      display: flex;
      flex-direction: column;
      gap: 30px;
    }

    .contact-title-inner {
      margin-bottom: 10px;
    }

    .contact-title-inner img {
      width: 150px;
      margin-bottom: 10px;
    }


    .contact-subtitle-inner {
      font-size: 14px;
      color: #333;
      display: block;
    }

    .contact-item {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .contact-label {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 16px;
      font-weight: 600;
      color: #333;
      margin-bottom: 4px;
    }

    .contact-icon {
      width: 20px;
      height: 20px;
      object-fit: contain;
    }

    .contact-detail {
      font-size: 14px;
      color: #60656F;
      line-height: 1.8;
      padding-left: 28px;
    }

    .qr-wrapper {
      display: flex;
      justify-content: flex-end;
      margin-top: 20px;
    }

    .qr-code {
      width: 150px;
      height: 150px;
      object-fit: contain;
    }

    @media (max-width: 1024px) {
      .contact-content {
        grid-template-columns: 1fr;
        gap: 40px;
      }

      .contact-map {
        align-items: flex-start;
      }
    }
  }
}
</style>