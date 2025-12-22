import {getLoginService} from '@/apis/user'
import {defineStore} from 'pinia'
import {ref} from 'vue'
export const useUserStore=defineStore('user',()=>{
  const userInfo=ref({})
const getUserInfo = async ({ account, password }) => {
  const res = await getLoginService({ account, password })
  userInfo.value = res.data.result
}
const clearUserInfo=()=>{
  userInfo.value={}
}
  return {
    userInfo,
    getUserInfo,
    clearUserInfo
  }
},{
  persist:true
})