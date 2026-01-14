/**
 * Favoriler Store
 * 
 * Bu store favori ürünleri yönetir:
 * - Favorilere ürün ekleme/çıkarma
 * - Favori durumunu kontrol etme
 * - localStorage ile otomatik kaydetme
 */
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

// localStorage'da kullanılacak anahtar
const STORAGE_KEY = 'favorites'

export const useFavoritesStore = defineStore('favorites', () => {
  // State: Favori ürünler listesi
  const items = ref([])

  /**
   * localStorage'dan favorileri yükle
   */
  const loadFromStorage = () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : []
    } catch {
      return []
    }
  }

  /**
   * Favorileri localStorage'a kaydet
   * watch ile otomatik çalışır, manuel çağırmaya gerek yok
   */
  watch(items, (newItems) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems))
  }, { deep: true })

  // Computed: Favorilerdeki toplam ürün sayısı
  const count = computed(() => {
    return items.value.length
  })

  /**
   * Ürünün favorilerde olup olmadığını kontrol et
   * id: Ürün ID'si
   * Dönüş: Favorilerde varsa true, yoksa false
   */
  const isFavorite = (id) => {
    return items.value.some(item => item.id === id)
  }

  /**
   * Ürünü favorilere ekle veya çıkar (toggle)
   * product: Eklenecek/çıkarılacak ürün
   * Eğer ürün favorilerdeyse çıkar, değilse ekle
   */
  const toggleFavorite = (product) => {
    const index = items.value.findIndex(item => item.id === product.id)
    
    if (index !== -1) {
      // Ürün favorilerde, çıkar
      items.value.splice(index, 1)
    } else {
      // Ürün favorilerde değil, ekle
      items.value.push(product)
    }
  }

  // Store'u başlat: localStorage'dan yükle
  items.value = loadFromStorage()

  return { 
    // State
    items, 
    // Computed
    count, 
    // Actions
    isFavorite, 
    toggleFavorite 
  }
})
