import type { App, Plugin } from 'vue'
import Modal from './components/Modal/index.vue'

export { Modal }
export type { ModalProps, ModalEmits } from './components/Modal/types'

const components = [Modal]

export const install: Plugin = (app: App) => {
  components.forEach((comp) => {
    app.component(comp.name ?? 'VModal', comp)
  })
}

export default {
  install,
  Modal,
}
