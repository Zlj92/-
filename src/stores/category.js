import { ref} from 'vue'
import { defineStore } from 'pinia'
import {getLayoutNav} from '@/apis/layout'

export const useCateStore = defineStore('counter', () => {
  const navList=ref([])
const getNavList=async ()=>{
  const res=await getLayoutNav()
  navList.value=res.data.result
}
return{
  navList,
  getNavList
}
})
