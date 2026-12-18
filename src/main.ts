import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './design-system/index.css'
import { iniciarTema } from './design-system'
import App from './App.vue'
import router from './app/router'

iniciarTema()

createApp(App).use(createPinia()).use(router).mount('#app')
