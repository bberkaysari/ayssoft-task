<!--
  Giriş ve Kayıt Sayfası
  - Kullanıcı girişi ve kayıt formu
  - Giriş/Kayıt arası geçiş
  - Başarılı işlem sonrası toast bildirimi
-->
<template>
  <div class="min-h-screen bg-white flex items-center justify-center py-20 px-4">
    <div class="max-w-md w-full">
      <LoginForm 
        :title="isLogin ? 'Giriş Yap' : 'Kayıt Ol'"
        :submit-text="isLogin ? 'Giriş Yap' : 'Kayıt Ol'"
        :fields="currentFields"
        :footer-text="isLogin ? 'Hesabınız yok mu? Kayıt olun' : 'Zaten hesabınız var mı? Giriş yapın'"
        @submit="handleSubmit"
        @footer-click="isLogin = !isLogin"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/composables/useToast'
import LoginForm from '@/components/LoginForm.vue'

const router = useRouter()
const authStore = useAuthStore()
const { success } = useToast()
const isLogin = ref(true)

const baseFields = [
  { name: 'email', label: 'E-posta', type: 'email', placeholder: 'ornek@email.com' },
  { name: 'password', label: 'Şifre', type: 'password', placeholder: '••••••••' }
]

const currentFields = computed(() => 
  isLogin.value ? baseFields : [
    { name: 'name', label: 'Ad Soyad', type: 'text', placeholder: 'Adınız Soyadınız' },
    ...baseFields
  ]
)

const handleSubmit = ({ email, name }) => {
  const user = { name: name || email.split('@')[0], email }
  isLogin.value ? authStore.login(user) : authStore.register(user)
  success(isLogin.value ? 'Giriş yapıldı' : 'Kayıt oluşturuldu')
  router.push('/')
}
</script>
