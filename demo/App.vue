<script setup lang="ts">
import { ref } from 'vue'

const visible = ref(false)
const confirmLoading = ref(false)

const onConfirm = () => {
  confirmLoading.value = true
  setTimeout(() => {
    confirmLoading.value = false
    visible.value = false
  }, 800)
}
</script>

<template>
  <main class="demo">
    <h1>VModal 示例</h1>
    <p>点击下方按钮打开弹窗，支持遮罩关闭、ESC 关闭、确认加载态。</p>

    <button type="button" class="demo-open" @click="visible = true">
      打开弹窗
    </button>

    <VModal
      v-model="visible"
      title="提示"
      :confirm-loading="confirmLoading"
      @confirm="onConfirm"
    >
      <p>这是一段弹窗内容，可以放置表单、说明文字等任意内容。</p>
    </VModal>
  </main>
</template>

<style scoped>
.demo {
  min-height: 100vh;
  padding: 48px 24px;
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    sans-serif;
  color: #0f172a;
  background: #f8fafc;
}

.demo h1 {
  margin: 0 0 8px;
  font-size: 28px;
}

.demo p {
  margin: 0 0 24px;
  color: #64748b;
}

.demo-open {
  height: 40px;
  padding: 0 20px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: #fff;
  font-size: 14px;
  cursor: pointer;
}

.demo-open:hover {
  background: #1d4ed8;
}
</style>
