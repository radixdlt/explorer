import { createApp } from 'vue'
import App from './App.vue'
import VueRx from '@nopr3d/vue-next-rx'
import './assets/tailwind.css'
import router from './router'

createApp(App)
  .use(router)
  .use(VueRx)
  .mount('#app')
