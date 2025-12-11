<!-- 产品中心和软件标品组件 -->
<template>
  <div class="products-and-software">
    <div class="product-center">
      <div class="pc-container container">
        <div class="title">
          <h2>产品中心</h2>
          <div class="underline"></div>
          <a class="more-link" href="#">查看更多产品 ></a>
        </div>

        <div class="pc-grid">
          <div
              v-for="product in products"
              :key="product.id"
              class="pc-card"
              @mouseleave="onLeave(product.id)"
          >
            <div class="pc-card-inner" :class="{ expanded: hoveredId === product.id }">
              <div class="pc-media" v-if="hoveredId !== product.id">
                <div class="pc-media-img">
                  <img :src="product.image" alt="" />
                </div>
                <div class="pc-footer">
                  <div class="pc-name">{{ product.name }}</div>
                  <button
                      class="hover-btn"
                      @mouseenter="onEnter(product.id)"
                      aria-label="查看详情"
                  >
                    <img src="../../../assets/images/更多.png" alt="">
                  </button>
                </div>
              </div>

              <div class="pc-detail" v-else>
                <ul class="detail-list">
                  <li v-for="(line, idx) in product.details" :key="idx">{{ line }}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="software-standard-product">
      <div class="ssp container">
        <div class="title">
          <h2>软件标品</h2>
          <div class="underline"></div>
          <a class="more-link" href="#">查看更多 ></a>
        </div>

        <div class="ssp-grid">
          <div v-for="prod in softwareProducts" :key="prod.id" class="ssp-card">
            <div class="shot-wrap">
              <img :src="prod.image" alt="" />
            </div>
            <div class="ssp-name">{{ prod.name }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref} from "vue";

// 产品中心
type Product = {
  id: number;
  name: string;
  image: string;
  details: string[];
};

const products = ref<Product[]>([
  {
    id: 1,
    name: '能耗采集网关',
    image: new URL('../../../assets/images/product-1.png', import.meta.url).href,
    details: [
      '通信方式：',
      '以太网、4G、wifi',
      '接口类型：',
      'RS232/RS485',
      '支持协议：',
      '支持电表协议DLT645-1997，DLT645-2007',
      '工作电压：',
      'DC5～ 24V',
      '工作温度：',
      '-35℃～75℃',
      '环境湿度：',
      '5～95%RH（无凝结）',
      '软件功能：',
      '支持APN,DNS域名解析或固定IP地址；支持TCP/HTTP/MQTT透传',
    ]
  },
  {
    id: 2,
    name: '8通道IO采集网关',
    image: new URL('../../../assets/images/product-2.png', import.meta.url).href,
    details: [
      '通信方式',
      '以太网、4G、wifi',
      '数字量采集',
      '4通道，高于12V判定为1，低于12V判定为0',
      '接口类型',
      'RS232/RS485/以太网',
      '串口波特率',
      '9600~115200可调',
      '主控芯片',
      '32位高性能处理器',
      '工作电压',
      'DC 12~24V,推荐24V',
      '工作温度',
      '-20℃～70℃',
      '电源保护',
      '具备雷击浪涌保护',
      '环境湿度',
      '10%～90%无凝结',
    ]
  },
  {
    id: 3,
    name: '4通道IO采集网关支持所有具备IO接口的设备',
    image: new URL('../../../assets/images/product-3.png', import.meta.url).href,
    details: [
      '通信方式',
      '以太网、4G、wifi',
      '数字量采集',
      '8通道，高于12V判定为1，低于12V判定为0',
      '模拟量采集',
      '4通道，支持0-10V和4-20mA两种信号',
      '接口类型',
      'RS232/RS485/以太网',
      '串口波特率',
      '9600~115200可调',
      '主控芯片',
      '32位高性能处理器',
      '工作电压',
      'DC 12~24V,推荐24V',
      '工作温度',
      '-20℃～70℃',
      '电源保护',
      '具备雷击浪涌保护',
      '环境湿度',
      '10%～90%无凝结',
    ]
  },
  {
    id: 4,
    name: '三网口协议采集网关支持PLC/注塑机协议采集',
    image: new URL('../../../assets/images/product-4.png', import.meta.url).href,
    details: [
      '处理器',
      '高性能嵌入式低功耗处理器',
      '联网方式',
      '4G 、WIFI 、LAN',
      '电源',
      'DC 7~35V',
      '有线 WAN 口',
      '1 个 10/100mbpsT(X)以太网口，自适应 MDI/MDIX',
      '有线 LAN 口',
      '2 个 10/100mbpsT(X)以太网口，自适应 MDI/MDIX',
      'SIM/USIM 卡',
      '标准 6 针抽屉式卡接口，支持 3V/1.8V SIM 卡，具备 15KV ESD 防护',
      'RS232接口',
      '1 个 RS232 接口，由3.81mm端子引出TXD、RXD、GND',
      'RS485接口',
      '1 个 RS485 接口，由3.81mm端子引出A、B',
    ]
  },
  {
    id: 5,
    name: '双网口协议采集网关支持PLC/CNC/注塑机协议采集',
    image: new URL('../../../assets/images/product-5.png', import.meta.url).href,
    details: [
      'CPU',
      '台湾新唐科技 双核心A35 64位处理器,主频800MHz',
      '内存',
      '128Mbyte DDR2 高性能内存',
      '存储',
      'MLC eMMC 板载为8GByte eMMC',
      '网口',
      '2个100M/10M以太网接口 支持AUTO MDI/MDIX 双级抗雷防护；支持GB/T 17626.5-2008标准中10/700uS测试的3级2KV防护；±15kV Human Body Model；±15kV IEC61000-4-2 Air Discharge',
      'RS232接口',
      '2个全独立隔离RS232接口(2个全隔离RS232接口分别与COM3和 COM4端口上的RS485为复用关系)；±15kV Human Body Model；±15kV IEC61000-4-2 Air Discharge',
      'RS485接口',
      '4个全独立隔离RS485接口(支持收发数据指示灯)RS485采用三级防护；',
    ]
  }
]);

// 软件标品
type SoftwareProduct = { id: number; name: string; image: string };
const softwareProducts = ref<SoftwareProduct[]>([
  {
    id: 1,
    name: 'CRM系统',
    image: new URL('../../../assets/images/software1.png', import.meta.url).href
  },
  {
    id: 2,
    name: '事件智能管理系统',
    image: new URL('../../../assets/images/software2.png', import.meta.url).href
  }
]);


const hoveredId = ref<number | null>(null);
const onEnter = (id: number) => { hoveredId.value = id; };
const onLeave = (id: number) => {
  if (hoveredId.value === id) hoveredId.value = null;
};
</script>

<style scoped>
.products-and-software {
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

  /* 产品中心 */
  .product-center {
    padding: 40px 20px 60px;
    background: #F3F7FD;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .product-center .title {
    position: relative;
    margin-bottom: 24px;
  }

  .product-center .more-link {
    font-size: 14px;
    color: #268DE4;
    text-decoration: none;
    display: inline-block;
    margin-top: 20px;
  }

  .pc-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 18px;
  }

  @media (max-width: 1024px) {
    .pc-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 768px) {
    .pc-grid {
      grid-template-columns: 1fr;
    }
  }

  .pc-card {
    height: 350px;
    overflow: auto;
    background: #fff;
    border: 1px solid #E6EFFF;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  }

  .pc-card::-webkit-scrollbar {
    width: 6px;
  }

  .pc-card::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 3px;
  }

  .pc-card::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 3px;
  }

  .pc-card::-webkit-scrollbar-thumb:hover {
    background: #a1a1a1;
  }

  .pc-card {
    scrollbar-width: thin;
    scrollbar-color: #c1c1c1 #f1f1f1;
  }

  .pc-card-inner.expanded {
    grid-template-rows: 1fr 60px;
  }

  .pc-card-inner{
    height: 100%;
  }

  .pc-media {
    display: flex;
    flex-direction: column;
    padding: 24px 16px 0;
    height: 100%;
  }

  .pc-media-img{
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
  }

  .pc-media img { width: 70%; height: auto; }

  .pc-detail {
    padding: 24px 24px 0;
  }

  .pc-detail .detail-list {
    margin: 0;
    padding-left: 16px;
    color: #60656F;
    line-height: 1.8;
    font-size: 14px;
  }

  .pc-footer {
    height: 130px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 16px 18px 18px;
  }

  .pc-name { font-size: 16px; color: #2e2e2e; font-weight: 700; }

  .hover-btn {
    width: 45px;
    margin: 10px 0;
  }

  /* 软件标品 */
  .software-standard-product {
    padding: 40px 20px 80px;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .software-standard-product .title {
    position: relative;
    margin-bottom: 24px;
  }

  .software-standard-product .more-link {
    display: inline-block;
    font-size: 14px;
    color: #268DE4;
    text-decoration: none;
    margin-top: 20px;
  }

  .ssp-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;
  }

  .ssp-card {
    text-align: center;
  }

  .shot-wrap {
    border-radius: 12px;
    background: linear-gradient(180deg, #F5F9FF 0%, #EEF5FF 100%);
    border: 1px solid #E6EFFF;
    box-shadow: 0 8px 24px rgba(0, 44, 125, 0.08);
    padding: 10px;
  }

  .shot-wrap img {
    width: 100%;
    display: block;
    border-radius: 8px;
  }

  .ssp-name {
    margin-top: 14px;
    color: #2e2e2e;
    font-weight: 600;
    font-size: 14px;
  }
}
</style>



