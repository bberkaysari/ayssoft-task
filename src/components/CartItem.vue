<!--
  Sepet Öğesi Bileşeni
  - Sepetteki tek bir ürünü gösterir
  - Miktar artırma/azaltma butonları
  - Ürünü sepetten kaldırma
  - Toplam fiyat hesaplama
-->
<template>
  <div class="grid grid-cols-[120px_1fr] md:grid-cols-[180px_1fr] gap-6 pb-6 border-b border-gray-100">
    <!-- Product Image -->
    <div class="aspect-[3/4] overflow-hidden bg-gray-100">
      <img 
        :src="item.thumbnail || item.images?.[0]" 
        :alt="item.title"
        class="w-full h-full object-cover"
      />
    </div>
    
    <!-- Product Details -->
    <div class="flex flex-col justify-between">
      <div>
        <h3 class="font-extralight text-lg tracking-[0.12em] uppercase text-gray-900 mb-1">
          {{ item.title }}
        </h3>
        <p class="text-xs font-thin tracking-[0.2em] text-gray-500 uppercase mb-4">
          {{ item.brand || item.category }}
        </p>
        <p class="text-lg font-extralight text-gray-900">
          ${{ item.price }}
        </p>
      </div>
      
      <!-- Quantity & Remove -->
      <div class="flex items-center justify-between mt-4">
        <div class="flex items-center gap-4">
          <button 
            @click="$emit('decrease', item.id)"
            class="w-8 h-8 flex items-center justify-center border border-gray-300 hover:border-black transition-colors"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 12H4" />
            </svg>
          </button>
          
          <span class="text-sm font-extralight min-w-[30px] text-center">
            {{ item.quantity }}
          </span>
          
          <button 
            @click="$emit('increase', item.id)"
            class="w-8 h-8 flex items-center justify-center border border-gray-300 hover:border-black transition-colors"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
        
        <button 
          @click="$emit('remove', item.id)"
          class="text-xs font-thin tracking-[0.15em] text-gray-500 hover:text-red-500 transition-colors uppercase"
        >
          Kaldır
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  item: {
    type: Object,
    required: true
  }
})

defineEmits(['increase', 'decrease', 'remove'])
</script>
