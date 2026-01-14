<!--
  Ana Uygulama Bileşeni
  - Navbar ve router view yönetimi
  - Toast bildirim container'ı
  - Admin sayfalarında navbar gizleme mantığı
-->
<script setup>
import Navbar from './components/layout/Navbar.vue'
import Toast from './components/ui/Toast.vue'
import { RouterView, useRoute } from 'vue-router'
import Footer from './components/layout/Footer.vue'
import { computed } from 'vue'

const route = useRoute()

// Admin sayfalarında navbar'ı gizle
const showNavbar = computed(() => !route.path.startsWith('/admin'))
</script>

<template>
  <div>
    <Navbar v-if="showNavbar" />
    <main>
      <RouterView/>
    </main>
    
    <Footer />
    <Toast />
  </div>
</template>