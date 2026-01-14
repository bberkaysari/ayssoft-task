<template>
  <nav 
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ',
      isScrolled 
        ? 'bg-gray/20 backdrop-blur-lg shadow-lg' 
        : 'bg-gray/80 backdrop-blur-md border-transparent'
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Sol Taraf - Scroll Links -->
        <div class="flex items-center space-x-1">
          <button 
            @click="scrollToSection('home')"
            class="px-4 py-2 text-sm font-medium text-gray-700 hover:text-black hover:bg-gray-50 transition-all duration-200 rounded"
          >
            Ana Sayfa
          </button>
          <button 
            @click="scrollToSection('collection')"
            class="px-4 py-2 text-sm font-medium text-gray-700 hover:text-black hover:bg-gray-50 transition-all duration-200 rounded"
          >
            Koleksiyon
          </button>
          <button 
            @click="scrollToSection('about')"
            class="px-4 py-2 text-sm font-medium text-gray-700 hover:text-black hover:bg-gray-50 transition-all duration-200 rounded"
          >
            Hakkımızda
          </button>
        </div>

        <!-- Sağ Taraf - Router Links -->
        <div class="flex items-center space-x-2">
          <!-- Favoriler -->
          <RouterLink 
            to="/favorites"
            class="p-2 text-gray-600 hover:text-black hover:bg-gray-50 transition-all duration-200 relative group rounded"
            title="Favorilerim"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span v-if="favoritesStore.count > 0" class="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-medium rounded-full min-w-[16px] h-[16px] flex items-center justify-center px-1">
              {{ favoritesStore.count }}
            </span>
          </RouterLink>
          
          <!-- Sepet -->
          <RouterLink 
            to="/cart"
            class="p-2 text-gray-600 hover:text-black hover:bg-gray-50 transition-all duration-200 relative group rounded"
            title="Sepetim"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span v-if="cartStore.itemCount > 0" class="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-medium rounded-full min-w-[16px] h-[16px] flex items-center justify-center px-1">
              {{ cartStore.itemCount }}
            </span>
          </RouterLink>
          
          <div class="w-px h-6 bg-gray-200 mx-2"></div>
          
          <!-- Giriş Yap / Kullanıcı İkonu -->
          <RouterLink 
            v-if="!authStore.isAuthenticated"
            to="/login"
            class="px-4 py-2 text-sm font-thin tracking-[0.12em] text-black hover:text-gray-600 transition-colors uppercase"
          >
            Giriş Yap
          </RouterLink>

          <div v-else ref="dropdownRef" class="relative">
            <button 
              @click="showDropdown = !showDropdown"
              class="p-2 text-gray-600 hover:text-black hover:bg-white rounded transition-colors"
              title="Hesap"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>

            <!-- Dropdown Menu -->
            <div 
              v-if="showDropdown"
              class="absolute right-0 mt-3 w-64 bg-black shadow-2xl z-50"
            >
              <div class="py-6 px-6">
                <p class="text-xs font-thin tracking-[0.25em] text-gray-400 uppercase mb-3">Hesap</p>
                <p class="text-sm font-extralight text-white mb-8 tracking-wide">{{ authStore.user?.name }}</p>
                
                <button 
                  @click="handleLogout"
                  class="w-full text-left py-3 text-xs font-thin tracking-[0.2em] text-white hover:text-gray-300 transition-colors uppercase border-t border-gray-800"
                >
                  Çıkış Yap
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'

const authStore = useAuthStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const router = useRouter()
const route = useRoute()
const isScrolled = ref(false)
const showDropdown = ref(false)
const dropdownRef = ref(null)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

const handleClickOutside = (event) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target)) {
    showDropdown.value = false
  }
}

const scrollToSection = async (sectionId) => {
  // Eğer ana sayfada değilsek, önce ana sayfaya git
  if (route.path !== '/') {
    await router.push('/')
    // Router geçişi tamamlandıktan sonra scroll yap
    setTimeout(() => {
      performScroll(sectionId)
    }, 100)
  } else {
    performScroll(sectionId)
  }
}

const performScroll = (sectionId) => {
  const element = document.getElementById(sectionId)
  if (element) {
    const offset = 80
    const elementPosition = element.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.pageYOffset - offset

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    })
  }
}

const handleLogout = () => {
  authStore.logout()
  showDropdown.value = false
  router.push('/')
}

onMounted(() => {
  authStore.checkAuth()
  window.addEventListener('scroll', handleScroll)
  document.addEventListener('click', handleClickOutside)
  
  // Sayfa yüklendiğinde hash varsa scroll yap
  if (window.location.hash) {
    const sectionId = window.location.hash.substring(1)
    setTimeout(() => {
      performScroll(sectionId)
    }, 300)
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('click', handleClickOutside)
})
</script>
