<template>
  <div class="min-h-screen bg-white">
    <!-- Header Section -->
    <div class="pt-32 pb-16 px-6 md:px-12 lg:px-24 border-b border-gray-100">
      <div class="max-w-7xl mx-auto">
        <!-- Breadcrumb -->
        <nav class="text-xs font-thin tracking-[0.2em] text-gray-500 uppercase mb-6">
          <router-link to="/" class="hover:text-black transition-colors">Ana Sayfa</router-link>
          <span class="mx-2">/</span>
          <span class="text-black">Sepet</span>
        </nav>
        
        <!-- Title -->
        <h1 class="font-thin text-5xl md:text-7xl tracking-[0.08em] uppercase text-gray-900 mb-4">
          Alışveriş Sepeti
        </h1>
        
        <!-- Item Count -->
        <p class="font-extralight text-sm tracking-[0.15em] text-gray-500 uppercase">
          {{ cartItems.length }} Ürün
        </p>
      </div>
    </div>
    
    <!-- Empty Cart -->
    <div v-if="cartItems.length === 0" class="py-32 text-center px-6">
      <svg class="w-16 h-16 mx-auto mb-6 stroke-gray-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="0.5">
        <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
      <p class="font-extralight text-xl tracking-[0.15em] text-gray-400 uppercase mb-8">
        Sepetiniz Boş
      </p>
      <router-link 
        to="/" 
        class="inline-block px-12 py-4 bg-black text-white font-extralight text-sm tracking-[0.2em] uppercase hover:bg-gray-900 transition-colors"
      >
        Alışverişe Başla
      </router-link>
    </div>
    
    <!-- Cart Content -->
    <div v-else class="py-16 px-6 md:px-12 lg:px-24">
      <div class="max-w-7xl mx-auto">
        <div class="grid lg:grid-cols-3 gap-12">
          <!-- Cart Items -->
          <div class="lg:col-span-2 space-y-6">
            <CartItem 
              v-for="item in cartItems" 
              :key="item.id"
              :item="item"
              @decrease="cartStore.decreaseQuantity"
              @increase="cartStore.increaseQuantity"
              @remove="cartStore.removeFromCart"
            />
          </div>
                    >
                      <span class="text-sm">−</span>
                    </button>
                    <span class="text-sm font-extralight w-8 text-center">{{ item.quantity }}</span>
                    <button 
                      @click="increaseQuantity(item.id)"
                      class="w-8 h-8 flex items-center justify-center border border-gray-300 hover:border-black transition-colors"
                    >
                      <span class="text-sm">+</span>
                    </button>
                  </div>
                  
                  <button 
                    @click="removeItem(item.id)"
                    class="text-xs font-thin tracking-[0.2em] text-red-500 uppercase hover:text-red-700 transition-colors"
                  >
                    Kaldır
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Order Summary -->
          <div class="lg:col-span-1">
            <div class="sticky top-32 border border-gray-200 p-8">
              <h2 class="font-extralight text-xl tracking-[0.12em] uppercase text-gray-900 mb-8">
                Sipariş Özeti
              </h2>
              
              <div class="space-y-4 mb-8 pb-8 border-b border-gray-100">
                <div class="flex justify-between text-sm">
                  <span class="font-thin tracking-[0.15em] text-gray-600 uppercase">Ara Toplam</span>
                  <span class="font-extralight">${{ subtotal.toFixed(2) }}</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="font-thin tracking-[0.15em] text-gray-600 uppercase">Kargo</span>
                  <span class="font-extralight">Ücretsiz</span>
                </div>
              </div>
              
              <div class="flex justify-between mb-8">
                <span class="font-extralight text-lg tracking-[0.12em] uppercase">Toplam</span>
                <span class="font-extralight text-lg">${{ subtotal.toFixed(2) }}</span>
              </div>
              
              <button class="w-full bg-black text-white py-4 font-extralight text-sm tracking-[0.2em] uppercase hover:bg-gray-900 transition-colors">
                Ödeme Yap
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import CartItem from '@/components/CartItem.vue'
import { useCartStore } from '@/stores/cart'

const cartStore = useCartStore()
const cartItems = computed(() => cartStore.items)
const subtotal = computed(() => cartStore.totalPrice)
</script>
