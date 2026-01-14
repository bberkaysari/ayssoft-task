<!--
  Navigasyon Çubuğu
  - Ana navigasyon menüsü
  - Scroll'a göre renk değişimi (siyah -> beyaz)
  - Sepet ve favori sayacı
  - Mobil menü desteği
  - Kullanıcı giriş/çıkış işlemleri
-->
<template>
  <nav 
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled 
        ? 'bg-white/95 backdrop-blur-lg shadow-lg' 
        : 'bg-black/90 backdrop-blur-md'
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Hamburger Menu (Mobil) -->
        <button 
          @click="mobileMenuOpen = !mobileMenuOpen"
          :class="[
            'md:hidden p-2 rounded transition-colors',
            isScrolled 
              ? 'text-gray-600 hover:text-black hover:bg-gray-100' 
              : 'text-gray-300 hover:text-white hover:bg-white/10'
          ]"
        >
          <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Sol Taraf - Scroll Links (Desktop) -->
        <div class="hidden md:flex items-center space-x-1">
          <button 
            @click="scrollToSection('home')"
            :class="[
              'px-4 py-2 text-sm font-medium transition-all duration-200 rounded',
              isScrolled 
                ? 'text-gray-700 hover:text-black hover:bg-gray-100' 
                : 'text-gray-300 hover:text-white hover:bg-white/10'
            ]"
          >
            Ana Sayfa
          </button>
          <button 
            @click="scrollToSection('collection')"
            :class="[
              'px-4 py-2 text-sm font-medium transition-all duration-200 rounded',
              isScrolled 
                ? 'text-gray-700 hover:text-black hover:bg-gray-100' 
                : 'text-gray-300 hover:text-white hover:bg-white/10'
            ]"
          >
            Koleksiyon
          </button>
          <button 
            @click="scrollToSection('about')"
            :class="[
              'px-4 py-2 text-sm font-medium transition-all duration-200 rounded',
              isScrolled 
                ? 'text-gray-700 hover:text-black hover:bg-gray-100' 
                : 'text-gray-300 hover:text-white hover:bg-white/10'
            ]"
          >
            Hakkımızda
          </button>
        </div>

        <!-- Sağ Taraf - Router Links -->
        <div class="flex items-center space-x-2">
          <!-- Favoriler -->
          <RouterLink 
            to="/favorites"
            :class="[
              'p-2 transition-all duration-200 relative group rounded',
              isScrolled 
                ? 'text-gray-600 hover:text-black hover:bg-gray-100' 
                : 'text-gray-300 hover:text-white hover:bg-white/10'
            ]"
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
            :class="[
              'p-2 transition-all duration-200 relative group rounded',
              isScrolled 
                ? 'text-gray-600 hover:text-black hover:bg-gray-100' 
                : 'text-gray-300 hover:text-white hover:bg-white/10'
            ]"
            title="Sepetim"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span v-if="cartStore.itemCount > 0" class="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-medium rounded-full min-w-[16px] h-[16px] flex items-center justify-center px-1">
              {{ cartStore.itemCount }}
            </span>
          </RouterLink>
          
          <div :class="['w-px h-6 mx-2 hidden sm:block', isScrolled ? 'bg-gray-200' : 'bg-gray-700']"></div>
          
          <!-- Giriş Yap / Kullanıcı İkonu -->
          <RouterLink 
            v-if="!authStore.isAuthenticated"
            to="/login"
            :class="[
              'px-4 py-2 text-sm font-thin tracking-[0.12em] transition-colors uppercase',
              isScrolled 
                ? 'text-black hover:text-gray-600' 
                : 'text-white hover:text-gray-300'
            ]"
          >
            Giriş Yap
          </RouterLink>

          <div v-else ref="dropdownRef" class="relative">
            <button 
              @click="showDropdown = !showDropdown"
              :class="[
                'p-2 rounded transition-colors',
                isScrolled 
                  ? 'text-gray-600 hover:text-black hover:bg-gray-100' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              ]"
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

    <!-- Mobil Menü -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div 
        v-if="mobileMenuOpen"
        :class="[
          'md:hidden border-t',
          isScrolled ? 'bg-white border-gray-200' : 'bg-black border-gray-800'
        ]"
      >
        <div class="px-4 py-4 space-y-2">
          <button 
            @click="scrollToSection('home'); mobileMenuOpen = false"
            :class="[
              'block w-full text-left px-4 py-3 text-sm font-medium transition-all duration-200 rounded',
              isScrolled 
                ? 'text-gray-700 hover:text-black hover:bg-gray-100' 
                : 'text-gray-300 hover:text-white hover:bg-white/10'
            ]"
          >
            Ana Sayfa
          </button>
          <button 
            @click="scrollToSection('collection'); mobileMenuOpen = false"
            :class="[
              'block w-full text-left px-4 py-3 text-sm font-medium transition-all duration-200 rounded',
              isScrolled 
                ? 'text-gray-700 hover:text-black hover:bg-gray-100' 
                : 'text-gray-300 hover:text-white hover:bg-white/10'
            ]"
          >
            Koleksiyon
          </button>
          <button 
            @click="scrollToSection('about'); mobileMenuOpen = false"
            :class="[
              'block w-full text-left px-4 py-3 text-sm font-medium transition-all duration-200 rounded',
              isScrolled 
                ? 'text-gray-700 hover:text-black hover:bg-gray-100' 
                : 'text-gray-300 hover:text-white hover:bg-white/10'
            ]"
          >
            Hakkımızda
          </button>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'
import { useToast } from '@/composables/useToast'

const authStore = useAuthStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const router = useRouter()
const route = useRoute()
const { success } = useToast()
const isScrolled = ref(false)
const showDropdown = ref(false)
const dropdownRef = ref(null)
const mobileMenuOpen = ref(false)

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
  success('Çıkış yapıldı')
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
