<script setup>
import {getCategoryFilterService,getGoodsListService} from '@/apis/category'
import {ref,onMounted} from 'vue'
import {useRoute} from 'vue-router'
import GoodsItem from '@/views/home/components/GoodsItem.vue'
// 渲染二级分类
const categoryData=ref({})
const route=useRoute()
const getCategoryData=async ()=>{
  const res =await getCategoryFilterService(route.params.id)
  console.log(res)
  categoryData.value=res.data.result
}
onMounted(()=>{
  getCategoryData()
})
// 渲染商品列表
const goodsList=ref([])
const resData=ref({
  page:1,
  pagesize:20,
  sortField:'publishTime'
})
const getGoodsList=async ()=>{
  const res =await getGoodsListService(resData.value)
  console.log(res)
  goodsList.value=res.data.result.items
}
onMounted(()=>{

  getGoodsList()
})
// 筛选功能
const tabChange=()=>{
  resData.value.page=1
  getGoodsList()
}
// 无限加载功能
const disabled=ref(false)
const load= async()=>{
  resData.value.page++
  const res =await getGoodsListService(resData.value) 
  goodsList.value=[...goodsList.value,...res.data.result.items]
  if(res.data.result.items.length===0){
    disabled.value=true
  }
}
</script>

<template>
  <div class="container ">
    <!-- 面包屑 -->
    <div class="bread-container">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>

        <el-breadcrumb-item 
        :to="{ path: `/category/${categoryData.parentId}` }">
        {{ categoryData.parentName }}
        </el-breadcrumb-item>

        <el-breadcrumb-item>{{ categoryData.name }}</el-breadcrumb-item>

      </el-breadcrumb>

    </div>

    <div class="sub-container">
      <el-tabs v-model="resData.sortField" @tab-change="tabChange">
        <el-tab-pane label="最新商品" name="publishTime"></el-tab-pane>

        <el-tab-pane label="最高人气" name="orderNum"></el-tab-pane>

        <el-tab-pane label="评论最多" name="evaluateNum"></el-tab-pane>

      </el-tabs>

      <div class="body"  
      v-infinite-scroll="load" 
      :infinite-scroll-disabled="disabled" >
         <!-- 商品列表-->
          <GoodsItem 
          v-for="goods in goodsList" :key="goods.id" :goods="goods">
        </GoodsItem>
      </div>

    </div>

  </div>

</template>



<style lang="scss" scoped>
.bread-container {
  padding: 25px 0;
  color: #666;
}

.sub-container {
  padding: 20px 10px;
  background-color: #fff;

  .body {
    display: flex;
    flex-wrap: wrap;
    padding: 0 10px;
  }

  .goods-item {
    display: block;
    width: 220px;
    margin-right: 20px;
    padding: 20px 30px;
    text-align: center;

    img {
      width: 160px;
      height: 160px;
    }

    p {
      padding-top: 10px;
    }

    .name {
      font-size: 16px;
    }

    .desc {
      color: #999;
      height: 29px;
    }

    .price {
      color: $priceColor;
      font-size: 20px;
    }
  }

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: center;
  }


}
</style>
