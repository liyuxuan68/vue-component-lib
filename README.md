# vue-component-lib

基于 **Vue 3 + Vite + TypeScript** 的组件库模版，内置弹窗组件 `VModal`，支持 **ES / CJS / UMD** 三种产物与 **Babel 语法降级**（不含 polyfill）。

> 本仓库为「可复制的组件库脚手架」，发布前请将 `package.json` 中的 `name`、`private` 等改为实际包信息。

---

## 特性

- 库模式打包：`dist/es`、`dist/lib`、`dist/umd`、`dist/style`
- 双模式使用：`app.use()` 全量注册 + `import { Modal }` 按需引入
- TypeScript 类型：构建时由 `vite-plugin-dts` 生成至 `dist/es`
- 语法降级：`browserslist` + `@babel/preset-env`，面向 Chrome 64+ 等（**不支持 IE11**）
- Demo 独立配置：源码在 `demo/`，产物在根目录 `dist-demo/`

---

## 目录结构

```
vue-component-lib/
├── vite.config.js          # 组件库打包（ES / CJS / UMD + dts + babel）
├── vite.demo.config.ts     # Demo 开发 / 构建
├── babel.config.cjs        # 语法降级（不注入 core-js）
├── tsconfig.json
├── env.d.ts
├── package.json
├── public/                 # 静态资源（Demo 使用）
├── src/                    # 组件库源码
│   ├── index.ts            # 入口：export、install、default
│   └── components/
│       └── Modal/
├── demo/                   # 本地示例（仅源码）
├── dist/                   # 库构建产物（npm publish）
└── dist-demo/              # Demo 构建产物
```

---

## 快速开始

### 安装依赖

```bash
npm install
```

### 本地开发 Demo

```bash
npm run dev
```

浏览器访问终端提示的地址，可调试 `VModal` 等组件。

### 构建

```bash
# 类型检查 + 组件库打包 → dist/
npm run build

# 仅 Demo 打包 → dist-demo/
npm run build:demo

# 仅类型检查
npm run typecheck

# 预览 Demo 构建结果
npm run preview
```

---

## 使用方式

### 安装（发布后）

```bash
npm install vue-component-lib
```

需同时安装 peer 依赖 `vue@^3.5.0`。

### 引入样式

```ts
import 'vue-component-lib/style.css'
```

### 全量注册

```ts
import { createApp } from 'vue'
import Lib from 'vue-component-lib'
import 'vue-component-lib/style.css'

const app = createApp(App)
app.use(Lib)
app.mount('#app')
```

```vue
<template>
  <VModal v-model="visible" title="提示">内容</VModal>
</template>
```

### 按需引入

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Modal } from 'vue-component-lib'
import 'vue-component-lib/style.css'

const visible = ref(false)
</script>

<template>
  <Modal v-model="visible" title="提示">内容</Modal>
</template>
```

---

## UMD（CDN）

适用于通过 `<script>` 直接引用的场景。**需先引入 Vue 3**，再引入本库；polyfill 由页面自行处理。

```html
<link rel="stylesheet" href="https://unpkg.com/vue-component-lib@版本/dist/style/index.css" />
<script src="https://unpkg.com/vue@3/dist/vue.global.prod.js"></script>
<script src="https://unpkg.com/vue-component-lib@版本/dist/umd/index.umd.cjs"></script>
<script>
  const { createApp } = Vue
  const { install } = VueComponentLib

  createApp({ /* ... */ }).use({ install }).mount('#app')
</script>
```

全局变量名与 `vite.config.js` 中 `lib.name` 一致，默认为 **`VueComponentLib`**。

---

## 构建产物说明

| 路径 | 格式 | 用途 |
|------|------|------|
| `dist/es/index.js` | ESM | `import`、现代打包工具 |
| `dist/es/index.d.ts` | 类型 | TypeScript 类型入口 |
| `dist/lib/index.cjs` | CommonJS | `require` |
| `dist/umd/index.umd.cjs` | UMD | CDN、`<script>` |
| `dist/style/index.css` | 样式 | 组件样式 |

`package.json` 字段对应关系：

- `module` → `dist/es/index.js`
- `main` → `dist/lib/index.cjs`
- `types` → `dist/es/index.d.ts`
- `unpkg` / `jsdelivr` → `dist/umd/index.umd.cjs`

---

## 组件 API

### VModal / Modal

弹窗组件，支持 `v-model` 控制显示隐藏。

#### Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modelValue` / `v-model` | `boolean` | `false` | 是否显示 |
| `title` | `string` | `''` | 标题 |
| `width` | `string \| number` | `520` | 宽度（数字单位 px） |
| `closable` | `boolean` | `true` | 是否显示右上角关闭按钮 |
| `maskClosable` | `boolean` | `true` | 点击遮罩是否关闭 |
| `destroyOnClose` | `boolean` | `false` | 关闭后是否销毁内容 |
| `centered` | `boolean` | `true` | 是否垂直居中 |
| `zIndex` | `number` | `1000` | 层级 |
| `showFooter` | `boolean` | `true` | 是否显示底部 |
| `confirmText` | `string` | `'确定'` | 确认按钮文案 |
| `cancelText` | `string` | `'取消'` | 取消按钮文案 |
| `confirmLoading` | `boolean` | `false` | 确认按钮 loading |
| `closeOnEsc` | `boolean` | `true` | 按 ESC 是否关闭 |

#### Events

| 事件 | 说明 |
|------|------|
| `update:modelValue` | `v-model` 更新 |
| `open` | 打开时 |
| `close` | 关闭时 |
| `confirm` | 点击确认 |
| `cancel` | 点击取消 |

#### Slots

| 插槽 | 说明 |
|------|------|
| `default` | 内容区 |
| `header` | 自定义头部 |
| `footer` | 自定义底部（会覆盖默认按钮） |

#### 示例

```vue
<VModal
  v-model="visible"
  title="删除确认"
  :confirm-loading="loading"
  @confirm="handleConfirm"
  @cancel="visible = false"
>
  <p>确定要删除吗？</p>
</VModal>
```

---

## 浏览器兼容

通过 `package.json` 的 `browserslist` 配置目标环境，构建时用 Babel 做**语法降级**：

- Chrome ≥ 64、Firefox ≥ 67、Safari ≥ 12、Edge ≥ 79 等
- **不支持 IE11**（Vue 3 限制）

**说明**：本库**不包含** `core-js` 等 polyfill。若目标环境缺少某些 API（如 `Promise.finally`），请在业务项目中配置 `@babel/preset-env` + `core-js`，或在 UMD 页面单独引入 polyfill。

---

## 发布到 npm

1. 修改 `package.json`：`name`、`version`，去掉 `"private": true`
2. 执行 `npm run build`
3. `npm publish`（scoped 包：`npm publish --access public`）

仅 `files` 中的 `dist` 会被发布，不包含 `demo/`、`src/`。

---

## 新增组件

1. 在 `src/components/` 下新建目录，例如 `Button/`：
   - `index.vue`（`defineOptions({ name: 'VButton' })`）
   - `types.ts`（可选）
   - `index.scss`（可选）
2. 在 `src/index.ts` 中：
   - `import` 并 `export { Button }`
   - 加入 `components` 数组
   - 在 `export default` 中挂上
3. 在 `demo/App.vue` 增加示例
4. `npm run build` 验证

全局注册名由组件内 `defineOptions({ name })` 决定，`install` 使用 `comp.name`，勿在 `index.ts` 写死字符串。

---

## 配置说明

### `vite.config.js`（库）

- `lib.formats`：`es` / `cjs` / `umd`
- `lib.name`：UMD 全局变量名
- `rollupOptions.external`：`vue` 不打包进库
- `@rollup/plugin-babel`：按 `browserslist` 降级语法

### `vite.demo.config.ts`（Demo）

- `root`：`demo/` 目录
- `build.outDir`：根目录 `dist-demo/`
- `resolve.alias['@']`：指向 `src/`

### `tsconfig.json`

- `noEmit: true`：不在 `src/` 生成编译文件，类型由 `vite-plugin-dts` 输出到 `dist/es`

---

## 脚本一览

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动 Demo 开发服务器 |
| `npm run build` | 类型检查 + 打包组件库 |
| `npm run build:demo` | 打包 Demo 到 `dist-demo/` |
| `npm run typecheck` | 仅运行 `vue-tsc` |
| `npm run preview` | 预览 `dist-demo/` |

---

## License

MIT（可按项目需要修改）
