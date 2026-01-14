<!--
  Yükleme Animasyonu
  - Sayfa yüklenirken gösterilen spinner
  - Minimal ve elegant animasyon
  - Tam ekran overlay
-->
<template>
  <div 
    :class="[
      'flex items-center justify-center',
      sizeClasses
    ]"
  >
    <div 
      :class="[
        'animate-spin rounded-full border-2',
        'border-t-transparent',
        colorClasses,
        spinnerSizeClasses
      ]"
    ></div>
    <span v-if="text" :class="['ml-3 text-sm font-thin tracking-[0.15em] uppercase', textColorClasses]">
      {{ text }}
    </span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  size: {
    type: String,
    default: 'md', // sm, md, lg, xl
    validator: (value) => ['sm', 'md', 'lg', 'xl'].includes(value)
  },
  color: {
    type: String,
    default: 'black', // black, white, gray
    validator: (value) => ['black', 'white', 'gray'].includes(value)
  },
  text: {
    type: String,
    default: ''
  },
  fullHeight: {
    type: Boolean,
    default: false
  }
})

const sizeClasses = computed(() => {
  return props.fullHeight ? 'min-h-screen' : ''
})

const spinnerSizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'w-4 h-4'
    case 'md':
      return 'w-8 h-8'
    case 'lg':
      return 'w-12 h-12'
    case 'xl':
      return 'w-16 h-16'
    default:
      return 'w-8 h-8'
  }
})

const colorClasses = computed(() => {
  switch (props.color) {
    case 'white':
      return 'border-white'
    case 'gray':
      return 'border-gray-400'
    default:
      return 'border-black'
  }
})

const textColorClasses = computed(() => {
  switch (props.color) {
    case 'white':
      return 'text-white'
    case 'gray':
      return 'text-gray-600'
    default:
      return 'text-black'
  }
})
</script>
