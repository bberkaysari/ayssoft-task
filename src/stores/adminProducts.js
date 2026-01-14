/**
 * Admin Ürün Yönetimi
 * Ürün ekleme, düzenleme, silme işlemlerini yönetir
 */
import { defineStore } from 'pinia'
import { useProductsStore } from './products'

export const useAdminProductsStore = defineStore('adminProducts', () => {
  const productsStore = useProductsStore()
  
  const addCategory = (categoryName) => {
    const slug = categoryName.toLowerCase().replace(/\s+/g, '-')
    productsStore.categoryList.unshift({
      name: categoryName,
      slug,
      isCustom: true
    })
    productsStore.saveCategories()
  }

  const deleteCategory = (slug) => {
    productsStore.categoryList = productsStore.categoryList.filter(c => c.slug !== slug)
    productsStore.saveCategories()
  }

  const addProduct = (product) => {
    try {
      productsStore.products.push({
        ...product,
        id: Date.now(),
        rating: product.rating || 0,
        stock: product.stock || 100,
        images: [product.thumbnail],
        discountPercentage: product.discountPercentage || 0,
        isCustom: true
      })
      productsStore.saveProducts()
      return { success: true, message: 'Ürün başarıyla eklendi' }
    } catch (error) {
      return { success: false, message: 'Ürün eklenirken hata oluştu' }
    }
  }

  const updateProduct = (id, data) => {
    try {
      const index = productsStore.products.findIndex(p => p.id === id)
      if (index === -1) return { success: false, message: 'Ürün bulunamadı' }
      
      productsStore.products[index] = { ...productsStore.products[index], ...data }
      productsStore.saveProducts()
      return { success: true, message: 'Ürün başarıyla güncellendi' }
    } catch (error) {
      return { success: false, message: 'Ürün güncellenirken hata oluştu' }
    }
  }

  const deleteProduct = (id) => {
    try {
      const index = productsStore.products.findIndex(p => p.id === id)
      if (index === -1) return { success: false, message: 'Ürün bulunamadı' }
      
      productsStore.products.splice(index, 1)
      productsStore.saveProducts()
      return { success: true, message: 'Ürün başarıyla silindi' }
    } catch (error) {
      return { success: false, message: 'Ürün silinirken hata oluştu' }
    }
  }

  return {
    addCategory,
    deleteCategory,
    addProduct,
    updateProduct,
    deleteProduct
  }
})
