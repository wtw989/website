import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";
import eslint from "vite-plugin-eslint"; // 新增
import postcsspxtoviewport from "postcss-px-to-viewport";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue(), eslint()],
  // 设置@路径
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // vite 相关配置
  server: {
    port: 80,
    host: true,
    open: true,
    proxy: {
      "/dev-api": {
        target: "http://localhost:8080",
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/dev-api/, ""),
      },
    },
  },
  build: {
    outDir: "dist", // 输出路径，默认为 dist
    assetsDir: "assets", // 静态资源文件夹名
    assetsInlineLimit: 4096, // 小于此大小的导入或引用资源将内联为 base64 编码，以减少 HTTP 请求
    cssCodeSplit: true, // 启用/禁用 CSS 代码拆分
    sourcemap: false, // 构建后是否生成 source map 文件
    rollupOptions: {
      // Rollup 打包配置
      // input: '/path/to/your/entry/main.js', // 自定义入口文件
      output: {
        // 输出配置
        chunkFileNames: "js/[name]-[hash].js",
        entryFileNames: "js/[name]-[hash].js",
        assetFileNames: "[ext]/[name]-[hash].[ext]",
      },
      external: [], // 排除打包的外部依赖
      plugins: [], // Rollup 插件配置
    },
    terserOptions: {
      // Terser 压缩配置
      compress: {
        // 打包时去除所有console与debugger
        drop_console: true,
        drop_debugger: true,
      },
    },
    manifest: true, // 是否生成 asset manifest 文件
    minify: "terser", // 指定压缩器，默认为 terser，可设为 'esbuild'
    // 更多配置...
  },
  css: {
    postcss: {
      plugins: [
        tailwindcss(),
        autoprefixer(),
        postcsspxtoviewport({
          unitToConvert: "px", // 要转化的单位
          viewportWidth: 1920, // UI设计稿的宽度，如果你的设计稿是375就改成375
          viewportHeight: 1080,
          unitPrecision: 6, // 转换后的精度，即小数点位数
          propList: ["*"], // 指定转换的css属性的单位，*代表全部css属性的单位都进行转换
          viewportUnit: "vw", // 指定需要转换成的视窗单位，默认vw
          fontViewportUnit: "vw", // 指定字体需要转换成的视窗单位，默认vw
          selectorBlackList: ["ignore-"], // 指定不转换为视窗单位的类名，
          minPixelValue: 1, // 默认值1，小于或等于1px则不进行转换
          mediaQuery: true, // 是否在媒体查询的css代码中也进行转换，默认false
          replace: true, // 是否转换后直接更换属性值
          exclude: [/node_modules/], // 设置忽略文件，用正则做目录名匹配
          landscape: false, // 是否处理横屏情况
        }),
      ],
    },
  },
});
