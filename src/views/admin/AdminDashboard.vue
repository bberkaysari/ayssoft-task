<!--
  Admin Kontrol Paneli
  - Ürün ekleme, düzenleme, silme işlemleri
  - Ürün listesi tablosu
  - Custom ürünleri localStorage'da saklama
-->
<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Admin Navbar -->
    <nav class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center space-x-8">
            <h1 class="text-lg font-thin tracking-[0.15em] uppercase">Admin Panel</h1>
            <span class="text-sm text-gray-500">{{ filteredProducts.length }} / {{ products.length }} Ürün</span>
          </div>
          <div class="flex items-center space-x-4">
            <router-link 
              to="/"
              class="text-sm font-thin tracking-[0.12em] text-gray-600 hover:text-black transition-colors uppercase"
            >
              Siteye Git
            </router-link>
            <button 
              @click="handleLogout"
              class="text-sm font-thin tracking-[0.12em] text-gray-600 hover:text-black transition-colors uppercase"
            >
              Çıkış
            </button>
          </div>
        </div>
      </div>
    </nav>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Controls -->
      <div class="bg-white border border-gray-200 p-6 mb-6">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-thin tracking-[0.15em] uppercase">Ürün Yönetimi</h2>
          <button 
            @click="showAddModal = true"
            class="px-6 py-3 bg-black text-white text-sm font-extralight tracking-[0.15em] uppercase hover:bg-gray-900 transition-colors"
          >
            + Yeni Ürün Ekle
          </button>
        </div>

        <!-- Category Filter -->
        <div>
          <label class="block text-xs font-thin tracking-[0.15em] text-gray-600 uppercase mb-2">
            Kategori Filtrele
          </label>
          <select 
            v-model="selectedCategory"
            class="w-full md:w-64 px-4 py-3 border border-gray-300 text-sm font-extralight focus:outline-none focus:border-black transition-colors"
          >
            <option value="">Tüm Kategoriler</option>
            <option v-for="cat in categories" :key="cat" :value="cat">
              {{ cat }}
            </option>
          </select>
        </div>
      </div>

      <!-- Products Table -->
      <div class="bg-white border border-gray-200">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="border-b border-gray-200">
              <tr class="bg-gray-50">
                <th class="px-6 py-4 text-left text-xs font-thin tracking-[0.15em] text-gray-600 uppercase">Görsel</th>
                <th class="px-6 py-4 text-left text-xs font-thin tracking-[0.15em] text-gray-600 uppercase">Ürün Adı</th>
                <th class="px-6 py-4 text-left text-xs font-thin tracking-[0.15em] text-gray-600 uppercase">Kategori</th>
                <th class="px-6 py-4 text-left text-xs font-thin tracking-[0.15em] text-gray-600 uppercase">Fiyat</th>
                <th class="px-6 py-4 text-left text-xs font-thin tracking-[0.15em] text-gray-600 uppercase">Stok</th>
                <th class="px-6 py-4 text-right text-xs font-thin tracking-[0.15em] text-gray-600 uppercase">İşlemler</th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="product in filteredProducts" 
                :key="product.id"
                class="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td class="px-6 py-4">
                  <img 
                    :src="product.thumbnail || product.images?.[0]" 
                    :alt="product.title"
                    class="w-16 h-16 object-cover"
                  >
                </td>
                <td class="px-6 py-4">
                  <p class="text-sm font-extralight text-black">{{ product.title }}</p>
                  <p class="text-xs text-gray-500 mt-1">{{ product.brand }}</p>
                </td>
                <td class="px-6 py-4">
                  <span class="text-sm font-thin text-gray-700">{{ product.category }}</span>
                </td>
                <td class="px-6 py-4">
                  <span class="text-sm font-extralight text-black">${{ product.price }}</span>
                </td>
                <td class="px-6 py-4">
                  <span class="text-sm font-thin text-gray-700">{{ product.stock || 'N/A' }}</span>
                </td>
                <td class="px-6 py-4 text-right">
                  <button 
                    @click="editProduct(product)"
                    class="text-xs font-thin tracking-[0.12em] text-gray-600 hover:text-black transition-colors uppercase mr-4"
                  >
                    Düzenle
                  </button>
                  <button 
                    @click="confirmDelete(product)"
                    class="text-xs font-thin tracking-[0.12em] text-red-500 hover:text-red-700 transition-colors uppercase"
                  >
                    Sil
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Add/Edit Modal -->
    <div 
      v-if="showAddModal || showEditModal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      @click.self="closeModals"
    >
      <div class="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-8">
          <h3 class="text-2xl font-thin tracking-[0.15em] uppercase mb-6">
            {{ showAddModal ? 'Yeni Ürün Ekle' : 'Ürünü Düzenle' }}
          </h3>

          <form @submit.prevent="showAddModal ? handleAdd() : handleUpdate()" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Title -->
              <div class="md:col-span-2">
                <label class="block text-xs font-thin tracking-[0.15em] text-gray-600 uppercase mb-2">
                  Ürün Adı *
                </label>
                <input 
                  v-model="formData.title"
                  type="text" 
                  required
                  class="w-full px-4 py-3 border border-gray-300 text-sm font-extralight focus:outline-none focus:border-black"
                >
              </div>

              <!-- Category -->
              <div>
                <label class="block text-xs font-thin tracking-[0.15em] text-gray-600 uppercase mb-2">
                  Kategori *
                </label>
                <select 
                  v-model="formData.category"
                  required
                  class="w-full px-4 py-3 border border-gray-300 text-sm font-extralight focus:outline-none focus:border-black"
                >
                  <option value="">Seçiniz</option>
                  <option v-for="cat in categoriesForSelect" :key="cat.slug" :value="cat.slug">
                    {{ cat.name }}
                  </option>
                </select>
              </div>

              <!-- Brand -->
              <div>
                <label class="block text-xs font-thin tracking-[0.15em] text-gray-600 uppercase mb-2">
                  Marka
                </label>
                <input 
                  v-model="formData.brand"
                  type="text"
                  class="w-full px-4 py-3 border border-gray-300 text-sm font-extralight focus:outline-none focus:border-black"
                >
              </div>

              <!-- Price -->
              <div>
                <label class="block text-xs font-thin tracking-[0.15em] text-gray-600 uppercase mb-2">
                  Fiyat *
                </label>
                <input 
                  v-model.number="formData.price"
                  type="number"
                  step="0.01"
                  required
                  class="w-full px-4 py-3 border border-gray-300 text-sm font-extralight focus:outline-none focus:border-black"
                >
              </div>

              <!-- Stock -->
              <div>
                <label class="block text-xs font-thin tracking-[0.15em] text-gray-600 uppercase mb-2">
                  Stok
                </label>
                <input 
                  v-model.number="formData.stock"
                  type="number"
                  class="w-full px-4 py-3 border border-gray-300 text-sm font-extralight focus:outline-none focus:border-black"
                >
              </div>

              <!-- Rating -->
              <div>
                <label class="block text-xs font-thin tracking-[0.15em] text-gray-600 uppercase mb-2">
                  Puan (0-5)
                </label>
                <input 
                  v-model.number="formData.rating"
                  type="number"
                  step="0.01"
                  min="0"
                  max="5"
                  class="w-full px-4 py-3 border border-gray-300 text-sm font-extralight focus:outline-none focus:border-black"
                >
              </div>

              <!-- Discount Percentage -->
              <div>
                <label class="block text-xs font-thin tracking-[0.15em] text-gray-600 uppercase mb-2">
                  İndirim (%)
                </label>
                <input 
                  v-model.number="formData.discountPercentage"
                  type="number"
                  step="0.01"
                  min="0"
                  max="100"
                  class="w-full px-4 py-3 border border-gray-300 text-sm font-extralight focus:outline-none focus:border-black"
                >
              </div>

              <!-- Thumbnail URL -->
              <div class="md:col-span-2">
                <label class="block text-xs font-thin tracking-[0.15em] text-gray-600 uppercase mb-2">
                  Görsel URL *
                </label>
                <input 
                  v-model="formData.thumbnail"
                  type="url"
                  required
                  class="w-full px-4 py-3 border border-gray-300 text-sm font-extralight focus:outline-none focus:border-black"
                  placeholder="https://..."
                >
              </div>

              <!-- Description -->
              <div class="md:col-span-2">
                <label class="block text-xs font-thin tracking-[0.15em] text-gray-600 uppercase mb-2">
                  Açıklama
                </label>
                <textarea 
                  v-model="formData.description"
                  rows="3"
                  class="w-full px-4 py-3 border border-gray-300 text-sm font-extralight focus:outline-none focus:border-black"
                ></textarea>
              </div>
            </div>

            <!-- Buttons -->
            <div class="flex justify-end space-x-4 pt-4">
              <button 
                type="button"
                @click="closeModals"
                class="px-6 py-3 border border-gray-300 text-sm font-thin tracking-[0.12em] text-gray-600 hover:text-black uppercase transition-colors"
              >
                İptal
              </button>
              <button 
                type="submit"
                class="px-6 py-3 bg-black text-white text-sm font-extralight tracking-[0.15em] uppercase hover:bg-gray-900 transition-colors"
              >
                {{ showAddModal ? 'Ekle' : 'Güncelle' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <div 
      v-if="showDeleteModal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      @click.self="showDeleteModal = false"
    >
      <div class="bg-white max-w-md w-full p-8">
        <h3 class="text-xl font-thin tracking-[0.15em] uppercase mb-4">Ürünü Sil</h3>
        <p class="text-sm font-extralight text-gray-700 mb-6">
          "{{ productToDelete?.title }}" ürününü silmek istediğinize emin misiniz?
        </p>
        <div class="flex justify-end space-x-4">
          <button 
            @click="showDeleteModal = false"
            class="px-6 py-3 border border-gray-300 text-sm font-thin tracking-[0.12em] text-gray-600 hover:text-black uppercase transition-colors"
          >
            İptal
          </button>
          <button 
            @click="handleDelete"
            class="px-6 py-3 bg-red-500 text-white text-sm font-extralight tracking-[0.15em] uppercase hover:bg-red-700 transition-colors"
          >
            Sil
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminStore } from '@/stores/admin'
import { useProductsStore } from '@/stores/products'
import { useAdminProductsStore } from '@/stores/adminProducts'
import { useToast } from '@/composables/useToast'

const router = useRouter()
const adminStore = useAdminStore()
const productsStore = useProductsStore()
const adminProductsStore = useAdminProductsStore()
const { success, error } = useToast()

const selectedCategory = ref('')
const showAddModal = ref(false)
const showEditModal = ref(false)
const showDeleteModal = ref(false)
const productToDelete = ref(null)
const editingProduct = ref(null)

const formData = ref({
  title: '',
  category: '',
  brand: '',
  price: 0,
  stock: 100,
  rating: 0,
  discountPercentage: 0,
  thumbnail: '',
  description: ''
})

const products = computed(() => productsStore.products)
const categories = computed(() => productsStore.categories)

// Kategori select'i için formatlama
const categoriesForSelect = computed(() => {
  const categoryMap = new Map()
  
  productsStore.products.forEach(product => {
    if (product.category && typeof product.category === 'string') {
      if (!categoryMap.has(product.category)) {
        categoryMap.set(product.category, {
          name: product.category.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
          ).join(' '),
          slug: product.category
        })
      }
    }
  })
  
  return Array.from(categoryMap.values())
})

const filteredProducts = computed(() => {
  if (!selectedCategory.value) return products.value
  return productsStore.getProductsByCategory(selectedCategory.value)
})

const handleLogout = () => {
  adminStore.adminLogout()
  router.push('/admin')
}

const editProduct = (product) => {
  editingProduct.value = product
  formData.value = {
    title: product.title,
    category: product.category,
    brand: product.brand || '',
    price: product.price,
    stock: product.stock || 100,
    rating: product.rating || 0,
    discountPercentage: product.discountPercentage || 0,
    thumbnail: product.thumbnail || product.images?.[0] || '',
    description: product.description || ''
  }
  showEditModal.value = true
}

const confirmDelete = (product) => {
  productToDelete.value = product
  showDeleteModal.value = true
}

const handleAdd = () => {
  const result = adminProductsStore.addProduct(formData.value)
  
  if (result.success) {
    success(result.message)
    selectedCategory.value = '' // Filtreyi temizle
    closeModals()
    resetForm()
  } else {
    error(result.message)
  }
}

const handleUpdate = () => {
  const result = adminProductsStore.updateProduct(editingProduct.value.id, formData.value)
  if (result.success) {
    success(result.message)
    closeModals()
    resetForm()
  } else {
    error(result.message)
  }
}

const handleDelete = () => {
  const result = adminProductsStore.deleteProduct(productToDelete.value.id)
  if (result.success) {
    success(result.message)
  } else {
    error(result.message)
  }
  showDeleteModal.value = false
  productToDelete.value = null
}

const closeModals = () => {
  showAddModal.value = false
  showEditModal.value = false
  editingProduct.value = null
  resetForm()
}

const resetForm = () => {
  formData.value = {
    title: '',
    category: '',
    brand: '',
    price: 0,
    stock: 100,
    rating: 0,
    discountPercentage: 0,
    thumbnail: '',
    description: ''
  }
}

onMounted(() => {
  productsStore.fetchProducts()
})
</script>
