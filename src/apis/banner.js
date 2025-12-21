import requset from '@/utils/request'
export const getBannerService=(params={})=>{
  const {distributionSite='1'}=params
  return requset.get('/home/banner',{params:{distributionSite}})}
export const getNewService=()=>requset.get('/home/new')
export const getGoodsService=()=>requset.get('/home/goods')
