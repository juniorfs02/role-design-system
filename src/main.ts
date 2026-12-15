import { createApp } from 'vue'
import './design-system/index.css'
import { iniciarTema } from './design-system/theme'
import App from './App.vue'

iniciarTema()

createApp(App).mount('#app')
