import {defineStore} from 'pinia'
import {ref,computed} from 'vue'
import {insertCartService,getNewCartListService,delCartService} from '@/apis/cart'
import {useUserStore} from '@/stores/user'
export const useCartStore = defineStore('cart', () => {
  const cartList = ref([])
  const isLogin = computed(() => {
    const userStore = useUserStore()
    return userStore.userInfo.token
  })
  const addCart = async (goods) => {
    if (isLogin.value) {
      await insertCartService(goods.skuId, goods.count)
      getNewList()
    } else {
    const item=cartList.value.find(item=>item.skuId===goods.skuId)
    if(item){
      item.count+=goods.count
    }else{
      cartList.value.push(goods)
    }
  }}
  // 删除购物车商品
  const delCart = async(skuId) => {
   if(isLogin.value){
    await delCartService([skuId])
    // 重新渲染列表
    getNewList()
   }else{
     cartList.value = cartList.value.filter(item => item.skuId !== skuId)
   }
  }
// 封装渲染列表函数
const getNewList = async () => {
  const res = await getNewCartListService()
  cartList.value = res.data.result
}
// 清除购物车
const clearCart = () => {
  cartList.value = []
}
// 计算总数
const totalCount = computed(() => {
  return cartList.value.reduce((sum, item) => sum + item.count, 0)
})
// 计算总价
const totalPrice = computed(() => {
  return cartList.value.reduce((sum, item) => sum + item.count * item.price, 0)
})
// 单选回调
const singleCheck = (skuId, selected) => {
  const item = cartList.value.find((item) => item.skuId === skuId)
  item.selected = selected
}
// 小框选中后大的中
const isCheckedAll = computed(() => {
  return cartList.value.every((item) => item.selected)
})
// 大框选中后小的全选
const allCheck = (selected) => {
  cartList.value.forEach((item) => item.selected = selected)
}
// 已选择数量   
const selectedCount = computed(() => {
  return cartList.value.filter((item) => item.selected)
    .reduce((sum, item) => sum + item.count, 0)
})
// 已选择商品合计
const selectedPrice = computed(() => {
  return cartList.value.filter((item) => item.selected)
    .reduce((sum, item) => sum + item.count * item.price, 0)
})
  return{
    cartList,
    addCart,
    delCart,
    totalCount,
    totalPrice,
    singleCheck,
    isCheckedAll,
    allCheck,
    selectedCount,
    selectedPrice,
    clearCart,
    getNewList
  }
},{persist:true})