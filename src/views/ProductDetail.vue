<!--
  Ürün Detay Sayfası
  - Tek bir ürünün detaylı bilgileri
  - Ürün görselleri galerisi
  - Sepete ekle ve favorilere ekle işlemleri
  - API'den ürün ID'sine göre veri çekme
-->
<template>
  <div class="min-h-screen bg-white">
    <!-- Loading State -->
    <div v-if="loading" class="py-32 flex justify-center">
      <div class="w-8 h-8 border-2 border-gray-300 border-t-black rounded-full animate-spin"></div>
    </div>

    <!-- Product Detail -->
    <div v-else-if="product" class="pt-32 pb-16 px-6 md:px-12 lg:px-24">
      <div class="max-w-7xl mx-auto">
        <!-- Breadcrumb -->
        <Breadcrumb 
          :items="[
            { label: 'Ana Sayfa', path: '/' },
            { label: product.category, path: `/category/${product.category}` }
          ]"
          :current="product.title"
        />

        <div class="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <!-- Product Images -->
          <div class="space-y-4">
            <div class="aspect-square bg-gray-50 overflow-hidden">
              <img 
                :src="selectedImage" 
                :alt="product.title"
                class="w-full h-full object-cover"
              >
            </div>
            
            <!-- Thumbnail Gallery -->
            <div v-if="product.images?.length > 1" class="grid grid-cols-4 gap-3">
              <button
                v-for="(image, index) in product.images"
                :key="index"
                @click="selectedImage = image"
                class="aspect-square bg-gray-50 overflow-hidden border-2 transition-colors"
                :class="selectedImage === image ? 'border-black' : 'border-transparent hover:border-gray-300'"
              >
                <img :src="image" :alt="`${product.title} ${index + 1}`" class="w-full h-full object-cover">
              </button>
            </div>
          </div>

          <!-- Product Info -->
          <div class="space-y-8">
            <!-- Title & Category -->
            <div>
              <p class="text-xs font-thin tracking-[0.25em] text-gray-500 uppercase mb-3">
                {{ product.category }}
              </p>
              <h1 class="text-4xl md:text-5xl font-thin tracking-[0.08em] uppercase text-black mb-4">
                {{ product.title }}
              </h1>
              <p class="text-sm font-extralight text-gray-600 leading-relaxed">
                {{ product.description }}
              </p>
            </div>

            <!-- Rating -->
            <div class="flex items-center gap-3">
              <div class="flex items-center">
                <span class="text-yellow-500">★</span>
                <span class="text-sm font-extralight ml-1">{{ product.rating }}</span>
              </div>
              <span class="text-xs text-gray-400">|</span>
              <span class="text-xs font-thin tracking-wider text-gray-500 uppercase">
                {{ product.stock }} Stokta
              </span>
            </div>

            <!-- Price -->
            <div class="border-y border-gray-200 py-6">
              <div class="flex items-baseline gap-4">
                <span class="text-3xl font-extralight tracking-wider">${{ product.price.toFixed(2) }}</span>
                <span v-if="product.discountPercentage > 0" class="text-sm font-thin tracking-wider text-red-600">
                  -%{{ Math.round(product.discountPercentage) }}
                </span>
              </div>
            </div>

            <!-- Actions -->
            <div class="space-y-4">
              <button 
                @click="addToCart"
                class="w-full bg-black text-white py-4 px-8 text-sm font-thin tracking-[0.2em] uppercase hover:bg-gray-900 transition-colors"
              >
                Sepete Ekle
              </button>
              
              <button 
                @click="toggleFavorite"
                class="w-full border border-gray-300 py-4 px-8 text-sm font-thin tracking-[0.2em] uppercase hover:border-black transition-colors flex items-center justify-center gap-2"
              >
                <svg class="w-5 h-5" :fill="isFavorite ? 'currentColor' : 'none'" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {{ isFavorite ? 'Favorilerden Çıkar' : 'Favorilere Ekle' }}
              </button>
            </div>

            <!-- Additional Info -->
            <div class="pt-8 space-y-4 border-t border-gray-200">
              <div class="flex justify-between text-sm">
                <span class="font-thin tracking-wider text-gray-600 uppercase">Marka</span>
                <span class="font-extralight">{{ product.brand || 'Generic' }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="font-thin tracking-wider text-gray-600 uppercase">SKU</span>
                <span class="font-extralight">{{ product.sku || product.id }}</span>
              </div>
              <div class="flex justify-between text-sm">
                <span class="font-thin tracking-wider text-gray-600 uppercase">Garanti</span>
                <span class="font-extralight">{{ product.warrantyInformation || '1 Yıl' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Error State -->
    <div v-else class="py-32 text-center">
      <p class="font-extralight text-xl tracking-[0.15em] text-gray-400 uppercase mb-8">
        Ürün bulunamadı
      </p>
      <router-link 
        to="/"
        class="inline-block px-12 py-4 bg-black text-white font-extralight text-sm tracking-[0.2em] uppercase hover:bg-gray-900 transition-colors"
      >
        Ana Sayfaya Dön
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductsStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'
import { useToast } from '@/composables/useToast'
import Breadcrumb from '@/components/Breadcrumb.vue'

const route = useRoute()
const productsStore = useProductsStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const { success } = useToast()

const product = ref(null)
const loading = ref(true)
const selectedImage = ref('')

const isFavorite = computed(() => {
  if (!product.value) return false
  return favoritesStore.isFavorite(product.value.id)
})

const fetchProduct = async () => {
  loading.value = true
  try {
    // Önce ürünler yüklenmediyse yükle
    if (productsStore.products.length === 0) {
      await productsStore.fetchProducts()
    }
    
    // localStorage'dan ürünü bul
    const foundProduct = productsStore.products.find(p => p.id === parseInt(route.params.id))
    
    if (foundProduct) {
      product.value = foundProduct
      selectedImage.value = foundProduct.thumbnail || foundProduct.images?.[0]
    } else {
      product.value = null
    }
  } catch (error) {
    console.error('Error fetching product:', error)
    product.value = null
  } finally {
    loading.value = false
  }
}

const addToCart = () => {
  cartStore.addToCart(product.value)
  success('Sepete eklendi')
}

const toggleFavorite = () => {
  favoritesStore.toggleFavorite(product.value)
  success(isFavorite.value ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı')
}

onMounted(() => {
  fetchProduct()
})
</script>
