import request from '@/utils/request.js'
// 加入购物车
export const insertCartService=(skuId,count)=>request.post('/member/cart',{
  skuId,
  count
})
// 获取购物车列表
export const getNewCartListService=()=>request.get('/member/cart')
