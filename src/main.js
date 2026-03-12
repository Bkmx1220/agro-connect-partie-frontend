import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/tailwind.css'

import { createPinia } from 'pinia'
import { useAuthStore } from './store/auth'

const pinia = createPinia()

const app = createApp(App)

app.use(pinia)
app.use(router)

// 🔥 Recharge la session au démarrage si token existe
const authStore = useAuthStore()

if (authStore.token) {
          // Recharge les infos du user
  authStore.setupInactivityTimer() // Redémarre le timer d’inactivité
}

app.mount('#app')
