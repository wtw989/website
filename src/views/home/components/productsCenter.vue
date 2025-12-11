<!-- 产品中心 -->
<template>
  <div class="product-center-page">
    <img src="../../../assets/images/banner-4.png" alt="">

    <div class="agreement-datatype">
      <div class="container">
        <div class="title">
          <h2>硬件产品协议与数据类型</h2>
          <div class="underline"></div>
        </div>

        <div class="agreement-grid">
          <div v-for="(prod, index) in agreementList" :key="index" class="agreement-item">
            <img :src="prod.img" alt="" />
          </div>
        </div>
      </div>
    </div>

    <ProductsAndSoftware />
  </div>
</template>

<script setup lang="ts">
import {ref} from "vue";
import ProductsAndSoftware from './ProductsAndSoftware.vue';

type Agreement = { img: string;};
const agreementList = ref<Agreement[]>([
  {
    img: new URL('../../../assets/images/agreement-1.png', import.meta.url).href,
  },
  {
    img: new URL('../../../assets/images/agreement-2.png', import.meta.url).href,
  },
  {
    img: new URL('../../../assets/images/agreement-3.png', import.meta.url).href,
  },
  {
    img: new URL('../../../assets/images/agreement-4.png', import.meta.url).href,
  }
]);

</script>


<style scoped>
.product-center-page{
  .agreement-datatype {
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

  .underline {
    width: 40px;
    height: 6px;
    border-radius: 5px;
    background-color: #007aff;
    margin: 12px auto 0;
  }

  .agreement-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;
  }

}
</style>