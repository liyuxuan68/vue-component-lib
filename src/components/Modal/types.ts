export interface ModalProps {
  title?: string
  width?: string | number
  closable?: boolean
  maskClosable?: boolean
  destroyOnClose?: boolean
  centered?: boolean
  zIndex?: number
  showFooter?: boolean
  confirmText?: string
  cancelText?: string
  confirmLoading?: boolean
  closeOnEsc?: boolean
}

export interface ModalEmits {
  open: []
  close: []
  confirm: []
  cancel: []
}
