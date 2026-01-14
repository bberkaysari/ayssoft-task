<template>
  <div class="min-h-screen bg-white">
    <!-- Header Section -->
    <div class="pt-32 pb-16 px-6 md:px-12 lg:px-24 border-b border-gray-100">
      <div class="max-w-7xl mx-auto">
        <!-- Breadcrumb -->
        <nav class="text-xs font-thin tracking-[0.2em] text-gray-500 uppercase mb-6">
          <router-link to="/" class="hover:text-black transition-colors">Ana Sayfa</router-link>
          <span class="mx-2">/</span>
          <span class="text-black">Favoriler</span>
        </nav>
        
        <!-- Title -->
        <h1 class="font-thin text-5xl md:text-7xl tracking-[0.08em] uppercase text-gray-900 mb-4">
          Favorilerim
        </h1>
        
        <!-- Item Count -->
        <p class="font-extralight text-sm tracking-[0.15em] text-gray-500 uppercase">
          {{ favoriteItems.length }} Ürün
        </p>
      </div>
    </div>
    
    <!-- Empty Favorites -->
    <div v-if="favoriteItems.length === 0" class="py-32 text-center px-6">
      <svg class="w-16 h-16 mx-auto mb-6 stroke-gray-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="0.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
      <p class="font-extralight text-xl tracking-[0.15em] text-gray-400 uppercase mb-8">
        Favori Ürününüz Yok
      </p>
      <router-link 
        to="/" 
        class="inline-block px-12 py-4 bg-black text-white font-extralight text-sm tracking-[0.2em] uppercase hover:bg-gray-900 transition-colors"
      >
        Ürünleri Keşfet
      </router-link>
    </div>
    
    <!-- Favorites Grid -->
    <div v-else class="py-16 px-6 md:px-12 lg:px-24">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          <ProductCard 
            v-for="product in favoriteItems" 
            :key="product.id"
            :product="product"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import ProductCard from '@/components/ProductCard.vue'
import { useFavoritesStore } from '@/stores/favorites'

const favoritesStore = useFavoritesStore()

const favoriteItems = computed(() => favoritesStore.items)
</script>
