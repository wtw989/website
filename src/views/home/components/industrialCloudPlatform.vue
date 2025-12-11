<!-- 工业云平台 -->
<template>
   <div class="cloud-platform-page">
     <img src="../../../assets/images/banner-5.png" alt="">

     <div class="platform-section">
       <div class="container">
         <div class="title">
           <h2>工业云平台</h2>
           <div class="underline"></div>
         </div>

         <div class="platforms-grid">
           <div class="platform-card" v-for="platform in platforms" :key="platform.key">
             <div class="platform-icon">
               <img :src="platform.icon" :alt="platform.title">
             </div>
             <div class="platform-title">{{ platform.title }}</div>
             <div class="platform-desc">&emsp;&emsp;{{ platform.desc }}</div>
             <div class="more-btn">
               <a href="#" class="platform-link">了解更多 ></a>
             </div>
           </div>
         </div>
       </div>
     </div>
   </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

type Platform = { key: string; title: string; icon: string; desc: string };
const platforms = ref<Platform[]>([
  {
    key: 'datary',
    title: 'T-Datary 数据采集平台V1.0',
    icon: new URL('../../../assets/images/cloud-platform-1.png', import.meta.url).href,
    desc: '基于智能物联设备与AI分析平台,构建覆盖园区安防、管理、服务、运营的全场景数字化解决方案,实现智能管理、精准招商、产业分析及能耗管控等核心功能,打造高效协同的智慧园区生态体系,赋能园区提质增效与可持续发展。'
  },
  {
    key: 'datavizly',
    title: 'T-DataVizly 可视化管理平台V1.0',
    icon: new URL('../../../assets/images/cloud-platform-2.png', import.meta.url).href,
    desc: '运用智能物联技术完善食药卫生监管体系,强化医疗保障监管效能,结合医疗场景需求构建安全医疗环境,优化患者就诊体验,推动医疗服务质量与效率双提升。'
  },
  {
    key: 'lifecycle',
    title: 'T-Lifecycle 设备全生命周期平台V1.0',
    icon: new URL('../../../assets/images/cloud-platform-3.png', import.meta.url).href,
    desc: '为推动"互联网+教育"持续健康发展,以物联网、大数据、人工智能等技术为基础,通过智能化管理、数字化教学和个性化服务,实现教育资源共享、教学精准化、管理高效化的现代教育生态系统,提升教学质量……'
  },
  {
    key: 'powertrack',
    title: 'T-PowerTrack 能耗监测综合管理平台V1.0',
    icon: new URL('../../../assets/images/cloud-platform-4.png', import.meta.url).href,
    desc: '基于智能物联设备与AI分析平台,构建覆盖园区安防、管理、服务、运营的全场景数字化解决方案,实现智能管理、精准招商、产业分析及能耗管控等核心功能,打造高效协同的智慧园区生态体系,赋能园区提质增效与可持续发展。'
  },
  {
    key: 'security',
    title: '综合安防管理平台V1.0',
    icon: new URL('../../../assets/images/cloud-platform-5.png', import.meta.url).href,
    desc: '运用智能物联技术完善食药卫生监管体系,强化医疗保障监管效能,结合医疗场景需求构建安全医疗环境,优化患者就诊体验,推动医疗服务质量与效率双提升。'
  },
]);

</script>

<style scoped>
.cloud-platform-page {
  .platform-section {
    padding: 40px 20px 60px;
    background: #F3F5F9;
    display: flex;
    align-items: center;
    justify-content: center;

    .title {
      text-align: center;
      margin-bottom: 80px;
    }

    .title h2 {
      font-size: 24px;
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

    .platforms-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }

    .platform-card {
      background: #fff;
      border-radius: 12px;
      padding: 60px 30px 30px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      display: flex;
      flex-direction: column;
      position: relative;
      margin-bottom: 50px;
    }

    .platform-icon {
      width: 100px;
      height: 100px;
      position: absolute;
      top: 0;
      left: 50%;
      transform: translate(-50%, -50%);
    }

    .platform-icon img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    .platform-title {
      height: 40px;
      font-size: 18px;
      font-weight: 700;
      color: #333;
      margin-bottom: 16px;
      line-height: 1.4;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .platform-desc {
      font-size: 14px;
      color: #60656F;
      line-height: 1.7;
      margin-bottom: 20px;
      flex: 1;
    }

    .more-btn{
      text-align: right;
    }

    .platform-link {
      color: #007aff;
      text-decoration: none;
      font-size: 14px;
      transition: color 0.3s ease;
      align-self: flex-start;
    }

    .platform-link:hover {
      color: #0056b3;
    }

    @media (max-width: 1024px) {
      .platforms-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .platforms-grid {
        grid-template-columns: 1fr;
      }
    }
  }
}
</style>