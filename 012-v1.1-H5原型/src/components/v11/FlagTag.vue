<!-- v11/FlagTag（12-16）：卖单的附加标签。申诉 = 有申诉中的子单，冻结 = 有冻结的子单；只写两个字，不写笔数，可以同时出现 -->
<template><span class="ft row t11m" :class="kind"><VIcon :name="kind === 'appeal' ? 'appeal' : 'snow'" :size="12" />{{ kind === 'appeal' ? t('申诉') : t('冻结') }}</span></template>
<script setup lang="ts">
import VIcon from './VIcon.vue'
import { t } from '@/proto/i18n'
defineProps<{ kind: 'appeal' | 'frozen' }>()
</script>
<style scoped>
.ft { height: 20px; padding: 0 7px 0 5px; gap: 3px; border-radius: 6px; white-space: nowrap; flex: none; }
.appeal { background: var(--danger-tint); color: var(--danger); }
.frozen { background: var(--bg-hero); color: #fff; }
</style>
