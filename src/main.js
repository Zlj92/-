import '@/styles/common.scss'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
// 导入图片懒加载指令
import { lazyPlugin } from './directives'
import { componentPlugin } from './components'
import App from './App.vue'
import router from './router'
import persist from 'pinia-plugin-persistedstate'
const app = createApp(App)
// 注册持久化插件
app.use(createPinia().use(persist))
app.use(router)
// 全局注册指令
app.use(lazyPlugin)
app.use(componentPlugin)
app.mount('#app')


