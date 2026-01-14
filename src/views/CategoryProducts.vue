<template>
  <div class="min-h-screen bg-white">
    <!-- Header Section -->
    <div class="pt-32 pb-16 px-6 md:px-12 lg:px-24 border-b border-gray-100">
      <div class="max-w-7xl mx-auto">
        <!-- Breadcrumb -->
        <nav class="text-xs font-thin tracking-[0.2em] text-gray-500 uppercase mb-6">
          <router-link to="/" class="hover:text-black transition-colors">Ana Sayfa</router-link>
          <span class="mx-2">/</span>
          <span class="text-black">{{ categoryName }}</span>
        </nav>
        
        <!-- Category Title -->
        <h1 class="font-thin text-5xl md:text-7xl tracking-[0.08em] uppercase text-gray-900 mb-4">
          {{ categoryName }}
        </h1>
        
        <!-- Product Count -->
        <p class="font-extralight text-sm tracking-[0.15em] text-gray-500 uppercase">
          {{ filteredProducts.length }} Ürün
        </p>
      </div>
    </div>
    
    <!-- Loading State -->
    <div v-if="loading" class="py-32 flex justify-center">
      <div class="w-8 h-8 border-2 border-gray-300 border-t-black rounded-full animate-spin"></div>
    </div>
    
    <!-- Filters & Products -->
    <div v-else-if="products.length > 0" class="py-16 px-6 md:px-12 lg:px-24">
      <div class="max-w-7xl mx-auto">
        <!-- Filters Section -->
        <div class="mb-12 pb-8 border-b border-gray-100">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <!-- Sort Filter -->
            <div>
              <label class="block text-xs font-thin tracking-[0.2em] text-gray-600 uppercase mb-3">
                Sırala
              </label>
              <select 
                v-model="sortBy"
                class="w-full border border-gray-300 px-4 py-3 text-sm font-extralight tracking-wider focus:outline-none focus:border-black transition-colors bg-white"
              >
                <option value="">Varsayılan</option>
                <option value="price-asc">Fiyat (Düşükten Yükseğe)</option>
                <option value="price-desc">Fiyat (Yüksekten Düşüğe)</option>
                <option value="name-asc">İsim (A-Z)</option>
                <option value="rating-desc">En Yüksek Puan</option>
              </select>
            </div>
            
            <!-- Min Price Filter -->
            <div>
              <label class="block text-xs font-thin tracking-[0.2em] text-gray-600 uppercase mb-3">
                Min. Fiyat
              </label>
              <input 
                v-model.number="minPrice"
                type="number"
                placeholder="0"
                class="w-full border border-gray-300 px-4 py-3 text-sm font-extralight tracking-wider focus:outline-none focus:border-black transition-colors"
              />
            </div>
            
            <!-- Max Price Filter -->
            <div>
              <label class="block text-xs font-thin tracking-[0.2em] text-gray-600 uppercase mb-3">
                Max. Fiyat
              </label>
              <input 
                v-model.number="maxPrice"
                type="number"
                placeholder="10000"
                class="w-full border border-gray-300 px-4 py-3 text-sm font-extralight tracking-wider focus:outline-none focus:border-black transition-colors"
              />
            </div>
          </div>
          
          <!-- Clear Filters -->
          <button 
            v-if="sortBy || minPrice || maxPrice"
            @click="clearFilters"
            class="mt-6 text-xs font-thin tracking-[0.2em] text-gray-500 uppercase hover:text-black transition-colors"
          >
            Filtreleri Temizle
          </button>
        </div>
        
        <!-- Products Grid -->
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          <ProductCard 
            v-for="product in filteredProducts" 
            :key="product.id"
            :product="product"
          />
        </div>
      </div>
    </div>
    
    <!-- Empty State -->
    <div v-else class="py-32 text-center">
      <p class="font-extralight text-xl tracking-[0.15em] text-gray-400 uppercase">
        Bu kategoride ürün bulunamadı
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '@/stores/products'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const router = useRouter()
const productsStore = useProductsStore()

const loading = ref(true)

// Filter states
const sortBy = ref('')
const minPrice = ref(null)
const maxPrice = ref(null)

const categoryName = computed(() => {
  const slug = route.params.slug
  return slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
})

// Get products from store (reactive)
const products = computed(() => {
  const slug = route.params.slug
  return productsStore.getProductsByCategory(slug)
})

const filteredProducts = computed(() => {
  let filtered = [...products.value]
  
  // Price range filter
  if (minPrice.value !== null && minPrice.value !== '') {
    filtered = filtered.filter(p => p.price >= minPrice.value)
  }
  if (maxPrice.value !== null && maxPrice.value !== '') {
    filtered = filtered.filter(p => p.price <= maxPrice.value)
  }
  
  // Sorting
  if (sortBy.value) {
    switch (sortBy.value) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'name-asc':
        filtered.sort((a, b) => a.title.localeCompare(b.title))
        break
      case 'rating-desc':
        filtered.sort((a, b) => b.rating - a.rating)
        break
    }
  }
  
  return filtered
})

const clearFilters = () => {
  sortBy.value = ''
  minPrice.value = null
  maxPrice.value = null
}

onMounted(async () => {
  try {
    loading.value = true
    await productsStore.fetchProducts()
  } catch (error) {
    console.error('Error fetching products:', error)
  } finally {
    loading.value = false
  }
})
</script>
