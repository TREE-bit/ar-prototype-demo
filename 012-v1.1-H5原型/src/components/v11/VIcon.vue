<template>
  <svg viewBox="0 0 24 24" fill="none" :class="['v-icon', 'ic-' + name]" :style="{ width: rem(size), height: rem(size), ...(color ? { color } : {}) }" aria-hidden="true">
    <path v-for="(s, i) in segs" :key="i" :d="s[0]" :stroke-width="s[1] || 1.75" :stroke="s[2] || 'currentColor'" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { ICONS } from './icons'
import { rem } from '@/proto/px'
const props = withDefaults(defineProps<{ name: string; size?: number; color?: string }>(), { size: 24 })
const segs = computed(() => ICONS[props.name] || [])
</script>
<style scoped>.v-icon { flex: none; display: block; }</style>
