<!-- v11/Chip：Off / On / HeroOff / HeroOn / Ink / Sel，高 32。12-16 统一：弹框里的可选标签选中用 sel（浅金底 + 金框），ink 只用在页面上的筛选 / 页签 -->
<template><button class="vc t12m" :class="`c-${state}`" @click="$emit('click')"><slot /></button></template>
<script setup lang="ts">
withDefaults(defineProps<{ state?: 'off' | 'on' | 'heroOff' | 'heroOn' | 'ink' | 'sel' }>(), { state: 'off' })
defineEmits(['click'])
</script>
<style scoped>
.vc { height: 32px; padding: 0 14px; border-radius: 999px; white-space: nowrap; flex: none; }
.c-off { background: #fff; color: var(--text-secondary); box-shadow: inset 0 0 0 1px var(--border); }
.c-on { background: var(--brand); color: var(--text-primary); }
.c-heroOff { background: var(--bg-hero-raised); color: var(--text-on-hero-2); }
.c-heroOn { background: #000; color: var(--brand); box-shadow: inset 0 0 0 1.5px var(--brand); }
.c-sel { color: var(--text-primary); background: var(--brand-tint); box-shadow: inset 0 0 0 1.5px var(--brand); }
.c-ink { background: var(--text-primary); color: #fff; }
</style>
