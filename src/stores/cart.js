import {defineStore} from 'pinia'
import {ref,computed} from 'vue'
export const useCartStore=defineStore('cart',()=>{
  const cartList=ref([])
  const addCart=(goods)=>{
    const item=cartList.value.find(item=>item.skuId===goods.skuId)
    if(item){
      item.count+=goods.count
    }else{
      cartList.value.push(goods)
    }
  }
  // 删除购物车商品
  const delCart = (skuId) => {
    cartList.value = cartList.value.filter(item => item.skuId !== skuId)
  }
  // 计算总数
 const totalCount = computed(()=>{
  return cartList.value.reduce((sum,item)=>sum+item.count,0)
  })
  // 计算总价
   const totalPrice = computed(()=>{
  return cartList.value.reduce((sum,item)=>sum+item.count * item.price,0)
  })
  // 单选框
  const singleCheck=(skuId,selected)=>{
    const item=cartList.value.find((item)=>item.skuId===skuId)
    item.selected=selected
  }
  return{
    cartList,
    addCart,
    delCart,
    totalCount,
    totalPrice,
    singleCheck
  }
},{persist:true})