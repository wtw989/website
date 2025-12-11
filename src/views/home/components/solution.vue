<!-- 解决方案 -->
<template>
  <div class="solution-page">
    <img src="../../../assets/images/banner-1.png" alt="">
    <div class="industry-solutions">
      <div class="container">
        <div class="title">
          <h2>行业方案</h2>
          <div class="underline"></div>
        </div>

        <div class="solutions-grid">
          <div
            v-for="solution in solutions"
            :key="solution.id"
            class="solution-card"
          >
            <img :src="solution.icon" :alt="solution.title" class="icon" />
            <h3 class="card-title">{{ solution.title }}</h3>
            <p class="card-description">&emsp;&emsp;{{ solution.description }}</p>
            <a href="#" class="learn-more">了解详情 ></a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

type Solution = {
  id: number;
  title: string;
  description: string;
  icon: string;
};

const solutions = ref<Solution[]>([
  {
    id: 1,
    title: '智慧园区解决方案',
    description: '基于智能物联设备与AI分析平台,构建覆盖园区安防、管理、服务、运营的全场景数字化解决方案,实现智能管理、精准招商、产业分析及能耗管控等核心功能,打造高效协同的智慧园区生态体系,赋能园区提质增效与可持续发展。',
    icon: new URL('../../../assets/images/plan-1.png', import.meta.url).href
  },
  {
    id: 2,
    title: '智慧医疗解决方案',
    description: '运用智能物联技术完善食药卫生监管体系,强化医疗保障监管效能,结合医疗场景需求构建安全医疗环境,优化患者就诊体验,推动医疗服务质量与效率双提升。',
    icon: new URL('../../../assets/images/plan-2.png', import.meta.url).href
  },
  {
    id: 3,
    title: '智慧校园解决方案',
    description: '为推动"互联网+教育"持续健康发展,以物联网、大数据、人工智能等技术为基础,通过智能化管理、数字化教学和个性化服务,实现教育资源共享、教学精准化、管理高效化的现代教育生态系统,提升教学质量……',
    icon: new URL('../../../assets/images/plan-3.png', import.meta.url).href
  },
  {
    id: 4,
    title: '智慧文旅解决方案',
    description: '通过物联网、大数据、AI等技术,整合旅游资源,提供个性化服务,优化管深流程,提升游客体验,实现文化旅游业数字化、智能化的新型发展模式。',
    icon: new URL('../../../assets/images/plan-4.png', import.meta.url).href
  },
  {
    id: 5,
    title: '智慧农业解决方案',
    description: '利用现代物联网、大数据、人工智能、5G、云计算、遥感等技术对农业生产、经营、管理和服务进行智能化升级,实现精准化种植、自动化作业、数字化管理和可持续发展的现代农业模式。',
    icon: new URL('../../../assets/images/plan-5.png', import.meta.url).href
  },
  {
    id: 6,
    title: '应急指挥解决方案',
    description: '通过运用信息化手段,对突发事件实施快速响应、科学决策和协同处置的管理体系,通过整合通信、数据和资源,实现跨部门联动,提升救援效率,保障人民生命财产安全。',
    icon: new URL('../../../assets/images/plan-6.png', import.meta.url).href
  },
  {
    id: 7,
    title: '城市生命线解决方案',
    description: '维持城市基本运行的关键基础设施系统,包括燃气、供水、排水、热力、桥梁、管廊、交通等。通过实时监测、风险预警和智能管控,保障城市安全韧性,防范重大安全事故,支撑城市可持续发展。',
    icon: new URL('../../../assets/images/plan-7.png', import.meta.url).href
  }
]);
</script>

<style scoped>
.solution-page {
  width: 100%;
}

.industry-solutions {
  padding: 40px 20px 60px;
  background-color: #F3F5F9;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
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

.solutions-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-bottom: 30px;
}

.solution-card {
  background: #fff;
  border-radius: 12px;
  padding: 30px 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;
}

.solution-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
}

.icon {
  width: 120px;
  height: 120px;
  margin-bottom: 20px;
  border-radius: 10px;
}

.card-title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin: 0 0 16px 0;
  text-align: center;
}

.card-description {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
  margin: 0 0 20px 0;
  text-align: left;
  flex: 1;
}

.learn-more {
  color: #007aff;
  text-decoration: none;
  font-size: 14px;
  align-self: flex-end;
  margin-top: auto;
  transition: color 0.3s ease;
}

.learn-more:hover {
  color: #0056d6;
}

@media (max-width: 1024px) {
  .solutions-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .solutions-grid .solution-card:nth-child(7) {
    grid-column: 1 / -1;
    justify-self: center;
    max-width: 400px;
  }
}

@media (max-width: 768px) {
  .solutions-grid {
    grid-template-columns: 1fr;
  }
  
  .solutions-grid .solution-card:nth-child(7) {
    grid-column: 1;
  }
  
  .industry-solutions {
    padding: 30px 15px 40px;
  }
  
  .title h2 {
    font-size: 24px;
  }
}
</style>
