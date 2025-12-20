<script setup>
  import HomeCategory from './components/HomeCategory.vue'
  import HomeBanner from './components/HomeBanner.vue'
  import HomeHot from './components/HomeHot.vue'
  import HomeNew from './components/HomeNew.vue'
  import HomeProduct from './components/HomeProduct.vue'
  import HomePanel from './components/HomePanel.vue'
</script>
<template>
  <div class="container">
    <HomeCategory />
    <HomeBanner />
  </div>
<HomeNew></HomeNew>
<HomeHot></HomeHot>
<HomeProduct></HomeProduct>
<HomePanel title="新鲜好物" subtitle="新鲜好物 好多商品">
  <div>我是新鲜好物的插槽</div>
</HomePanel>
</template>
<style scoped>
</style>