/**
 * Vue Router Yapılandırması
 * - Tüm sayfa route'larını tanımlar
 * - Kimlik doğrulama ve admin korumalı sayfalar için navigation guard'lar
 * - Lazy loading ile performans optimizasyonu
 */
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import { useAuthStore } from '@/stores/auth'
import { useAdminStore } from '@/stores/admin'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/category/:slug',
      name: 'category',
      component: () => import('../views/CategoryProducts.vue')
    },
    {
      path: '/product/:id',
      name: 'productDetail',
      component: () => import('../views/ProductDetail.vue')
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/Login.vue')
    },
    {
      path: '/favorites',
      name: 'favorites',
      component: () => import('../views/Favorites.vue')
    },
    {
      path: '/cart',
      name: 'cart',
      component: () => import('../views/Cart.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/admin',
      name: 'adminLogin',
      component: () => import('../views/admin/AdminLogin.vue')
    },
    {
      path: '/admin/dashboard',
      name: 'adminDashboard',
      component: () => import('../views/admin/AdminDashboard.vue'),
      meta: { requiresAdminAuth: true }
    }
  ]
})

// Korumalı sayfalar için navigation guard
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const adminStore = useAdminStore()
  
  // Admin yetkilendirme kontrolü
  if (to.meta.requiresAdminAuth && !adminStore.isAdminAuthenticated) {
    next('/admin')
    return
  }
  
  // Kullanıcı yetkilendirme kontrolü
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
    return
  }
  
  next()
})

export default router
