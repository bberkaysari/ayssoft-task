import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAdminStore = defineStore('admin', () => {
  const isAdminAuthenticated = ref(false)
  const adminUser = ref(null)

  const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: '123456'
  }

  function adminLogin(username, password) {
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      isAdminAuthenticated.value = true
      adminUser.value = { username: 'admin' }
      localStorage.setItem('admin', JSON.stringify({ username: 'admin' }))
      return true
    }
    return false
  }

  function adminLogout() {
    isAdminAuthenticated.value = false
    adminUser.value = null
    localStorage.removeItem('admin')
  }

  function checkAdminAuth() {
    const savedAdmin = localStorage.getItem('admin')
    if (savedAdmin) {
      adminUser.value = JSON.parse(savedAdmin)
      isAdminAuthenticated.value = true
    }
  }

  return { 
    isAdminAuthenticated, 
    adminUser, 
    adminLogin, 
    adminLogout, 
    checkAdminAuth 
  }
})
