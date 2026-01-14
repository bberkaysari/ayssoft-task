<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const handleLogout = () => {
  authStore.logout()
  router.push('/')
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-20 px-4">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-4xl font-bold text-gray-900 mb-8">Profilim</h1>
      
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Profil Menüsü -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-lg shadow-md p-6">
            <div class="flex flex-col items-center mb-6">
              <div class="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full mb-4"></div>
              <h2 class="text-xl font-semibold">Kullanıcı Adı</h2>
              <p class="text-sm text-gray-600">user@example.com</p>
            </div>
            <nav class="space-y-2">
              <button class="w-full text-left px-4 py-2 rounded hover:bg-gray-100 transition">
                Hesap Bilgileri
              </button>
              <button class="w-full text-left px-4 py-2 rounded hover:bg-gray-100 transition">
                Siparişlerim
              </button>
              <button class="w-full text-left px-4 py-2 rounded hover:bg-gray-100 transition">
                Adreslerim
              </button>
              <button class="w-full text-left px-4 py-2 rounded hover:bg-gray-100 transition">
                Ayarlar
              </button>
              <button 
                @click="handleLogout"
                class="w-full text-left px-4 py-2 rounded hover:bg-red-50 text-red-600 transition"
              >
                Çıkış Yap
              </button>
            </nav>
          </div>
        </div>

        <!-- Profil İçeriği -->
        <div class="lg:col-span-2">
          <div class="bg-white rounded-lg shadow-md p-6">
            <h2 class="text-2xl font-bold mb-6">Hesap Bilgileri</h2>
            <form class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Ad Soyad</label>
                <input type="text" class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" value="Kullanıcı Adı">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">E-posta</label>
                <input type="email" class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" value="user@example.com">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Telefon</label>
                <input type="tel" class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" value="+90 555 123 45 67">
              </div>
              <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition">
                Kaydet
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
