import request from '@/utils/request'
export const getCategoryService=(id)=>request.get('/category',{params:{id}})