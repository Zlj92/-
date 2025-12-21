import { getCategoryService } from '@/apis/category'
import { useRoute,onBeforeRouteUpdate } from 'vue-router'
import{ref,onMounted} from 'vue'
export const useCategory=()=>{
  const categoryData=ref({})
  const route=useRoute()
const getCategoryData=async (id=route.params.id)=>{
  const res =await getCategoryService(id)
  categoryData.value=res.data.result
}
onMounted(()=>{
  getCategoryData()
})
onBeforeRouteUpdate((to)=>{
getCategoryData(to.params.id)
})
return{
  categoryData
}
}