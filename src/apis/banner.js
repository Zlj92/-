import requset from '@/utils/request'
export const getBannerService=()=>requset.get('/home/banner')
export const getNewService=()=>requset.get('/home/new')
export const getGoodsService=()=>requset.get('/home/goods')
