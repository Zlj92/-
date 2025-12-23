import request from '@/utils/request.js'
// 加入购物车
export const insertCartService=(skuId,count)=>request.post('/member/cart',{
  skuId,
  count
})
// 获取购物车列表
export const getNewCartListService=()=>request.get('/member/cart')
// 删除购物车商品
export const delCartService = (ids) => request.delete('/member/cart', { data: { ids } })
// 合并购物车
export const mergeCartService=(cartList)=>request.post('/member/cart/merge',cartList)