/**
 * Ürün ve Kategori Yönetimi
 * API'den ürünleri çeker ve localStorage'da saklar
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

const STORAGE_KEY = 'customProducts'
const CATEGORIES_STORAGE_KEY = 'customCategories'
const API_URL = 'https://dummyjson.com/products?limit=0'
const CATEGORIES_API_URL = 'https://dummyjson.com/products/categories'

export const useProductsStore = defineStore('products', () => {
  const products = ref([])
  const categoryList = ref([])
  const loading = ref(false)

  const categories = computed(() => {
    const productCategories = [...new Set(products.value.map(p => p.category))]
    const allCategories = [...new Set([...categoryList.value, ...productCategories])]
    return allCategories.sort()
  })

  const loadCustomProducts = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    } catch {
      return []
    }
  }

  const loadCustomCategories = () => {
    try {
      return JSON.parse(localStorage.getItem(CATEGORIES_STORAGE_KEY) || '[]')
    } catch {
      return []
    }
  }

  const saveCustomProducts = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products.value))
  }

  const saveCustomCategories = () => {
    const customCategories = categoryList.value.filter(c => c.isCustom)
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(customCategories))
  }

  const fetchCategories = async () => {
    try {
      const { data } = await axios.get(CATEGORIES_API_URL)
      const customCategories = loadCustomCategories()
      
      categoryList.value = [
        ...customCategories,
        ...data.map(cat => ({
          name: cat.name || cat.slug || cat,
          slug: cat.slug || cat
        }))
      ]
    } catch (error) {
      categoryList.value = loadCustomCategories()
    }
  }

  const fetchProducts = async () => {
    loading.value = true
    
    try {
      await fetchCategories()
      const savedProducts = loadCustomProducts()
      
      if (savedProducts.length === 0) {
        const { data } = await axios.get(API_URL)
        products.value = data.products
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data.products))
      } else {
        products.value = savedProducts
      }
    } catch (error) {
      products.value = loadCustomProducts()
    } finally {
      loading.value = false
    }
  }









  const getProductsByCategory = (category) => {
    return category ? products.value.filter(p => p.category === category) : products.value
  }

  const saveProducts = () => saveCustomProducts()
  const saveCategories = () => saveCustomCategories()

  return {
    // State
    products,
    categoryList,
    loading,
    // Computed
    categories,
    // Actions
    fetchProducts,
    fetchCategories,
    getProductsByCategory,
    saveProducts,
    saveCategories
  }
})
