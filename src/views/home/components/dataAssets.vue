<!-- 数据资产 -->
<template>
  <div class="data-assets-page">
    <img src="../../../assets/images/banner-2.png" alt="">
    <div class="data-assets">
      <div class="data-assets-container">
        <div class="title">
          <h2>数据资产</h2>
          <div class="underline"></div>
        </div>

        <div class="content-bg trend-box">
          <div class="container content-wrapper">
            <div class="left-bg">
              <div class="menu-item">
                行业趋势
              </div>
              <div class="more-btn">
                了解详情>
              </div>
            </div>

            <div class="right-content">
              <div class="section-title">
                行业趋势
              </div>
              <div class="section-text">
                &emsp;&emsp;数据要素市场化：随着数字经济进入高质量发展新阶段，数据要素市场正在快速兴起并展现出巨大潜力。国家大数据局联合发展改革委、国资委等部委相继出台《"数据要素×"三年行动计划》等系列政策文件，从顶层设计层面加快推进数据要素市场建设。这些政策不仅对数据资源管理能力升级和数据资产入表等基础性工作提出明确要求，更着重培育数据资产生态体系，推动公共数据资源的高效开发利用，为释放数据要素价值提供了制度保障和实践路径，标志着我国数据要素市场化配置改革进入实质性推进阶段。
              </div>
            </div>
          </div>
        </div>

        <div class="content-bg value-box">
          <div class="container content-wrapper">
            <div class="left-bg">
              <div class="menu-item">
                可信数据空间价值
              </div>
              <div class="more-btn">
                了解详情>
              </div>
            </div>

            <div class="right-content">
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
  </div>
</template>

<script setup lang="ts">

</script>

<style scoped>
.data-assets-page{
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
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .trend-box{
    background-image: url("../../../assets/images/数据资产背景.png");
    background-repeat: no-repeat;
    background-position: left top;
    background-size: 65% auto;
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
    flex-direction: column;
    position: relative;
    z-index: 1;
  }

  .menu-item {
    padding: 15px;
    cursor: pointer;
    font-size: 14px;
    width: 300px;
    background-color: rgba(255, 255, 255, 0.3);
    border-left: 5px solid #EFF2FC;
    color: #fff;
    font-weight: bold;
  }

  .more-btn{
    padding: 15px;
    cursor: pointer;
    font-size: 14px;
    border: 1px solid #fff;
    color: #fff;
    width: 100px;
    text-align: center;
    border-radius: 10px;
    margin-top: 30px;
  }

  .value-box{
    .menu-item {
      background-color: #037FFF;
      border-left: 5px solid #77BFFD;
    }
    .more-btn{
      background-color: #D1E8FF;
      color: #037FFF;
    }
  }

  .right-content {
    flex: 1;
    background-color: #F1F5FB;
    border: 2px solid #ffffff;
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
}
</style>