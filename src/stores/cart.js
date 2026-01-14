import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])

  const itemCount = computed(() => 
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const totalPrice = computed(() => 
    items.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  )

  const findItem = (id) => items.value.find(item => item.id === id)

  const addToCart = (product) => {
    const existing = findItem(product.id)
    existing ? existing.quantity++ : items.value.push({ ...product, quantity: 1 })
  }

  const removeFromCart = (id) => {
    const index = items.value.findIndex(item => item.id === id)
    if (index !== -1) items.value.splice(index, 1)
  }

  const increaseQuantity = (id) => {
    const item = findItem(id)
    if (item) item.quantity++
  }

  const decreaseQuantity = (id) => {
    const item = findItem(id)
    if (item && item.quantity > 1) item.quantity--
  }

  const clearCart = () => items.value = []

  return {
    items,
    itemCount,
    totalPrice,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart
  }
})
