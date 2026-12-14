import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { i18n } from './i18n'

const app = createApp(App)

app.use(router)
app.use(i18n)

// Preload both Khmer and English webfonts so first language switch never flashes or jumps
if (typeof document !== 'undefined' && document.fonts?.load) {
  Promise.allSettled([
    document.fonts.load('400 1em "Noto Sans Khmer"'),
    document.fonts.load('600 1em "Noto Sans Khmer"'),
    document.fonts.load('400 1em "Moul"'),
    document.fonts.load('600 1em "Montserrat"'),
    document.fonts.load('700 1em "Playfair Display"'),
  ])
}

app.mount('#app')
