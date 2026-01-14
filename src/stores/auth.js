/**
 * Kullanıcı Kimlik Doğrulama Store
 * 
 * Bu store kullanıcı giriş işlemlerini yönetir:
 * - Kullanıcı girişi ve kaydı
 * - Kullanıcı bilgilerini localStorage'da saklama
 * - Oturum durumu kontrolü
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'

// localStorage'da kullanılacak anahtar
const STORAGE_KEY = 'user'

export const useAuthStore = defineStore('auth', () => {
  // State: Kullanıcı oturum durumu ve bilgileri
  const isAuthenticated = ref(false)
  const user = ref(null)

  /**
   * localStorage'dan kullanıcı bilgilerini yükle
   * Sayfa yenilendiğinde oturumu geri yüklemek için kullanılır
   */
  const loadFromStorage = () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      return data ? JSON.parse(data) : null
    } catch {
      return null
    }
  }

  /**
   * localStorage'a kullanıcı bilgilerini kaydet
   */
  const saveToStorage = (userData) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
  }

  /**
   * Kullanıcı girişi yap
   * userData: Kullanıcı bilgileri (email, name, vb.)
   */
  const login = (userData) => {
    user.value = userData
    isAuthenticated.value = true
    saveToStorage(userData)
  }

  /**
   * Yeni kullanıcı kaydı oluştur
   * userData: Yeni kullanıcı bilgileri
   */
  const register = (userData) => {
    user.value = userData
    isAuthenticated.value = true
    saveToStorage(userData)
  }

  /**
   * Kullanıcı çıkışı yap
   * Tüm kullanıcı bilgilerini temizle
   */
  const logout = () => {
    user.value = null
    isAuthenticated.value = false
    localStorage.removeItem(STORAGE_KEY)
  }

  /**
   * Sayfa yüklemesinde oturumu kontrol et
   * localStorage'da kayıtlı kullanıcı varsa oturumu geri yükle
   */
  const checkAuth = () => {
    const savedUser = loadFromStorage()
    if (savedUser) {
      user.value = savedUser
      isAuthenticated.value = true
    }
  }

  // Store'u başlat: Sayfa yüklenince oturumu kontrol et
  checkAuth()

  return { 
    // State
    isAuthenticated, 
    user, 
    // Actions
    login, 
    register, 
    logout, 
    checkAuth 
  }
})
