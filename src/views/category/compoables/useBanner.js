import {getBannerService} from '@/apis/banner'
import{ref,onMounted} from 'vue'
export const useBanner=()=>{
  const bannerList=ref([])
  const getBannerList=async()=>{
  const res =await getBannerService({
    distributionSite:'2'
  })
  bannerList.value=res.data.result
}
onMounted(()=>{
  getBannerList()
})
return{
  bannerList
}
}