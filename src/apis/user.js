import request from '@/utils/request'
export const getLoginService=({account,password})=>request.post('/login',{account,password})