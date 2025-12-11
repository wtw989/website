<!-- 数据化转型 -->
<template>
  <div class="digital-transform-page">
    <img src="../../../assets/images/banner-3.png" alt="">

    <div class="what-is">
      <div class="container">
        <div class="title">
          <h2>什么是数字化转型?</h2>
          <div class="underline"></div>
          <div class="subtitle">
            数字化转型是企业利用数字技术重塑业务模式、运营流程和客户体验的过程，是推动企业高质量发展的关键驱动力
          </div>
        </div>

        <div class="feature-cards">
          <div class="feature-card" v-for="item in features" :key="item.key">
            <div class="card-title">
              {{ item.title }}
              <div class="icon-wrap">
                <img :src="item.icon" :alt="item.title">
              </div>
            </div>
            <div class="card-desc">{{ item.desc }}</div>
          </div>
        </div>

        <div class="info-panels">
          <div class="panel left">
            <div class="panel-title">{{ leftPanel.title }}</div>
            <div class="panel-desc">{{ leftPanel.desc }}</div>
            <ul class="bullet-list">
              <li v-for="(line, idx) in leftPanel.bullets" :key="idx">
                <img :src="checkIcon" alt=""/>
                {{ line }}
              </li>
            </ul>
          </div>

          <div class="panel right">
            <div class="panel-title">{{ rightPanel.title }}</div>
            <div class="progress-item" v-for="goal in rightPanel.goals" :key="goal.key">
              <div class="label">{{ goal.label }}</div>
              <div class="bar">
                <div class="fill" :style="{ width: goal.percent + '%' }"></div>
              </div>
              <div class="percent">{{ goal.percent }}%</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="cr-section">
      <div class="container">
        <div class="title">
          <h2>挑战与机遇</h2>
          <div class="underline"></div>
          <div class="subtitle">中小企业在数字化转型过程中面临多重挑战，但同时也迎来了前所未有的发展机遇。</div>
        </div>

        <div class="cr-panels">
          <div class="cr-panel left">
            <div class="panel-header">
              <h3>{{ challenges.title }}</h3>
            </div>
            <div class="items">
              <div class="item" v-for="c in challenges.items" :key="c.title">
                <div class="item-title">{{ c.title }}</div>
                <div class="item-desc">{{ c.desc }}</div>
              </div>
            </div>
          </div>

          <div class="cr-panel right">
            <div class="panel-header">
              <h3>{{ opportunities.title }}</h3>
            </div>
            <div class="items">
              <div class="item" v-for="o in opportunities.items" :key="o.title">
                <div class="item-title">{{ o.title }}</div>
                <div class="item-desc">{{ o.desc }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="policy-section">
      <div class="container">
        <div class="title">
          <h2>德阳市支持中小企业数字化转型的政策亮点</h2>
          <div class="underline"></div>
          <div class="subtitle">德阳快出台多项政策，为中小企业数字化转型提供全方位支持</div>
        </div>
        <div class="policy-card">
          <div class="policy-list">
            <div class="policy-item" v-for="item in policyItems" :key="item.key">
              <div class="policy-icon">
                <img :src="item.icon" :alt="item.title">
              </div>
              <div class="policy-text">
                <div class="policy-title">{{ item.title }}</div>
                <div class="policy-desc">{{ item.desc }}</div>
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

    <div class="tools-section">
      <div class="container">
        <div class="title">
          <h2>德阳市中小企业数字化转型工具推荐</h2>
          <div class="underline"></div>
        </div>

        <div class="tools-grid">
          <div class="tool-card" v-for="tool in tools" :key="tool.key">
            <div class="tool-icon">
              <img :src="tool.icon" :alt="tool.title">
            </div>
            <div class="tool-content">
              <div class="tool-title">{{ tool.title }}</div>
              <div class="tool-desc">{{ tool.desc }}</div>
              <div class="tool-links">
                <a href="#" class="tool-link">阿里云</a>
                <a href="#" class="tool-link">华为云</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="success-cases-section">
      <div class="container">
        <div class="title">
          <h2>成功案例</h2>
          <div class="underline"></div>
          <div class="subtitle">探索德阳市中小企业数字化转型的成功时间,借鉴其经验和做法。</div>
        </div>

        <div class="cases-grid">
          <div class="case-card" v-for="caseItem in successCases" :key="caseItem.key">
            <div class="case-image">
              <img :src="caseItem.image" :alt="caseItem.title">
            </div>
            <div class="case-content">
              <div class="case-title">{{ caseItem.title }}</div>
              <div class="case-desc">&emsp;&emsp;{{ caseItem.desc }}</div>
              <div class="case-footer">
                <div class="case-location">
                  <img src="../../../assets/images/定位.png" alt="定位" class="location-icon">
                  <span>{{ caseItem.location }}</span>
                </div>
                <a href="#" class="case-link">查看详情></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="resource-center-section">
      <div class="container">
        <div class="title">
          <h2>资源中心</h2>
          <div class="underline"></div>
          <div class="subtitle">为中小企业提供数字化转型相关政策、技术、案例等资源、助力企业顺利实现转型。</div>
        </div>

        <div class="resource-content">
          <div class="resource-column">
            <div class="category-header policy">
              政策法规
            </div>
            <div class="resource-list">
              <div class="resource-item" v-for="item in policyResources" :key="item.key">
                <div class="timeline-dot policy"></div>
                <div class="resource-info">
                  <div class="resource-date policy-date">{{ item.date }}</div>
                  <div class="resource-title">{{ item.title }}</div>
                  <div class="resource-desc">{{ item.desc }}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="resource-column">
            <div class="category-header report">
              行业报告
            </div>
            <div class="resource-list">
              <div class="resource-item" v-for="item in reportResources" :key="item.key">
                <div class="timeline-dot report"></div>
                <div class="resource-info">
                  <div class="resource-date report-date">{{ item.date }}</div>
                  <div class="resource-title">{{ item.title }}</div>
                  <div class="resource-desc">{{ item.desc }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="service-agencies-section">
      <div class="container">
        <div class="title">
          <h2>数字化转型服务机构</h2>
          <div class="underline"></div>
        </div>

        <div class="agencies-grid">
          <div class="agency-card" v-for="agency in serviceAgencies" :key="agency.key">
            <img :src="agency.icon" :alt="agency.title">
            <div class="agency-title">{{ agency.title }}</div>
            <div class="agency-desc">{{ agency.desc }}</div>
            <a href="#" class="agency-button">联系我们</a>
          </div>
        </div>
      </div>
    </div>
  </div>

</template>

<script setup lang="ts">
import {ref} from 'vue';

type Feature = { key: string; title: string; icon: string; desc: string };
const features = ref<Feature[]>([
  {
    key: 'tech',
    title: '技术驱动',
    icon: new URL('../../../assets/images/tech.png', import.meta.url).href,
    desc: '利用云计算、大数据、人工智能、物联网等前沿技术，优化企业运营流程，提高效率和生产力。'
  },
  {
    key: 'business',
    title: '业务重置',
    icon: new URL('../../../assets/images/business.png', import.meta.url).href,
    desc: '不仅仅是技术升级，更是对企业战略、组织结构、业务模式和文化的全方位重塑与创新。'
  },
  {
    key: 'value',
    title: '价值创造',
    icon: new URL('../../../assets/images/value.png', import.meta.url).href,
    desc: '以客户为中心，通过数字化手段提升客户体验，创造新业务模式与价值增长点，增强企业竞争力。'
  }
]);

const checkIcon = new URL('../../../assets/images/check.png', import.meta.url).href;

const leftPanel = ref({
  title: '德阳市中小企业数字化转型概况',
  desc: '德阳市作为工业重镇，拥有众多中小企业，近年来，德阳市、市政府高度重视中小企业数字化转型工作，出台了一系列支持政策，推动中小企业加快数字化、网格化、智能化转型步伐。',
  bullets: [
    '构建数字化转型服务生态体系，为中小企业提供全方位支持',
    '完善“上云用数赋智”行动，推动企业系统上云与数据要素活化',
    '加强数字化人才培养，夯实企业数字化建设的能力基础'
  ],
});

type Goal = { key: string; label: string; percent: number };
const rightPanel = ref({
  title: '德阳市中小企业数字化转型核心目标',
  goals: [
    {key: 'productivity', label: '生产效率提升', percent: 70},
    {key: 'cost', label: '运营成本降低', percent: 40},
    {key: 'innovation', label: '产品创新能力', percent: 49},
    {key: 'response', label: '市场响应速度', percent: 80}
  ] as Goal[]
});

type SimpleItem = { title: string; desc: string };

const challenges = ref({
  title: '面临挑战',
  items: [
    {title: '资金不足', desc: '数字化转型需要投入大量资金用于技术升级、系统改造和人才培养，中小企业面临资金压力。'},
    {title: '技术人才短缺', desc: '缺乏业务又懂数字技术的复合型人才，制约了中小企业数字化转型的进度。'},
    {title: '转型战略不清晰', desc: '许多中小企业对数字化转型的认识不足，缺乏明确的规划和可执行路径，导致转型效果不佳。'},
    {title: '传统业务模式束缚', desc: '长期形成的传统业务模式和企业文化，难以适配数字化转型带来的流程与思维变革。'}
  ] as SimpleItem[]
});

const opportunities = ref({
  title: '发展机遇',
  items: [
    {
      title: '政策支持力度加大',
      desc: '国家和地方政府推出了一系列支持中小企业数字化转型的政策措施，提供资金、技术和人才支持。'
    },
    {
      title: '数字技术快速发展',
      desc: '云计算、大数据、人工智能等数字技术的快速发展和成本降低，为中小企业数字化转型提供了更大空间。'
    },
    {
      title: '市场竞争格局变化',
      desc: '数字化转型为中小企业带来了"弯道超车"的机会，可以通过差异化竞争策略，在细分市场获得竞争优势。'
    },
    {title: '客户需求升级', desc: '消费者需求日益个性化、多样化，数字化转型帮助企业更好理解客户需求，提升产品与服务质量。'}
  ] as SimpleItem[]
});

type PolicyItem = { key: string; title: string; icon: string; desc: string };
const policyItems = ref<PolicyItem[]>([
  {
    key: 'subsidy',
    title: '资金补贴',
    icon: new URL('../../../assets/images/subsidy.png', import.meta.url).href,
    desc: '对企业上云,数字化改造等项目给予最高10%的资金补贴'
  },
  {
    key: 'cloud',
    title: '上云支持',
    icon: new URL('../../../assets/images/cloud.png', import.meta.url).href,
    desc: '免费提供云服务资源,降低企业上云成本和技术门槛。'
  },
  {
    key: 'talent',
    title: '人才培养',
    icon: new URL('../../../assets/images/talent.png', import.meta.url).href,
    desc: '开启数字化人才培养,为企业培养综合数字化人才。'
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

type SuccessCase = { key: string; title: string; image: string; desc: string; location: string };
const successCases = ref<SuccessCase[]>([
  {
    key: 'manufacturing',
    title: '某机械制造企业:智能工厂转型',
    image: new URL('../../../assets/images/manufacturing.png', import.meta.url).href,
    desc: '该企业通过引入数据网,大数据分析和自动化设备,实现了生产流量的智能化数据,生产效率提升45%,通常成本降低10%,产品质量。',
    location: '德阳市旌阳区'
  },
  {
    key: 'apparel',
    title: '某服装企业:全渠道营销转型',
    image: new URL('../../../assets/images/apparel.png', import.meta.url).href,
    desc: '该企业通过引入数据网,大数据分析和自动化设备,实现了生产流量的智能化数据,生产效率提升45%,通常成本降低10%,产品质量。',
    location: '德阳市广汉市'
  },
  {
    key: 'food',
    title: '某食品企业:智能化质量管控',
    image: new URL('../../../assets/images/food.png', import.meta.url).href,
    desc: '该企业通过引入数据网,大数据分析和自动化设备,实现了生产流量的智能化数据,生产效率提升45%,通常成本降低10%,产品质量。',
    location: '德阳市什邡市'
  }
]);

type Resource = { key: string; date: string; title: string; desc: string };
const policyResources = ref<Resource[]>([
  {
    key: 'policy1',
    date: '2025-08-09',
    title: '德阳市促进中小企业数字化转型实施意见',
    desc: '德阳市促进中小企业数字化转型实施意见,为企业提供全方位的支持。德阳市促进中小企业数字化转型实施意见,为企业提供全方位的支持。'
  },
  {
    key: 'policy2',
    date: '2025-08-06',
    title: '四川省"十四五"数字经济发展规划',
    desc: '德阳市促进中小企业数字化转型实施意见,为企业提供全方位的支持。德阳市促进中小企业数字化转型实施意见,为企业提供全方位的支持。'
  },
  {
    key: 'policy3',
    date: '2025-08-03',
    title: '关于支持"专精特新"中小企业开展数字化转型的通知',
    desc: '德阳市促进中小企业数字化转型实施意见,为企业提供全方位的支持。德阳市促进中小企业数字化转型实施意见,为企业提供全方位的支持。'
  }
]);

const reportResources = ref<Resource[]>([
  {
    key: 'report1',
    date: '2025-08-09',
    title: '2023年德阳市中小企业数字化转型白皮书',
    desc: '德阳市促进中小企业数字化转型实施意见,为企业提供全方位的支持。德阳市促进中小企业数字化转型实施意见,为企业提供全方位的支持。'
  },
  {
    key: 'report2',
    date: '2025-08-06',
    title: '制造业数字化转型最佳实践指南',
    desc: '德阳市促进中小企业数字化转型实施意见,为企业提供全方位的支持。德阳市促进中小企业数字化转型实施意见,为企业提供全方位的支持。'
  },
  {
    key: 'report3',
    date: '2025-08-03',
    title: '中小企业数字化转型成本效益分析报告',
    desc: '德阳市促进中小企业数字化转型实施意见,为企业提供全方位的支持。德阳市促进中小企业数字化转型实施意见,为企业提供全方位的支持。'
  }
]);

type ServiceAgency = { key: string; title: string; icon: string; desc: string };
const serviceAgencies = ref<ServiceAgency[]>([
  {
    key: 'institute',
    title: '德阳数字经济发展研究院',
    icon: new URL('../../../assets/images/institute.png', import.meta.url).href,
    desc: '提供数字化转型咨询,技术支持和人才培训指导'
  },
  {
    key: 'service',
    title: '德阳中小企业服务中心',
    icon: new URL('../../../assets/images/service-center.png', import.meta.url).href,
    desc: '为中小企业提供政策服务,技术维护支持。'
  },
  {
    key: 'cloud',
    title: '德阳云计算中心',
    icon: new URL('../../../assets/images/computed-center.png', import.meta.url).href,
    desc: '提供云计算,大数据,人工智能等技术服务和解决方案'
  },
  {
    key: 'training',
    title: '德阳数字人培训基地',
    icon: new URL('../../../assets/images/training.png', import.meta.url).href,
    desc: '提开展数字化人才培训,认证和人才引流服务'
  }
]);

type Tool = { key: string; title: string; icon: string; desc: string };
const tools = ref<Tool[]>([
  {
    key: 'cloud',
    title: '云计算平台',
    icon: new URL('../../../assets/images/cloud-calculate.png', import.meta.url).href,
    desc: '提供弹性计算,存储和应用服务,降低企业IT基础设施成本。'
  },
  {
    key: 'data',
    title: '数据分析工具',
    icon: new URL('../../../assets/images/data-analysis.png', import.meta.url).href,
    desc: '帮助企业收集,分析和可视化数据,搜索业务价值。'
  },
  {
    key: 'erp',
    title: 'ERP系统',
    icon: new URL('../../../assets/images/erp.png', import.meta.url).href,
    desc: '企业资深,有哈业务流程,提升管理效率。'
  },
  {
    key: 'crm',
    title: 'CRM系统',
    icon: new URL('../../../assets/images/crm.png', import.meta.url).href,
    desc: '管理客户关系,提升客户满意度和忠诚度。'
  },
  {
    key: 'ecommerce',
    title: '电商平台',
    icon: new URL('../../../assets/images/ecommerce.png', import.meta.url).href,
    desc: '帮助企业收集,分析和可视化数据,搜索业务价值。'
  },
  {
    key: 'service',
    title: '智能客服',
    icon: new URL('../../../assets/images/service.png', import.meta.url).href,
    desc: '提升客户服务效率和质量,降低服务成本。'
  }
]);

</script>

<style scoped>
.digital-transform-page {
  .what-is {
    padding: 40px 20px 60px;
    background: #F3F5F9;
    display: flex;
    align-items: center;
    justify-content: center;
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

  .subtitle {
    margin-top: 8px;
    font-size: 14px;
    color: #7d8799;
  }

  .underline {
    width: 40px;
    height: 6px;
    border-radius: 5px;
    background-color: #007aff;
    margin: 12px auto 0;
  }

  .feature-cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin: 20px 0 30px;
  }

  .feature-card {
    background: #fff;
    border-radius: 14px;
    padding: 20px;
    box-shadow: 0 6px 20px rgba(0, 44, 125, 0.06);
    border: 1px solid #E6EFFF;
  }

  .icon-wrap {
    width: 45px;
    height: 45px;
    border-radius: 12px;
    background: #F2F7FF;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 10px;
  }

  .icon-wrap img {
    width: 35px;
    height: 35px;
  }

  .card-title {
    font-size: 20px;
    font-weight: 700;
    color: #2e2e2e;
    margin-bottom: 6px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .card-desc {
    font-size: 14px;
    color: #555760;
    line-height: 1.7;
  }

  .info-panels {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }

  .panel {
    position: relative;
    border-radius: 16px;
    padding: 22px 24px;
  }

  .panel.left {
    background: url("../../../assets/images/概况背景.png") 0 0 / 100% 100% no-repeat;
    min-height: 220px;
    overflow: hidden;
    color: #fff;
  }

  .panel.right {
    background: #fff;
    border: 1px solid #E6EFFF;
    min-height: 220px;
  }

  .panel-title {
    font-weight: 700;
    margin-bottom: 20px;
    font-size: 22px;
  }

  .panel-desc {
    font-size: 14px;
    line-height: 1.8;
    margin: 20px 0 30px;
    color: #e6e6e6;
  }

  .bullet-list {
    list-style: none;
    margin: 0;
    padding: 0;
    color: #e6e6e6;
  }

  .bullet-list li {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 0;
    font-size: 14px;
  }

  .bullet-list img {
    width: 20px;
    flex: 0 0 16px;
  }

  .progress-item {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    gap: 12px;
    margin: 12px 0;
  }

  .progress-item .label {
    font-size: 14px;
    color: #525a6b;
    grid-column: 1 / span 2;
  }

  .progress-item .bar {
    background: #EEF3FF;
    border-radius: 999px;
    height: 10px;
    overflow: hidden;
  }

  .progress-item .fill {
    height: 100%;
    background: linear-gradient(90deg, #58A7FF, #1F7BFF);
    border-radius: 999px;
  }

  .progress-item .percent {
    font-size: 12px;
    color: #1F7BFF;
    font-weight: 700;
  }


}

.cr-section {
  padding: 40px 20px 60px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;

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
    margin: 12px auto 0;
  }

  .subtitle {
    margin-top: 8px;
    font-size: 14px;
    color: #7d8799;
  }

  .cr-panels {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;
  }

  .cr-panel {
    border-radius: 16px;
    padding: 22px 22px 26px;
    box-shadow: 0 6px 20px rgba(0, 44, 125, 0.06);
  }

  .cr-panel.left {
    background: url("../../../assets/images/面临挑战背景.png") 0 0 / 100% 100% no-repeat;
    .panel-header h3{
      color: #1D50C2;
    }
  }

  .cr-panel.right {
    background: url("../../../assets/images/发展机遇背景.png") 0 0 / 100% 100% no-repeat;
    .panel-header h3{
      color: #5D4CB0;
    }
  }

  .panel-header {
    text-align: center;
    margin-bottom: 16px;
    padding: 20px;
  }

  .panel-header h3 {
    margin: 0;
    font-size: 24px;
  }

  .items {
    display: grid;
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .item {
    background: #fff;
    border: 1px solid #E6EFFF;
    border-radius: 12px;
    padding: 16px;
  }

  .item-title {
    font-size: 16px;
    font-weight: 700;
    color: #2e2e2e;
    margin-bottom: 6px;
  }

  .item-desc {
    font-size: 14px;
    color: #60656F;
    line-height: 1.7;
  }
}

.policy-section {
  padding: 40px 20px 60px;
  display: flex;
  align-items: center;
  justify-content: center;

  .policy-card {
    height: 400px;
    background: url("../../../assets/images/政策亮点背景.png") 0 0 / 100% 100% no-repeat;
    border-radius: 16px;
    padding-top: 160px;
    padding-left: 40px;
    width: 100%;
  }

  .title {
    text-align: center;
    margin-bottom: 40px;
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

  .subtitle {
    margin-top: 12px;
    font-size: 14px;
    color: #7d8799;
  }

  .policy-list {
    width: 50%;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }

  .policy-item {
    display: flex;
    align-items: flex-start;
    gap: 16px;
  }

  .policy-icon {
    width: 50px;
    height: 50px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .policy-icon img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .policy-text {
    flex: 1;
  }

  .policy-title {
    font-size: 18px;
    font-weight: 700;
    color: #333;
    margin-bottom: 8px;
  }

  .policy-desc {
    font-size: 14px;
    color: #555760;
    line-height: 1.7;
  }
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

.tools-section {
  padding: 40px 20px 60px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;

  .title {
    text-align: center;
    margin-bottom: 40px;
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

  .tools-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }

  .tool-card {
    background: #F4F7FF;
    border-radius: 12px;
    padding: 24px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    position: relative;
    margin-bottom: 20px;
  }

  .tool-icon {
    width: 50px;
    height: 50px;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: -18px;
    left: 25px;
  }

  .tool-icon img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  .tool-content{
    width: 75%;
    height: 100%;
    display: flex;
    flex-direction: column;
  }

  .tool-title {
    font-size: 18px;
    font-weight: 700;
    color: #333;
    margin-bottom: 12px;
  }

  .tool-desc {
    font-size: 14px;
    color: #7d8799;
    line-height: 1.7;
    margin-bottom: 20px;
    flex: 1;
  }

  .tool-links {
    display: flex;
    gap: 12px;
  }

  .tool-link {
    display: inline-block;
    padding: 8px 16px;
    background: #E8F3FF;
    color: #007aff;
    text-align: center;
    text-decoration: none;
    border-radius: 6px;
    font-size: 14px;
    transition: all 0.3s ease;
  }

  .tool-link:hover {
    background: #007aff;
    color: #fff;
  }

  @media (max-width: 1024px) {
    .tools-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 768px) {
    .tools-grid {
      grid-template-columns: 1fr;
    }
  }
}

.success-cases-section {
  padding: 40px 20px 60px;
  background: #F3F5F9;
  display: flex;
  align-items: center;
  justify-content: center;

  .title {
    text-align: center;
    margin-bottom: 40px;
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

  .subtitle {
    margin-top: 12px;
    font-size: 14px;
    color: #7d8799;
  }

  .cases-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .case-card {
    background: #fff;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    display: flex;
    flex-direction: column;
  }

  .case-image {
    position: relative;
    width: 100%;
    height: 200px;
    overflow: hidden;
  }

  .case-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .case-content {
    padding: 20px 20px 10px;
    display: flex;
    flex-direction: column;
    flex: 1;
    border-radius: 20px;
    position: relative;
    top: -20px;
    background: #fff;
  }

  .case-title {
    font-size: 18px;
    font-weight: 700;
    color: #333;
    margin-bottom: 12px;
  }

  .case-desc {
    font-size: 14px;
    color: #7d8799;
    line-height: 1.7;
    margin-top: 20px;
    margin-bottom: 20px;
    flex: 1;
  }

  .case-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: auto;
  }

  .case-location {
    display: flex;
    align-items: center;
    gap: 6px;
    color: #007aff;
    font-size: 14px;
  }

  .location-icon {
    width: 16px;
    height: 16px;
  }

  .case-link {
    color: #007aff;
    text-decoration: none;
    font-size: 14px;
    transition: color 0.3s ease;
  }

  .case-link:hover {
    color: #0056b3;
  }

  @media (max-width: 1024px) {
    .cases-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 768px) {
    .cases-grid {
      grid-template-columns: 1fr;
    }
  }
}

.resource-center-section {
  padding: 40px 20px 60px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;

  .title {
    text-align: center;
    margin-bottom: 20px;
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

  .subtitle {
    margin-top: 12px;
    font-size: 14px;
    color: #7d8799;
  }

  .resource-content {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;
  }

  .resource-column {
    background: #fff;
    border-radius: 12px;
    padding: 30px;
  }

  .category-header {
    display: inline-block;
    padding: 10px 24px;
    border-radius: 20px;
    color: #fff;
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 30px;
  }

  .category-header.policy {
    background: #4086F7;
  }

  .category-header.report {
    background: #19A96D;
  }

  .resource-list {
    position: relative;
    padding-left: 20px;
  }

  .resource-list::before {
    content: '';
    position: absolute;
    left: 8px;
    top: 12px;
    bottom: 12px;
    width: 2px;
    border-left: 2px dashed #E0E0E0;
  }

  .resource-item {
    position: relative;
    margin-bottom: 30px;
    display: flex;
    align-items: flex-start;
    gap: 16px;
  }

  .resource-item:last-child {
    margin-bottom: 0;
  }

  .timeline-dot {
    position: absolute;
    left: -17px;
    top: 6px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    flex-shrink: 0;
    z-index: 1;
  }

  .timeline-dot.policy {
    background: #4086F7;
  }

  .timeline-dot.report {
    background: #19A96D;
  }

  .resource-info {
    flex: 1;
    padding-left: 4px;
  }

  .resource-date {
    font-size: 18px;
    margin-bottom: 15px;
  }

  .policy-date{
    color: #4086F7;
  }

  .report-date{
    color: #19A96D;
  }

  .resource-title {
    font-size: 16px;
    font-weight: 700;
    color: #333;
    margin-bottom: 10px;
    line-height: 1.5;
  }

  .resource-desc {
    font-size: 14px;
    color: #666;
    line-height: 1.7;
  }

  @media (max-width: 1024px) {
    .resource-content {
      grid-template-columns: 1fr;
      gap: 30px;
    }
  }

  @media (max-width: 768px) {
    .resource-content {
      gap: 24px;
    }

    .resource-column {
      padding: 20px;
    }
  }
}

.service-agencies-section {
  padding: 40px 20px 60px;
  background: #F3F5F9;
  display: flex;
  align-items: center;
  justify-content: center;

  .title {
    text-align: center;
    margin-bottom: 40px;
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

  .agencies-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
  }

  .agency-card {
    background: #fff;
    border-radius: 12px;
    padding: 30px 24px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .agency-card img {
    width: 50px;
    height: 50px;
    object-fit: contain;
    margin-bottom: 20px;
  }

  .agency-title {
    font-size: 18px;
    font-weight: 700;
    color: #333;
    margin-bottom: 12px;
    line-height: 1.4;
  }

  .agency-desc {
    font-size: 14px;
    color: #60656F;
    line-height: 1.7;
    margin-bottom: 20px;
    flex: 1;
  }

  .agency-button {
    display: inline-block;
    padding: 10px 24px;
    background: #007aff;
    color: #fff;
    text-decoration: none;
    border-radius: 20px;
    font-size: 14px;
    transition: all 0.3s ease;
    text-align: center;
  }

  .agency-button:hover {
    background: #0056b3;
  }

  @media (max-width: 1024px) {
    .agencies-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 768px) {
    .agencies-grid {
      grid-template-columns: 1fr;
    }
  }
}
</style>