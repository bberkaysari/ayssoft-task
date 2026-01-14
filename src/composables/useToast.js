/**
 * Toast Bildirim Sistemi
 * - Basit global bildirim sistemi
 * - Otomatik kapanma (3 saniye)
 */
import { ref } from 'vue'

const message = ref('')
const type = ref('info')
const visible = ref(false)

export function useToast() {
  const show = (msg, msgType = 'info', duration = 3000) => {
    message.value = msg
    type.value = msgType
    visible.value = true

    setTimeout(() => {
      visible.value = false
    }, duration)
  }

  const success = (msg) => show(msg, 'success')
  const error = (msg) => show(msg, 'error')
  const warning = (msg) => show(msg, 'warning')
  const info = (msg) => show(msg, 'info')

  return { message, type, visible, success, error, warning, info }
}
