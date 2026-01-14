<!--
  Hero Bölümü
  - Ana sayfa üst bannerı
  - Video arka plan
  - Overlay efekti ile yazı okunabilirliği
  - Koleksiyonlara göz at butonu
-->
<template>
  <section id="home" class="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
    <!-- Video Background -->
    <video 
      :src="heroVideo"
      autoplay 
      muted 
      loop 
      playsinline
      class="absolute inset-0 w-full h-full object-cover opacity-40"
    ></video>
    
    <!-- Overlay -->
    <div class="absolute inset-0 bg-black/40"></div>
    
    <!-- Content -->
    <div class="relative z-10 text-center px-4 max-w-4xl">
      <h1 class="text-7xl md:text-9xl font-thin text-white mb-6 tracking-[0.08em]">
        Minimal.
      </h1>
      <p class="text-xl md:text-2xl text-gray-300 mb-20 font-thin tracking-[0.18em]">
        Sadelik, zarafetin ta kendisidir
      </p>
      <div class="flex flex-col items-center animate-bounce">
        <p class="text-[10px] text-white/50 uppercase tracking-[0.35em] font-extralight mb-2">
          Aşağı Kaydırın
        </p>
        <svg class="w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </div>
  </section>
</template>

<script setup>
import heroVideo from '@/assets/hero.mp4'
</script>
