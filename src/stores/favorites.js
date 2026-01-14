import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref([])

  const count = computed(() => items.value.length)
  
  const isFavorite = (id) => items.value.some(item => item.id === id)

  const toggleFavorite = (product) => {
    const index = items.value.findIndex(item => item.id === product.id)
    index !== -1 ? items.value.splice(index, 1) : items.value.push(product)
  }

  return { items, count, isFavorite, toggleFavorite }
})
