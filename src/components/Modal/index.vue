<script setup lang="ts">
import { computed, onUnmounted, ref, useSlots, watch } from 'vue'
import type { ModalEmits, ModalProps } from './types'

defineOptions({ name: 'VModal' })

const visible = defineModel<boolean>({ default: false })

const props = withDefaults(defineProps<ModalProps>(), {
  title: '',
  width: 520,
  closable: true,
  maskClosable: true,
  destroyOnClose: false,
  centered: true,
  zIndex: 1000,
  showFooter: true,
  confirmText: '确定',
  cancelText: '取消',
  confirmLoading: false,
  closeOnEsc: true,
})

const emit = defineEmits<ModalEmits>()
const slots = useSlots()

const rendered = ref(visible.value)

const modalStyle = computed(() => ({
  '--v-modal-width':
    typeof props.width === 'number' ? `${props.width}px` : props.width,
}))

const showHeader = computed(
  () => Boolean(props.title) || Boolean(slots.header) || props.closable,
)

let bodyOverflow = ''

const lockBodyScroll = () => {
  bodyOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
}

const unlockBodyScroll = () => {
  document.body.style.overflow = bodyOverflow
}

const close = () => {
  if (!visible.value) return
  visible.value = false
  emit('close')
}

const onMaskClick = () => {
  if (props.maskClosable) close()
}

const onConfirm = () => {
  emit('confirm')
}

const onCancel = () => {
  emit('cancel')
  close()
}

const onAfterLeave = () => {
  if (!visible.value && props.destroyOnClose) {
    rendered.value = false
  }
  unlockBodyScroll()
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && visible.value && props.closeOnEsc) {
    close()
  }
}

watch(
  visible,
  (value, oldValue) => {
    if (value) {
      rendered.value = true
      lockBodyScroll()
      document.addEventListener('keydown', onKeydown)
      if (!oldValue) emit('open')
    } else {
      document.removeEventListener('keydown', onKeydown)
    }
  },
  { immediate: true },
)

onUnmounted(() => {
  document.removeEventListener('keydown', onKeydown)
  unlockBodyScroll()
})
</script>

<template>
  <Teleport to="body">
    <Transition name="v-modal-fade" @after-leave="onAfterLeave">
      <div
        v-if="visible"
        class="v-modal-root"
        :style="{ zIndex: props.zIndex }"
      >
        <div class="v-modal-mask" @click="onMaskClick" />

        <div
          class="v-modal-wrap"
          :class="{ 'is-centered': props.centered }"
          @click.self="onMaskClick"
        >
          <Transition name="v-modal-zoom" appear>
            <div
              v-if="rendered"
              class="v-modal"
              :style="modalStyle"
              role="dialog"
              aria-modal="true"
              :aria-label="props.title || '对话框'"
              @click.stop
            >
              <header v-if="showHeader" class="v-modal-header">
                <slot name="header">
                  <h2 v-if="props.title" class="v-modal-title">
                    {{ props.title }}
                  </h2>
                  <span v-else />
                </slot>

                <button
                  v-if="props.closable"
                  type="button"
                  class="v-modal-close"
                  aria-label="关闭"
                  @click="close"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </header>

              <div class="v-modal-body">
                <slot />
              </div>

              <footer v-if="props.showFooter" class="v-modal-footer">
                <slot name="footer">
                  <button
                    type="button"
                    class="v-modal-btn v-modal-btn--default"
                    @click="onCancel"
                  >
                    {{ props.cancelText }}
                  </button>
                  <button
                    type="button"
                    class="v-modal-btn v-modal-btn--primary"
                    :disabled="props.confirmLoading"
                    @click="onConfirm"
                  >
                    {{ props.confirmText }}
                  </button>
                </slot>
              </footer>
            </div>
          </Transition>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss" src="./index.scss"></style>
