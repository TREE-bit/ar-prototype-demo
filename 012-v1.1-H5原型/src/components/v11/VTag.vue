<!-- v11/Tag：浅底同色字，高 20 圆角 6 -->
<template><span class="vt t11m" :class="`t-${tone}`"><slot /></span></template>
<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'gold' | 'pending' | 'info' | 'danger' | 'success' | 'neutral' | 'reward' | 'sell' }>(), { tone: 'gold' })
</script>
<style scoped>
.vt { display: inline-flex; align-items: center; height: 20px; padding: 0 8px; border-radius: 6px; white-space: nowrap; flex: none; }
.t-gold { background: var(--brand-tint-strong); color: var(--brand-text); }
.t-pending { background: var(--pending-tint); color: var(--pending); }
.t-info { background: var(--info-tint); color: var(--info); }
.t-danger { background: var(--danger-tint); color: var(--danger); }
.t-success, .t-sell { background: var(--success-tint); color: var(--success); }
.t-neutral { background: var(--bg-subtle); color: var(--text-secondary); }
.t-reward { background: var(--reward-tint); color: var(--reward); }
</style>
