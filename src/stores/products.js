import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

const STORAGE_KEY = 'customProducts'
const API_URL = 'https://dummyjson.com/products?limit=100'

export const useProductsStore = defineStore('products', () => {
  const products = ref([])
  const loading = ref(false)

  const categories = computed(() => {
    const unique = [...new Set(products.value.map(p => p.category))]
    return unique.sort()
  })

  const loadStorage = () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : []
    } catch {
      return []
    }
  }

  const saveStorage = () => {
    const custom = products.value.filter(p => p.isCustom)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(custom))
  }

  const fetchProducts = async () => {
    loading.value = true
    try {
      const { data } = await axios.get(API_URL)
      products.value = [...loadStorage(), ...data.products]
    } catch (error) {
      console.error('Failed to fetch products:', error)
    } finally {
      loading.value = false
    }
  }

  const addProduct = (product) => {
    products.value.unshift({
      ...product,
      id: Date.now(),
      rating: product.rating || 0,
      stock: product.stock || 100,
      images: [product.thumbnail],
      discountPercentage: product.discountPercentage || 0,
      isCustom: true
    })
    saveStorage()
  }

  const updateProduct = (id, data) => {
    const index = products.value.findIndex(p => p.id === id)
    if (index !== -1) {
      products.value[index] = { ...products.value[index], ...data }
      saveStorage()
    }
  }

  const deleteProduct = (id) => {
    const index = products.value.findIndex(p => p.id === id)
    if (index !== -1) {
      products.value.splice(index, 1)
      saveStorage()
    }
  }

  const getProductsByCategory = (category) => {
    return category ? products.value.filter(p => p.category === category) : products.value
  }

  return {
    products,
    categories,
    loading,
    fetchProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductsByCategory
  }
})
