import { createRouter, createWebHistory } from 'vue-router'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
   {
    path:'/',
    component:()=>import('@/views/layout/index.vue'),
    redirect:'/home',
    children:[
      {path:'/home',component:()=>import('@/views/home/index.vue')},
      {path:'category/:id',component:()=>import('@/views/category/index.vue')},
      {path:'category/sub/:id',
      component:()=>import('@/views/SubCategory/index.vue')
    },
    {path:'/detail/:id',component:()=>import('@/views/detail/index.vue')},
    {path:'/cartlist',component:()=>import('@/views/CartList/index.vue')},
    {path:'/checkout',component:()=>import('@/views/checkout/index.vue')},
    {path:'/pay',component:()=>import('@/views/pay/index.vue')},
    {path:'payback',component:()=>import('@/views/PayBack/PayBack.vue')},
    {
      path: '/member',
      component: () => import('@/views/Member/index.vue'),
      redirect: '/member/user',
      children: [
        {
          path: '',
          component: () => import('@/views/Member/components/UserInfo.vue')
        },
        {
          path: 'order',
          component: () => import('@/views/Member/components/UserOrder.vue')
        }
      ]
    }
    ]
  },
   {path:'/login',component:()=>import('@/views/login/index.vue')}
  ],
  scrollBehavior(){
    return{top:0}
  }
})

export default router
