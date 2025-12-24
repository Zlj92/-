import request from '@/utils/request'
export const getLoginService=({account,password})=>request.post('/login',{account,password})
export const getLikeListAPI = ({ limit = 4 }) => {
  return request({
    url:'/goods/relevant',
    params: {
      limit 
    }
  })
}