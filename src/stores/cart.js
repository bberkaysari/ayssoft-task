/**
 * Alışveriş Sepeti Store
 * 
 * Bu store sepet işlemlerini yönetir:
 * - Sepete ürün ekleme/çıkarma
 * - Ürün miktarını artırma/azaltma
 * - Sepet toplamı ve ürün sayısı hesaplama
 * - localStorage ile otomatik kaydetme
 */
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

// localStorage'da kullanılacak anahtar
const STORAGE_KEY = 'cart'

export const useCartStore = defineStore('cart', () => {
  // State: Sepetteki ürünler
  const items = ref([])

  /**
   * localStorage'dan sepeti yükle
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
   * Sepeti localStorage'a kaydet
   * watch ile otomatik çalışır, manuel çağırmaya gerek yok
   */
  watch(items, (newItems) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems))
  }, { deep: true })

  // Computed: Sepetteki toplam ürün sayısı (miktar dahil)
  const itemCount = computed(() => {
    return items.value.reduce((toplam, urun) => toplam + urun.quantity, 0)
  })

  // Computed: Sepetteki tüm ürünlerin toplam fiyatı
  const totalPrice = computed(() => {
    return items.value.reduce((toplam, urun) => {
      return toplam + (urun.price * urun.quantity)
    }, 0)
  })

  /**
   * Sepette ürün ara (ID'ye göre)
   */
  const findItem = (id) => {
    return items.value.find(item => item.id === id)
  }

  /**
   * Sepete ürün ekle
   * product: Eklenecek ürün bilgileri
   * Eğer ürün zaten varsa miktarını artır, yoksa yeni ekle
   */
  const addToCart = (product) => {
    const existing = findItem(product.id)
    
    if (existing) {
      // Ürün zaten sepette, miktarı artır
      existing.quantity++
    } else {
      // Yeni ürün, sepete ekle
      items.value.push({ ...product, quantity: 1 })
    }
  }

  /**
   * Ürünü sepetten tamamen kaldır
   * id: Kaldırılacak ürün ID'si
   */
  const removeFromCart = (id) => {
    const index = items.value.findIndex(item => item.id === id)
    if (index !== -1) {
      items.value.splice(index, 1)
    }
  }

  /**
   * Ürün miktarını artır
   * id: Ürün ID'si
   */
  const increaseQuantity = (id) => {
    const item = findItem(id)
    if (item) {
      item.quantity++
    }
  }

  /**
   * Ürün miktarını azalt
   * id: Ürün ID'si
   * Miktar 1'den azalmasına izin verilmez
   */
  const decreaseQuantity = (id) => {
    const item = findItem(id)
    if (item && item.quantity > 1) {
      item.quantity--
    }
  }

  /**
   * Sepeti tamamen boşalt
   */
  const clearCart = () => {
    items.value = []
  }

  // Store'u başlat: localStorage'dan yükle
  items.value = loadFromStorage()

  return {
    // State
    items,
    // Computed
    itemCount,
    totalPrice,
    // Actions
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart
  }
})
