<!-- 还没做的页面：显示编号 / 名称 / 在第几批制作 -->
<template>
  <div class="page">
    <StatusBar />
    <NavBar type="sub" :title="page ? `${page.no} ${t(page.name)}` : ''" @back="$router.back()" />
    <StateView :title="page ? `${page.no} ${page.name}` : '页面不存在'" :desc="page ? `原型第 ${page.batch} 批制作，敬请期待` : ''" btn="返回首页" icon="g-orders" @action="$router.push('/home')" />
  </div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import StatusBar from '@/components/v11/StatusBar.vue'
import NavBar from '@/components/v11/NavBar.vue'
import StateView from '@/components/v11/StateView.vue'
import { PAGES } from '@/proto/registry'
import { t } from '@/proto/i18n'
const route = useRoute()
const page = computed(() => PAGES.find((p) => p.no === route.meta.no))
</script>
<style scoped>.page { min-height: 100vh; }</style>
