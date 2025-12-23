import request from '@/utils/request'
export const getOrderService=(id)=>request.get(`/member/order/${id}`)