<!--
  Kategori Kart Bileşeni
  - Tek bir kategoriyi gösterir
  - Kategori görseli ve ismi
  - Ürün sayısı bilgisi
  - Kategoriye yönlendirme linki
-->
<template>
  <div 
    @click="handleClick"
    class="group cursor-pointer"
  >
    <!-- Image Container -->
    <div class="relative overflow-hidden aspect-[3/4] mb-4 bg-gray-50">
      <img 
        :src="category.image" 
        :alt="category.name"
        class="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
      >
      <!-- Minimal Border on Hover -->
      <div class="absolute inset-0 border border-transparent group-hover:border-black/20 transition-all duration-500"></div>
    </div>
    
    <!-- Category Info Below -->
    <div class="text-center space-y-1.5">
      <h3 class="text-sm md:text-base font-thin uppercase tracking-[0.2em] text-black transition-colors group-hover:text-gray-600">
        {{ category.name }}
      </h3>
      <div class="flex items-center justify-center gap-2">
        <div class="w-6 h-[0.5px] bg-gray-300 group-hover:bg-black transition-all duration-500"></div>
        <p class="text-[10px] font-thin uppercase tracking-[0.18em] text-gray-500">
          {{ category.count }}
        </p>
        <div class="w-6 h-[0.5px] bg-gray-300 group-hover:bg-black transition-all duration-500"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  category: {
    type: Object,
    required: true
  }
})

const router = useRouter()

const handleClick = () => {
  const slug = props.category.slug.toLowerCase().replace(/\s+/g, '-')
  router.push(`/category/${slug}`)
}
</script>
