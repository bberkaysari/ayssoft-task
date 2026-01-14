<!--
  Koleksiyon Bölümü
  - Tüm kategorileri grid düzende gösterir
  - API'den kategorileri çeker: https://dummyjson.com/products/categories
  - Her kategori için ilk ürünü thumbnail olarak kullanır
  - Kategoriye tıklayınca o kategorinin ürünlerine yönlendirir
-->
<template>
  <section id="collection" class="min-h-screen bg-white py-24 md:py-32">
    <div class="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-16">
      <!-- Section Title -->
      <div class="text-center mb-16 md:mb-24">
        <h2 class="text-4xl md:text-5xl lg:text-6xl font-thin uppercase tracking-[0.18em] text-black mb-4">
          Koleksiyonumuz
        </h2>
        <p class="text-xs md:text-sm text-gray-600 font-thin tracking-[0.15em] max-w-2xl mx-auto mb-3">
          Özenle seçilmiş kategoriler
        </p>
        <p class="text-xs md:text-sm text-gray-500 font-thin uppercase tracking-[0.25em]">
          {{ displayedCategories.length }} Kategori
        </p>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        <div v-for="i in 8" :key="`loading-${i}`" class="animate-pulse">
          <div class="bg-gray-100 aspect-[3/4]"></div>
        </div>
      </div>

      <!-- Categories Grid -->
      <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4  gap-6">
        <CategoryCard 
          v-for="category in displayedCategories" 
          :key="category.name"
          :category="category"
        />
      </div>

      <!-- Daha Fazla Göster Butonu -->
      <div v-if="hasMore && !showAll" class="text-center pt-16 md:pt-20">
        <button 
          @click="showAll = true"
          class="px-12 py-4 text-xs font-thin uppercase tracking-[0.25em] text-black border border-gray-300 hover:border-black hover:bg-black hover:text-white transition-all duration-300"
        >
          Tümünü Görüntüle
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useProductsStore } from '@/stores/products'
import CategoryCard from './CategoryCard.vue'

const productsStore = useProductsStore()
const loading = ref(true)
const showAll = ref(false)

// Kategorileri products store'dan al
const categories = computed(() => {
  // Her kategori için o kategorideki ilk ürünü bul (görsel için)
  const categoryMap = new Map()
  
  productsStore.products.forEach(product => {
    // category string değilse ya da yoksa atla
    if (!product.category || typeof product.category !== 'string') {
      return
    }
    
    if (!categoryMap.has(product.category)) {
      categoryMap.set(product.category, {
        name: product.category.split('-').map(word => 
          word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' '),
        slug: product.category,
        image: product.thumbnail || product.images?.[0],
        count: 1
      })
    } else {
      categoryMap.get(product.category).count++
    }
  })
  
  return Array.from(categoryMap.values())
})

const displayedCategories = computed(() => 
  showAll.value ? categories.value : categories.value.slice(0, 12)
)

const hasMore = computed(() => categories.value.length > 12)

onMounted(async () => {
  try {
    // Eğer ürünler yüklenmediyse yükle
    if (productsStore.products.length === 0) {
      await productsStore.fetchProducts()
    }
  } finally {
    loading.value = false
  }
})
</script>
