<!-- v11/AlertBar：Danger（风控）/ Pending / Notice（平台消息 + 喇叭），高 40 圆角 12 -->
<template>
  <div class="ab row" :class="`a-${tone}`" @click="action && $emit('action')">
    <VIcon :name="tone === 'notice' ? 'megaphone' : 'alert'" :size="16" />
    <span class="t12m grow ellipsis">{{ text }}</span>
    <span v-if="action" class="row t12m act">{{ action }}<VIcon name="chevron-right" :size="14" /></span>
  </div>
</template>
<script setup lang="ts">
import VIcon from './VIcon.vue'
withDefaults(defineProps<{ tone?: 'danger' | 'pending' | 'notice'; text: string; action?: string }>(), { tone: 'danger' })
defineEmits(['action'])
</script>
<style scoped>
.ab { gap: 8px; min-height: 40px; padding: 10px 12px; border-radius: 12px; cursor: pointer; }
.act { gap: 2px; flex: none; }
.a-danger { background: var(--danger-tint); color: var(--danger); }
.a-pending { background: var(--pending-tint); color: var(--pending); }
.a-notice { background: var(--brand-tint); color: var(--brand-text); }
</style>
