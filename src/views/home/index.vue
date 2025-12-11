<template>
  <div class="main">
    <div class="header">
      <div class="header-container container">
        <img src="../../assets/images/logo.png" alt="">
        <div class="menu-box">
          <el-menu
              :default-active="activeIndex"
              class="menu-list"
              mode="horizontal"
              :ellipsis="false"
              @select="handleSelect"
              @mouseleave="handleMenuLeave"
          >
            <el-menu-item index="/home" @mouseenter="hideMenuContent">首页</el-menu-item>
            <el-menu-item v-for="(item, index) in menuList" :key="item.name" :index="item.index" @mouseenter="showMenuContentFunc(index)">{{ item.name }}</el-menu-item>
          </el-menu>
        </div>
        <div class="contract"><img src="../../assets/images/电话.png" alt="">191-5624-5214</div>
      </div>
      <div
          v-if="showMenuContent"
          class="menu-content"
          @mouseenter="clearHideTimer"
          @mouseleave="hideMenuContent"
      >
        <div class="sub-menu-container container">
          <div class="left-section">
            <img :src="getIconPath(menuList[activeNum].name)" alt="" class="icon">
            <div class="title">{{menuList[activeNum].name}}</div>
            <div class="description">在行业中沉淀多年，拥有丰富的实践经验，提供多种领域的优秀解决方案。</div>
          </div>

          <div class="right-section">
            <div v-for="(item, index) in menuList[activeNum].content" :key="index" class="column">
              <div v-if="item.title" class="column-title">{{item.title}}</div>
              <div class="column-list">
                <div
                    v-for="child in item.children"
                    :key="child.name"
                    class="column-list-item"
                    :class="{ highlight: isHighlighted(child) }"
                    @mouseenter="setHighlighted(child)"
                    @mouseleave="clearHighlighted"
                >
                  <div class="column-name">
                    <span class="bullet"></span>
                    {{child.name}}
                  </div>
                  <div v-if="child.introduction" class="introduction">{{child.introduction}}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="content">
      <router-view></router-view>
    </div>

    <div class="footer">
      <div class="footer-container container">
        <div class="footer-content">
          <div class="footer-column navigation">
            <h4>导航</h4>
            <ul>
              <li @click="handleSelect('/home', true)">首页</li>
              <li v-for="item in menuList" :key="item.name" @click="handleSelect(item.index,  true)">{{item.name}}</li>
            </ul>
          </div>

          <div class="footer-column contact">
            <h4>联系方式</h4>
            <ul>
              <li>
                <img src="../../assets/images/联系.png" alt="">
                联系我们
              </li>
              <li><span class="col-a">固话咨询：028-65262417</span> </li>
              <li><span class="col-a">陈经理：19156245214</span></li>
              <li>
                <img src="../../assets/images/邮箱.png" alt="">
                联系邮箱
              </li>
              <li><span class="col-a">tianguixing@qq.com</span></li>
              <li>
                <img src="../../assets/images/公司地址.png" alt="">
                公司地址
              </li>
              <li><span class="col-a">四川省成都市武侯区龙湖时代天街B栋32楼407</span></li>
            </ul>
          </div>

          <div class="footer-column follow">
            <div>
              <h4>关注我们</h4>
              <img src="../../assets/images/二维码.png" alt="微信公众号二维码" class="qrcode">
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <p>
            Copyright © 2025 天贵星官网 <a href="#">蜀ICP备XXX号-X</a>
            <a href="#">电子营业执照</a>
            <a href="#">川公网安备 110102</a>
            <a href="#">服务许可证</a>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {onMounted, ref} from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

const menuList = ref( [
  {
    name: '解决方案',
    index: '/solution',
    content: [{
      title: '',
      children: [
        { name: '智慧园区解决方案', introduction: '智慧园区' },
        { name: '智慧医疗解决方案', introduction: '智慧医疗' },
        { name: '智慧教育解决方案', introduction: '智慧教育' },
        { name: '智慧农业解决方案', introduction: '智慧农业' },
        { name: '智慧文旅解决方案', introduction: '智慧文旅' },
        { name: '城市生命线解决方案', introduction: '城市生命线' },
        { name: '应急指挥解决方案', introduction: '应急指挥' }
      ]
    }]
  },
  {
    name: '数据资产',
    index: '/dataAssets',
    content: [
      {
        title: '行业趋势',
        children: [
          { name: '数据要素市场化' },
          { name: '数据政策驱动' },
          { name: '数据安全挑战' }
        ]
      },
      {
        title: '可信数据空间价值',
        children: [
          { name: '平台定位' },
          { name: '核心价值' },
          { name: '产品与服务' },
          { name: '产品核心功能' }
        ]
      }
    ]
  },
  {
    name: '数据化转型',
    index: '/digitalTransformation',
    content: [
      {
        title: '政策动态',
        children: [
          { name: '专项资金扶持' },
          { name: '标杆示范激励' },
          { name: '目标规划' }
        ]
      },
      {
        title: '产品资源池',
        children: [
          { name: '制造业智慧工厂架构' },
          { name: '中小企业通用转型框架' },
          { name: '建材行业转型架构' }
        ]
      },
      {
        title: '解决方案',
        children: [
          { name: '中小企业数字化解决方案' }
        ]
      },
      {
        title: '数字化诊断',
        children: [
          { name: '数字化基础' },
          { name: '数字化管理' },
          { name: '数字化成效' }
        ]
      },
      {
        title: '数转案例',
        children: [
          { name: '医药行业智能工厂案例' }
        ]
      }
    ]
  },
  {
    name: '产品中心',
    index: '/productsCenter',
    content: [
      {
        title: '硬件产品',
        children: [
          { name: '能耗采集网关' },
          { name: '8通道IO采集网关' },
          { name: '4通道IO采集网关' },
          { name: '三网口协议采集网关' },
          { name: '双网口协议采集网关' }
        ]
      },
      {
        title: '软件产品',
        children: [
          { name: 'CRM系统' },
          { name: '事件智能管理系统' }
        ]
      }
    ]
  },
  {
    name: '工业云平台',
    index: '/industrialCloudPlatform',
    content: [
      {
        title: '硬件产品',
        children: [
          { name: '综合安防管理平台' },
        ]
      }
    ]
  },
  {
    name: '关于我们',
    index: '/aboutUs',
    content: [
      {
        title: '',
        children: [
          { name: '公司介绍' },
          { name: '联系我们' }
        ]
      }
    ]
  }
])
const activeIndex = ref('/home')
const activeNum = ref(0)
const showMenuContent = ref(false)
let hideTimer = null

const highlightedItem = ref(null)

const setHighlighted = (item) => {
  highlightedItem.value = item
}

const clearHighlighted = () => {
  highlightedItem.value = null
}

const isHighlighted = (item) => {
  return highlightedItem.value === item
}

const handleSelect = (key, changeMenuActive = false) => {
  router.push(key)
  if (changeMenuActive){
    activeIndex.value = key;
  }
  if (key !== '/home'){
    activeNum.value = menuList.value.findIndex(item => item.index === key)
  }
}

const getIconPath = (iconName) => {
  return new URL(`../../assets/images/${iconName}.png`, import.meta.url).href;
};

const showMenuContentFunc = (key) => {
  activeNum.value = key;
  if (hideTimer) {
    clearTimeout(hideTimer)
    hideTimer = null
  }
  showMenuContent.value = true
}

const hideMenuContent = () => {
  hideTimer = setTimeout(() => {
    showMenuContent.value = false
    hideTimer = null
  }, 200)
}

const clearHideTimer = () => {
  if (hideTimer) {
    clearTimeout(hideTimer)
    hideTimer = null
  }
}

const handleMenuLeave = (event) => {
  const relatedTarget = event.relatedTarget
  const menuContent = document.querySelector('.menu-content')

  if (!menuContent || !menuContent.contains(relatedTarget)) {
    hideMenuContent()
  }
}

onMounted(() => {
  if (router.currentRoute.value.path !== '/home') {
    router.push('/home')
  }
})

</script>

<style scoped>
.main {
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.header {
  height: 60px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(to right, #EEF6FD, #F4F7FF 50%);
  position: relative;

  img{
    width: 100px;
  }

  .contract{
    min-width: 155px;
    display: flex;
    font-size: 14px;
    align-items: center;
    background: #E7EEFE;
    padding: 6px 15px;
    border-radius: 20px;
    img{
      width: 20px;
      margin-right: 10px;
    }
  }
}

.header-container{
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.menu-box{
  margin: 0 20px;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

:deep(.el-menu-item){
  font-size: 16px;
}

.menu-list {
  height: 60px;
  background: transparent !important;
  border-bottom: 0 !important;
}

.menu-list :deep(.is-active) {
  color: #fff !important;
  background: #037FFF !important;
}

.menu-content {
  position: absolute;
  top: 60px;
  left: 0;
  background: #ffffff;
  width: 100%;
  padding: 30px;
  border: 1px solid #C5DAE4;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index:9999999;
}

.sub-menu-container{
  padding: 0 50px;
}

.sub-menu-container {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 0 50px;
  gap: 40px;
}

.left-section {
  width: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-right: 1px solid #ccc;
  padding: 0 20px;
}

.left-section .icon {
  width: 40px;
  height: 40px;
  margin-bottom: 20px;
}

.left-section .title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
}

.left-section .description {
  font-size: 14px;
  color: #666;
  line-height: 1.5;
  text-align: left;
}

.right-section {
  flex: 1;
}

.column{
  margin-bottom: 10px;
}

.column-title {
  font-size: 14px;
  color: #037FFF;
  margin-bottom: 10px;
  font-weight: 500;
}

.column-list{
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.column-list-item {
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: bold;
  color: #333;
  padding: 10px;
  cursor: pointer;
}

.column-name{
  display: flex;
  align-items: center;
}

.bullet {
  background: #037FFF;
  width: 8px;
  height: 8px;
  border-radius: 4px;
  margin-right: 8px;
}

.introduction{
  font-size: 14px;
  font-weight: normal;
  color: #666;
  padding: 10px 10px 0 18px;
}

.highlight {
  background-color: #EFF4FE;
  color: #037FFF;
  border-radius: 4px;
}


.footer {
  background-color: #121212;
  color: #fff;
  padding: 40px 0 10px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.footer-container {
  /* 使用全局响应式 container 样式 */
}

.footer-content {
  display: flex;
  justify-content: space-between;
  gap: 40px;
  margin-bottom: 30px;
}

.footer-column {
  flex: 1;
}

.footer-column h4 {
  font-size: 14px;
  margin-bottom: 20px;
  color: #fff;
}

.footer-column ul {
  list-style: none;
  padding: 0;
}

.footer-column li {
  font-size: 14px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
}

.footer-column li img{
  width: 15px;
  margin-right: 5px;
}

.navigation li {
  cursor: pointer;
  color: #aaa;
  text-decoration: none;
  transition: color 0.3s;
}

.navigation li:hover {
  color: #037FFF;
}

.col-a{
  color: #aaa;
}

.qrcode {
  width: 100px;
  height: 100px;
  margin-top: 10px;
}

.follow{
  display: flex;
  flex-direction: column;
  align-items: center;
}

.footer-bottom {
  border-top: 1px solid #333;
  padding-top: 20px;
  text-align: center;
  font-size: 12px;
  color: #999;
}

.footer-bottom a {
  color: #999;
  margin: 0 10px;
  text-decoration: none;
}
</style>
