<!-- 单号后面的复制图标（12-16 16:40）：母单号、子单号、账变单号都用它。只复制单号，不触发所在行的点击；text 有值时图标前显示文字 -->
<template>
  <span class="cn row t12m cbt" role="button" :aria-label="t('复制')" @click.stop.prevent="copy">{{ text }}<VIcon name="copy" :size="14" color="#A87A00" /></span>
</template>
<script setup lang="ts">
import VIcon from './VIcon.vue'
import { t } from '@/proto/i18n'
import { toast } from '@/proto/store'
const props = defineProps<{ no: string; text?: string }>()
const copy = () => { try { navigator.clipboard?.writeText(props.no)?.catch?.(() => {}) } catch { /* 原型忽略 */ } toast(t('已复制')) }
</script>
<style scoped>
.cn { gap: 4px; flex: none; cursor: pointer; padding: 6px; margin: -6px; }
</style>
