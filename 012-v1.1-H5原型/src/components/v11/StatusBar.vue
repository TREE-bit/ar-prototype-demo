<!-- 手机状态栏示意（只在评审页 / 桌面端显示，真机浏览器里不画） -->
<template><div v-if="proto.statusBar" class="sb row"><span class="num t14m" style="font-family:var(--font-num)">9:41</span></div></template>
<script setup lang="ts">import { proto } from '@/proto/store'</script>
<style scoped>.sb { height: 44px; padding-left: 30px; }</style>
