<!--
  Breadcrumb Navigasyon Bileşeni
  - Sayfa içi konum göstergesi
  - Tüm sayfalarda tekrar kullanılabilir
  - Props: items (array), current (string)
  - Ana Sayfa/Kategori/Ürün şeklinde gösterim
-->
<template>
  <nav class="text-xs font-thin tracking-[0.2em] text-gray-500 uppercase mb-6">
    <router-link 
      v-for="(item, index) in items" 
      :key="index"
      :to="item.path"
      class="hover:text-black transition-colors"
    >
      {{ item.label }}
      <span v-if="index < items.length - 1" class="mx-2">/</span>
    </router-link>
    <span v-if="current" class="mx-2">/</span>
    <span v-if="current" class="text-black">{{ current }}</span>
  </nav>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    default: () => [{ label: 'Ana Sayfa', path: '/' }]
  },
  current: {
    type: String,
    default: ''
  }
})
</script>
