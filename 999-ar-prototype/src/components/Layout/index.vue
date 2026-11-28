<script setup lang="ts">
import  Layout  from '@/layout/index.vue'
import { userInfo } from '@/hooks/userInfo.hook'
const { menuTreeList } = userInfo()
</script>
<template>
  <Layout :menus="menuTreeList">
    <a-card>
      <router-view />
    </a-card>
  </Layout>
</template>

<style scoped lang="less"></style>
