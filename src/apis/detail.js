import requset from '@/utils/request'
export const getGoodsListService=(id)=>requset.get('/goods',{params:{id}})
export const getHotListService=({id,type,limit=3})=>requset.get('/goods/hot',{params:{id,type,limit}})