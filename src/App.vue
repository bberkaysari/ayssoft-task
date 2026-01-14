<script setup>
import Navbar from './components/layout/Navbar.vue'
import { RouterView, useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()


const showNavbar = computed(() => {
  return !route.path.startsWith('/admin')
})
</script>

<template>
  <div>
    <Navbar v-if="showNavbar" />
    <main>
      <RouterView/>
    </main>
  </div>
</template>