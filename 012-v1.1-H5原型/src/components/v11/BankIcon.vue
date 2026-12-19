<!-- v11/BankIcon：圆形品牌色银行 / 钱包图标（14 家） -->
<template>
  <img v-if="img" :src="img" :style="sz" class="bi" :alt="name" />
  <svg v-else viewBox="0 0 32 32" :style="sz" class="bi" aria-hidden="true">
    <clipPath :id="cid"><rect width="32" height="32" rx="16" /></clipPath>
    <g :clip-path="`url(#${cid})`"><rect width="32" height="32" :fill="data[0]" /><g v-html="data[1]" /></g>
  </svg>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import phonepe from '@/assets/svg/phonepe.svg'
import paytm from '@/assets/svg/paytm.svg'
import { BANKS } from './banks'
import { rem } from '@/proto/px'
const IMG: Record<string, string> = { phonepe, paytm }
const props = withDefaults(defineProps<{ name: string; size?: number }>(), { size: 28 })
const img = computed(() => IMG[props.name])
const data = computed(() => BANKS[props.name] || ['#9EA4AC', ''])
const cid = `bk-${Math.random().toString(36).slice(2, 8)}`
const sz = computed(() => ({ width: rem(props.size), height: rem(props.size) }))
</script>
<style scoped>.bi { border-radius: 50%; flex: none; display: block; }</style>
