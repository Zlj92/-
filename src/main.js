import '@/styles/common.scss'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
// 导入图片懒加载指令
import { lazyPlugin } from './directives'
import App from './App.vue'
import router from './router'
const app = createApp(App)

app.use(createPinia())
app.use(router)
// 全局注册指令
app.use(lazyPlugin)
app.mount('#app')


