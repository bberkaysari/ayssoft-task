<!--
  Giriş Formu Bileşeni
  - Kullanıcı girişi ve yeni kayıt formu
  - Form modu arası geçiş (login/register)
  - Auth store ile kimlik doğrulama
  - Toast bildirimleri ile geri bildirim
-->
<template>
  <div class="border border-gray-200 p-8 md:p-12">
    <!-- Title -->
    <div class="text-center mb-8">
      <h1 class="text-3xl md:text-4xl font-thin uppercase tracking-[0.15em] text-black mb-2">
        {{ title }}
      </h1>
      <div class="w-16 h-[0.5px] bg-black mx-auto"></div>
    </div>
    
    <!-- Error Message -->
    <div v-if="error" class="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 text-sm text-center">
      {{ error }}
    </div>

    <form @submit.prevent="$emit('submit', formData)" class="space-y-6">
      <!-- Dynamic Fields -->
      <div v-for="field in fields" :key="field.name">
        <label class="block text-xs font-thin tracking-[0.15em] text-gray-600 uppercase mb-2">
          {{ field.label }}
        </label>
        <input 
          v-model="formData[field.name]"
          :type="field.type"
          :placeholder="field.placeholder"
          :required="field.required !== false"
          class="w-full px-4 py-3 border border-gray-300 text-sm font-extralight focus:outline-none focus:border-black transition-colors"
        >
      </div>

      <!-- Submit Button -->
      <button 
        type="submit"
        class="w-full bg-black text-white py-4 text-sm font-extralight tracking-[0.2em] uppercase hover:bg-gray-900 transition-colors"
      >
        {{ submitText }}
      </button>
    </form>

    <!-- Footer Link -->
    <div v-if="footerText || footerLink" class="mt-8 text-center">
      <component 
        :is="footerLink ? 'router-link' : 'button'"
        :to="footerLink"
        @click="!footerLink && $emit('footerClick')"
        class="text-xs font-thin tracking-[0.15em] text-gray-500 uppercase hover:text-black transition-colors"
      >
        {{ footerText }}
      </component>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  fields: {
    type: Array,
    required: true
    // Example: [{ name: 'email', label: 'E-posta', type: 'email', placeholder: 'ornek@email.com' }]
  },
  submitText: {
    type: String,
    default: 'Gönder'
  },
  error: {
    type: String,
    default: ''
  },
  footerText: {
    type: String,
    default: ''
  },
  footerLink: {
    type: String,
    default: ''
  }
})

defineEmits(['submit', 'footerClick'])

const formData = reactive({})

// Form verilerini başlat
watch(() => props.fields, (newFields) => {
  newFields.forEach(field => {
    if (!(field.name in formData)) {
      formData[field.name] = ''
    }
  })
}, { immediate: true })
</script>
