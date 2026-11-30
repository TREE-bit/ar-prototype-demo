import { createApp } from 'vue'
import App from './App.vue'
import { startAdminLink } from './store'
import './style.css'

createApp(App).mount('#app')
startAdminLink()
