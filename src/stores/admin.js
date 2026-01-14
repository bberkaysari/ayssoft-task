/**
 * Admin Yetkilendirme Store
 * 
 * Bu store admin giriş işlemlerini yönetir:
 * - Admin kullanıcısı giriş/çıkış
 * - Admin oturum durumu kontrolü
 * - localStorage ile oturum kalıcılığı
 * 
 * Default Admin Bilgileri:
 * - Kullanıcı Adı: admin
 * - Şifre: 123456
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'

// localStorage'da kullanılacak anahtar
const STORAGE_KEY = 'admin'

// Sabit admin bilgileri
const ADMIN_USERNAME = 'admin'
const ADMIN_PASSWORD = '123456'

export const useAdminStore = defineStore('admin', () => {
  // State: Admin oturum durumu ve bilgileri
  const isAdminAuthenticated = ref(false)
  const adminUser = ref(null)

  /**
   * localStorage'dan admin oturumunu yükle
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
   * localStorage'a admin oturumunu kaydet
   */
  const saveToStorage = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }

  /**
   * Admin girişi yap
   * username: Kullanıcı adı
   * password: Şifre
   * Dönüş: Giriş başarılıysa true, değilse false
   */
  const adminLogin = (username, password) => {
    // Kullanıcı adı ve şifre kontrolü
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      // Giriş başarılı
      adminUser.value = { username: ADMIN_USERNAME }
      isAdminAuthenticated.value = true
      saveToStorage({ username: ADMIN_USERNAME })
      return true
    }
    
    // Giriş başarısız
    return false
  }

  /**
   * Admin çıkışı yap
   * Tüm admin bilgilerini temizle
   */
  const adminLogout = () => {
    adminUser.value = null
    isAdminAuthenticated.value = false
    localStorage.removeItem(STORAGE_KEY)
  }

  /**
   * Sayfa yüklemesinde admin oturumunu kontrol et
   * localStorage'da kayıtlı oturum varsa geri yükle
   */
  const checkAdminAuth = () => {
    const savedAdmin = loadFromStorage()
    if (savedAdmin) {
      adminUser.value = savedAdmin
      isAdminAuthenticated.value = true
    }
  }

  // Store'u başlat: Sayfa yüklenince oturumu kontrol et
  checkAdminAuth()

  return { 
    // State
    isAdminAuthenticated, 
    adminUser, 
    // Actions
    adminLogin, 
    adminLogout, 
    checkAdminAuth 
  }
})