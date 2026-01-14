<!--
  Admin Giriş Sayfası
  - Admin paneline erişim için giriş formu
  - Default: username='admin', password='123456'
  - Başarılı giriş sonrası dashboard'a yönlendirme
-->
<template>
  <div class="min-h-screen bg-white flex items-center justify-center py-20 px-4">
    <div class="max-w-md w-full">
      <LoginForm 
        title="Admin Panel"
        submit-text="Giriş Yap"
        :fields="loginFields"
        :error="error"
        footer-text="← Siteye Dön"
        footer-link="/"
        @submit="handleLogin"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminStore } from '@/stores/admin'
import LoginForm from '@/components/LoginForm.vue'

const router = useRouter()
const adminStore = useAdminStore()

const error = ref('')

const loginFields = [
  {
    name: 'username',
    label: 'Kullanıcı Adı',
    type: 'text',
    placeholder: 'admin'
  },
  {
    name: 'password',
    label: 'Şifre',
    type: 'password',
    placeholder: '••••••••'
  }
]

const handleLogin = (formData) => {
  error.value = ''
  
  const success = adminStore.adminLogin(formData.username, formData.password)
  
  if (success) {
    router.push('/admin/dashboard')
  } else {
    error.value = 'Kullanıcı adı veya şifre hatalı'
  }
}
</script>
