import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import store from "@/store/index";
import "@/assets/base/Tailwind.css";
import "@/assets/base/base.css";
import { router } from "@/router";
import Antd from "ant-design-vue";
import "ant-design-vue/dist/reset.css";
import AdaptiveContainer from "@/components/AdaptiveContainer/index.vue";
import DataVVue3 from "@kjgl77/datav-vue3";
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

const app = createApp(App);
app.use(DataVVue3);
app.use(ElementPlus);
app.component("AdaptiveContainer", AdaptiveContainer);
app.use(store).use(router).use(Antd).mount("#app");
