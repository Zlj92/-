import requset from '@/utils/request'
export const getBannerService=()=>requset.get('/home/banner')
export const getNewService=()=>requset.get('/home/new')

