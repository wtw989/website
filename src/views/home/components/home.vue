<!-- 首页 -->
<template>
  <div class="home-page">
    <el-carousel trigger="click" class="carousel-box">
      <el-carousel-item v-for="item in bannerList" :key="item">
        <img :src="item.img" alt="">
      </el-carousel-item>
    </el-carousel>

    <div class="industrial-solution">
      <div class="container">
        <div class="title">
          <h2>行业方案</h2>
          <div class="underline"></div>
        </div>

        <div class="solution-container">
          <div class="main-card">
            <div class="card-content">
              <h3>智慧园区解决方案</h3>
              <p class="content">
                基于智能物联设备与AI分析平台，构建覆盖园区安防、管理、服务、运营的全场景数字化解决方案，实现智能管理、精准招商、产业分析及能耗管控等核心功能，打造高效协同的智慧园区生态体系，赋能园区提质增效与可持续发展。</p>
              <a href="#" class="learn-more">了解详情 ></a>
            </div>
          </div>

          <div class="sub-cards">
            <div class="sub-card medical-card">
              <h3>智慧医疗解决方案</h3>
              <a href="#" class="learn-more">了解详情 ></a>
            </div>
            <div class="sub-card school-card">
              <h3>智慧校园解决方案</h3>
              <a href="#" class="learn-more">了解详情 ></a>
            </div>
            <div class="sub-card travel-card">
              <h3>智慧文旅解决方案</h3>
              <a href="#" class="learn-more">了解详情 ></a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="data-assets">
      <div class="data-assets-container">
        <div class="title">
          <h2>数据资产</h2>
          <div class="underline"></div>
        </div>

        <div class="content-bg">
          <div class="container content-wrapper">
            <div class="left-bg">
              <div class="menu-list">
                <div
                    class="menu-item"
                    :class="{ active: activeTab === 'trend' }"
                    @click="activeTab = 'trend'"
                >
                  <div class="text">行业趋势</div>
                </div>
                <div
                    class="menu-item"
                    :class="{ active: activeTab === 'value' }"
                    @click="activeTab = 'value'"
                >
                  <div class="text">可信数据空间价值</div>
                </div>
              </div>
            </div>

            <div class="right-content" v-if="activeTab === 'trend'">
              <div class="section-title">
                行业趋势
              </div>
              <div class="section-text">
                &emsp;&emsp;数据要素市场化：随着数字经济进入高质量发展新阶段，数据要素市场正在快速兴起并展现出巨大潜力。国家大数据局联合发展改革委、国资委等部委相继出台《"数据要素×"三年行动计划》等系列政策文件，从顶层设计层面加快推进数据要素市场建设。这些政策不仅对数据资源管理能力升级和数据资产入表等基础性工作提出明确要求，更着重培育数据资产生态体系，推动公共数据资源的高效开发利用，为释放数据要素价值提供了制度保障和实践路径，标志着我国数据要素市场化配置改革进入实质性推进阶段。
              </div>
            </div>

            <div class="right-content" v-else>
              <div class="section-title">
                可信数据空间价值
              </div>
              <div class="section-text">
                &emsp;&emsp;平台定位：可信数据空间平台是由多个产品组成的一整套解决方案，是一款面向实施人员及管理人员的、智能的、敏捷的数据资产全生命周期管理应用平台。平台以数据资产为基础，所有模块并非串连，而是每个模块都可以单独或与其他模块组合使用，并支持在本地或云上使用。
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="digital-transformation">
      <div class="dt-content container">
        <div class="title">
          <h2>中小企业数字化转型</h2>
          <div class="underline"></div>
        </div>
        <div class="dt-tabs">
          <div
              v-for="(step, idx) in dtSteps"
              :key="step.key"
              class="dt-pill"
              :class="{ active: activeStep === (idx + 1) }"
              @click="activeStep = (idx + 1) as StepIndex"
          >
            <img :src="getIconPath(idx + 1, activeStep === (idx + 1))" alt="" class="icon">
            {{ step.name }}
          </div>
        </div>
        <div class="dt-wrap">
          <div class="dt-left">
            <div class="timeline">
              <div
                  v-for="(step, idx) in dtSteps"
                  :key="step.key"
                  class="timeline-item"
                  :class="{ active: activeStep === (idx + 1) }"
                  @click="activeStep = (idx + 1) as StepIndex"
              >
                <div class="dot"></div>
                <div class="label">
                  <span class="index">{{ idx + 1 }}.</span>{{ step.name }}
                </div>
                <div v-if="activeStep === (idx + 1)" class="item-desc" @click.stop>
                  <div class="desc-text">{{ step.desc }}</div>
                  <ul class="desc-list">
                    <li v-for="(item, i) in step.items" :key="i">
                      <img class="check" src="../../../assets/images/check.png" alt="" />
                      <span>{{ item }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div class="dt-right">
            <img class="illustration" src="../../../assets/images/图.png" alt="" />
          </div>
        </div>
      </div>
    </div>

    <ProductsAndSoftware/>

    <ConsultationForm v-model="showConsultationForm" />

    <div class="recruitment">
      <div class="recruit">
        <div class="container">
          <div class="title recruit-title">
            <h2>招贤纳士</h2>
            <div class="underline"></div>
            <a class="contact-btn" href="#" @click.prevent="showConsultationForm = true">联系我们</a>
          </div>
        </div>
        <div class="recruit-visual">
          <img src="../../../assets/images/招贤纳士.png" alt="招聘流程" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref} from "vue";
import ProductsAndSoftware from './ProductsAndSoftware.vue';
import ConsultationForm from './ConsultationForm.vue';

const activeTab = ref<'trend' | 'value'>('trend');
const showConsultationForm = ref(false);

const bannerList = ref([
  {
    img: new URL('../../../assets/images/banner-1.png', import.meta.url).href,
  },
  {
    img: new URL('../../../assets/images/banner-2.png', import.meta.url).href,
  },
  {
    img: new URL('../../../assets/images/banner-3.png', import.meta.url).href,
  },
  {
    img: new URL('../../../assets/images/banner-4.png', import.meta.url).href,
  },
  {
    img: new URL('../../../assets/images/banner-5.png', import.meta.url).href,
  },
  {
    img: new URL('../../../assets/images/banner-6.png', import.meta.url).href,
  }
]);

type StepIndex = 1 | 2 | 3 | 4 | 5;
const activeStep = ref<StepIndex>(1);

const dtSteps = [
  {
    key: 'strategy',
    name: '战略规划',
    desc: '培育数字化文化，加强数字化人才培养和引进，为数字化转型提供持续动⼒。',
    items: [
      '明确数字化转型目标愿景与阶段路径',
      '分解关键成果与责任机制',
      '制定可落地的推进计划'
    ],
  },
  {
    key: 'infra',
    name: '基础设施升级',
    desc: '完善数字化底座设施，云网安全、数据中台、云计算平台等，为数字化转型提供基础支撑。',
    items: [
      '网络、安全、数据中心与云平台完善与上云',
      '核心业务系统迁云与改造',
      '建设统一的数据管理平台'
    ],
  },
  {
    key: 'process',
    name: '业务流程优化',
    desc: '对企业核心业务流程进行数字化重塑和优化，显著提升效率与管理水平。',
    items: [
      '梳理端到端流程并标准化',
      '引入数字化工具赋能岗位',
      '实现业务流程自动化提升能力'
    ],
  },
  {
    key: 'data',
    name: '数据驱动决策',
    desc: '建设数据采集、分析和应用体系，实现数据驱动的业务决策和管理创新。',
    items: [
      '建设数据采集、分析与应用体系',
      '建立数据治理与指标体系',
      '应用数据洞察工具提升业务价值'
    ],
  },
  {
    key: 'culture',
    name: '文化与人才培养',
    desc: '培育数字化文化，加强数字化人才培养和引进，为数字化转型提供持续动力。',
    items: [
      '塑造数字化思维与文化',
      '加强数字化技能培训',
      '引进与培养复合型数字化人才'
    ],
  }
];


const getIconPath = (iconName: number, flag: boolean) => {
  return new URL(`../../../assets/images/step-${flag ? (iconName.toString() + '-selected') : iconName.toString()}.png`, import.meta.url).href;
};

</script>


<style scoped>
.home-page {
  .industrial-solution {
    padding: 40px 20px;
    background-color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .carousel-box{
    height: 500px;
  }

  :deep(.el-carousel__container){
    height: 100%;
  }

  .title {
    text-align: center;
    margin-bottom: 30px;
  }

  .title h2 {
    font-size: 24px;
    color: #333;
    margin: 0;
  }

  .underline {
    width: 40px;
    height: 6px;
    border-radius: 5px;
    background-color: #007aff;
    margin: 10px auto 0;
  }

  .solution-container {
    height: 350px;
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
    justify-content: center;
  }

  .main-card {
    flex: 1;
    min-width: 360px;
    background: url("../../../assets/images/智慧园区.png") 0 0 / 100% 100% no-repeat;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: transform 0.3s ease;
    justify-content: flex-end;
  }

  .main-card:hover {
    transform: translateY(-5px);
  }

  .main-card img {
    width: 100%;
    height: 200px;
    object-fit: cover;
  }

  .card-content {
    padding: 20px;

    .content {
      font-size: 14px;
    }
  }

  .card-content h3 {
    margin: 0 0 10px;
    color: #333;
    font-size: 18px;
  }

  .card-content p {
    color: #666;
    line-height: 1.6;
    margin: 0 0 15px;
  }

  .card-content .learn-more {
    color: #007aff;
    text-decoration: none;
    font-size: 14px;
  }

  .sub-cards {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
  }

  .sub-card {
    flex: 1;
    min-width: 180px;
    border-radius: 12px;
    text-align: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    transition: transform 0.3s ease;
    position: relative;
    overflow: hidden;
    background-size: cover;
    background-position: center;
    padding: 20px 0;
  }

  .medical-card {
    background: url("../../../assets/images/智慧医疗.png") 0 0 / 100% 100% no-repeat;
  }

  .school-card {
    background: url("../../../assets/images/智慧校园.png") 0 0 / 100% 100% no-repeat;
  }

  .travel-card {
    background: url("../../../assets/images/智慧文旅.png") 0 0 / 100% 100% no-repeat;
  }

  .sub-card:hover {
    transform: translateY(-5px);
  }

  .sub-card img {
    width: 100%;
    height: 120px;
    object-fit: cover;
    border-radius: 8px;
  }

  .sub-card h3 {
    margin: 0;
    color: #333;
    font-size: 16px;
    writing-mode: vertical-rl;
    text-orientation: mixed;
    white-space: nowrap;
    position: absolute;
    top: 20px;
    left: 15px;
    z-index: 1;
    line-height: 1.4;
    letter-spacing: 5px;
  }

  .sub-card .learn-more {
    color: #007aff;
    text-decoration: none;
    font-size: 14px;
    display: block;
    margin-top: 10px;
    padding: 5px 0;
    text-align: center;
    position: absolute;
    bottom: 15px;
    left: 0;
    right: 0;
    width: 100%;
  }

  .data-assets {
    padding: 40px 20px 0;
    background: #F3F5F9;
  }

  .data-assets-container {
    position: relative;
  }

  .title {
    text-align: center;
    margin-bottom: 30px;
  }

  .title h2 {
    font-size: 24px;
    color: #333;
    margin: 0;
  }

  .underline {
    width: 40px;
    height: 6px;
    border-radius: 5px;
    background-color: #007aff;
    margin: 10px auto 0;
  }

  .content-bg {
    height: 400px;
    background: #F3F5F9;
    background-image: url("../../../assets/images/数据资产背景.png");
    background-repeat: no-repeat;
    background-position: left top;
    background-size: 65% auto;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .content-wrapper {
    display: flex;
    gap: 20px;
    align-items: center;
    border-radius: 12px;
    overflow: hidden;
    position: relative;
  }

  .left-bg {
    flex: 1;
    display: flex;
    align-items: center;
    position: relative;
    z-index: 1;
  }

  .menu-list {
    border-left: 1px solid #B5D7FD;
    color: #fff;
    text-align: left;
  }

  .menu-item {
    padding: 10px 0;
    cursor: pointer;
    font-size: 14px;
    width: 250px;
  }

  .menu-item.active {
    background-color: rgba(255, 255, 255, 0.3);
    border-left: 5px solid #EFF2FC;
    font-weight: bold;
  }

  .text {
    display: inline-block;
    padding-left: 20px;
  }

  .right-content {
    flex: 1;
    background-color: #F1F5FB;
    border: 2px solid #fff;
    padding: 30px;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    position: relative;
    z-index: 2;
  }

  .section-title {
    font-size: 16px;
    color: #333;
    margin: 0 0 15px;
    font-weight: bold;
  }

  .section-text {
    font-size: 14px;
    color: #666;
    line-height: 1.6;
    margin: 0;
  }

  .digital-transformation {
    padding: 40px 20px 60px;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .dt-content{
    display: flex;
    flex-direction: column;
  }

  .dt-wrap {
    width: 100%;
    background: #F7FAFF;
    border: 1px solid #E6EFFF;
    border-radius: 12px;
    padding: 50px 50px 30px 70px;
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 24px;
  }

  .dt-tabs {
    grid-column: 1 / span 2;
    display: flex;
    gap: 14px;
    align-items: center;
    justify-content: center;
    margin-bottom: 20px;
  }

  .dt-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px;
    border-radius: 999px;
    cursor: pointer;
    font-size: 14px;
  }

  .dt-pill.active {
    background: #4089F9;
    color: #fff;
    border-color: #1E6BFF;
  }

  .dt-left {
    display: grid;
    grid-template-rows: auto 1fr;
    gap: 16px;
  }

  .timeline {
    position: relative;
    border-left: 2px solid #B5D7FD;
  }

  .timeline-item {
    position: relative;
    cursor: pointer;
    color: #2e2e2e;
    margin-bottom: 20px;
  }

  .timeline-item .dot {
    position: absolute;
    left: -6px;
    top: 0;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #268DE4;
  }

  .timeline-item .label {
    font-size: 16px;
    font-weight: 600;
    margin-left: 20px;
    position: relative;
    top: -3px;
  }

  .timeline-item .index {
    color: #268DE4;
    margin-right: 6px;
  }

  .timeline-item.active .label {
    color: #268DE4;
  }

  .timeline-item .item-desc {
    margin-top: 8px;
    margin-left: 8px;
    padding: 12px 14px 6px;
    border-radius: 8px;
    color: #60656F;
  }

  .timeline-item .item-desc .desc-text {
    margin-bottom: 8px;
    font-size: 14px;
  }

  .desc-list {
    list-style: none;
    margin: 0 0 0 20px;
    padding: 0;
    font-size: 14px;
  }

  .desc-list li {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 0;
    color: #8A91A1;
  }

  .desc-list .check {
    width: 16px;
    flex: 0 0 16px;
  }

  .dt-right {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .dt-right .illustration {
    width: 300px;
    height: auto;
  }


  /* 招贤纳士 */
  .recruitment {
    padding: 40px 0 0;
    background: #fff;
  }

  .recruit{
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .recruit-title {
    position: relative;
  }

  .recruit .contact-btn {
    position: absolute;
    right: 0;
    top: 0;
    transform: translateY(-4px);
    display: inline-block;
    padding: 15px 26px;
    background: #111;
    color: #fff;
    border-radius: 8px;
    font-size: 14px;
    text-decoration: none;
  }

  .recruit-visual {
    margin-top: 10px;
    background: #0D7DFB;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .recruit-visual img {
    width: 100%;
    display: block;
  }

}
</style>