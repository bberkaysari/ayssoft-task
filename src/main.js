/**
 * Uygulama Giriş Noktası
 * - Vue uygulamasını başlatır
 * - Pinia state management ve router'ı yapılandırır
 * - Global stilleri import eder
 */
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router'

const app = createApp(App)

// Durum yönetimi
app.use(createPinia())
// Routing
app.use(router)
app.mount('#app')
