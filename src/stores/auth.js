import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(false)
  const user = ref(null)

  function login(userData) {
    isAuthenticated.value = true
    user.value = userData
    localStorage.setItem('user', JSON.stringify(userData))
  }

  function register(userData) {
    isAuthenticated.value = true
    user.value = userData
    localStorage.setItem('user', JSON.stringify(userData))
  }

  function logout() {
    isAuthenticated.value = false
    user.value = null
    localStorage.removeItem('user')
  }

  function checkAuth() {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      user.value = JSON.parse(savedUser)
      isAuthenticated.value = true
    }
  }

  return { isAuthenticated, user, login, register, logout, checkAuth }
})
