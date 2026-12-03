import { createApp } from 'vue'
import App from './App.vue'
import './styles/main.css'
import { profile } from './data/portfolio'
import { initTheme } from './composables/useTheme'
import router from './router'

document.title = profile.name
document
  .querySelector('meta[name="description"]')
  ?.setAttribute('content', profile.metaDescription)

initTheme()
createApp(App).use(router).mount('#app')
