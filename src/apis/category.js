import request from '@/utils/request'
export const getCategoryService=(id)=>request.get('/category',{params:{id}})
export const  getCategoryFilterService=(id)=>request.get('/category/sub/filter',{params:{id}})
export const getGoodsListService = (data) => request.post('/category/goods/temporary', data)