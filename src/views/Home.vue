<script setup>
import HeroSection from '@/components/Home/HeroSection.vue'
import CollectionSection from '@/components/Home/CollectionSection.vue'
import AboutSection from '@/components/Home/AboutSection.vue'
</script>

<template>
  <div>
    <HeroSection />
    <CollectionSection />
    <AboutSection />

    <!-- Footer -->
    <footer class="bg-black text-white py-6 md:py-8 px-4">
      <div class="max-w-5xl mx-auto">
        <!-- Brand -->
        <div class="text-center mb-4">
          <h3 class="text-lg md:text-xl font-light tracking-[0.3em] mb-1">NERGİZ</h3>
          <p class="text-[10px] text-gray-400 font-light tracking-wider">SHOPPING</p>
        </div>

        <!-- Navigation Links -->
        <div class="flex flex-wrap justify-center gap-4 md:gap-6 mb-4 text-[10px] md:text-xs font-light">
          <a href="#home" class="text-gray-300 hover:text-white transition-colors uppercase tracking-wider">Ana Sayfa</a>
          <a href="#collection" class="text-gray-300 hover:text-white transition-colors uppercase tracking-wider">Koleksiyon</a>
          <a href="#about" class="text-gray-300 hover:text-white transition-colors uppercase tracking-wider">Hakkımızda</a>
          <a href="/favorites" class="text-gray-300 hover:text-white transition-colors uppercase tracking-wider">Favorilerim</a>
          <a href="/cart" class="text-gray-300 hover:text-white transition-colors uppercase tracking-wider">Sepetim</a>
        </div>

        <!-- Contact & Copyright -->
        <div class="text-center text-[10px] text-gray-500 font-light space-y-1">
          <a href="mailto:info@nergiz.com" class="block text-gray-400 hover:text-white transition-colors">
            info@nergiz.com
          </a>
          <p>© 2026 Nergiz Shopping</p>
        </div>
      </div>
    </footer>
  </div>
</template>
