<!--
  Ürün Kart Bileşeni
  - Tekrar kullanılabilir ürün kart tasarımı
  - Favori ekleme/çıkarma işlemi
  - Ürün detay sayfasına yönlendirme
  - Fiyat, görsel ve stok bilgisi gösterimi
-->
<template>
  <router-link :to="`/product/${product.id}`" class="group relative bg-white overflow-hidden block">
    <!-- Product Image -->
    <div class="relative aspect-[3/4] overflow-hidden bg-gray-100">
      <img 
        :src="product.thumbnail || product.images?.[0]" 
        :alt="product.title"
        class="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
      />
      
      <!-- Gradient Overlay on Hover -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <!-- Favorite Button -->
      <button 
        @click.stop.prevent="toggleFavorite"
        :class="['absolute top-4 right-4 w-10 h-10 flex items-center justify-center backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110', isFavorite ? 'bg-red-500' : 'bg-white/90 hover:bg-white']"
      >
        <svg 
          :class="['w-5 h-5 transition-colors', isFavorite ? 'fill-white stroke-white' : 'fill-none stroke-black']" 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          stroke-width="1.5"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      </button>
      
      <!-- Quick Add to Cart -->
      <div class="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
        <button 
          @click.stop.prevent="addToCart"
          class="w-full bg-white/95 backdrop-blur-sm py-4 text-sm font-extralight tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all duration-300"
        >
          Sepete Ekle
        </button>
      </div>
    </div>
    
    <!-- Product Info -->
    <div class="p-4 space-y-2">
      <!-- Title -->
      <h3 class="font-extralight text-sm tracking-[0.15em] uppercase text-gray-900 line-clamp-1">
        {{ product.title }}
      </h3>
      
      <!-- Brand/Category -->
      <p class="text-xs font-thin tracking-[0.2em] text-gray-500 uppercase">
        {{ product.brand || product.category }}
      </p>
      
      <!-- Price -->
      <div class="flex items-center gap-3 pt-1">
        <span class="text-lg font-extralight text-gray-900">
          ${{ product.price }}
        </span>
        <span v-if="product.discountPercentage > 0" class="text-xs font-thin text-red-500 uppercase tracking-wider">
          -{{ product.discountPercentage }}%
        </span>
      </div>
      
      <!-- Rating -->
      <div class="flex items-center gap-1 pt-1">
        <div class="flex">
          <svg 
            v-for="star in 5" 
            :key="star"
            :class="['w-3 h-3', star <= Math.round(product.rating) ? 'fill-black' : 'fill-gray-300']"
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </div>
        <span class="text-xs font-thin text-gray-500 ml-1">
          ({{ product.rating }})
        </span>
      </div>
    </div>
  </router-link>
</template>

<script setup>
import { computed } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'
import { useToast } from '@/composables/useToast'

const props = defineProps({
  product: { type: Object, required: true }
})

const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const { success } = useToast()

const isFavorite = computed(() => favoritesStore.isFavorite(props.product.id))

const toggleFavorite = () => {
  favoritesStore.toggleFavorite(props.product)
  const message = isFavorite.value ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı'
  success(message)
}

const addToCart = () => {
  cartStore.addToCart(props.product)
  success('Sepete eklendi')
}
</script>
