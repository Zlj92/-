import request from '@/utils/request'
export const createOrderService = () => request.get('/member/order/pre')
export const addOrderService = (data) => request.post('/member/order', data)